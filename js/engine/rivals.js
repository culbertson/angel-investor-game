// 對手：搶案、合作、互坑。他們只能看到帶雜訊的線索，不能作弊
(function (G) {
  var clamp = G.clamp;

  G.initRivals = function () {
    G.S.rivals = G.RIVALS.map(function (r) {
      return { id: r.id, name: r.name, nick: r.nick, desc: r.desc, cash: r.cash, start: r.cash, ticket: r.ticket, close: r.close, relation: 0, grudge: 0, lastTrade: -99, views: {}, skip: {}, pumped: {} };
    });
    G.ensureRivals();
  };
  G.rival = function (id) { return G.S.rivals.filter(function (r) { return r.id === id; })[0]; };
  // 對手的風格資料（存檔裡只記現金、關係等狀態，風格每次從資料讀）
  var prof = G.rivalProf = function (r) { return G.RIVALS.filter(function (x) { return x.id === r.id; })[0] || G.RIVALS[0]; };

  // 舊存檔補上後來新增的對手；每個對手另有「最近關注」的產業，會隨時間轉向
  G.ensureRivals = function () {
    var S = G.S;
    G.RIVALS.forEach(function (x) {
      if (S.rivals.some(function (r) { return r.id === x.id; })) return;
      S.rivals.push({ id: x.id, name: x.name, nick: x.nick, desc: x.desc, cash: x.cash, start: x.cash, ticket: x.ticket, close: x.close, relation: 0, grudge: 0, lastTrade: -99, views: {}, skip: {}, pumped: {} });
    });
    S.rivals.forEach(function (r) {
      if (!r.focus) r.focus = G.RIVALS.some(function (x) { return x.id === r.id && x.inds; }) ? [] : [G.pick(Object.keys(G.INDUSTRIES))];
    });
  };
  // 這個對手這次願意出的金額：越後面的輪次，出手越大（但不超過手上現金的四成）
  // 手上現金太少就先不出手（保命錢）；計畫、抬價、邀約都用同一個標準
  G.rivalActive = function (r) { return r.cash >= r.start * 0.15; };
  G.rivalTicket = function (r, c) {
    var m = c && c.stage ? [1, 2.5, 5, 8, 8][c.stage] : 1;
    return Math.min(r.ticket * m, Math.max(r.ticket, r.cash * 0.4));
  };

  // final=true 時，未上市股份和玩家一樣打折
  G.rivalWorth = function (r, final) {
    var v = r.cash;
    G.listCompanies().forEach(function (c) {
      var h = c.rivals && c.rivals[r.id];
      if (!h || c.status === 'dead' || c.status === 'acq' || c.status === 'done') return;
      v += h.shares * (c.status === 'ipo' ? c.exitVal : G.markVal(c)) * (final ? (c.status === 'ipo' ? 0.9 : 0.6) : 1);
    });
    return v;
  };

  // 對手對一家公司的看法（0–1）
  G.rivalScore = function (r, c) {
    if (r.views[c.id] == null) {
      var p = prof(r), w = p.w, heat = G.S.world.heat[c.ind] / 100;
      var v = (w.heat || 0) * heat + (w.q || 0) * c.q + (w.integ || 0) * c.integ + (w.eff || 0) * c.eff + (w.hype || 0) * c.hype + (w.cold || 0) * (1 - heat);
      if (p.inds && p.inds[c.ind]) v += p.inds[c.ind]; else if (p.only) v -= 0.6;                 // 只看本行：不是本行幾乎不會出手
      if (r.focus && r.focus.indexOf(c.ind) >= 0) v += 0.1;
      if (p.stage) v += c.stage >= p.stage[0] && c.stage <= p.stage[1] ? 0.05 : p.hardStage ? -0.6 : -0.3;
      if (p.herd) {
        var n = G.S.rivals.filter(function (o) { var h = o !== r && c.rivals && c.rivals[o.id]; return h && h.shares > 0; }).length;
        v += Math.min(0.24, p.herd * n);
      }
      r.views[c.id] = v + G.gauss() * p.noise;
    }
    return r.views[c.id];
  };


  // 新案子出現時，每個對手決定要不要出手、哪天出手
  G.rivalConsider = function (c) {
    var S = G.S;
    c.deal.plans = [];
    c.deal.offers = [];
    S.rivals.forEach(function (r) {
      delete r.views[c.id];
      if (r.cash >= G.rivalTicket(r, c) && G.rivalActive(r) && G.rivalScore(r, c) > prof(r).th && G.chance(prof(r).look || 1)) {
        var rush = r.grudge > 40 ? 0.3 : 1;
        c.deal.plans.push({ rid: r.id, day: S.day + Math.max(1, Math.round(G.int(2, 7) * rush)) });
      }
    });
  };

  G.rivalBuy = function (r, c, amount, val) {
    amount = Math.min(amount, r.cash);
    if (amount <= 0) return;
    r.cash -= amount;
    var h = c.rivals[r.id] || (c.rivals[r.id] = { invested: 0, shares: 0 });
    h.invested += amount;
    h.shares += amount / val;
  };

  G.rivalDay = function () {
    var S = G.S;
    G.listCompanies().forEach(function (c) {
      if (!c.deal) return;
      G.dealTerms(c);
      c.deal.offers.slice().forEach(function (o) {
        if (c.deal && S.day >= o.closes) G.rivalTake(c, o);
      });
      if (!c.deal) return;
      c.deal.plans.slice().forEach(function (plan) {
        if (S.day < plan.day) return;
        c.deal.plans.splice(c.deal.plans.indexOf(plan), 1);
        var r = G.rival(plan.rid);
        if (r.skip[c.id] || r.cash < r.ticket || !G.rivalActive(r)) return;   // 對手也會留點保命錢
        if (r.busy > S.day) { c.deal.plans.push({ rid: r.id, day: r.busy }); return; }         // 同時間顧不了太多案子
        r.busy = S.day + G.int(4, 9);
        G.rivalMakeOffer(r, c);
      });
    });
  };

  G.rivalAfterDeath = function (c) {
    G.S.rivals.forEach(function (r) {
      var h = c.rivals[r.id];
      if (!h) return;
      h.shares = 0;
      if (h.dumped && G.S.day - h.dumped < 365) {
        r.grudge += 40;
        r.relation = clamp(r.relation - 30, -100, 100);
        G.S.reputation = clamp(G.S.reputation - 5, 0, 100);
        G.log({ type: 'rival', rid: r.id, title: r.name + '發現自己被倒貨了', body: '「你出售時應該已經知情。」對方在業界公開表達不滿。', stop: true });
      }
    });
  };

  // ---------- 玩家對對手的行動 ----------
  function spend(n) {
    if (G.S.energy < n) return false;
    G.S.energy -= n;
    return true;
  }
  function caught(r, p, msg) {
    if (!G.chance(p)) return '';
    r.relation = clamp(r.relation - 30, -100, 100);
    r.grudge += 35;
    G.S.reputation = clamp(G.S.reputation - 8, 0, 100);
    G.log({ type: 'rival', rid: r.id, title: r.name + '識破了你', body: msg, stop: false });
    return ' 但是被' + r.name + '識破了！';
  }

  // 換情報：拿到一條關於某提案或持股的線索，真假不保證
  G.tradeInfo = function (rid, cid) {
    var S = G.S, r = G.rival(rid), c = G.company(cid);
    if (!r || !c || c.status !== 'alive') return { ok: false, msg: '現在沒辦法。' };
    if (S.day - r.lastTrade < 21) return { ok: false, msg: r.name + '：「我們剛交換過意見，目前沒有新的資訊。」' };
    if (r.relation < -45) return { ok: false, msg: r.name + '沒有回覆你的訊息。' };
    if (!spend(1)) return { ok: false, msg: '精力不夠。' };
    r.lastTrade = S.day;
    var aspect = G.pick(Object.keys(G.ASPECTS));
    var lie = G.chance(clamp(0.08 + r.grudge / 120 - r.relation / 400, 0, 0.8));
    var score = G.trueScore(c, aspect) + G.gauss() * prof(r).sharp;
    if (lie) score = 1 - score;
    var text = G.clueFor(c, aspect, score);
    c.notes.push({ aspect: aspect, text: '（' + r.name + '說的）' + text, day: -999 });
    r.relation = clamp(r.relation + 4, -100, 100);
    return { ok: true, msg: r.name + '透露「' + G.ASPECTS[aspect] + '」方面：' + text };
  };

  G.spreadRumor = function (rid, cid) {
    var r = G.rival(rid), c = G.company(cid);
    if (!r || !c || !c.deal) return { ok: false, msg: '這個案子已經結束了。' };
    if (r.skip[cid]) return { ok: false, msg: '對方已經信了。' };
    if (!spend(2)) return { ok: false, msg: '精力不夠。' };
    G.applyPlayerFx({ shady: 7 });
    G.S.stats.betrayals++;
    var worked = G.chance(prof(r).fool);
    if (worked) {
      r.skip[cid] = true;
      c.deal.offers = c.deal.offers.filter(function (o) { return o.rid !== rid; });
    }
    var out = worked ? r.name + '信了，打算跳過這案子。' : r.name + '似乎沒上當。';
    return { ok: true, msg: '你放出風聲：「' + c.name + '的帳有問題。」' + out + caught(r, 0.22, '假消息的源頭查到你身上。') };
  };

  G.pumpDeal = function (rid, cid) {
    var S = G.S, r = G.rival(rid), c = G.company(cid);
    if (!r || !c || !c.deal) return { ok: false, msg: '這個案子已經結束了。' };
    if (r.pumped[cid]) return { ok: false, msg: '價格已經抬上去了。' };
    if (r.cash < r.ticket || !G.rivalActive(r)) return { ok: false, msg: r.name + '最近手頭很緊，沒有出手的打算，抬價沒有用。' };
    if (!spend(2)) return { ok: false, msg: '精力不夠。' };
    S.stats.betrayals++;
    G.applyPlayerFx({ shady: 4 });
    var worked = G.chance(prof(r).pump);
    var msg = '你對外表示非常看好、有意投資' + c.name + '。';
    if (worked) {
      r.pumped[cid] = true;
      c.deal.reserve = Math.min(1, c.deal.reserve * 1.08);
      var o = c.deal.offers.filter(function (x) { return x.rid === rid; })[0];
      if (o) o.val = Math.round(o.val * 1.35);
      else if (!c.deal.plans.some(function (p) { return p.rid === rid; })) c.deal.plans.push({ rid: rid, day: S.day + G.int(1, 3) });
      msg += r.name + '決定提高價格爭取（創辦人的期望估值也隨之提高）。';
    } else msg += r.name + '不為所動。';
    return { ok: true, msg: msg + caught(r, 0.18, '你的意圖被看穿。') };
  };

  // 把持股賣給市場或對手
  G.stakePrice = function (cid, to) {
    var S = G.S, c = G.company(cid);
    if (!c || !c.mine || c.status !== 'alive') return 0;
    var base = G.stakeValue(c);
    if (to && to !== 'market') {
      var r = G.rival(to);
      var view = G.rivalScore(r, c);
      return Math.round(base * clamp(0.45 + view * 0.7 + r.relation / 500, 0.4, 1.1));
    }
    var health = c.traction / c.lastTraction;
    var fresh = c.mine.since != null && S.day - c.mine.since < 365 ? 0.85 : 1;      // 剛投資不久就想脫手，買方出價更低
    return Math.round(base * clamp(0.65 + S.world.liquidity / 500 + (health - 1) * 0.3, 0.5, 0.95) * fresh);
  };
  // 為什麼現在不能賣（沒有限制回傳空字串）
  G.sellBlock = function (c, to) {
    var wait = G.transferWait(c);
    if (wait) return '新取得的股份依約 ' + G.LOCK_DAYS + ' 天內不得轉讓，還要 ' + wait + ' 天。';
    if (to && c.mine.boughtFrom === to && G.S.day - c.mine.boughtDay < 730) return G.rival(to).name + '剛把這批股份讓給你，不會再買回去。';
    return '';
  };
  G.sellStake = function (cid, to) {
    var S = G.S, c = G.company(cid);
    var price = G.stakePrice(cid, to);
    if (!price) return { ok: false, msg: '這筆持股現在賣不掉。' };
    var block = G.sellBlock(c, to);
    if (block) return { ok: false, msg: block };
    var msg;
    if (to && to !== 'market') {
      var r = G.rival(to);
      if (r.cash < price) return { ok: false, msg: r.name + '：「目前資金調度上無法承接。」' };
      if (G.rivalScore(r, c) < 0.45 || r.relation < -40) return { ok: false, msg: r.name + '沒興趣接手。' };
      r.cash -= price;
      var h = c.rivals[r.id] || (c.rivals[r.id] = { invested: 0, shares: 0 });
      h.invested += price;
      h.shares += c.mine.shares;
      if (G.runway(c) < 5) { h.dumped = S.day; S.stats.betrayals++; }
      else r.relation = clamp(r.relation + 5, -100, 100);
      msg = '賣給' + r.name + '，入帳 ' + G.money(price) + '。';
    } else {
      if (S.world.liquidity < 20 && G.chance(0.5)) return { ok: false, msg: '市場太冷，找不到買家。' };
      msg = '透過仲介轉讓，入帳 ' + G.money(price) + '。';
    }
    S.cash += price;
    S.stats.returned += price;
    c.mine.returned += price;
    c.mine.shares = 0;
    c.mine.board = false;
    c.mine.sold = true;
    G.dropCompanyAsks(cid);
    G.log({ type: 'msg', cid: cid, title: '出售持股：' + c.name, body: msg });
    return { ok: true, msg: msg };
  };

  // 持股賣掉後，這家公司的跟投／過橋詢問就作廢
  G.dropCompanyAsks = function (cid) {
    G.S.decisions = G.S.decisions.filter(function (d) { return !(d.cid === cid && (d.type === 'follow' || d.type === 'bridge' || d.type === 'rivalBuy')); });
  };

  // ---------- 對手主動找你 ----------
  function inviteTick() {
    var S = G.S;
    if (!G.chance(0.45)) return;
    if (S.decisions.some(function (d) { return d.type.indexOf('rival') === 0; })) return;
    var able = S.rivals.filter(G.rivalActive);
    if (!able.length) return;
    var r = G.pick(able);
    var deals = G.dealList().filter(function (c) { return !c.mine && G.rivalScore(r, c) > prof(r).th - 0.08 && !(c.rivals[r.id]); });
    var held = G.portfolio().filter(function (c) { return c.status === 'alive' && c.mine.shares > 0 && !c.own && !G.transferWait(c); });
    var theirs = G.listCompanies().filter(function (c) { return c.status === 'alive' && c.rivals && c.rivals[r.id] && c.rivals[r.id].shares > 0 && !c.mine; });
    var kind = G.pick(['invite', 'buy', 'sell']);
    if (kind === 'invite' && deals.length && r.relation > -25) {
      var c = G.pick(deals), mine = 25000 * [1, 2.5, 5, 8, 8][c.stage || 0];       // 後面的輪次，邀你的金額也比較大
      G.ask({ type: 'rivalInvite', rid: r.id, cid: c.id, amount: mine, expires: Math.min(c.deal.expires, S.day + 10), title: r.name + '邀你合投 ' + c.name, body: '「這個案子我看好，要不要一起投？你的部分 ' + G.money(mine) + '。」', options: ['合投 ' + G.money(mine), '婉拒'] });
    } else if (kind === 'buy' && held.length && r.relation > -30) {
      var h = G.pick(held);
      var offer = Math.round(G.stakeValue(h) * clamp(0.4 + G.rivalScore(r, h) * 0.9, 0.5, 1.4));
      if (offer > 3000 && r.cash >= offer) {
        G.ask({ type: 'rivalBuy', rid: r.id, cid: h.id, amount: offer, title: r.name + '想買你的 ' + h.name + ' 持股', body: '出價 ' + G.money(offer) + '（帳面價值 ' + G.money(G.stakeValue(h)) + '）。對方是真的看好，還是知道什麼？', options: ['賣', '不賣'] });
      }
    } else if (kind === 'sell' && theirs.length) {
      var bad = theirs.filter(function (x) { return G.runway(x) < 6; });
      var t = r.grudge > 30 && bad.length ? G.pick(bad) : G.pick(theirs);
      var price = Math.round(Math.max(10000, t.rivals[r.id].shares * G.markVal(t) * G.range(0.85, 1.02)) / 1000) * 1000;
      if (price > S.cash) return;
      G.ask({ type: 'rivalSell', rid: r.id, cid: t.id, amount: price, title: r.name + '想把 ' + t.name + ' 的股份讓給你', body: '「我有資金調度需求，' + (t.rivals[r.id].shares * 100).toFixed(2) + '% 持股，' + G.money(price) + ' 轉讓。」目前公司估計市值 ' + G.money(G.markVal(t)) + '。接手後 ' + G.LOCK_DAYS + ' 天內不得再轉讓。', options: ['買下 ' + G.money(price), '不買'] });
    }
  }

  function sabotageTick() {
    var S = G.S;
    S.rivals.forEach(function (r) {
      if (r.grudge <= 25 || !G.chance(Math.min(0.5, r.grudge / 200))) return;
      var held = G.portfolio().filter(function (c) { return c.status === 'alive' && c.mine.shares > 0; });
      if (!held.length) return;
      var c = G.pick(held);
      c.traction *= 0.82;
      r.grudge = Math.max(0, r.grudge - 25);
      G.log({ type: 'rival', rid: r.id, cid: c.id, title: '有人在放 ' + c.name + ' 的負面消息', body: '客戶開始打電話詢問。業界傳言源頭是' + r.name + '。', stop: true });
    });
  }

  G.rivalMonth = function () {
    var S = G.S;
    S.rivals.forEach(function (r) {
      r.cash += r.start * 0.004;                  // 本業收入
      if (r.cash < r.start * 0.3) r.cash += r.start * 0.006;     // 手上錢少時，會有新資金進來（基金募資、獲利了結）
      var move = S.history.length ? S.world.stocks / S.history[S.history.length - 1].stocks - 1 : 0;
      r.cash = Math.max(0, r.cash * (1 + move * 0.5 + 0.0015));   // 閒錢也放在股市
      r.grudge = Math.max(0, r.grudge - 2);
      r.relation = clamp(r.relation * 0.98, -100, 100);
    });
    focusShift();
    inviteTick();
    sabotageTick();
  };

  // 偏好不是一輩子不變：每隔一陣子，對手會轉去關注另一個產業
  function focusShift() {
    var S = G.S, inds = Object.keys(G.INDUSTRIES), w = S.world;
    S.rivals.forEach(function (r) {
      var p = prof(r);
      if (p.only || p.noshift || !G.chance(0.05)) return;
      var pool = inds.filter(function (k) { return (r.focus || []).indexOf(k) < 0; });
      var pickInd;
      if (r.id === 'jia') pickInd = pool.slice().sort(function (a, b) { return w.heat[b] - w.heat[a]; })[0];
      else if (r.id === 'guo') pickInd = pool.slice().sort(function (a, b) { return w.heat[a] - w.heat[b]; })[0];
      else pickInd = G.pick(pool);
      r.focus = [pickInd];
      var nm = G.INDUSTRIES[pickInd], say = G.pick([
        '業界傳出' + r.name + '（' + r.nick + '）開始積極看' + nm + '的案子，你們看同一批提案時，可能會更常撞在一起。',
        r.name + '最近在' + nm + '圈走動頻繁，不少創業者說剛見過他。',
        '有投資圈朋友透露，' + r.name + '近期把' + nm + '列為重點，已經約了幾場簡報。']);
      G.log({ type: 'rival', rid: r.id, title: r.name + '近期轉向「' + nm + '」', body: say });
    });
  }

  G.resolveRival = function (d, i) {
    var S = G.S, r = G.rival(d.rid), c = G.company(d.cid);
    if (i !== 0) {
      r.relation = clamp(r.relation - 2, -100, 100);
      return '你婉拒了' + r.name + '。';
    }
    if (!c || c.status !== 'alive') return '狀況已經變了。';
    var cf = G.conflictOf && G.conflictOf(c);
    if (cf) return cf;
    if (d.type === 'rivalInvite') {
      if (!c.deal) return '這輪已經結束了。';
      if (S.cash < d.amount) return '現金不夠。';
      S.cash -= d.amount;
      var ask = G.dealTerms(c).askAmount, theirs0 = Math.min(G.rivalTicket(r, c), ask);
      G.addStake(c, d.amount, c.deal.val);
      G.rivalBuy(r, c, theirs0, c.deal.val);
      if (G.earnsBoard(c)) c.mine.board = true;
      c.introUntil = S.day + 365;
      if (!c.late || d.amount + theirs0 >= ask * 0.5) G.closeDeal(c);
      r.relation = clamp(r.relation + 10, -100, 100);
      return '合投完成。';
    }
    if (d.type === 'rivalBuy') {
      if (!c.mine || !c.mine.shares) return '你已經沒有這筆持股了。';
      if (r.cash < d.amount) return r.name + '資金調度不及，這次作罷。';
      r.cash -= d.amount;
      var h = c.rivals[r.id] || (c.rivals[r.id] = { invested: 0, shares: 0 });
      h.invested += d.amount;
      h.shares += c.mine.shares;
      S.cash += d.amount;
      S.stats.returned += d.amount;
      c.mine.returned += d.amount;
      c.mine.shares = 0;
      c.mine.board = false;
      c.mine.sold = true;
      r.relation = clamp(r.relation + 6, -100, 100);
      G.dropCompanyAsks(c.id);
      return '成交，入帳 ' + G.money(d.amount) + '。';
    }
    var theirs = c.rivals[r.id];
    if (!theirs || !theirs.shares) return '對方已經賣掉了。';
    if (S.cash < d.amount) return '現金不夠。';
    S.cash -= d.amount;
    G.addStake(c, d.amount, d.amount / theirs.shares);
    c.mine.boughtFrom = r.id;
    c.mine.boughtDay = S.day;
    r.cash += d.amount;
    theirs.shares = 0;
    r.relation = clamp(r.relation + 8, -100, 100);
    return '你接手了' + r.name + '的持股。';
  };
})(typeof window !== 'undefined' ? (window.G = window.G || {}) : (globalThis.G = globalThis.G || {}));
