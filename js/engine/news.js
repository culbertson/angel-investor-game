// 新聞內文與個股新聞
// 新聞全文在 js/data/detail_*.js；個股新聞範本在 js/data/company_news.js
(function (G) {
  var clamp = G.clamp;
  var KEEP = 12;

  function dayOf(y, m, d) { return Math.round((Date.UTC(y, m - 1, d) - Date.UTC(2027, 0, 1)) / 86400000); }
  function fillCo(t, st) {
    return String(t).replace(/\{c\}/g, st.name).replace(/\{s\}/g, (G.SECTORS[st.sector] || {}).name || '本業');
  }
  function sgn(v, n) { return (v > 0 ? '+' : '') + v.toFixed(n == null ? 1 : n) + '%'; }
  function yi(million) { return (million / 100).toFixed(Math.abs(million) >= 1000 ? 1 : 2) + ' 億元'; }

  // ---------- 個股新聞紀錄 ----------
  // item：{d: 日期, i: 範本編號} 或 {d, tone, title, body}
  G.pushStockNews = function (st, item) {
    var list = st.news || (st.news = []);
    list.push(item);
    list.sort(function (a, b) { return a.d - b.d; });
    if (list.length > KEEP) list.shift();
    return item;
  };

  var pools = null;
  G.pickCompanyNews = function (tone) {
    if (!pools) {
      pools = { good: [], bad: [], neutral: [] };
      (G.CNEWS || []).forEach(function (n, i) { if (pools[n.tone]) pools[n.tone].push(i); });
    }
    var list = pools[tone];
    return list.length ? list[G.int(0, list.length - 1)] : null;
  };

  // 開局前一年的消息：挑漲跌大的日子配上利多或利空
  G.seedNews = function (st) {
    st.news = [];
    var d = st.d, last = st.tn, moves = [];
    for (var i = 1; i < d.length; i++) moves.push({ n: last - (d.length - 1 - i), r: d[i] / d[i - 1] - 1 });
    if (!moves.length) return;
    moves.sort(function (a, b) { return Math.abs(b.r) - Math.abs(a.r); });
    var used = {};
    var add = function (n, tone) {
      var t = G.pickCompanyNews(tone);
      if (t == null || used[n]) return;
      used[n] = true;
      G.pushStockNews(st, { d: G.tradeDay(n), i: t });
    };
    moves.slice(0, 4).forEach(function (m) { add(m.n, m.r > 0 ? 'good' : 'bad'); });
    for (var k = 0; k < 3; k++) add(moves[G.int(0, moves.length - 1)].n, 'neutral');
  };

  // 個股新聞（含營收、財報、股利公告），新的在前
  G.stockNewsList = function (st) {
    var S = G.S, out = [], f = st.fin;
    (st.news || []).forEach(function (n) {
      var tpl = n.i != null && (G.CNEWS || [])[n.i];
      if (tpl) out.push({ day: n.d, tone: tpl.tone, title: fillCo(tpl.title, st), body: fillCo(tpl.body, st), detail: tpl.detail.map(function (p) { return fillCo(p, st); }) });
      else if (n.title) out.push({ day: n.d, tone: n.tone, title: n.title, body: n.body, detail: background(st) });
    });
    if (f) {
      var nRev = f.rev.length;
      for (var j = 0; j < 6 && j < nRev; j++) {
        var idx = nRev - 1 - j, m = f.rm - j, y = Math.floor(m / 12), mo = m % 12 + 1;
        var day = dayOf(mo === 12 ? y + 1 : y, mo === 12 ? 1 : mo + 1, 10);
        if (day > S.day) continue;
        var rev = f.rev[idx];
        var mom = idx >= 1 ? (rev / f.rev[idx - 1] - 1) * 100 : 0;
        var yoy = idx >= 12 ? (rev / f.rev[idx - 12] - 1) * 100 : 0;
        var cum = 0, cumPrev = 0;
        for (var k = 0; k < mo; k++) {
          if (idx - k >= 0) cum += f.rev[idx - k];
          if (idx - k - 12 >= 0) cumPrev += f.rev[idx - k - 12];
        }
        var trend = [0, 1, 2].map(function (x) { return idx - x >= 12 ? f.rev[idx - x] > f.rev[idx - x - 12] : null; });
        var streak = trend.every(function (t) { return t === true; }) ? '已連續三個月年增。' : trend.every(function (t) { return t === false; }) ? '已連續三個月年減。' : '近三個月年增率有增有減。';
        var why = G.exposure(st).filter(function (e) { return e[1] >= 0.2; }).map(function (e) { return { name: G.THEMES[e[0]].name, heat: S.market.themes[e[0]] }; });
        var up = why.filter(function (w) { return w.heat >= 60; })[0], down = why.filter(function (w) { return w.heat <= 42; })[0];
        var reason = yoy > 8 && up ? '公司表示，主要受惠「' + up.name + '」需求增加，出貨量提升。' :
          yoy < -8 && down ? '公司表示，主要受「' + down.name + '」需求降溫影響，客戶拉貨放緩。' : '';
        out.push({
          day: day, tone: yoy > 8 ? 'good' : yoy < -8 ? 'bad' : 'neutral', kind: '營收公告',
          title: st.name + ' ' + mo + ' 月營收 ' + yi(rev) + '，年增 ' + sgn(yoy),
          body: '公司公布 ' + y + ' 年 ' + mo + ' 月合併營收。',
          detail: [
            st.name + '公布 ' + y + ' 年 ' + mo + ' 月合併營收 ' + yi(rev) + '，較上月' + (mom >= 0 ? '增加 ' : '減少 ') + Math.abs(mom).toFixed(1) +
            '%，較去年同期' + (yoy >= 0 ? '增加 ' : '減少 ') + Math.abs(yoy).toFixed(1) + '%。' +
            (cumPrev ? '今年累計營收 ' + yi(cum) + '，年' + (cum >= cumPrev ? '增 ' : '減 ') + Math.abs((cum / cumPrev - 1) * 100).toFixed(1) + '%。' : ''),
            reason + streak + '單月數字容易受出貨時點與淡旺季影響，建議搭配累計營收與毛利率一起觀察。'
          ]
        });
      }
      var nq = f.qs.length;
      for (var q = 0; q < 4 && q < nq; q++) {
        var qi = nq - 1 - q, row = f.qs[qi], qn = f.qn - q, qy = Math.floor(qn / 4), qq = qn % 4 + 1;
        var pub = qq === 1 ? dayOf(qy, 5, 15) : qq === 2 ? dayOf(qy, 8, 14) : qq === 3 ? dayOf(qy, 11, 14) : dayOf(qy + 1, 3, 31);
        if (pub > S.day) continue;
        var prev = f.qs[qi - 1], year = f.qs[qi - 4];
        var shady = row[5] < row[0] * row[3] / 100 * 0.5;
        out.push({
          day: pub, tone: year ? (row[4] > year[4] * 1.1 ? 'good' : row[4] < year[4] * 0.9 ? 'bad' : 'neutral') : 'neutral', kind: '財報公告',
          title: st.name + ' ' + qy + ' 年第 ' + qq + ' 季 EPS ' + row[4].toFixed(2) + ' 元',
          body: '董事會通過第 ' + qq + ' 季合併財務報告。',
          detail: [
            '單季營收 ' + yi(row[0]) + '，毛利率 ' + row[1].toFixed(1) + '%、營益率 ' + row[2].toFixed(1) + '%、淨利率 ' + row[3].toFixed(1) + '%，每股盈餘 ' + row[4].toFixed(2) + ' 元。' +
            (prev ? '毛利率較上季' + (row[1] >= prev[1] ? '增加 ' : '減少 ') + Math.abs(row[1] - prev[1]).toFixed(1) + ' 個百分點。' : '') +
            (year ? '每股盈餘去年同期為 ' + year[4].toFixed(2) + ' 元。' : ''),
            '本季營業現金流量 ' + yi(row[5]) + '，應收帳款週轉天數 ' + row[6] + ' 天。' +
            (shady ? '現金流入明顯低於帳面獲利，收款狀況值得追蹤。' : '市場將關注公司對下一季接單與毛利率的看法。')
          ]
        });
      }
      var now = G.date(S.day);
      G.dividendHistory(st).slice(0, 2).forEach(function (r) {
        var day = dayOf(r[0] + 1, 6, 20);
        if (day > S.day || !(r[1] > 0) || r[0] >= now.y) return;
        out.push({
          day: day, tone: 'neutral', kind: '股利公告', title: st.name + ' 董事會決議配發現金股利 ' + r[1].toFixed(2) + ' 元',
          body: r[0] + ' 年度盈餘分配案。',
          detail: [st.name + '董事會決議通過 ' + r[0] + ' 年度盈餘分配，每股配發現金股利 ' + r[1].toFixed(2) + ' 元，該年度每股盈餘 ' + r[3].toFixed(2) + ' 元。',
            '配發率約 ' + (r[3] > 0 ? Math.round(r[1] / r[3] * 100) : 0) + '%。股利政策是否穩定，可參考「股利」分頁的歷年紀錄。']
        });
      });
    }
    return out.sort(function (a, b) { return b.day - a.day; });
  };

  function background(st) {
    var f = G.fundamentals(st);
    return [st.desc,
      (f ? '公司最新月營收年增率 ' + sgn(f.yoy) + '，毛利率 ' + f.gm.toFixed(1) + '%。' : '') + '實際影響仍需觀察後續營收與財報。'];
  }

  // ---------- 動態消息的全文 ----------
  var byTitle = null;
  function newsOf(item) {
    if (item.nid) return (G.NEWS || []).filter(function (n) { return n.id === item.nid; })[0];
    if (!byTitle) {
      byTitle = {};
      (G.NEWS || []).forEach(function (n) { byTitle[n.title] = n; });
    }
    return byTitle[item.title];
  }

  var LABEL = { rate: '利率', economy: '景氣', liquidity: '市場資金', regulation: '監管壓力', geo: '地緣風險', stocks: '大盤', housing: '房價' };

  function impacts(fx) {
    var out = [];
    Object.keys(fx || {}).forEach(function (k) {
      var v = fx[k];
      if (!v) return;
      var label = LABEL[k];
      if (!label && k.indexOf('theme.') === 0) label = ((G.THEMES[k.slice(6)] || {}).name || '') + '題材';
      if (!label && k.indexOf('heat.') === 0) label = (G.INDUSTRIES[k.slice(5)] || '') + '新創熱度';
      if (label) out.push({ label: label, up: v > 0 });
    });
    return out;
  }

  // 受影響題材裡的代表股：持股與自選優先，其次市值大的
  function related(fx) {
    var themes = {};
    Object.keys(fx || {}).forEach(function (k) { if (k.indexOf('theme.') === 0) themes[k.slice(6)] = fx[k] > 0 ? 1 : -1; });
    if (!Object.keys(themes).length) return [];
    var S = G.S;
    // 本業或正在轉型的公司；還沒有人以它為本業時，列出所屬產業可能切入的公司
    var list = G.listStocks().filter(function (s) { return !s.delisted && (themes[s.theme] || (s.pivot && themes[s.pivot.to])); });
    if (!list.length) list = G.listStocks().filter(function (s) {
      return !s.delisted && ((G.SECTORS[s.sector] || {}).paths || []).some(function (p) { return themes[p]; });
    });
    var score = function (s) { return (S.holdings[s.id] ? 1e12 : 0) + (s.watch ? 1e11 : 0) + s.price * ((s.fin && s.fin.shares) || 0); };
    return list.sort(function (a, b) { return score(b) - score(a); }).slice(0, 6).map(function (s) { return s.id; });
  }

  G.articleFor = function (item) {
    var art = { title: item.title, lead: item.body, paras: [], impacts: [], stocks: [], note: '' };
    if (item.type === 'news') {
      var n = newsOf(item);
      var alt = item.nv && n && ((G.NEWS_VARIANTS || {})[n.id] || [])[item.nv - 1];
      var detail = alt ? alt.detail : n && G.DETAIL && G.DETAIL[n.id];
      var rival = item.rival || (n && String(n.title + n.body).indexOf('{rival}') >= 0 ? (G.RIVALS.filter(function (r) { return String(item.title + item.body).indexOf(r.name) >= 0; })[0] || {}).name : '');
      if (detail) art.paras = detail.map(function (p) { return p.replace(/\{rival\}/g, rival || '一位投資人'); });
      var fx = item.fx || (n && n.fx);
      art.impacts = impacts(fx);
      art.stocks = related(fx);
    }
    var m = !art.paras.length && !item.sid && /^「(.+)」成為市場新寵$/.exec(item.title);
    if (m) {
      var key = item.theme || Object.keys(G.THEMES).filter(function (k) { return G.THEMES[k].name === m[1]; })[0];
      var list = G.listStocks().filter(function (s) { return !s.delisted && s.theme === key; });
      art.paras = [
        '「' + m[1] + '」相關族群近期成為資金焦點，成交量明顯放大。' + (list.length
          ? '目前市場上以此為本業的上市公司共有 ' + list.length + ' 家，多家券商同步調高獲利預估與目標價。'
          : '目前還沒有上市公司以此為本業，受惠者多是準備從既有產業跨入的業者，營收貢獻仍待觀察。'),
        '題材熱度升高時，同族群股價容易齊漲，但各公司實際受惠程度差異很大。建議逐一檢視月營收年增率、毛利率與本益比，留意只有題材、沒有營收支撐的公司。熱度退去時，估值也可能快速回落。'
      ];
      art.impacts = [{ label: m[1] + '題材', up: true }];
      var fx = {};
      fx['theme.' + key] = 1;
      art.stocks = related(fx);
    }
    var st = item.sid && G.S.market.stocks[item.sid];
    if (st) {
      if (item.sn != null && (G.CNEWS || [])[item.sn]) art.paras = G.CNEWS[item.sn].detail.map(function (p) { return fillCo(p, st); });
      else if (!art.paras.length) art.paras = background(st);
      art.stocks = [st.id];
    }
    var c = item.cid && G.S.companies[item.cid];
    if (c && !st && !art.paras.length && item.type !== 'msg') art.paras = [c.pitch + '。', c.story];
    if (item.rumor) art.note = '本則消息尚未獲得當事方證實。';
    return art;
  };
})(typeof window !== 'undefined' ? (window.G = window.G || {}) : (globalThis.G = globalThis.G || {}));
