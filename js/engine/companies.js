// 公司：提案、調查、投資、募資、出場、投後行動
(function (G) {
  var clamp = G.clamp;
  var fill = function (t, c) { return String(t).replace(/\{c\}/g, c.name).replace(/\{f\}/g, c.founder); };
  var DEMAND_K = 0.04, DEMAND_BASE = -0.0270;
  // 月報近況：通用句加上該產業的句子，最近講過的不再重複
  function monthLine(c, key) {
    var S = G.S, said = S.said || (S.said = []);
    var usable = function (t) { return !/營收|現金流|瑕疵|召回|離職|跳槽|侵權|訴訟|賠償|下滑/.test(t) && said.indexOf(t) < 0; };
    var own = (((G.FLAVOR_IND || {})[c.ind] || {})[key] || []).filter(usable);
    var all = ((G.FLAVOR && G.FLAVOR[key]) || []).filter(usable);
    var list = own.length && (G.chance(0.5) || !all.length) ? own : all;
    if (!list.length) return '{c}回報：一切照舊。';
    var line = G.pick(list);
    said.push(line);
    if (said.length > 250) said.shift();
    return line;
  }
  function flavor(key, c, fallback) {
    var list = (G.FLAVOR && G.FLAVOR[key]) || [];
    return fill(list.length ? G.pick(list) : fallback, c);
  }
  G.stakeValue = function (c) {
    if (!c.mine) return 0;
    if (c.status === 'dead' || c.status === 'acq' || c.status === 'done') return 0;
    if (c.status !== 'ipo') return c.mine.shares * G.markVal(c);
    var st = G.stock(c.id);               // 閉鎖期內也跟著股價走
    return c.mine.shares * c.exitVal * (st ? st.price / 100 : 1);
  };
  // 估計市值：募資時的估值是定價，之後每月依營運、題材熱度、大盤與現金水位重估
  G.markVal = function (c) { return c.mark != null ? c.mark : c.val; };
  G.remark = function (c) {
    var w = G.S.world, heat = w.heat[c.ind];
    if (c.heatAt == null) { c.heatAt = heat; c.stocksAt = w.stocks; }
    var runway = c.cash / Math.max(1, c.burn);
    c.drift = clamp((c.drift || 0) * 0.7 + G.gauss() * 0.045, -0.2, 0.2);
    var f = Math.pow(Math.max(0.05, c.traction / c.lastTraction), 0.7) *
      (1 + (heat - c.heatAt) / 200) *
      Math.pow(clamp(w.stocks / c.stocksAt, 0.5, 2), 0.3) *
      (runway < 3 ? 0.65 : runway < 6 ? 0.85 : 1) *
      (c.dressUntil > G.S.day ? 1.1 : 1) *
      (1 + c.drift);
    var extra = c.extra || 0;               // 募資後追加的現金，按原值計
    c.prevMark = G.markVal(c);
    c.mark = Math.round((c.val - extra) * clamp(f, 0.3, 2.5) + extra);
  };
  // 新創的產業需求：-1（冰凍）到 1（火熱），產業熱度與同產業各題材的平均各佔一半
  G.startupDemand = function (c) {
    var S = G.S, th = S.market && S.market.themes, sum = 0, n = 0;
    if (th) Object.keys(G.THEMES).forEach(function (k) { if (G.THEMES[k].ind === c.ind) { sum += th[k]; n++; } });
    var heat = S.world.heat[c.ind], themeHeat = n ? sum / n : heat;
    return ((heat + themeHeat) / 2 - 50) / 50;
  };
  G.company = function (id) { return G.S.companies[id]; };
  G.listCompanies = function () { return G.S.order.map(function (id) { return G.S.companies[id]; }); };
  G.dealList = function () { return G.listCompanies().filter(function (c) { return c.deal; }); };
  G.portfolio = function () { return G.listCompanies().filter(function (c) { return c.mine; }); };
  var alive = function (c) { return c.status === 'alive'; };

  function roll(c) {
    var q = clamp(0.5 + G.gauss() * 0.21, 0.04, 0.97);
    c.q = q;
    c.integ = G.chance(0.1) ? G.range(0.02, 0.25) : G.range(0.35, 1);
    c.eff = clamp(G.range(0.1, 0.9) + (q - 0.5) * 0.3, 0.05, 0.95);
    c.hype = G.rand();           // 簡報多漂亮，與實力無關
  }

  G.initCompanies = function () {
    var S = G.S;
    (G.COMPANIES || []).forEach(function (src) {
      S.companies[src.id] = { id: src.id, ind: src.ind, name: src.name, pitch: src.pitch, story: src.story, founder: src.founder, bg: src.bg, status: 'hidden' };
      S.order.push(src.id);
    });
  };

  // 舊存檔：把後來新增的公司補進去
  G.addNewCompanies = function () {
    var S = G.S;
    (G.COMPANIES || []).forEach(function (src) {
      if (S.companies[src.id]) return;
      S.companies[src.id] = { id: src.id, ind: src.ind, name: src.name, pitch: src.pitch, story: src.story, founder: src.founder, bg: src.bg, status: 'hidden' };
      S.order.push(src.id);
    });
  };

  // ---------- 提案 ----------
  G.spawnDeal = function (boost) {
    var S = G.S, w = S.world;
    var pool = G.listCompanies().filter(function (c) { return c.status === 'hidden'; });
    if (!pool.length) {
      pool = G.listCompanies().filter(function (c) { return c.status === 'dead' && !c.mine && !c.reborn; });
      if (!pool.length) return null;
    }
    var total = 0;
    var weights = pool.map(function (c) { var x = Math.pow((w.heat[c.ind] || 50) + 10, 2); total += x; return x; });
    var r = G.rand() * total, c = pool[0];
    for (var i = 0; i < pool.length; i++) { r -= weights[i]; if (r <= 0) { c = pool[i]; break; } }
    if (c.status === 'dead') { c.reborn = true; c.name = c.name + '（再出發）'; c.rivals = null; }
    roll(c);
    if (boost) c.q = clamp(c.q + boost, 0.04, 0.97);       // 熟人引薦的案子通常好一點
    var heat = w.heat[c.ind];
    c.status = 'alive';
    c.stage = 0;
    c.late = false;
    c.born = S.day;
    c.val = Math.round(G.range(0.8, 3) * (0.6 + heat / 110) * 10) * 100000;   // 合理估值，開價另算
    var terms = G.makeTerms(c);
    c.raise = terms.askAmount;
    c.burn = Math.round(c.raise / G.range(13, 19) * (1.3 - c.eff * 0.5));
    c.cash = c.raise;
    c.traction = 1;
    c.lastTraction = 1;
    c.lastRoundDay = S.day;
    c.rivals = {};
    c.notes = [];
    terms.expires = S.day + G.int(8, 18);
    c.deal = terms;
    S.stats.deals++;
    G.rivalConsider(c);
    G.log({ type: 'deal', cid: c.id, title: '新提案：' + c.name, body: c.pitch + '　開價：' + G.money(terms.askAmount) + ' 換 ' + terms.askPct + '%',
      stop: S.cash >= 5000 && !S.quietDeals });       // 投不起最低金額，或玩家選了不提醒，就不打斷快轉
    return c;
  };

  // ---------- 後期輪次（A / B / C 輪）----------
  // 已經活過種子輪的公司正在募資：估值高、金額大，體質平均比種子輪好，但便宜的機會少
  var LATE_MULT = [1, 5.5, 14, 30];                   // 相對種子輪估值的倍數
  G.spawnLateDeal = function (stage) {
    var S = G.S, w = S.world;
    var pool = G.listCompanies().filter(function (c) { return c.status === 'hidden'; });
    if (pool.length < 80) return null;                 // 公司池要留給種子輪，不被後期輪用光
    var total = 0;
    var weights = pool.map(function (c) { var x = Math.pow((w.heat[c.ind] || 50) + 10, 2); total += x; return x; });
    var r = G.rand() * total, c = pool[0];
    for (var i = 0; i < pool.length; i++) { r -= weights[i]; if (r <= 0) { c = pool[i]; break; } }
    if (!stage) { var p = G.rand(); stage = p < 0.5 ? 1 : p < 0.82 ? 2 : 3; }
    roll(c);
    c.q = clamp(c.q + 0.03 * stage, 0.08, 0.97);                       // 能走到這一輪的公司，平均體質較好
    if (c.integ < 0.25 && G.chance(0.6)) c.integ = G.range(0.35, 1);    // 前面幾輪的投資人已經篩掉一些造假的
    var heat = w.heat[c.ind];
    c.status = 'alive';
    c.stage = stage;
    c.late = true;
    c.born = S.day;
    c.val = Math.round(G.range(0.8, 3) * (0.6 + heat / 110) * LATE_MULT[stage] * G.range(0.85, 1.2) * 10) * 100000;
    var terms = G.makeTerms(c);
    c.raise = terms.askAmount;
    c.burn = Math.round(c.raise / G.range(15, 22) * (1.3 - c.eff * 0.5));
    c.cash = c.raise;
    c.traction = 1;
    c.lastTraction = 1;
    c.lastRoundDay = S.day;
    c.rivals = {};
    c.notes = [];
    terms.expires = S.day + G.int(10, 20);
    c.deal = terms;
    S.stats.deals++;
    G.rivalConsider(c);
    G.log({ type: 'deal', cid: c.id, title: '新提案（' + G.STAGES[stage] + '）：' + c.name, body: c.pitch + '　這一輪開價：' + G.money(terms.askAmount) + ' 換 ' + terms.askPct + '%，估值 ' + G.money(terms.val),
      stop: S.cash >= 5000 && !S.quietDeals });
    return c;
  };

  G.dealTick = function () {
    var S = G.S;
    G.listCompanies().forEach(function (c) {
      if (c.deal && S.day >= c.deal.expires) closeDeal(c);
    });
    (S.leads || []).slice().forEach(function (lead) {
      if (S.day < lead.day) return;
      S.leads.splice(S.leads.indexOf(lead), 1);
      var got = 0;
      for (var i = 0; i < lead.n; i++) if (lead.late ? G.spawnLateDeal() : G.spawnDeal(lead.boost)) got++;
      if (!got) G.log({ type: 'msg', title: '案源回覆', body: '這次沒有找到合適的案子。', stop: true });
    });
    demoNotice();
    if (S.nextLate == null) S.nextLate = S.day + G.int(20, 40);
    if (S.day >= S.nextLate) {
      G.spawnLateDeal();
      var lg = G.int(40, 70) * (1.2 - (S.reputation + S.network) / 400);
      if (S.world.liquidity < 35) lg *= 1.3;
      S.nextLate = S.day + Math.max(25, Math.round(lg));
    }
    if (S.day >= S.nextDeal) {
      G.spawnDeal();
      var gap = G.int(11, 24) * (1.2 - (S.reputation + S.network) / 400) * (S.char === 'rich' ? 0.85 : 1);
      if (S.world.liquidity < 35) gap *= 1.3;
      S.nextDeal = S.day + Math.max(6, Math.round(gap));
    }
  };

  var closeDeal = G.closeDeal = function (c) {
    c.deal = null;
    if (!c.mine) c.passed = true;
  };

  G.pass = function (cid) {
    var c = G.company(cid);
    if (!c || !c.deal) return { ok: false, msg: '這個案子已經結束了。' };
    c.looked = true;
    closeDeal(c);
    var S = G.S;
    if (G.dealList().length < 2) S.nextDeal = Math.min(S.nextDeal, S.day + G.int(3, 7));   // 案子少了，下一個會早點來
    return { ok: true, msg: '你婉拒了 ' + c.name + '。' };
  };

  // ---------- 主動找案源 ----------
  // cost 是台幣；wait 是冷卻天數
  G.SOURCING = {
    meetup: { name: '參加創業聚會', icon: '🤝', energy: 2, cost: 2000, wait: 7, desc: '認識幾位創業者，幾天後會收到 1–2 份提案。' },
    refer: { name: '請人脈引薦', icon: '📨', energy: 1, cost: 0, wait: 14, desc: '拜託熟人介紹 1 個案子。人脈越廣，案子品質越好。' },
    demo: { name: '出席加速器發表會', icon: '🎤', energy: 4, cost: 8000, wait: 60, desc: '每年 3、6、9、12 月舉行，當場看到 3 個團隊。' },
    late: { name: '打聽 A／B／C 輪案子', icon: '🏦', energy: 2, cost: 0, wait: 21, desc: '向創投圈打聽已經長大、正在募下一輪的公司。金額大、估值高，但風險比種子輪低。' }
  };
  function demoOpen() { var d = G.date(G.S.day); return d.m % 3 === 0 && d.d >= 15 && d.d <= 24; }
  function demoNotice() {
    var S = G.S, d = G.date(S.day);
    if (d.m % 3 === 0 && d.d === 15) G.log({ type: 'msg', title: '加速器成果發表會開始', body: '本季發表會即日起至 24 日舉行，可到「提案」頁報名出席。' });
  }
  G.sourcingState = function (key) {
    var S = G.S, a = G.SOURCING[key], last = (S.sourced || {})[key];
    if (G.inHospital()) return '住院中';
    if (key === 'demo' && !demoOpen()) return '目前沒有場次';
    if (last != null && S.day - last < a.wait) return (a.wait - (S.day - last)) + ' 天後可再安排';
    if (S.energy < a.energy) return '本週精力不足';
    if (S.cash < a.cost / G.FX) return '現金不足';
    return '';
  };
  G.source = function (key) {
    var S = G.S, a = G.SOURCING[key];
    if (!a) return { ok: false, msg: '沒有這個選項。' };
    var why = G.sourcingState(key);
    if (why) return { ok: false, msg: why + '。' };
    S.energy -= a.energy;
    S.cash -= a.cost / G.FX;
    (S.sourced || (S.sourced = {}))[key] = S.day;
    S.leads = S.leads || [];
    if (key === 'demo') {
      var got = 0;
      for (var i = 0; i < 3; i++) if (G.spawnDeal(0)) got++;
      return { ok: true, msg: got ? '你在發表會上收到 ' + got + ' 份提案。' : '本季沒有看到合適的團隊。' };
    }
    if (key === 'late') {
      S.leads.push({ day: S.day + G.int(3, 6), n: 1, late: true });
      return { ok: true, msg: '你向幾位創投朋友打聽，幾天內會有人回覆有哪些公司正在募 A、B、C 輪。' };
    }
    if (key === 'meetup') {
      S.reputation = clamp(S.reputation + 0.5, 0, 100);
      S.leads.push({ day: S.day + G.int(3, 7), n: G.chance(0.45) ? 2 : 1, boost: 0 });
      var met = G.addPeople(G.int(1, 3));
      return { ok: true, msg: '你交換了不少名片，幾天內應該會有人寄提案來。' + (met.length ? '還認識了 ' + met.length + ' 位新朋友（' + met.map(function (x) { return x.name; }).join('、') + '）。' : '') };
    }
    S.leads.push({ day: S.day + G.int(2, 5), n: 1, boost: S.network / 100 * 0.14 });
    return { ok: true, msg: '熟人答應幫你留意，幾天內回覆。' };
  };

  // ---------- 盡職調查 ----------
  G.investigateCost = function (aspect) {
    return G.CHARS[G.S.char].sharp.indexOf(aspect) >= 0 ? 1 : 2;
  };
  G.trueScore = function (c, aspect) {
    var heat = G.S.world.heat[c.ind] / 100;
    if (aspect === 'team') return c.q * 0.8 + c.integ * 0.2;
    if (aspect === 'product') return c.q;
    if (aspect === 'market') return heat * 0.4 + c.q * 0.6;
    if (aspect === 'finance') return c.eff;
    return c.integ;
  };
  G.clueLevel = function (score) { return score > 0.62 ? 'good' : score < 0.4 ? 'bad' : 'mid'; };
  G.clueFor = function (c, aspect, score) {
    var level = G.clueLevel(score);
    var set = G.CLUES && G.CLUES[aspect] && G.CLUES[aspect][level];
    var fallback = { good: '{f}的回答紮實，數字對得上。', mid: '看起來普通，說不上好壞。', bad: '有些說法兜不攏。' }[level];
    return fill(set && set.length ? G.pick(set) : fallback, c);
  };
  G.investigate = function (cid, aspect) {
    var S = G.S, c = G.company(cid);
    if (!c || !alive(c)) return { ok: false, msg: '這家公司現在查不了。' };
    if (c.notes.some(function (n) { return n.aspect === aspect && S.day - n.day < 180; })) return { ok: false, msg: '這一項最近查過了。' };
    var cost = G.investigateCost(aspect);
    if (S.energy < cost) return { ok: false, msg: '這週精力不夠了，下週一會恢復。' };
    S.energy -= cost;
    c.looked = true;
    var sharp = G.CHARS[S.char].sharp.indexOf(aspect) >= 0;
    var seen = G.trueScore(c, aspect) + G.gauss() * (sharp ? 0.12 : 0.22);
    var text = G.clueFor(c, aspect, seen);
    c.notes.push({ aspect: aspect, text: text, day: S.day, lv: G.clueLevel(seen) });
    return { ok: true, msg: text };
  };

  // ---------- 投資 ----------
  function addStake(c, amount, val) {
    if (!c.mine) c.mine = { invested: 0, shares: 0, returned: 0, advised: -999, intro: -999, since: G.S.day };
    if (c.mine.entryVal == null) c.mine.entryVal = val;
    c.mine.invested += amount;
    c.mine.shares = Math.min(c.own ? 0.97 : 0.6, c.mine.shares + amount / val);
    c.mine.added = G.S.day;
    c.mine.lockUntil = G.S.day + G.LOCK_DAYS;
    c.passed = false;
    G.S.stats.invested += amount;
  }
  G.addStake = addStake;
  // 董事席次：種子輪累計投入 10 萬或持股 10%；後期輪以那一輪開價的 12% 或持股 4% 為準
  G.earnsBoard = function (c) {
    var m = c.mine;
    if (!m) return false;
    return c.late ? m.invested >= (c.raise || 0) * 0.12 || m.shares >= 0.04 : m.invested >= 100000 || m.shares >= 0.1;
  };
  G.LOCK_DAYS = 180;           // 新取得的股份，約定期間內不得轉讓
  G.transferWait = function (c) { return c.mine && c.mine.lockUntil ? Math.max(0, c.mine.lockUntil - G.S.day) : 0; };

  // opts: { partner: 對手 id, doubleCross: true }
  G.invest = function (cid, amount, opts) {
    opts = opts || {};
    var S = G.S, c = G.company(cid);
    if (!c || !c.deal) return { ok: false, msg: '這個案子已經結束了。' };
    if (amount > S.cash) return { ok: false, msg: '現金不夠。' };
    var msg = '', partner = opts.partner && G.rival(opts.partner), val = c.deal.val;
    if (partner) {
      var accept = G.rivalScore(partner, c) + partner.relation / 250 > 0.42 && partner.cash >= G.rivalTicket(partner, c) && partner.relation > -40;
      if (!accept) {
        partner.relation = clamp(partner.relation - 1, -100, 100);
        return { ok: false, msg: partner.name + '：「這案子我沒興趣。」（你還沒投錢，可以改成自己投。）' };
      }
      if (opts.doubleCross) {
        partner.relation = clamp(partner.relation - 35, -100, 100);
        partner.grudge += 40;
        S.rivals.forEach(function (r) { if (r !== partner) r.relation = clamp(r.relation - 6, -100, 100); });     // 圈子很小，消息會傳開
        G.addPeople(-4);
        S.shady = clamp(S.shady + 5, 0, 100);
        S.reputation = clamp(S.reputation - 14, 0, 100);
        S.stats.betrayals++;
        msg = '你讓' + partner.name + '幫忙談好條件，簽約時把對方踢出這輪，只有你投進去。對方很不高興。';
      } else {
        G.rivalBuy(partner, c, Math.min(G.rivalTicket(partner, c), G.dealTerms(c).askAmount), val);
        partner.relation = clamp(partner.relation + 8, -100, 100);
        c.introUntil = S.day + 365;
        msg = partner.name + '跟你一起投了。';
      }
    }
    S.cash -= amount;
    addStake(c, amount, val);
    recordOps(c);
    if (G.earnsBoard(c)) c.mine.board = true;
    closeDeal(c);
    S.reputation = clamp(S.reputation + 1, 0, 100);
    G.log({ type: 'msg', cid: c.id, title: '完成投資：' + c.name, body: '投入 ' + G.money(amount) + '，持股約 ' + (c.mine.shares * 100).toFixed(2) + '%。' + msg });
    return { ok: true, msg: '投資完成。' + msg };
  };

  // ---------- 營運資料 ----------
  // 公司自己回報的數字。誠信差或你幫忙美化過的公司，數字會偏好看
  G.opMetrics = function (c) {
    if (!c.revBase) c.revBase = Math.max(2000, c.val * 0.004 / Math.max(0.15, c.traction));
    var salt = 0;
    for (var i = 0; i < c.id.length; i++) salt = (salt * 31 + c.id.charCodeAt(i)) % 997;
    var shine = (c.dressUntil > G.S.day ? 1.3 : 1) * (c.integ < 0.25 ? 1.2 : 1);
    var burn = c.burn;
    return {
      rev: c.revBase * c.traction * shine,
      customers: Math.max(1, Math.round((6 + salt % 40) * c.traction * 2 * shine)),
      staff: Math.round([6, 14, 32, 75, 160][c.stage] * (0.8 + salt % 50 / 100)) + (c.hired || 0),
      cash: Math.max(0, c.cash), burn: burn, runway: G.runway(c)
    };
  };
  function recordOps(c) {
    var m = G.opMetrics(c), list = c.ops || (c.ops = []);
    var row = [G.S.day, Math.round(m.rev), m.customers, m.staff, Math.round(G.markVal(c))];
    if (list.length && list[list.length - 1][0] === G.S.day) list[list.length - 1] = row;
    else list.push(row);
    if (list.length > 24) list.shift();
  }
  G.recordOps = recordOps;
  G.pushUpdate = function (c, t, x) { pushUpdate(c, t, x); };
  function pushUpdate(c, title, text) {
    var list = c.updates || (c.updates = []);
    list.unshift({ d: G.S.day, t: title, x: text });
    if (list.length > 10) list.pop();
  }
  function signedPct(v) { return (v > 0 ? '+' : '') + (v * 100).toFixed(1) + '%'; }
  function reportText(c) {
    var m = G.opMetrics(c), list = c.ops || [], prev = list.length > 1 ? list[list.length - 2][1] : 0;
    var change = prev ? (m.rev / prev - 1) * 100 : 0;
    return '本月營收 ' + G.money(m.rev) + (prev ? '（較上月' + (change >= 0 ? '增加 ' : '減少 ') + Math.abs(change).toFixed(1) + '%）' : '') +
      '，付費客戶 ' + m.customers + ' 家，團隊 ' + m.staff + ' 人，帳上現金約可支應 ' + m.runway.toFixed(1) + ' 個月。' +
      '所屬產業需求' + (G.startupDemand(c) >= 0.15 ? '偏強，客戶詢問度提高。' : G.startupDemand(c) <= -0.15 ? '轉弱，客戶決策變慢。' : '大致持平。') + '估計市值 ' + G.money(G.markVal(c)) + (c.prevMark ? '（較上月 ' + signedPct(G.markVal(c) / c.prevMark - 1) + '）' : '') + '。';
  }

  // ---------- 投後 ----------
  function needMine(cid) {
    var c = G.company(cid);
    return c && c.mine && c.mine.shares > 0 && alive(c) ? c : null;
  }
  // 幫忙一家公司的次數越多，邊際效果越小（每次只剩上次的六成），一年回復約半次
  function aidUse(c) { var f = Math.pow(0.6, c.aid || 0); c.aid = (c.aid || 0) + 1; return f; }
  G.aidUse = aidUse;
  function lift(c, v) { c.q = v > 0 ? Math.max(c.q, Math.min(0.9, c.q + v)) : c.q + v; }       // 靠幫忙最多把體質推到 0.9
  G.lift = lift;
  G.HELP_POWER = 0.5;          // 投後幫忙對業務量的整體力道
  G.ADVISE_WAIT = 30;
  G.INTRO_WAIT = 60;
  G.advise = function (cid) {
    var S = G.S, c = needMine(cid);
    if (!c) return { ok: false, msg: '現在沒辦法。' };
    if (S.day - c.mine.advised < G.ADVISE_WAIT) return { ok: false, msg: '這個月給過建議了，讓他們先做。' };
    if (S.energy < 2) return { ok: false, msg: '精力不夠。' };
    S.energy -= 2;
    c.mine.advised = S.day;
    var f = aidUse(c);
    lift(c, 0.006 * f);
    c.traction *= 1 + 0.04 * G.HELP_POWER * f;
    S.stats.helps++;
    S.reputation = clamp(S.reputation + 1, 0, 100);
    recordOps(c);
    return { ok: true, msg: '你和' + c.founder + '聊了一個下午。對方抄了不少筆記。業務量約 +' + (4 * G.HELP_POWER * f).toFixed(1) + '%。' };
  };
  G.intro = function (cid) {
    var S = G.S, c = needMine(cid);
    if (!c) return { ok: false, msg: '現在沒辦法。' };
    if (S.day - c.mine.intro < G.INTRO_WAIT) return { ok: false, msg: '最近才介紹過，人情要省著用。' };
    if (S.energy < 3) return { ok: false, msg: '精力不夠。' };
    S.energy -= 3;
    c.mine.intro = S.day;
    c.introUntil = S.day + 240;
    var g = 0.1 * G.HELP_POWER * (S.network / 100 + 0.3) * aidUse(c);
    c.traction *= 1 + g;
    recordOps(c);
    S.stats.helps++;
    G.addPeople(1);
    return { ok: true, msg: '你幫' + c.name + '牽了幾條線，下一輪募資會順一點。業務量約 +' + (g * 100).toFixed(1) + '%。' };
  };
  G.windowDress = function (cid) {
    var S = G.S, c = needMine(cid);
    if (!c) return { ok: false, msg: '現在沒辦法。' };
    if (c.dressUntil > S.day) return { ok: false, msg: '數字已經夠漂亮了，再灌就穿幫。' };
    c.dressUntil = S.day + 270;
    G.applyPlayerFx({ shady: 16 });
    return { ok: true, msg: '你建議' + c.founder + '將「試用戶」計入「付費客戶」。下一輪募資會容易許多，但嫌疑值上升。' };
  };

  // 追加投資的條件：按目前估計市值認購；快沒錢時打 85 折
  G.followTerms = function (c) {
    var momentum = c.traction / c.lastTraction;
    var runway = G.runway(c);
    var mark = G.markVal(c);
    // 公司不缺錢時，創辦人不會用比上一輪還低的價格收錢；快沒錢才打折
    var fresh = G.S.day - (c.lastRoundDay || 0) < 365;
    var price = Math.round(runway <= 6 ? mark * 0.85 : fresh ? Math.max(mark, c.val) : mark);
    var wait = 0;                          // 想加就加，沒有等待期
    return {
      price: price, factor: price / c.val, wait: wait,
      min: 100000 / G.FX, max: Math.round(mark * 0.25),
      refuse: runway > 18 && momentum > 1.4 ? '公司現金充足、成長快，創辦人希望等下一輪再邀請你。' : ''
    };
  };
  G.followOn = function (cid, amount) {
    var S = G.S, c = needMine(cid);
    if (!c) return { ok: false, msg: '現在沒辦法。' };
    var cf = G.conflictOf && G.conflictOf(c);
    if (cf) return { ok: false, msg: cf };
    var t = G.followTerms(c);
    if (t.wait) return { ok: false, msg: '你剛投過這家公司，' + t.wait + ' 天後才能談追加。' };
    if (t.refuse) return { ok: false, msg: c.founder + '婉拒了：' + t.refuse };
    if (!(amount >= t.min)) return { ok: false, msg: '最少要追加 ' + G.money(t.min) + '。' };
    if (amount > t.max) return { ok: false, msg: '這次最多收 ' + G.money(t.max) + '。' };
    if (amount > S.cash) return { ok: false, msg: '現金不夠。' };
    S.cash -= amount;
    dilute(c, t.price / (t.price + amount));
    c.mine.shares = Math.min(c.own ? 0.97 : 0.6, c.mine.shares + amount / (t.price + amount));
    c.mine.invested += amount;
    c.mine.added = S.day;
    c.mine.lockUntil = S.day + G.LOCK_DAYS;
    S.stats.invested += amount;
    S.stats.followed++;
    c.mark = G.markVal(c) + amount;
    c.extra = (c.extra || 0) + amount;
    c.val += amount;
    c.cash += amount;
    c.warned = false;
    if (G.earnsBoard(c)) c.mine.board = true;
    var text = '你追加投入 ' + G.money(amount) + '，持股提高到約 ' + (c.mine.shares * 100).toFixed(2) + '%。';
    if (G.closeNeed) text += G.closeNeed(c, ['investor'], '你追加投資');
    pushUpdate(c, '追加投資', text);
    return { ok: true, msg: text };
  };

  // 約創辦人開會：看到比月報誠實一點的情況
  G.meet = function (cid) {
    var S = G.S, c = needMine(cid);
    if (!c) return { ok: false, msg: '現在沒辦法。' };
    if (c.mine.met != null && S.day - c.mine.met < 30) return { ok: false, msg: '上次開會還不到一個月。' };
    if (S.energy < 1) return { ok: false, msg: '精力不夠。' };
    S.energy -= 1;
    c.mine.met = S.day;
    var momentum = c.traction / c.lastTraction;
    var trend = momentum >= 1.35 ? '上一輪募資後，業務量明顯成長。' : momentum >= 1.05 ? '業務量緩步成長。' : momentum >= 0.85 ? '業務量大致持平。' : '業務量比上一輪募資時下滑。';
    var seen = c.q + G.gauss() * 0.12;
    var team = seen > 0.62 ? '團隊目標清楚，問題回答得具體。' : seen < 0.4 ? '幾項里程碑延後，創辦人的說明有些含糊。' : '進度大致照計畫，仍有幾個問題待解。';
    var seenInteg = c.integ + G.gauss() * 0.2;
    var flag = seenInteg < 0.25 ? '另外，你注意到部分客戶名單與先前簡報不一致。' : '';
    var run = G.runway(c);
    var money = run < 6 ? '現金只剩約 ' + run.toFixed(1) + ' 個月，需要盡快處理。' : '現金約可支應 ' + run.toFixed(1) + ' 個月。';
    var text = trend + team + money + flag;
    var brief = G.founderBrief(c);
    pushUpdate(c, '與創辦人開會', text + '接下來的計畫：' + brief.plan);
    return { ok: true, msg: text };
  };

  // 其他投後協助：energy、冷卻天數、是否要董事席次
  G.HELPS = {
    recruit: { energy: 3, wait: 30, board: false },
    expand: { energy: 2, wait: 90, board: false },
    promote: { energy: 2, wait: 30, board: false },
    customer: { energy: 3, wait: 30, board: false },
    poach: { energy: 3, wait: 60, board: false },
    costCut: { energy: 2, wait: 90, board: true },
    roadshow: { energy: 3, wait: 90, board: false },
    findBuyer: { energy: 4, wait: 60, board: false }          // 沒有董事席次也能請創辦人幫忙找買家，只是比較難
  };
  G.helpWait = function (c, key) {
    var last = c.mine && c.mine.helped && c.mine.helped[key];
    return last == null ? 0 : Math.max(0, G.HELPS[key].wait - (G.S.day - last));
  };
  function useHelp(cid, key) {
    var S = G.S, c = needMine(cid), h = G.HELPS[key];
    if (!c) return { msg: '現在沒辦法。' };
    if (h.board && !c.mine.board) return { msg: '需要董事會席次。' };
    var wait = G.helpWait(c, key);
    if (wait) return { msg: wait + ' 天後才能再做。' };
    if (S.energy < h.energy) return { msg: '精力不夠。' };
    S.energy -= h.energy;
    (c.mine.helped || (c.mine.helped = {}))[key] = S.day;
    S.stats.helps++;
    return { c: c };
  }
  G.useHelp = useHelp;
  G.needMine = needMine;
  function done(c, title, text) {
    pushUpdate(c, title, text);
    return { ok: true, msg: text };
  }
  G.recruit = function (cid) {
    var r = useHelp(cid, 'recruit');
    if (!r.c) return { ok: false, msg: r.msg };
    var f = aidUse(r.c);
    lift(r.c, 0.008 * f);
    r.c.eff = clamp(r.c.eff + 0.08 * f, 0.05, 0.9);
    r.c.hired = (r.c.hired || 0) + G.int(1, 3);
    recordOps(r.c);
    return done(r.c, '協助招募', '你幫忙物色到關鍵主管與幾位骨幹。團隊目前 ' + G.opMetrics(r.c).staff + ' 人，分工與執行效率預期改善。');
  };
  // 擴編：人多做得快，但每月支出跟著增加
  G.expand = function (cid) {
    var c0 = needMine(cid);
    if (c0 && G.runway(c0) < 9) return { ok: false, msg: '現金撐不到 9 個月，現在擴編會很危險。先追加投資或協助募資。' };
    var r = useHelp(cid, 'expand');
    if (!r.c) return { ok: false, msg: r.msg };
    var c = r.c, f = aidUse(c), add = Math.max(2, Math.round(G.opMetrics(c).staff * 0.25));
    c.hired = (c.hired || 0) + add;
    c.burn = Math.round(c.burn * 1.1);
    c.traction *= 1 + (0.06 + 0.1 * c.eff) * G.HELP_POWER * f;
    recordOps(c);
    return done(c, '擴編團隊', '公司增聘 ' + add + ' 人，業務與開發速度加快；每月支出增加約一成，現金可支應 ' + G.runway(c).toFixed(1) + ' 個月。');
  };
  G.costCut = function (cid) {
    var r = useHelp(cid, 'costCut');
    if (!r.c) return { ok: false, msg: r.msg };
    var k = r.c, before = k.burn;
    if (k.cutRound !== k.lastRoundDay) { k.cutRound = k.lastRoundDay; k.cutFloor = Math.round(before * 0.6); }   // 同一輪資金，支出最多砍四成
    k.burn = Math.max(k.cutFloor, Math.round(before * 0.8));
    if (k.burn >= before) return done(k, '控管支出', '能砍的都砍了，再砍公司就做不了事。要撐下去只能募資。');
    k.traction *= 0.97;
    k.warned = false;
    return done(k, '控管支出', '董事會通過預算調整，每月支出減少 ' + Math.round((1 - k.burn / before) * 100) + '%，現金可撐 ' + G.runway(k).toFixed(1) + ' 個月；業務擴張會稍微放慢。');
  };
  G.roadshow = function (cid) {
    var r = useHelp(cid, 'roadshow');
    if (!r.c) return { ok: false, msg: r.msg };
    r.c.roadshow = G.S.day + 180;
    var p = G.readyContact('investor');
    if (p) p.used = G.S.day;
    r.c.roadshowP = (p ? 0.18 : 0.1) * aidUse(r.c);
    var met = G.closeNeed ? G.closeNeed(r.c, ['investor'], '已安排募資引薦') : '';
    return done(r.c, '協助募資', (p ? '你請' + p.name + '（' + p.title + '）幫忙引薦投資人。' : '你帶創辦人拜訪了幾家投資機構。') + '半年內募資成功機會提高，也可以提早啟動。' + met);
  };
  // ---------- 募資 ----------
  function dilute(c, factor) {
    if (c.mine) c.mine.shares *= factor;
    Object.keys(c.rivals).forEach(function (k) { c.rivals[k].shares *= factor; });
  }

  function raiseRound(c, bonus) {
    var S = G.S, w = S.world;
    var momentum = c.traction / c.lastTraction;
    var p = momentum >= 2 ? 0.45 : momentum >= 1.35 ? 0.24 : momentum >= 1.05 ? 0.08 : momentum >= 0.8 ? 0.015 : 0.003;
    if (c.stage >= 4) p *= 0.25;
    p *= 0.4 + w.liquidity / 100 + (w.heat[c.ind] - 50) / 200;
    if (c.introUntil > S.day) p += 0.1;
    if (c.dressUntil > S.day) p += 0.2;
    if (c.roadshow > S.day) p += c.roadshowP != null ? c.roadshowP : 0.12;
    p += bonus || 0;
    if (!G.chance(clamp(p, 0.005, 0.92))) return false;
    var cap = [3, 2.6, 2.2, 1.8, 1.25][c.stage];
    var step = clamp(momentum * (0.6 + w.heat[c.ind] / 160) * G.range(0.8, 1.25), 0.55, cap);
    var pre = Math.round(c.val * step);
    var amount = Math.round(pre * 0.22);
    var post = pre + amount;
    c.val = post;
    c.prevMark = G.markVal(c);
    c.mark = post;
    c.extra = 0;
    c.drift = 0;
    c.heatAt = w.heat[c.ind];
    c.stocksAt = w.stocks;
    var mineBefore = c.mine ? c.mine.shares : 0;
    dilute(c, pre / post);
    c.stage = Math.min(4, c.stage + 1);
    c.cash += amount;
    c.burn = Math.round(amount / G.range(17, 24) * (1.3 - c.eff * 0.5) * (c.strategy ? G.STRATEGY[c.strategy.key].burn : 1));
    c.lastTraction = c.traction;
    c.lastRoundDay = S.day;
    c.warned = false;
    if (c.mine && c.mine.shares > 0) recordOps(c);
    var down = step < 1 ? '（估值下修）' : '';
    if (c.mine && c.mine.shares > 0) {
      G.log({ type: 'company', cid: c.id, title: c.name + ' 募到 ' + G.STAGES[c.stage] + down, body: (c.own ? '你的公司完成新一輪募資，新投資人入股。' : flavor('raiseOk', c, '{c}完成新一輪募資。')) + ' 新估值 ' + G.money(post) + '。', stop: true });
      var follow = Math.max(5000, Math.round(mineBefore * amount / 1000) * 1000);
      S.decisions = S.decisions.filter(function (d) { return !(d.type === 'follow' && d.cid === c.id); });      // 上一輪沒決定的邀請作廢
      G.ask({ type: 'follow', cid: c.id, amount: follow, val: post, noExpire: true, expires: S.day + 36500, title: c.own ? c.name + '：要自己認購嗎？' : c.name + '：要跟投嗎？', body: c.own ? '新一輪募資完成了。你可以用 ' + G.money(follow) + ' 優先認購，維持你的持股比例；不認購就接受稀釋。沒有期限；拖過一個月，價格改照公司最新的估計市值算。' : '跟投 ' + G.money(follow) + ' 可以維持持股比例；不跟就接受稀釋。沒有期限，想跟再跟；不過拖過一個月，價格就改照公司最新的估計市值算。', options: c.own ? ['認購 ' + G.money(follow), '不認購'] : ['跟投 ' + G.money(follow), '不跟'] });
    } else if (regret(c) && c.stage >= 3 && !c.bragged) {
      c.bragged = true;
      S.stats.missed++;
      G.log({ type: 'news', cat: 'industry', title: '你拒絕過的 ' + c.name + ' 募到 ' + G.STAGES[c.stage] + '，估值 ' + G.money(post), body: c.founder + '受訪時表示：「早期並不是每個人都看好我們。」' });
    }
    return true;
  }

  G.dilute = dilute;
  G.raiseRound = raiseRound;

  // ---------- 出場與倒閉 ----------
  // 你看過、猶豫過卻沒投的公司
  function regret(c) { return c.passed && c.looked; }

  // 優先清算權：投資人先拿回本金；賣價低於公司募過的錢時，大家按比例分，拿不回全部
  function payout(holder, price, c) {
    var raised = Math.max(holder.invested, c.val * 0.4);
    return Math.max(holder.shares * price, holder.invested * Math.min(1, price / raised));
  }

  G.payout = function (c, price) { return c.mine ? Math.round(payout(c.mine, price, c)) : 0; };
  // hold：分期付款時先扣下、一年後才結算的部分
  function distribute(c, price, hold) {
    var S = G.S, got = 0;
    if (c.mine && c.mine.shares > 0) {
      got = Math.round(payout(c.mine, price, c)) - (hold || 0);
      S.cash += got;
      c.mine.returned += got;
      S.stats.returned += got;
      c.mine.shares = 0;
    }
    Object.keys(c.rivals).forEach(function (k) {
      var h = c.rivals[k], r = G.rival(k);
      if (h.shares > 0) r.cash += payout(h, price, c);
      h.shares = 0;
    });
    return got;
  }

  G.distribute = function (c, price, hold) { return distribute(c, price, hold); };

  function die(c, kind) {
    var S = G.S;
    c.status = 'dead';
    c.deal = null;
    c.val = 0;
    c.mark = 0;
    G.rivalAfterDeath(c);
    if (c.mine && c.mine.shares > 0) {
      S.stats.deaths++;
      c.mine.shares = 0;
      if (kind === 'fraud') G.log({ type: 'company', cid: c.id, title: c.name + ' 爆出造假', body: flavor('fraud', c, '{f}涉嫌造假，公司瞬間瓦解。'), major: true, stop: true });
      else G.log({ type: 'company', cid: c.id, title: c.name + ' 倒閉', body: flavor('dead', c, '{c}宣布停止營運。'), stop: true });
    }
  }

  function acquire(c, mult) {
    var S = G.S;
    var price = Math.round(c.val * mult * (0.5 + S.world.stocks / 200));
    c.status = 'acq';
    c.deal = null;
    var hadMine = c.mine && c.mine.shares > 0;
    var got = distribute(c, price);
    if (hadMine) {
      S.stats.exits++;
      var times = got / c.mine.invested;
      if (times > 1) S.reputation = clamp(S.reputation + Math.min(10, times), 0, 100);
      G.log({ type: 'company', cid: c.id, title: c.name + ' 被併購', body: flavor('acquired', c, '{c}被大公司買下。') + ' 成交價 ' + G.money(price) + '，你拿回 ' + G.money(got) + '。', major: times > 3, stop: true });
    } else if (regret(c) && price > 1.5e7) {
      S.stats.missed++;
      G.log({ type: 'news', cat: 'industry', title: '你拒絕過的 ' + c.name + ' 以 ' + G.money(price) + ' 被併購', body: '這是你當初評估後放棄的案子。' });
    }
  }

  // 玩家接受併購出價：up 是簽約時先付的比例
  G.closeSale = function (c, price, up, buyer) {
    var S = G.S, total = G.payout(c, price);
    if (c.own) up = Math.min(up, 0.7);          // 創辦人要留任，至少三成尾款一年後看公司表現
    var later = Math.round(total * (1 - up));
    c.status = 'acq';
    c.deal = null;
    c.ma = null;
    var got = distribute(c, price, later);
    if (later > 0) c.earnout = { amount: later, due: S.day + 365, buyer: buyer, start: S.day, idx: 1, hist: [1] };
    S.stats.exits++;
    var times = total / c.mine.invested;
    if (times > 1) S.reputation = clamp(S.reputation + Math.min(10, times), 0, 100);
    var text = buyer + '以 ' + G.money(price) + ' 買下' + c.name + '。你先拿到 ' + G.money(got) +
      (later > 0 ? '，另外 ' + G.money(later) + ' 一年後看公司表現結算。' + (c.own ? '你同意留任一年，公司頁會繼續追蹤併購後的業績。' : '') : '。');
    pushUpdate(c, '併購成交', text);
    G.log({ type: 'company', cid: c.id, title: c.name + ' 被併購', body: text, major: times > 3 });
    return text;
  };
  G.earnoutValue1 = function (c) {
    var e = c.earnout;
    if (!e) return 0;
    var w = clamp((G.S.day - (e.start != null ? e.start : e.due - 365)) / 365, 0, 1);   // 越接近結算，越照目前業績算
    return e.amount * (0.6 * (1 - w) + G.earnoutRatio(e) * w);
  };
  G.earnoutValue = function () {       // 還沒結算的尾款，身價裡先算六成
    return G.listCompanies().reduce(function (a, c) { return a + G.earnoutValue1(c); }, 0);
  };
  // 被併購後一年的業績：從 100% 起算，達到 110% 拿全額，跌到 90% 以下一毛都沒有，中間照比例
  var EO_TARGET = 1.1, EO_FLOOR = 0.9;
  G.earnoutRatio = function (e) { return clamp(((e.idx || 1) - EO_FLOOR) / (EO_TARGET - EO_FLOOR), 0, 1); };
  G.earnoutTarget = function () { return EO_TARGET; };
  function earnoutMonth(c) {
    var S = G.S, e = c.earnout;
    if (!e) return;
    if (e.idx == null) { e.idx = 1; e.hist = [1]; e.start = e.due - 365; }
    var g = 0.010 + (c.q - 0.5) * 0.05 + G.gauss() * 0.06;
    e.idx = Math.max(0.3, e.idx * (1 + g));
    e.hist.push(e.idx);
    if (e.hist.length > 14) e.hist.shift();
    var ratio = G.earnoutRatio(e), months = e.hist.length - 1;
    if (months % 3 === 0) {
      var text = e.buyer + '整合後，' + c.name + '的業績約為併購時的 ' + Math.round(e.idx * 100) + '%（約定目標 ' + Math.round(EO_TARGET * 100) + '%）。' +
        (ratio >= 1 ? '目前達標，尾款有機會全拿。' : ratio > 0 ? '目前大約可拿到 ' + Math.round(ratio * 100) + '% 尾款。' : '目前低於門檻，尾款拿不到。');
      pushUpdate(c, '併購後業績', text);
      G.log({ type: 'company', cid: c.id, title: c.name + ' 併購後業績', body: text });
    }
  }
  G.earnoutMonth = function () { G.listCompanies().forEach(earnoutMonth); };
  function settleEarnout(c) {
    var S = G.S, e = c.earnout;
    var ratio = G.earnoutRatio(e), hit = ratio >= 1;
    var paid = Math.round(e.amount * ratio);
    c.earnout = null;
    S.cash += paid;
    c.mine.returned += paid;
    S.stats.returned += paid;
    var text = e.buyer + (hit ? '確認' + c.name + '達成約定目標（業績 ' + Math.round(e.idx * 100) + '%），尾款 ' + G.money(paid) + ' 全額入帳。' : '表示' + c.name + '業績只有併購時的 ' + Math.round(e.idx * 100) + '%，沒有達到約定目標，尾款只付 ' + G.money(paid) + '（原訂 ' + G.money(e.amount) + '）。');
    pushUpdate(c, '併購尾款', text);
    G.log({ type: 'company', cid: c.id, title: c.name + ' 併購尾款結算', body: text, stop: true });
  }

  function goPublic(c) {
    var S = G.S, w = S.world;
    c.status = 'ipo';
    c.deal = null;
    c.exitVal = Math.round(c.val * G.range(1.0, 1.9) * clamp(w.stocks / 300 + w.heat[c.ind] / 150, 0.6, 1.4));
    c.unlock = S.day + 180;
    G.listStartup(c);
    if (c.mine && c.mine.shares > 0) {
      S.stats.ipos++;
      S.reputation = clamp(S.reputation + 12, 0, 100);
      G.log({ type: 'company', cid: c.id, title: c.name + ' 掛牌上市', body: flavor('ipo', c, '{c}掛牌上市。') + ' 市值 ' + G.money(c.exitVal) + '，半年後可賣。', major: true, stop: true });
    } else if (regret(c)) {
      S.stats.missed++;
      G.log({ type: 'news', cat: 'industry', title: '你拒絕過的 ' + c.name + ' 上市了', body: '市值 ' + G.money(c.exitVal) + '。' + c.founder + '出席掛牌儀式並向早期支持者致意。', major: true });
    }
  }

  // 投資組合公司的突發大事：每家每週約 5%，好壞的機率看體質
  var EVENTS = {
    good: [
      ['拿下大客戶訂單', '{c}簽下一家大型企業客戶，未來一年的營收能見度大幅提高。'],
      ['產品良率突破', '{c}的量產良率突破九成，毛利結構明顯改善，客戶開始追加訂單。'],
      ['通過關鍵認證', '{c}的產品通過重要客戶認證，打進原本進不去的供應鏈。'],
      ['獲得產業大獎', '{c}在國際展會獲獎，詢問度暴增。'],
      ['新版產品熱賣', '{c}的新版產品上市首月銷量超出預期一倍。']
    ]
  };
  function eventsWeek() {
    var S = G.S;
    G.portfolio().forEach(function (c) {
      if (c.status !== 'alive' || !c.mine.shares || c.born === S.day || !G.chance(0.04)) return;
      if (!G.chance(0.22 + c.q * 0.4)) return c.own ? G.ownTrouble(c) : G.crisis(c);          // 壞事：讓玩家決定要不要出手
      var e = G.pick(EVENTS.good);
      var size = G.chance(0.12) ? G.range(0.2, 0.32) : G.range(0.05, 0.13);
      var before = G.markVal(c);
      c.traction *= Math.exp(size);
      c.mark = Math.round(before * Math.exp(size * 0.7));
      var text = e[1].replace('{c}', c.name) + '　估計市值 ' + G.money(before) + ' → ' + G.money(c.mark) + '。';
      pushUpdate(c, e[0], text);
      G.log({ type: 'company', cid: c.id, title: c.name + ' ' + e[0], body: text, stop: true });
    });
  }

  G.companyDay = function () {
    var S = G.S;
    if (G.date(S.day).w === 3) { eventsWeek(); if (G.dilemmaTick) G.dilemmaTick(); if (G.moveTick) G.moveTick(); }
    if (G.maDay) G.maDay();
    G.listCompanies().forEach(function (c) {
      if (c.earnout && S.day >= c.earnout.due) settleEarnout(c);
      if (c.status === 'ipo' && S.day >= c.unlock) {
        var st = G.stock(c.id);
        var price = Math.round(c.exitVal * (st ? st.price / 100 : 1));
        var value = c.mine && c.mine.shares > 0 ? G.unlockStartup(c) : 0;
        c.status = 'done';
        distribute(c, price);                   // 對手在此時賣出
        if (value) G.log({ type: 'company', cid: c.id, sid: c.id, title: c.name + ' 閉鎖期結束', body: '持股轉成股票，目前市值 ' + G.money(value) + '。何時賣，由你決定。', stop: true });
      }
    });
  };

  G.companyMonth = function () {
    var S = G.S, w = S.world;
    G.earnoutMonth();
    if (G.founderMonth) G.founderMonth();
    if (G.mergeMonth) G.mergeMonth();
    G.listCompanies().forEach(function (c) {
      if (!alive(c) || c.born === S.day) return;
      var heat = w.heat[c.ind];
      var g = DEMAND_BASE + (c.q - 0.5) * 0.14 + G.startupDemand(c) * DEMAND_K + w.economy * 0.0002 + G.gauss() * 0.085;
      if (c.q > 0.7 && heat > 55 && G.chance(0.014)) g += G.range(0.35, 0.9);
      if (G.chance(0.008)) g -= G.range(0.2, 0.5);
      c.traction = Math.max(0.15, c.traction * (1 + g));
      if (c.aid) c.aid = c.aid < 0.1 ? 0 : c.aid * 0.45;          // 每個月恢復過半
      g += G.strategyMonth(c);
      var burn = c.burn * (S.chipPressure > 0 && (c.ind === 'ai' || c.ind === 'chip') ? 1.35 : 1);
      c.cash -= burn;
      G.remark(c);

      if (c.integ < 0.25 && G.chance(S.fraudWave > 0 ? 0.03 : 0.009)) return die(c, 'fraud');

      var momentum = c.traction / c.lastTraction;
      if (c.stage >= 3 && momentum > 1.15 && w.stocks > 80 && G.chance(c.stage === 4 ? 0.035 : 0.006)) return goPublic(c);
      if (c.stage >= 1 && momentum > 1 && G.chance(0.006) && !(G.maApproach && G.maApproach(c))) return acquire(c, G.range(0.6, 1.7));

      var runway = c.cash / Math.max(1, burn);
      var showing = c.roadshow > S.day;                      // 你幫忙找投資人，可以提早募
      if (runway <= (showing ? 14 : 7) && S.day - c.lastRoundDay > (showing ? 150 : 240)) {
        if (raiseRound(c)) return;
      }
      if (c.mine && c.mine.shares > 0 && runway <= 2.5 && !c.warned && S.day - c.lastRoundDay > 200) {
        c.warned = true;
        var ask = Math.max(10000, Math.min(60000, Math.round(c.burn * 0.5 / 5000) * 5000));
        var cheap = G.markVal(c) * 0.9, pct = ask / (cheap + ask) * 100;
        G.ask({ type: 'bridge', cid: c.id, amount: ask, price: cheap, title: c.name + '：帳上快沒錢了', body: (c.own ? '公司帳上現金僅能支應數週。' : flavor('crunch', c, '{f}來訊告知：公司現金僅能支應數週。')) + ' 這是折價的緊急增資，不是借款：你出資 ' + G.money(ask) + '，換得約 ' + pct.toFixed(2) + '% 股權，其他股東' + (c.own ? '不會跟進，只有你出資' : '同額跟進') + '，不會歸還。', options: ['出資 ' + G.money(ask) + '（約 ' + pct.toFixed(2) + '%）', c.own ? '自己想辦法' : '這次幫不了'] });
      }
      if (c.cash <= 0) {
        if (c.stage >= 1 && G.chance(0.15)) return acquire(c, G.range(0.08, 0.3));
        return die(c);
      }
      if (c.mine && c.mine.shares > 0) {
        recordOps(c);
        var ro = c.ops, mom = ro.length > 1 && ro[ro.length - 2][1] ? ro[ro.length - 1][1] / ro[ro.length - 2][1] - 1 : 0;
        var key = mom > 0.05 ? 'good' : 'neutral';      // 壞消息只透過「危機」出現，玩家才有辦法出手
        // 月報已附實際數字，不抽會講營收或現金流的句子，免得互相矛盾
        var note = c.own ? '' : fill(monthLine(c, key), c);
        pushUpdate(c, c.own ? '公司月報' : '創辦人月報', reportText(c) + note);
        if (!c.own && G.chance(0.09)) G.log({ type: 'company', cid: c.id, title: c.name + ' 近況', body: note });
      }
    });
  };

  G.runway = function (c) { return c.burn ? Math.max(0, c.cash / c.burn) : 0; };

  G.applyShock = function (kind) {
    var S = G.S;
    if (kind === 'chipcut') S.chipPressure = 10;
    if (kind === 'fraudwave') S.fraudWave = 8;
    if (kind === 'pandemic') {
      G.listCompanies().forEach(function (c) {
        if (!alive(c)) return;
        if (c.ind === 'ecom' || c.ind === 'bio' || c.ind === 'game') c.traction *= G.range(1.15, 1.5);
        else if (c.ind === 'mobility' || c.ind === 'food' || c.ind === 'space') c.traction *= G.range(0.65, 0.9);
      });
    }
    if (kind === 'bankrun') {
      var hit = [];
      G.listCompanies().forEach(function (c) {
        if (!alive(c) || !G.chance(0.3)) return;
        c.cash *= 0.35;
        c.warned = false;
        c.lastRoundDay = Math.min(c.lastRoundDay, S.day - 210);
        if (c.mine && c.mine.shares > 0) { hit.push(c.name); pushUpdate(c, '銀行風暴', '公司存放的銀行發生擠兌，部分存款被凍結，帳上可動用現金大減，跑道縮短。'); }
      });
      if (S.deposit > 0) S.frozenUntil = S.day + 30;
      if (hit.length || S.deposit > 0) {
        G.log({ type: 'msg', title: '銀行風暴波及到你', body: (hit.length ? hit.join('、') + ' 的存款被凍結，現金吃緊。' : '') + (S.deposit > 0 ? ' 你的定存也要 30 天後才能提領。' : ''), major: true, stop: true });
      }
    }
  };

  // ---------- 下一步 ----------
  // 給玩家看的成長地圖：現在哪一輪、下一關是什麼、燈號與建議。light：g 綠 / y 黃 / r 紅
  G.STAGE_DESC = [
    '剛起步，產品還在驗證。風險最高，入股價格最便宜。',
    '產品賣得出去了，開始找更多客戶。',
    '生意模式跑通了，正在擴大規模。',
    '已經是有規模的公司，可以挑時機申請上市。',
    '最後衝刺，等股市好的時候掛牌。'
  ];
  G.nextStep = function (c) {
    var S = G.S, w = S.world, m = c.mine;
    var growth = c.traction / c.lastTraction - 1, run = G.runway(c);
    var showing = c.roadshow > S.day, win = showing ? 14 : 7, gapDays = (showing ? 150 : 240) - (S.day - c.lastRoundDay);
    var next = c.stage >= 4 ? '上市' : G.STAGES[c.stage + 1];
    var money = 0.4 + w.liquidity / 100 + (w.heat[c.ind] - 50) / 200;
    var pct = (growth >= 0 ? '成長 ' : '衰退 ') + Math.abs(Math.round(growth * 100)) + '%';
    var lines = [
      { light: growth >= 0.35 ? 'g' : growth >= 0.05 ? 'y' : 'r', label: '營運成長',
        text: '上一輪募資以來' + pct + '。' + (growth >= 1 ? '翻倍了，投資人會搶著投。' : growth >= 0.35 ? '已經夠募下一輪。' : '要成長 35% 以上，募資機會才明顯。') },
      { light: run >= 9 ? 'g' : run >= 4 ? 'y' : 'r', label: '手上現金', text: '還能撐 ' + run.toFixed(1) + ' 個月。用完就倒閉。' },
      { light: money >= 1.05 ? 'g' : money >= 0.85 ? 'y' : 'r', label: '募資環境',
        text: money >= 1.05 ? '市場資金充足，這個產業有人願意投。' : money >= 0.85 ? '市場資金普通。' : '市場資金緊，募資比較難。' }
    ];
    var timing;
    var wait = Math.max(run - win, gapDays / 30);
    if (wait > 0.5) timing = '公司大約 ' + Math.ceil(wait) + ' 個月後開始找下一輪。';
    else timing = '公司正在找下一輪投資人，每個月都有機會募到。';
    var verdict, light;
    if (run < 4 && growth < 0.35) { light = 'r'; verdict = '危險：現金快用完，成長還不夠募到下一輪。'; }
    else if (growth >= 0.35) { light = 'g'; verdict = '狀況良好，有機會募到' + (c.stage >= 4 ? '最後一輪或上市' : next) + '。'; }
    else if (run >= 9) { light = 'y'; verdict = '還有時間，趁現金夠把成長拉起來。'; }
    else { light = 'y'; verdict = '要注意：成長不夠快，現金也不多了。'; }

    var acts = [];
    var can = function (k) { var h = G.HELPS[k]; return !G.helpWait(c, k) && !(h.board && !m.board); };
    if (wait <= 2 && can('roadshow')) acts.push('roadshow');
    if (run < 4 && can('costCut')) acts.push('costCut');
    if (growth < 0.35) {
      if (can('customer')) acts.push('customer');
      if (can('promote')) acts.push('promote');
      if (S.day - m.advised >= G.ADVISE_WAIT) acts.push('advise');
      if (S.day - m.intro >= G.INTRO_WAIT) acts.push('intro');
      if (run >= 9 && can('expand')) acts.push('expand');
      else if (can('recruit')) acts.push('recruit');
    }
    var exits = [];
    if (c.stage >= 3) exits.push('營運成長超過 15%、股市熱絡時，有機會上市。');
    if (c.stage >= 1) exits.push('營運有成長時，也可能被大公司併購，你會直接拿到現金。');
    return { next: next, light: light, verdict: verdict, lines: lines, timing: timing, acts: acts.slice(0, 3), runLow: run < 6, exits: exits };
  };

  G.resolveCompany = function (d, i, auto) {
    var S = G.S, c = G.company(d.cid);
    if (!c || !c.mine || !c.mine.shares || !alive(c)) return '這家公司的狀況已經變了。';
    if (i !== 0 || auto) {
      return d.type === 'follow' ? '你決定不跟投，持股被稀釋。' : '你婉拒了。' + c.founder + '表示理解。';
    }
    if (S.cash < d.amount) return '現金不夠，這次沒辦法。';
    S.cash -= d.amount;
    if (d.type === 'follow') {
      var fv = S.day - d.day > 30 ? G.markVal(c) : d.val;         // 拖過一個月，照最新估計市值認購
      addStake(c, d.amount, fv);
      S.stats.followed++;
      return '跟投完成。' + (G.closeNeed ? G.closeNeed(c, ['investor'], '你跟投') : '');
    }
    var cheap = d.price || G.markVal(c) * 0.9;
    dilute(c, cheap / (cheap + d.amount));              // 其他股東同額跟進，原有股份被稀釋
    addStake(c, d.amount, cheap + d.amount);
    c.cash += d.amount * 2;
    c.val += d.amount * 2;
    c.mark = G.markVal(c) + d.amount * 2;
    c.extra = (c.extra || 0) + d.amount * 2;
    c.lastRoundDay = S.day - 200;
    S.stats.bridges++;
    if (G.closeNeed) G.closeNeed(c, ['investor'], '你緊急增資');
    S.reputation = clamp(S.reputation + 2, 0, 100);
    return '你出資後，總持股約 ' + (c.mine.shares * 100).toFixed(2) + '%，其他股東同額跟進。' + c.name + '多撐了幾個月。';
  };
})(typeof window !== 'undefined' ? (window.G = window.G || {}) : (globalThis.G = globalThis.G || {}));
