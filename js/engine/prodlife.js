// 上市公司的產品會變：研發 → 量產爬升 → 成熟 → 退場；推出新產品、換掉主力、研發失敗都會發消息
(function (G) {
  var clamp = G.clamp;

  // 取得（必要時建立）這家公司目前的產品清單：st.prods = [{name,use,share,ph,since,tgt}]
  function ensure(st) {
    if (st.prods) return st.prods;
    var r = (G.LISTED_PROD || {})[st.id], list = [];
    if (r) r.forEach(function (p, i) { list.push({ name: p[0], use: p[1], share: p[2], ph: 'mature', since: 0, tgt: p[2], main: i === 0 }); });
    else {
      var c = st.startup && G.company(st.startup), p = c && G.productOf(c);
      if (p) list.push({ name: p.name, use: p.use, share: 100, ph: 'mature', since: 0, tgt: 100, main: true });
    }
    st.prods = list;
    return list;
  }
  // 回傳給畫面用：[{name, use, share, ph}]，依占比由大到小
  G.stockProducts = function (st) {
    return ensure(st).slice().sort(function (a, b) { return b.share - a.share; }).map(function (p) {
      return { name: p.name, use: p.use, share: Math.max(1, Math.round(p.share)), ph: p.ph };
    });
  };
  // 產品結構對營收的長期影響（每月成長率加減）：爬升中的新產品帶動成長、退場的舊產品拖累；新舊交替大致抵銷，沒接班就是負擔
  G.prodGrowth = function (st) {
    if (!st.prods) return 0;
    var g = 0;
    st.prods.forEach(function (p) {
      if (p.ph === 'ramp') g += 0.006 * clamp(p.tgt / 28, 0.2, 1.4) * clamp(1.15 - p.share / p.tgt, 0, 1);
      else if (p.ph === 'decline') g -= 0.0003 * p.share;
    });
    return g;
  };
  G.stockPipeline = function (st) { return st.pipe && st.pipe.pub ? st.pipe : null; };

  function normalize(list) {
    var sum = list.reduce(function (a, p) { return a + p.share; }, 0) || 1;
    list.forEach(function (p) { p.share = p.share / sum * 100; });
  }
  function mainOf(list) { return list.slice().sort(function (a, b) { return b.share - a.share; })[0]; }
  function note(st, text) {
    var log = st.plog || (st.plog = []);
    log.unshift({ d: G.S.day, text: text });
    if (log.length > 6) log.pop();
  }
  function news(st, tone, title, body, mag) {
    var S = G.S;
    if (mag) G.stockShock(st, tone === 'good' ? mag : -mag);
    G.pushStockNews(st, { d: S.day, tone: tone, title: title, body: body });
    note(st, body);
    var mine = G.stockMine(st);
    if (mine || G.chance(0.2)) G.log({ type: mine ? 'company' : 'news', cat: 'industry', sid: st.id, title: title, body: body });
  }
  function pickNew(st, list) {
    var pool = ((G.PROD_POOL || {})[st.sector] || []).filter(function (c) {
      return !list.some(function (p) { return p.name === c[0]; });
    });
    return pool.length ? G.pick(pool) : null;
  }

  G.prodWeek = function (st) {
    var S = G.S, list = ensure(st);
    if (!list.length) return;
    var heat = (S.market.themes || {})[st.theme] || 50;

    // 1. 占比移動：爬升中的往目標走、退場中的逐週縮小、成熟的小幅波動
    list.forEach(function (p) {
      if (p.ph === 'ramp') { p.share += (p.tgt - p.share) * 0.045 + 0.05; if (p.share >= p.tgt * 0.93) p.ph = 'mature'; }
      else if (p.ph === 'decline') p.share = Math.max(0.5, p.share * 0.985 - 0.12);
      else p.share = Math.max(1, p.share + G.gauss() * 0.22 + (heat - 50) / 50 * 0.04);
    });
    normalize(list);
    var before = list.filter(function (p) { return p.main; })[0];

    // 2. 里程碑：新產品占比第一次超過兩成
    list.forEach(function (p) {
      if (p.since && !p.m20 && p.share >= 20) {
        p.m20 = true;
        news(st, 'good', st.name + ' 新產品放量', st.name + '的' + p.name + '占營收比重突破兩成，法人認為新產品已站穩腳步。', G.range(0.015, 0.04));
        st.q = clamp(st.q + 0.01, 0.05, 0.95);
      }
    });

    // 3. 舊產品退場：占比過低的退場品停產；新產品站穩後，最老的成熟產品可能開始退場
    for (var i = list.length - 1; i >= 0; i--) {
      var p = list[i];
      if (p.ph === 'decline' && p.share < 3.5 && list.length > 1) {
        list.splice(i, 1);
        news(st, 'neutral', st.name + ' 產品退場', st.name + '宣布' + p.name + '進入停產，產能轉向新一代產品。', 0);
      }
    }
    normalize(list);
    if (list.length >= 2 && !list.some(function (p) { return p.ph === 'decline'; })) {
      var olds = list.filter(function (p) { return p.ph === 'mature' && S.day - p.since > 900; });
      var hasNew = list.some(function (p) { return p.since && p.share > 12; });
      if (olds.length && G.chance(hasNew ? 0.012 : 0.003)) {
        var o = olds.sort(function (a, b) { return a.share - b.share; })[0];
        o.ph = 'decline';
        note(st, o.name + '進入生命週期後段，客戶陸續轉向新品。');
      }
    }

    // 4. 主力換人
    var top = mainOf(list);
    if (before && top !== before) {
      list.forEach(function (p) { p.main = p === top; });
      if (before.share + 0.01 < top.share) news(st, top.since ? 'good' : 'neutral', st.name + ' 主力產品換手', st.name + '的' + top.name + '營收占比超越' + before.name + '，成為公司最大的營收來源。', top.since ? G.range(0.01, 0.03) : 0);
    } else if (!before) list.forEach(function (p) { p.main = p === top; });

    // 5. 研發中的新產品：到期後量產、小量或失敗
    if (st.pipe) {
      var pp = st.pipe;
      if (S.day >= pp.due) {
        st.pipe = null;
        if (pp.out === 'flop') {
          news(st, 'bad', st.name + ' 研發失利', st.name + '的新產品' + pp.name + '未通過客戶驗證，專案終止，公司將認列部分研發費用。', G.range(0.03, 0.08));
          st.q = clamp(st.q - 0.01, 0.05, 0.95);
        } else {
          var ok = pp.out === 'success';
          list.push({ name: pp.name, use: pp.use, share: 3, ph: 'ramp', since: S.day, tgt: ok ? G.range(18, 38) : G.range(6, 12), main: false });
          normalize(list);
          if (ok) {
            news(st, 'good', st.name + ' 新產品量產', st.name + '的新產品' + pp.name + '開始量產出貨，初期占營收比重不高，市場預期明年起逐步放大。', G.range(0.03, 0.07));
            st.q = clamp(st.q + 0.012, 0.05, 0.95);
          } else {
            news(st, 'neutral', st.name + ' 新產品小量出貨', st.name + '的新產品' + pp.name + '開始小量出貨，客戶導入速度比預期慢，貢獻有限。', G.range(0.0, 0.012));
          }
        }
      }
    } else if (list.length < 4) {
      // 6. 開始研發：題材越熱、體質越好越常推新產品
      var rate = 0.0048 * (0.6 + st.q * 0.9) * (1 + clamp((heat - 55) / 60, 0, 0.6));
      if (G.chance(rate)) {
        var cand = pickNew(st, list);
        if (cand) {
          var ps = clamp(0.15 + st.q * 0.55, 0.1, 0.75), r = G.range(0, 1), out = r < ps ? 'success' : r < ps + 0.3 ? 'lukewarm' : 'flop';
          var months = G.int(3, 7);
          st.pipe = { name: cand[0], use: cand[1], due: S.day + months * 30, out: out, pub: G.chance(0.55) };
          if (st.pipe.pub) news(st, 'good', st.name + ' 研發新產品', st.name + '宣布投入開發' + cand[0] + '，預計約' + months + '個月後開始量產。', G.range(0.005, 0.018));
        }
      }
    }
  };

  // 實地研究時，順便探聽研發中的新產品；探到的結果有誤差，不保證準
  G.pipeClue = function (st, sharp) {
    var pp = st.pipe;
    if (!pp) return '';
    var truth = pp.out === 'success' ? 0.8 : pp.out === 'lukewarm' ? 0.5 : 0.2;
    var seen = truth + G.gauss() * (sharp ? 0.2 : 0.28);
    var lines = seen > 0.65 ? ['試產進度順利，客戶回饋偏正面', '送樣後客戶追加了評估數量'] : seen < 0.38 ? ['良率與客戶回饋都不理想，圈內不太看好', '驗證進度落後，團隊內部對時程沒信心'] : ['進度有些延宕，結果還看不出來', '客戶還在評估，態度中性'];
    pp.seen = true;
    return '供應鏈傳出：' + st.name + '正在開發' + pp.name + '，' + G.pick(lines) + '。';
  };
})(typeof window !== 'undefined' ? (window.G = window.G || {}) : (globalThis.G = globalThis.G || {}));
