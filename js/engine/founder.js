// 自己創業：你是創辦人兼執行長。選產業與產品概念、投入創業資金、每週分配精力做產品、跑業務、招募、募資。
// 公司走同一套引擎（被併購、上市、倒閉都一樣），差別只在體質（q）由你的投入決定。
(function (G) {
  var clamp = G.clamp;
  var ok = function (m) { return { ok: true, msg: m }; };
  var bad = function (m) { return { ok: false, msg: m }; };

  G.SEEDS = [3000000, 8000000, 15000000, 30000000];           // 台幣
  var MIN_CASH_LEFT = 2000000 / G.FX;                          // 創業後至少留 200 萬生活與投資
  var LOAD = 4;                                                // 當創辦人，每週少 4 點精力
  var NAME_A = ['宏', '聯', '昇', '鼎', '禾', '毅', '嘉', '泓', '凱', '睿', '崇', '耀', '穎', '曜', '宇', '奕', '承', '博', '拓', '恆'];
  var NAME_B = { ai: ['智能', '算力', '語境'], chip: ['微電', '晶芯', '半導體'], bio: ['生醫', '基因', '康健'], ecom: ['商貿', '數位', '零售'], fintech: ['金融科技', '支付', '資本'],
    energy: ['能源', '電能', '綠能'], robot: ['機器人', '自動化', '智動'], space: ['航太', '星際', '軌道'], game: ['互動', '遊戲', '娛樂'], food: ['食品', '農創', '鮮食'],
    security: ['資安', '防禦', '盾牌'], mobility: ['移動', '車聯', '動力'] };

  G.ownCompany = function () { return G.listCompanies().filter(function (c) { return c.own && c.status === 'alive'; })[0] || null; };
  G.founderLoad = function () { return G.ownCompany() ? LOAD : 0; };
  G.ownedBefore = function () { return G.listCompanies().filter(function (c) { return c.own; }); };

  G.ownNames = function (ind) {
    var out = [], b = NAME_B[ind] || ['科技'], tries = 0;
    while (out.length < 4 && tries++ < 30) {
      var n = G.pick(NAME_A) + G.pick(NAME_A) + G.pick(b);
      if (out.indexOf(n) < 0) out.push(n);
    }
    return out;
  };
  var clean = function (s) { return String(s || '').replace(/[<>&"'`\\\/]/g, '').trim().slice(0, 14); };

  G.canFound = function () {
    var S = G.S;
    if (G.ownCompany()) return '你已經有一家自己的公司在營運。';
    if (G.inHospital()) return '住院中。';
    if (S.cash < G.SEEDS[0] / G.FX + MIN_CASH_LEFT) return '現金不夠：創業資金最少 ' + G.twd(G.SEEDS[0]) + '，還要留 ' + G.twd(MIN_CASH_LEFT * G.FX) + '周轉。';
    var pend = G.listCompanies().filter(function (c) { return c.own && c.earnout; })[0];
    if (pend) return '你還在「' + pend.name + '」的留任期內（尾款 ' + G.dateText(pend.earnout.due) + ' 結算），結算後才能再創業。';
    return '';
  };
  G.seedOptions = function () {
    var S = G.S;
    return G.SEEDS.map(function (t) { var v = t / G.FX; return { twd: t, v: v, ok: v + MIN_CASH_LEFT <= S.cash }; });
  };

  G.found = function (conceptId, name, seedTwd) {
    var S = G.S, k = (G.CONCEPTS || []).filter(function (x) { return x.id === conceptId; })[0];
    if (!k) return bad('沒有這個產品概念。');
    var why = G.canFound();
    if (why) return bad(why);
    var clash = G.portfolio().filter(function (x) {
      return x.status === 'alive' && x.mine.shares > 0 && !x.own && G.makesOf(x).some(function (m) { return k.makes.indexOf(m) >= 0; });
    })[0];
    if (clash) return bad('你持有的「' + clash.name + '」跟這個產品概念直接競爭，創業會有利益衝突。要先把它的持股賣掉，或選別的概念。');
    var seed = Number(seedTwd) / G.FX;
    if (G.SEEDS.indexOf(Number(seedTwd)) < 0) return bad('請選一個創業資金。');
    if (seed + MIN_CASH_LEFT > S.cash) return bad('現金不夠，要留一點周轉金。');
    name = clean(name);
    if (name.length < 2) name = G.ownNames(k.ind)[0];
    S.ownN = (S.ownN || 0) + 1;
    var ch = G.CHARS[S.char] || {}, id = 'own' + S.ownN;
    var heat = S.world.heat[k.ind] || 50;
    var val = Math.round(seed / 0.85);
    var c = {
      id: id, ind: k.ind, name: name, pitch: k.pitch, story: k.use + '（你自己創辦的公司。）', founder: '你', bg: '創辦人兼執行長', status: 'alive', own: true, concept: k.id,
      product: { name: k.name, use: k.use, makes: k.makes.slice(), needs: k.needs.map(function (n) { return { cap: n.cap, why: n.why }; }) },
      stage: 0, born: S.day, q: 0.45, integ: 1, eff: clamp(0.35 + (k.start === 1 ? 0.1 : 0), 0.05, 0.9), hype: 0, val: val, mark: val, cash: seed,
      burn: Math.round(seed / G.range(13, 17) * (1.15 + k.start * 0.1)), raise: seed, traction: 1, lastTraction: 1, lastRoundDay: S.day, rivals: {}, notes: [], ops: [], updates: [],
      filled: [], dev: {}, fa: {}, acts: [], hired: 0,
      mine: { invested: seed, shares: 0.85, returned: 0, advised: -999, intro: -999, since: S.day, entryVal: val, board: true, added: S.day - 200 }
    };
    c.mine.lockUntil = 0;
    S.companies[id] = c;
    S.order.push(id);
    S.cash -= seed;
    S.stats.invested += seed;
    S.stats.founded = (S.stats.founded || 0) + 1;
    G.recordOps(c);
    var text = '你創辦了「' + name + '」，產品是「' + k.name + '」。投入 ' + G.money(seed) + '，持股 85%。從現在起每週有 ' + LOAD + ' 點精力要留給公司；產品還缺兩項關鍵能力，先把它補起來。';
    G.pushUpdate(c, '公司成立', text);
    G.log({ type: 'company', cid: id, title: '你創辦了 ' + name, body: text, major: true });
    return ok(text);
  };

  // ---------- 每週投入 ----------
  var ACTS = {
    build: { name: '開發產品', icon: '💻', energy: 3, cost: 6000, wait: 7, desc: '把缺口補起來：產品做出來，生意才有底氣。' },
    sell: { name: '開發客戶', icon: '📞', energy: 3, cost: 3000, wait: 7, desc: '親自跑客戶、談合作，直接增加業務量。' },
    hire: { name: '招募團隊', icon: '👥', energy: 2, cost: 5000, wait: 21, desc: '請人進來：效率提高，每月支出多約 6%。' },
    raise: { name: '找投資人募資', icon: '🎯', energy: 4, cost: 8000, wait: 45, desc: '主動募下一輪：業務有成長才有機會，但會稀釋你的持股。' }
  };
  G.OWN_ACTS = ACTS;
  G.ownWait = function (c, key) {
    var last = c.fa && c.fa[key];
    return last == null ? 0 : Math.max(0, ACTS[key].wait - (G.S.day - last));
  };
  G.effortOf = function (c) {
    var d = G.S.day;
    c.acts = (c.acts || []).filter(function (x) { return d - x < 30; });
    return clamp(c.acts.length / 5, 0, 1);
  };
  G.productDone = function (c) {
    var parts = G.partsOf(c), sum = 0;
    parts.forEach(function (p) { sum += p.done ? 1 : (c.dev && c.dev[p.cap]) || 0; });
    var frac = parts.length ? sum / parts.length : 0;
    var base = (c.gen || 1) > 1 ? 0.75 : 0;          // 上一代已經做完，下一代只是在它上面加碼
    return base + (1 - base) * frac;
  };
  function qOwn(c) {
    var ch = G.S.char, bonus = ch === 'engineer' ? 0.06 : ch === 'banker' ? 0.04 : 0.03;
    return clamp(0.34 + 0.2 * G.productDone(c) + 0.17 * G.effortOf(c) + bonus + (c.eff - 0.4) * 0.2, 0.1, 0.92);
  }

  G.ownAct = function (cid, key) {
    var S = G.S, c = G.company(cid), a = ACTS[key];
    if (!c || !c.own || c.status !== 'alive') return bad('現在沒辦法。');
    if (!a) return bad('沒有這個動作。');
    if (G.inHospital()) return bad('住院中。');
    var w = G.ownWait(c, key);
    if (w) return bad(w + ' 天後才能再做。');
    if (S.energy < a.energy) return bad('這週精力不夠。');
    if (S.cash < a.cost) return bad('現金不夠。');
    var text;
    if (key === 'build') {
      var gap = G.gapsOf(c)[0];
      if (!gap) return bad('這一代產品需要的能力都補齊了。' + (G.genPending(c) != null ? '大約 ' + G.genPending(c) + ' 天後會啟動下一代規劃。' : '接下來專心賣。'));
      if (c.merge) { /* 整合中也可以同時開發，進度分開算 */ }
    }
    if (key === 'hire' && G.runway(c) < 6) return bad('公司現金撐不到 6 個月，現在擴編太危險。');
    S.energy -= a.energy;
    S.cash -= a.cost;
    c.cash += 0;
    c.fa[key] = S.day;
    (c.acts || (c.acts = [])).push(S.day);
    S.stats.helps++;
    var f = G.aidUse(c);
    if (key === 'build') {
      var cap = G.gapsOf(c)[0].cap, step = G.range(0.22, 0.38) * (0.7 + c.eff * 0.6) * (0.5 + f * 0.5) * G.genSlow(c);
      c.dev[cap] = (c.dev[cap] || 0) + step;
      if (c.dev[cap] >= 1) {
        c.dev[cap] = 1;
        c.filled.push({ cap: cap, how: 'build', name: '自行研發', day: S.day });
        var before = G.markVal(c), syn = 0.16 * G.range(0.8, 1.2);
        c.traction *= 1 + syn;
        c.mark = Math.round(before * (1 + syn * 0.55));
        text = '你把「' + G.capName(cap) + '」做出來了！產品完整度提高，業務量約 +' + (syn * 100).toFixed(0) + '%。';
        G.pushUpdate(c, '產品突破', text);
        G.log({ type: 'company', cid: c.id, title: c.name + ' 產品突破', body: text, major: true });
      } else text = '你帶著團隊埋頭開發「' + G.capName(cap) + '」，進度約 ' + Math.round(c.dev[cap] * 100) + '%。';
    } else if (key === 'sell') {
      var g = G.range(0.03, 0.055) * f * (0.7 + c.q * 0.6);
      c.traction *= 1 + g;
      text = '你親自拜訪了一輪客戶，業務量約 +' + (g * 100).toFixed(1) + '%。';
    } else if (key === 'hire') {
      var n = G.int(2, 4);
      c.hired += n;
      c.eff = clamp(c.eff + 0.06 * f, 0.05, 0.9);
      c.burn = Math.round(c.burn * 1.06);
      text = '公司新進 ' + n + ' 位同事，效率提高，每月支出增加約 6%。';
    } else {
      var p = 0.1 + 0.25 * G.effortOf(c);
      var did = G.raiseRound(c, p);
      text = did ? '募資成功了！詳情見公司動態。' : '投資人這次沒有表態，說之後再追蹤。成長越明顯，機會越大。';
    }
    c.q = qOwn(c);
    G.recordOps(c);
    G.pushUpdate(c, ACTS[key].name, text);
    return ok(text);
  };

  G.founderMonth = function () {
    G.listCompanies().forEach(function (c) {
      if (!c.own || c.status !== 'alive') return;
      c.q = qOwn(c);
      (c.fa || (c.fa = {}));
    });
  };

  // 創辦人遇到的麻煩：直接結算，不跳決策
  var TROUBLES = [
    ['重要客戶流失', '最大的客戶改用競爭對手的方案，下個月起訂單少了一截。', 0.09, 0],
    ['工程師離職', '一位核心工程師被高薪挖走，交接期間進度明顯落後。', 0.05, 0.05],
    ['競爭對手降價', '同業用低價搶客戶，你們被迫跟進，毛利縮水。', 0.06, 0],
    ['服務中斷', '雲端服務中斷半天，客戶客訴不斷，你連夜處理。', 0.04, 0],
    ['供應商漲價', '主要供應商通知下季漲價，成本結構受到壓力。', 0.03, 0],
    ['律師函', '一家公司寄來律師函，主張你們的功能侵權，法務費用先花了一筆。', 0.03, 0]
  ];
  G.ownTrouble = function (c) {
    var S = G.S, t = G.pick(TROUBLES), before = G.markVal(c);
    c.traction = Math.max(0.15, c.traction * Math.exp(-t[2]));
    if (t[3]) c.eff = clamp(c.eff - t[3], 0.05, 0.9);
    if (t[0] === '供應商漲價') c.burn = Math.round(c.burn * 1.04);
    if (t[0] === '律師函') c.cash -= Math.round(c.burn * 0.4);
    c.mark = Math.round(before * Math.exp(-t[2] * 0.7));
    var text = t[1] + '業務量約 -' + ((1 - Math.exp(-t[2])) * 100).toFixed(0) + '%。';
    G.pushUpdate(c, t[0], text);
    G.log({ type: 'company', cid: c.id, title: c.name + '：' + t[0], body: text, stop: true });
  };

  // 利益衝突：你自己的公司在做的事，不能再投直接的競爭對手
  G.conflictOf = function (target) {
    var mine = G.ownCompany();
    if (!mine || !target || target.own) return '';
    var m = G.makesOf(mine), t = G.makesOf(target);
    var hit = m.filter(function (k) { return t.indexOf(k) >= 0; })[0];
    if (hit) return '「' + target.name + '」跟你自己的公司都在做「' + G.capName(hit) + '」，直接競爭，投資會有利益衝突。';
    return '';
  };
})(typeof window !== 'undefined' ? (window.G = window.G || {}) : (globalThis.G = globalThis.G || {}));
