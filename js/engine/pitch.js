// 鯊魚坦克式募資：創業者開價、玩家出價、對手競標
// deal.val 永遠是「創辦人開價的估值」（= askAmount / askPct）
(function (G) {
  var clamp = G.clamp;

  var SAY = {
    accept: ['「好，就依這個條件。」', '「我們接受，期待長期合作。」', '「謝謝您的信任，我們會善用這筆資金。」', '「條件合理，我同意。」'],
    counter: ['「條件若能再調整，我們可以接受。」', '「我們很希望與您合作，但這個估值很難向團隊與既有股東交代。」', '「是否各讓一步？」'],
    reject: ['「這個估值與我們的認知落差太大。」', '「以目前的研發進度，我們認為公司價值高於此。」', '「謝謝您的時間，但這個價格我們無法接受。」'],
    walk: ['「看來雙方期望差距過大，這次先不合作。祝投資順利。」', '「我們決定與其他投資人洽談。」']
  };
  var say = function (k) { return G.pick(SAY[k]); };
  var pctText = function (p) { return (p < 1 ? Math.round(p * 1000) / 1000 : Math.round(p * 100) / 100) + '%'; };
  G.pctText = pctText;

  // 開價：金額與出讓股份。val 是公司的合理估值，簡報越漂亮開得越高
  G.makeTerms = function (c) {
    var pct = G.pick(c.late ? [8, 10, 12, 15, 15, 20] : [5, 8, 10, 10, 12, 15, 20]);
    var greed = 1.02 + c.hype * 0.35;
    var amount = Math.max(20000, Math.round(c.val * greed * pct / 100 / 5000) * 5000);
    return {
      askAmount: amount, askPct: pct, val: Math.round(amount / pct * 100),
      reserve: clamp(0.72 + c.hype * 0.18 + G.gauss() * 0.05, 0.66, 0.96),   // 底價＝開價的幾成
      patience: 3, offers: [], plans: [], counter: null
    };
  };

  // 舊存檔裡進行中的提案補上開價
  G.dealTerms = function (c) {
    var d = c.deal;
    if (!d || d.askAmount) return d;
    d.askAmount = c.raise || Math.round(d.val * 0.1);
    d.askPct = Math.round(d.askAmount / d.val * 1000) / 10;
    d.reserve = 0.85;
    d.patience = 3;
    d.offers = [];
    d.counter = null;
    d.plans = d.plans || [];
    return d;
  };

  // 創辦人願意接受的最低估值
  G.floorValue = function (c, opts) {
    var S = G.S, d = c.deal;
    var floor = d.val * d.reserve;
    var charm = clamp((S.reputation - 30) / 600 + (S.network - 25) / 900, -0.1, 0.12);
    floor *= (1 - charm) * (1 + (S.world.liquidity - 55) / 600);
    if (opts && opts.promise) floor *= 0.9;
    if (opts && opts.partner) floor *= 0.93;
    d.offers.forEach(function (o) { floor = Math.max(floor, o.val * 0.95 * (1 - charm / 2)); });
    // 對手出得比開價還高時，創辦人會選出價最高的：你要贏過他（名聲與人脈好，可以少出幾 %）
    var bar = G.rivalBar(c);
    if (bar > d.val) return Math.max(bar, Math.min(floor, d.val));
    return Math.min(floor, d.val);          // 沒有人出得比開價高：照開價給，一定成交
  };
  // 對手目前出的最高估值（折算你的名聲優勢）；沒有就是 0
  G.rivalBar = function (c) {
    var S = G.S, d = c.deal, best = 0;
    if (!d || !d.offers) return 0;
    var charm = clamp((S.reputation - 30) / 600 + (S.network - 25) / 900, -0.1, 0.12);
    d.offers.forEach(function (o) { best = Math.max(best, o.val); });
    return Math.round(best * (1 - Math.max(0, charm) / 2));
  };

  // 出價：amount 為內部金額（×G.FX＝台幣）、pct 要拿的股份（%）。opts: { partner, doubleCross, promise }
  G.offer = function (cid, amount, pct, opts) {
    opts = opts || {};
    var S = G.S, c = G.company(cid);
    if (!c || !c.deal) return { ok: false, msg: '這個案子已經結束了。' };
    var cf = G.conflictOf && G.conflictOf(c);
    if (cf) return { ok: false, msg: cf };
    var d = G.dealTerms(c);
    amount = Number(amount);
    pct = Number(pct);
    if (!(amount >= 5000)) return { ok: false, msg: '最少要出 ' + G.money(5000) + '。' };
    if (!(pct > 0 && pct <= 45)) return { ok: false, msg: '股份請填 0 到 45% 之間。' };
    if (amount > S.cash) return { ok: false, msg: '現金不夠。' };
    if (amount > d.askAmount * 2) return { ok: false, msg: c.founder + '：「我們只需要募 ' + G.money(d.askAmount) + ' 左右，拿太多錢反而會亂花。」' };
    if (opts.promise && S.energy < 3) return { ok: false, msg: '承諾親自輔導需要 3 點精力。' };

    var val = Math.round(amount / pct * 100);
    var floor = G.floorValue(c, opts);
    if (val >= floor * 0.999) {
      var ask = d.val;
      d.val = val;
      var r = G.invest(cid, amount, opts);
      if (!r.ok) { d.val = ask; return r; }
      if (opts.promise) {
        S.energy -= 3;
        c.q = Math.max(c.q, Math.min(0.9, c.q + 0.04 * G.aidUse(c)));
        c.mine.advised = S.day;
        S.stats.helps++;
      }
      return { ok: true, status: 'accept', msg: c.founder + '：' + say('accept') + '　你出 ' + G.money(amount) + '，拿到 ' + pctText(pct) + '。' + (r.msg.indexOf('投資完成。') === 0 ? r.msg.slice(5) : r.msg) };
    }

    d.patience--;
    var rival = d.offers.slice().sort(function (a, b) { return b.val - a.val; })[0];
    var why = rival && val < rival.val * 0.95 ? '　「而且' + G.rival(rival.rid).name + '給的條件更好。」' : '';
    if (d.patience <= 0) {
      var out = '';
      if (rival) {
        G.rivalBuy(G.rival(rival.rid), c, rival.amount, rival.val);
        out = '轉身接受了' + G.rival(rival.rid).name + '的條件。';
      }
      G.closeDeal(c);
      c.looked = true;
      return { ok: true, status: 'walk', msg: c.founder + '：' + say('walk') + (out ? '　' + out : '') };
    }
    c.looked = true;
    // 出價太低，創辦人可能直接離席（壓得越兇、越是第二次，機率越高）
    var ratio = val / floor;
    var pWalk = clamp((0.92 - ratio) * 2.2, 0, 0.8) + (d.patience <= 1 && ratio < 0.92 ? 0.25 : 0);
    if (G.chance(pWalk)) {
      var taker = '';
      if (rival) { G.rivalBuy(G.rival(rival.rid), c, rival.amount, rival.val); taker = '轉身接受了' + G.rival(rival.rid).name + '的條件。'; }
      G.closeDeal(c);
      return { ok: true, status: 'walk', msg: c.founder + '：「這個價格是對我們的侮辱，今天就到這裡。」' + (taker ? '　' + taker : '') };
    }
    if (val >= floor * 0.7) {
      // 還價：靠近底價，但不會因為你一再壓價就讓到底
      var cv = floor + (d.val - floor) * (0.25 + 0.15 * (d.patience - 1));
      var cp = Math.floor(amount / cv * 10000) / 100;
      d.counter = { amount: amount, pct: cp };
      return { ok: true, status: 'counter', msg: c.founder + '：' + say('counter') + '　「' + G.money(amount) + '，給你 ' + pctText(cp) + '。」' + why };
    }
    d.counter = null;
    return { ok: true, status: 'reject', msg: c.founder + '：' + say('reject') + why };
  };

  G.acceptCounter = function (cid, opts) {
    var c = G.company(cid);
    if (!c || !c.deal || !c.deal.counter) return { ok: false, msg: '這個還價已經失效了。' };
    var k = c.deal.counter;
    return G.offer(cid, k.amount, k.pct, opts);
  };

  // ---------- 對手出價 ----------

  G.rivalMakeOffer = function (r, c) {
    var d = c.deal;
    var range = G.rivalProf(r).bid;
    var val = Math.round(d.val * G.range(range[0], range[1]) * (r.pumped[c.id] ? 1.35 : 1));
    var amount = Math.min(G.rivalTicket(r, c), d.askAmount, r.cash);
    var closes = Math.min(d.expires, G.S.day + G.int(3, 6));
    d.offers.push({ rid: r.id, amount: amount, val: val, closes: closes });
    if (!c.looked && !c.mine) return;                 // 你沒看過的案子，不拿對手出價洗版
    var p = amount / val * 100, share = p < 1 ? '估值 ' + G.money(val) : '我要 ' + pctText(p);
    var lines = {
      jia: '「這題材正熱，' + G.money(amount) + '，' + share + '，今天就簽。」',
      shen: '「' + G.money(amount) + '，' + share + '。條件我看過了，只在這個價格。」',
      tang: '「' + G.money(amount) + '，' + share + '。錢不是問題，我要的是位子。」',
      lin: '「技術我看懂了。' + G.money(amount) + '，' + share + '，我願意陪你們走完這段。」',
      zhou: '「這個領域我有耐心。' + G.money(amount) + '，' + share + '，不急著要回報。」',
      chen: '「消費者會買單。' + G.money(amount) + '，' + share + '。」',
      guo: '「沒人搶才是機會。' + G.money(amount) + '，' + share + '，但價格不能高。」',
      cai: '「看到有人關注，我也想參與。' + G.money(amount) + '，' + share + '。」',
      wu: '「我自己創過業，信你們這個團隊。' + G.money(amount) + '，' + share + '。」',
      ye: '「已通過內部評估。' + G.money(amount) + '，' + share + '，附標準條款。」'
    };
    G.log({ type: 'rival', rid: r.id, cid: c.id, title: r.name + '對 ' + c.name + ' 出價',
      body: (lines[r.id] || '「' + G.money(amount) + '，' + share + '。」') + '創辦人說要考慮幾天。', stop: !!c.looked });
  };

  // 創辦人考慮完，接受對手的條件
  G.rivalTake = function (c, o) {
    var d = c.deal, r = G.rival(o.rid);
    d.offers.splice(d.offers.indexOf(o), 1);
    if (r.cash < o.amount) return;
    G.rivalBuy(r, c, o.amount, o.val);
    d.taken = (d.taken || 0) + o.amount;
    var quiet = !c.looked && !c.mine;                 // 你沒看過的案子，不洗版
    if (G.chance(r.close) && (!c.late || d.taken >= d.askAmount * 0.5)) {
      if (!quiet) G.log({ type: 'rival', rid: r.id, cid: c.id, title: c.name + ' 接受了' + r.name + '的條件', body: '握手成交，這輪額滿了。', stop: !c.mine && !!c.looked });
      G.closeDeal(c);
    } else if (!quiet) {
      G.log({ type: 'rival', rid: r.id, cid: c.id, title: r.name + '投了 ' + c.name, body: '這輪還有一點額度。' });
    }
  };
})(typeof window !== 'undefined' ? (window.G = window.G || {}) : (globalThis.G = globalThis.G || {}));
