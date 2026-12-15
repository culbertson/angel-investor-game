// 核心：亂數、世界指標、新聞、時間推進
(function (G) {
  var END_DAY = 3652; // 2027-01-01 起到 2036-12-31
  G.END_DAY = END_DAY;

  var clamp = G.clamp = function (x, a, b) { return x < a ? a : x > b ? b : x; };

  // 可存檔的亂數（mulberry32），狀態放在 S.rng
  G.rand = function () {
    var S = G.S;
    var t = (S.rng = (S.rng + 0x6D2B79F5) | 0);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  G.range = function (a, b) { return a + G.rand() * (b - a); };
  G.int = function (a, b) { return Math.floor(G.range(a, b + 1)); };
  G.chance = function (p) { return G.rand() < p; };
  G.pick = function (arr) { return arr[Math.floor(G.rand() * arr.length)]; };
  G.gauss = function () { return (G.rand() + G.rand() + G.rand() + G.rand() - 2) * 1.732; };

  G.date = function (day) {
    var d = new Date(Date.UTC(2027, 0, 1 + day));
    return { y: d.getUTCFullYear(), m: d.getUTCMonth() + 1, d: d.getUTCDate(), w: d.getUTCDay() };
  };
  G.dateText = function (day) { var d = G.date(day); return d.y + '/' + d.m + '/' + d.d; };

  // 畫面一律顯示台幣。引擎內部金額 × FX ＝ 台幣
  G.FX = 30;
  G.money = function (n) {
    var s = n < 0 ? '-' : '';
    n = Math.abs(n) * G.FX;
    if (n >= 1e8) return s + 'NT$' + (n / 1e8).toFixed(2) + ' 億';
    if (n >= 1e4) return s + 'NT$' + (n / 1e4).toFixed(n >= 1e6 ? 0 : 1) + ' 萬';
    return s + 'NT$' + Math.round(n);
  };
  // 已經是台幣的數字，完整顯示（薪水、帳單用）
  G.twd = function (n) {
    return (n < 0 ? '-' : '') + 'NT$' + String(Math.round(Math.abs(n))).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  };

  // 訊息列。stop=true 時，快轉會停下來
  G.log = function (item) {
    var S = G.S;
    item.day = S.day;
    item.n = ++S.seq;
    S.feed.push(item);
    if (S.feed.length > 400) S.feed.shift();
    if (item.stop) S.stopFlag = true;
    return item;
  };

  // 需要玩家決定的事
  G.ask = function (d) {
    var S = G.S;
    d.id = 'd' + (++S.seq);
    d.day = S.day;
    d.expires = d.expires || S.day + 14;
    S.decisions.push(d);
    S.stopFlag = true;
    return d;
  };

  function newWorld() {
    var heat = {};
    Object.keys(G.INDUSTRIES).forEach(function (k) { heat[k] = 50; });
    heat.ai = 75; heat.chip = 75;
    return { rate: 3.5, economy: 15, liquidity: 65, regulation: 30, geo: 35, stocks: 100, housing: 100, heat: heat };
  }

  function makePhases() {
    var list = [{ id: 'rush', start: 0 }];
    list.push({ id: G.pick(['burst', 'soft', 'mania']), start: G.int(430, 650) });
    list.push({ id: G.pick(['backlash', 'diffusion']), start: G.int(1180, 1420) });
    list.push({ id: G.pick(['longevity', 'fusion', 'orbit']), start: G.int(2220, 2550) });
    return list;
  }

  G.phase = function () {
    var S = G.S, id = 'rush';
    S.phases.forEach(function (p) { if (S.day >= p.start) id = p.id; });
    return id;
  };

  G.newGame = function (charId, seed) {
    var c = G.CHARS[charId] || G.CHARS.engineer;
    seed = seed == null ? Math.floor(Math.random() * 2147483647) : seed;
    var S = G.S = {
      v: 1, seed: seed, rng: seed, seq: 0, day: 0, char: charId,
      cash: c.cash, start: c.cash, energy: 20, marked: true, health: 80, reputation: c.reputation, network: c.network, shady: 0,
      deposit: 0, frozenUntil: 0, stockUnits: 0, stockCost: 0, props: [], loan: 0,
      world: newWorld(), phases: null, companies: {}, order: [], rivals: [], feed: [], decisions: [],
      pending: [], newsLast: {}, lifeLast: {}, nextDeal: 0, nextRoundup: 90, chipPressure: 0, fraudWave: 0,
      stats: { invested: 0, returned: 0, deals: 0, helps: 0, betrayals: 0, shadyActs: 0, exits: 0, ipos: 0, deaths: 0, missed: 0, followed: 0, bridges: 0 },
      history: [], over: null, stopFlag: false
    };
    S.phases = makePhases();
    G.initIncome();
    G.initCompanies();
    G.initMarket();
    G.initRivals();
    G.log({ type: 'msg', title: '歡迎入行', body: '今天是 2027 年 1 月 1 日。AI 熱潮正在升溫，你的戶頭有 ' + G.money(S.cash) + '。第一批募資提案已送到你手上。', major: true });
    G.spawnDeal(); G.spawnDeal(); G.spawnDeal();
    S.nextDeal = G.int(10, 18);
    S.stopFlag = false;
    snapshot();
    if (G.contacts) G.contacts();
    return S;
  };

  // ---------- 世界 ----------
  G.applyWorldFx = function (fx) {
    var w = G.S.world;
    if (!fx) return;
    Object.keys(fx).forEach(function (k) {
      var v = fx[k];
      if (k.indexOf('theme.') === 0) {
        G.themeFx(k.slice(6), v);
      } else if (k.indexOf('heat.') === 0) {
        var h = k.slice(5);
        if (h in w.heat) w.heat[h] = clamp(w.heat[h] + v, 0, 100);
      } else if (k === 'stocks' || k === 'housing') {
        w[k] = Math.max(20, w[k] * (1 + v));
      } else if (k === 'rate') w.rate = clamp(w.rate + v, 0, 10);
      else if (k === 'economy') w.economy = clamp(w.economy + v, -100, 100);
      else if (k in w) w[k] = clamp(w[k] + v, 0, 100);
    });
  };

  function driftWorld() {
    var S = G.S, w = S.world, t = G.PHASES[G.phase()];
    ['liquidity', 'economy', 'rate'].forEach(function (k) {
      var noise = k === 'rate' ? 0.08 : 2.5;
      w[k] += (t[k] - w[k]) * 0.07 + G.gauss() * noise;
    });
    w.regulation += ((t.regulation || 35) - w.regulation) * 0.05 + G.gauss();
    w.geo += (35 - w.geo) * 0.04 + G.gauss() * 2;
    w.rate = clamp(w.rate, 0, 10);
    w.economy = clamp(w.economy, -100, 100);
    ['liquidity', 'regulation', 'geo'].forEach(function (k) { w[k] = clamp(w[k], 0, 100); });
    Object.keys(w.heat).forEach(function (k) {
      var target = t.heat[k] != null ? t.heat[k] : 48;
      w.heat[k] = clamp(w.heat[k] + (target - w.heat[k]) * 0.07 + G.gauss() * 2.5, 0, 100);
    });
    w.housing = Math.max(30, w.housing * (1 + 0.0028 - (w.rate - 3.5) * 0.0012 + G.gauss() * 0.007));
    if (S.chipPressure > 0) S.chipPressure--;
    if (S.fraudWave > 0) S.fraudWave--;
  }

  // ---------- 新聞 ----------
  var newsIndex = null;
  function news(id) {
    if (!newsIndex) {
      newsIndex = {};
      (G.NEWS || []).forEach(function (n) { newsIndex[n.id] = n; });
    }
    return newsIndex[id];
  }

  function whenOk(when) {
    if (!when) return true;
    var w = G.S.world;
    return Object.keys(when).every(function (k) {
      var r = when[k];
      if (!Array.isArray(r)) return true;
      var v = k.indexOf('heat.') === 0 ? w.heat[k.slice(5)] : k.indexOf('theme.') === 0 ? G.S.market.themes[k.slice(6)] : w[k];
      return v == null || (v >= r[0] && v <= r[1]);
    });
  }

  // 升降息一陣子只會有一次決議，免得幾天內互相打架
  var RATE_GAP = 42;
  function rateNews(n) { return !!(n.fx && n.fx.rate) || (n.cat === 'finance' && /升息|降息|利率決議|維持利率/.test(n.title || '')); }
  function rateBlocked(n) { return rateNews(n) && G.S.rateDay != null && G.S.day - G.S.rateDay < RATE_GAP; }

  function eligible(n, phase) {
    var S = G.S;
    if (n.chainOnly) return false;
    if (rateBlocked(n)) return false;
    if (n.phases && n.phases.indexOf(phase) < 0) return false;
    var last = S.newsLast[n.id];
    if (last != null && (n.once || S.day - last < (n.cooldown || 240))) return false;
    if (n.minDay && S.day < n.minDay) return false;
    if (n.maxDay && S.day > n.maxDay) return false;
    return whenOk(n.when);
  }

  function weighted(list, weightOf) {
    var total = 0, i;
    for (i = 0; i < list.length; i++) total += weightOf(list[i]);
    var r = G.rand() * total;
    for (i = 0; i < list.length; i++) { r -= weightOf(list[i]); if (r <= 0) return list[i]; }
    return list[list.length - 1];
  }

  G.fireNews = function (n) {
    var S = G.S;
    if (rateBlocked(n)) return;
    if (rateNews(n)) S.rateDay = S.day;
    S.newsLast[n.id] = S.day;
    var rival = G.pick(G.RIVALS).name;
    // 同一類消息第二次以後換個寫法（標題、內文、全文都不同）
    var alts = (G.NEWS_VARIANTS || {})[n.id], counts = S.newsCount || (S.newsCount = {});
    var times = counts[n.id] || 0, nv = alts && alts.length ? times % (alts.length + 1) : 0;
    counts[n.id] = times + 1;
    var src = nv ? alts[nv - 1] : n;
    var body = String(src.body || '').replace(/\{rival\}/g, rival);
    var title = String(src.title || '').replace(/\{rival\}/g, rival);
    var major = !!(n.major || n.shock);
    G.applyWorldFx(n.fx);
    var reaction = G.newsImpact ? G.newsImpact(n) : '';
    G.log({ type: 'news', cat: n.cat, nid: n.id, nv: nv, rival: rival, title: title, body: body + reaction, major: major, rumor: !!n.rumor, stop: !!n.shock, fx: n.fx || null });
    if (n.shock) G.applyShock(n.shock);
    (n.next || []).forEach(function (step) {
      var r = G.rand(), acc = 0, opts = step.options || [];
      for (var i = 0; i < opts.length; i++) {
        acc += opts[i].p;
        if (r < acc) {
          var d = step.delay || [3, 20];
          S.pending.push({ day: S.day + Math.max(1, G.int(d[0], d[1])), id: opts[i].id });
          break;
        }
      }
    });
  };

  // 進入新階段時，發那一階段的開場大事件
  var OPEN = { rush: 'era_rush_open', burst: 'era_burst_open', soft: 'era_soft_open', mania: 'era_mania_open', backlash: 'era_back_open', diffusion: 'era_diff_open', longevity: 'era_long_open', fusion: 'era_fus_open', orbit: 'era_orb_open' };
  function phaseTick() {
    var S = G.S, id = G.phase();
    if (S.phaseSeen === id || S.day < 3) return;
    S.phaseSeen = id;
    var n = news(OPEN[id]);
    if (n && S.newsLast[n.id] == null) G.fireNews(n);
  }

  function newsTick() {
    var S = G.S;
    var due = S.pending.filter(function (p) { return p.day <= S.day; });
    S.pending = S.pending.filter(function (p) { return p.day > S.day; });
    due.forEach(function (p) { var n = news(p.id); if (n) G.fireNews(n); });
    if (!G.chance(0.42)) return;
    var phase = G.phase();
    var pool = (G.NEWS || []).filter(function (n) { return eligible(n, phase); });
    if (!pool.length) return;
    G.fireNews(weighted(pool, function (n) { return (n.weight || 3) * (n.phases && n.phases.length < 4 ? 2.5 : 1); }));
  }

  // ---------- 生活事件 ----------
  function lifeTick() {
    var S = G.S;
    if (S.day < 10 || !G.chance(0.03)) return;
    if (S.decisions.some(function (d) { return d.type === 'life'; })) return;
    var pool = (G.LIFE || []).filter(function (e) {
      var w = e.when || {}, last = S.lifeLast[e.id];
      if (last != null && (e.once || S.day - last < (e.cooldown || 360))) return false;
      if (w.minDay && S.day < w.minDay) return false;
      if (w.minCash && S.cash < w.minCash) return false;
      if (w.minShady && S.shady < w.minShady) return false;
      return true;
    });
    if (!pool.length) return;
    var e = weighted(pool, function (x) { return (x.weight || 3) * (x.when && x.when.minShady ? 3 : 1); });
    S.lifeLast[e.id] = S.day;
    G.ask({ type: 'life', ref: e.id, title: e.title, body: e.body, options: e.choices.map(choiceLabel),
      costs: e.choices.map(function (c) { var v = (c.fx || {}).cash; return v < 0 ? -v : 0; }),
      energy: e.choices.map(function (c) { var v = (c.fx || {}).energy; return v < 0 ? -v * 2 : 0; }) });
  }

  // 選項上標出會花多少錢與精力，不用選了才知道
  function choiceLabel(c) {
    var fx = c.fx || {}, parts = [];
    if (fx.cash < 0) parts.push('花費 ' + G.money(-fx.cash));
    if (fx.energy < 0) parts.push('⚡' + (-fx.energy * 2));
    if (fx.network < 0) parts.push('會失去 ' + (-fx.network) + ' 位朋友');
    else if (c.fail && c.fail.fx && c.fail.fx.network < 0) parts.push('失敗會失去朋友');
    if (c.p != null) parts.push('結果不一定');
    return c.label + (parts.length ? '（' + parts.join('、') + '）' : '');
  }

  G.applyPlayerFx = function (fx) {
    var S = G.S;
    if (!fx) return;
    if (fx.cash) S.cash += fx.cash;
    if (fx.energy) S.energy = clamp(S.energy + fx.energy * 2, 0, 28);
    if (fx.health) S.health = clamp(S.health + fx.health, 5, 100);
    if (fx.reputation) S.reputation = clamp(S.reputation + fx.reputation, 0, 100);
    if (fx.network && G.addPeople) G.addPeople(fx.network);
    if (fx.shady) {
      S.shady = clamp(S.shady + fx.shady, 0, 100);
      if (fx.shady > 0) S.stats.shadyActs++;
    }
  };

  G.resolveLife = function (d, i) {
    var e = (G.LIFE || []).filter(function (x) { return x.id === d.ref; })[0];
    if (!e) return '';
    var c = e.choices[i] || e.choices[e.choices.length - 1];
    var failed = c.p != null && !G.chance(c.p) && c.fail;
    var out = failed ? c.fail : c;
    G.applyPlayerFx(out.fx);
    G.log({ type: 'life', title: e.title + '：' + c.label, body: out.result || '' });
    return out.result || '';
  };

  // 嫌疑太高：被調查
  function auditTick() {
    var S = G.S;
    if (S.shady < 35) return;
    if (!G.chance((S.shady - 30) / 300)) return;
    var fine = Math.round(Math.max(20000, Math.min(200000, G.netWorth() * 0.12)) / 1000) * 1000;
    S.cash -= fine;
    if (S.cash < 0) G.coverShortfall();
    S.reputation = clamp(S.reputation - 20, 0, 100);
    S.shady = clamp(S.shady - 45, 0, 100);
    G.log({ type: 'msg', title: '監管單位上門', body: '調查結果出爐：罰款 ' + G.money(fine) + '，《新創內幕》並刊出專題報導。名聲重挫。', major: true, stop: true });
  }

  function snapshot() {
    var S = G.S;
    S.history.push({ day: S.day, me: Math.round(G.netWorth()), rivals: S.rivals.map(function (r) { return Math.round(G.rivalWorth(r)); }), stocks: Math.round(S.world.stocks) });
  }

  function weeklyReset() {
    var S = G.S;
    G.healthWeek();
    S.energy = G.inHospital() ? 0 : Math.max(0, (S.health >= 60 ? 20 : S.health >= 35 ? 16 : 12) - (G.sideUpkeep ? G.sideUpkeep() : 0) - (G.founderLoad ? G.founderLoad() : 0));
    S.shady = clamp(S.shady - 0.5, 0, 100);
  }

  function tickDay() {
    var S = G.S;
    S.day++;
    var d = G.date(S.day);
    G.healthDay();
    if (d.w === 1) weeklyReset();
    phaseTick();
    newsTick();
    G.dealTick();
    G.rivalDay();
    G.companyDay();
    G.marketDay();
    lifeTick();
    G.moneyDay();
    if (d.d === 1) {
      driftWorld();
      G.companyMonth();
      G.rivalMonth();
      G.moneyMonth();
      auditTick();
      snapshot();
    }
    if (S.day >= S.nextRoundup) {
      S.nextRoundup += 91;
      G.log({ type: 'report', title: '季報：投資人排行榜', body: G.leaderboard().map(function (r, i) { return (i + 1) + '. ' + r.name + ' ' + r.multiple.toFixed(2) + ' 倍'; }).join('　') });
    }
    expireDecisions();
    if (!S.over && S.day >= END_DAY) G.finish('time');
  }

  function expireDecisions() {
    var S = G.S;
    S.decisions.slice().forEach(function (d) {
      if (d.noExpire) {          // 沒有期限的決定：公司不在了才自動作廢
        var dc = G.company(d.cid);
        if (dc && dc.status === 'alive' && dc.mine && dc.mine.shares > 0) return;
      } else if (S.day < d.expires) return;
      // 放著不管：挑最後一個不花錢不花力氣的選項
      var pick = d.options.length - 1;
      if (d.type === 'life') for (var k = d.options.length - 1; k >= 0; k--) if (!(d.costs && d.costs[k]) && !(d.energy && d.energy[k])) { pick = k; break; }
      G.decide(d.id, pick, true);
    });
  }

  // 前進 maxDays 天；遇到重要的事就停
  G.advance = function (maxDays) {
    var S = G.S;
    if (S.over) return { days: 0 };
    var from = S.seq, days = 0, warn = null;
    S.stopFlag = false;
    while (days < maxDays && !S.over) {
      tickDay();
      days++;
      var near = S.decisions.filter(function (d) { return !d.noExpire && !d.warned && d.expires - S.day <= 2; })[0];
      if (near) { near.warned = true; S.stopFlag = true; warn = near; }       // 快轉不要直接衝過去讓它自動作罷
      if (S.stopFlag) break;
    }
    return { days: days, warn: warn, items: S.feed.filter(function (f) { return f.n > from; }) };
  };

  G.serialize = function () { return JSON.stringify(G.S); };
  // 文字改版後，舊存檔的公司名稱與介紹換成新版（只換文字，數值不動）
  function refreshText() {
    var S = G.S;
    (G.COMPANIES || []).forEach(function (src) {
      var c = S.companies[src.id];
      if (!c) return;
      c.name = src.name + (c.reborn ? '（再出發）' : '');
      c.pitch = src.pitch; c.story = src.story;
      if (!c.successor && !(c.mine && c.mine.replaced)) { c.founder = src.founder; c.bg = src.bg; }
      else if (!c.successor && G.contacts) { var next = G.successors(c.id)[0]; c.founder = next.name; c.bg = next.bg; c.successor = true; c.candidates = null; }     // 舊版「某某的接班人」補上名字
      var st = S.market.stocks[src.id];          // 上市後的新創
      if (st) { st.name = c.name; st.desc = src.pitch; }
    });
    (G.LISTED || []).forEach(function (src) {
      var st = S.market.stocks[src.id];
      if (st) { st.name = src.name; st.desc = src.desc; }
    });
    (S.rivals || []).forEach(function (r) {
      G.RIVALS.forEach(function (x) { if (x.id === r.id) { r.nick = x.nick; r.desc = x.desc; } });
    });
  }

  G.load = function (json) {
    G.S = JSON.parse(json);
    if (!G.S.market) G.initMarket();       // 舊存檔補上股市
    if (G.contacts) G.contacts();          // 舊存檔的人脈換成實際的人
    if (G.ensureRivals) G.ensureRivals();  // 舊存檔補上新增的對手
    G.addNewCompanies();
    G.addNewStocks();
    G.initIncome();
    refreshText();
    Object.keys(G.THEMES).forEach(function (k) {       // 新增的題材補進舊存檔
      var mk = G.S.market;
      if (mk.themes[k] != null) return;
      mk.themes[k] = 46;
      mk.trend[k] = { start: G.S.day + G.int(100, 2000), len: G.int(450, 1300), peak: G.int(-15, 30) };
    });
    if (!G.S.market.hypeV) {                   // 舊存檔：把目前的股價視為已含題材溢價，不會一更新就暴漲
      G.listStocks().forEach(function (st) { var h = G.hype(st); if (h > 1) { st.f /= h; st.m *= h; } });
      G.S.market.hypeV = 1;
    }
    G.listStocks().forEach(function (st) {     // 舊存檔補上股價歷史與財報
      if (!st.d) G.backfill(st);
      if (st.theme === 'consumer' && (G.SECTORS[st.sector] || {}).theme === 'electronics' && !st.pivoted) st.theme = 'electronics';
      if (!st.fin) G.makeFin(st);
      if (!st.news) G.seedNews(st);
      var th = (G.STOCK_THEME || {})[st.id];
      if (th && !st.pivoted) {
        st.theme = th;
        if (st.pivot && st.pivot.to === th) st.pivot = null;
      }
    });
    G.dealList().forEach(function (c) { G.dealTerms(c); });
    if (!G.S.marked) {                       // 舊存檔：依目前營運算出市值
      G.listCompanies().forEach(function (c) {
        if (c.status !== 'alive') return;
        G.remark(c);
        if (c.mine && c.mine.shares > 0) G.recordOps(c);
      });
      G.S.marked = true;
    }
    Object.keys(G.S.companies).forEach(function (id) {
      var c = G.S.companies[id];
      if (c.status === 'ipo' && !G.stock(id)) G.listStartup(c);
    });
    return G.S;
  };
})(typeof window !== 'undefined' ? (window.G = window.G || {}) : (globalThis.G = globalThis.G || {}));
