// 定存、大盤、房地產、借款、淨值、決定、結局、成就
(function (G) {
  var clamp = G.clamp;
  var PROP_BASE = 150000;

  G.stockValue = function () { return G.S.stockUnits * G.S.world.stocks; };
  G.propertyPrice = function () { return Math.round(PROP_BASE * G.S.world.housing / 100); };
  G.propertyValue = function () { return G.S.props.length * G.propertyPrice(); };
  G.stakesValue = function () {
    return G.portfolio().reduce(function (s, c) { return s + G.stakeValue(c); }, 0);
  };
  G.netWorth = function () {
    var S = G.S;
    return S.cash + S.deposit + G.stockValue() + G.holdingsValue() + G.propertyValue() + G.stakesValue() + G.earnoutValue() - S.loan;
  };
  G.loanRate = function () { return G.S.world.rate + (G.S.char === 'banker' ? 2.5 : 4.5); };
  G.depositRate = function () { return Math.max(0, G.S.world.rate - 0.6); };
  G.maxLoan = function () {
    var S = G.S;
    var assets = S.deposit + G.stockValue() + G.holdingsValue() * 0.8 + G.propertyValue() + 80000 + S.reputation * 1000;
    return Math.round(assets * (S.char === 'banker' ? 0.65 : 0.45) / 1000) * 1000;
  };

  var bad = function (m) { return { ok: false, msg: m }; };
  var good = function (m) { return { ok: true, msg: m }; };
  var valid = function (a) { return typeof a === 'number' && isFinite(a) && a > 0; };

  G.depositIn = function (a) {
    var S = G.S;
    a = Math.min(a, S.cash);
    if (!valid(a)) return bad('沒有可存的現金。');
    S.cash -= a; S.deposit += a;
    return good('存入 ' + G.money(a) + '。');
  };
  G.depositOut = function (a) {
    var S = G.S;
    if (S.frozenUntil > S.day) return bad('銀行風波，存款暫時凍結到 ' + G.dateText(S.frozenUntil) + '。');
    a = Math.min(a, S.deposit);
    if (!valid(a)) return bad('沒有定存可領。');
    S.deposit -= a; S.cash += a;
    return good('領回 ' + G.money(a) + '。');
  };
  G.buyStocks = function (a) {
    var S = G.S;
    a = Math.min(a, S.cash);
    if (!valid(a)) return bad('沒有可用的現金。');
    S.cash -= a;
    S.stockUnits += a * 0.998 / S.world.stocks;
    S.stockCost += a;
    return good('買進大盤 ' + G.money(a) + '。');
  };
  G.sellStocks = function (a) {
    var S = G.S, v = G.stockValue();
    a = Math.min(a, v);
    if (!valid(a)) return bad('你沒有股票。');
    var frac = a / v;
    S.stockUnits *= 1 - frac;
    S.stockCost *= 1 - frac;
    S.cash += a * 0.998;
    return good('賣出大盤 ' + G.money(a) + '。');
  };
  G.buyProperty = function () {
    var S = G.S, p = G.propertyPrice(), total = Math.round(p * 1.02);
    if (S.cash < total) return bad('現金不夠（含手續費要 ' + G.money(total) + '）。');
    S.cash -= total;
    S.props.push({ cost: total, day: S.day });
    return good('買下一間小套房。每月會收租。');
  };
  G.sellProperty = function () {
    var S = G.S;
    if (!S.props.length) return bad('你沒有房子。');
    var got = Math.round(G.propertyPrice() * 0.96);
    S.props.shift();
    S.cash += got;
    return good('賣掉一間房，入帳 ' + G.money(got) + '。');
  };
  G.borrow = function (a) {
    var S = G.S;
    a = Math.min(a, G.maxLoan() - S.loan);
    if (!valid(a)) return bad('銀行不肯再借了。');
    S.loan += a; S.cash += a;
    return good('借到 ' + G.money(a) + '，年利率 ' + G.loanRate().toFixed(1) + '%。');
  };
  G.repay = function (a) {
    var S = G.S;
    a = Math.min(a, S.loan, S.cash);
    if (!valid(a)) return bad('沒有可還的款項。');
    S.loan -= a; S.cash -= a;
    return good('還款 ' + G.money(a) + '。');
  };

  // 借款追繳：借款超過可變現資產的 75% 時銀行發出通知，30 天內沒補足就強制賣出（先大盤、再個股、再房子），直到降到 55%
  G.loanCover = function () {
    var S = G.S;
    return S.cash + S.deposit + G.stockValue() + G.holdingsValue() + G.propertyValue() + G.stakesValue() * 0.5;
  };
  G.loanRatio = function () { var c = G.loanCover(); return S_loan() / Math.max(1, c); };
  function S_loan() { return G.S.loan || 0; }
  function marginCheck() {
    var S = G.S;
    if (!(S.loan > 0)) { S.marginDay = null; return; }
    var ratio = G.loanRatio();
    if (ratio <= 0.75) { S.marginDay = null; return; }
    if (S.marginDay == null) {
      S.marginDay = S.day;
      G.log({ type: 'msg', title: '銀行追繳通知', body: '你的借款 ' + G.money(S.loan) + '，已超過可變現資產的 ' + Math.round(ratio * 100) + '%。銀行要求三十天內還款或補足擔保，否則將強制賣出你的股票與房產。', major: true, stop: true });
      return;
    }
    if (S.day - S.marginDay < 30) return;
    var need = Math.max(0, (S.loan - 0.55 * G.loanCover()) / 0.45), did = [];
    var pay = Math.min(S.cash, need); need -= pay;
    if (need > 0 && S.stockUnits > 0) { var v = Math.min(G.stockValue(), need); G.sellStocks(v * 1.01); need -= v; did.push('大盤'); }
    Object.keys(S.holdings).forEach(function (id) {
      if (need <= 0) return;
      var hv = Math.min(G.holdingValue(id), need);
      if (hv > 0) { G.sellStock(id, hv * 1.01, true); need -= hv; did.push(G.stock(id).name); }
    });
    while (need > 0 && S.props.length) { need -= G.propertyPrice() * 0.96; G.sellProperty(); did.push('房子'); }
    var back = Math.min(S.loan, S.cash);
    if (back > 0) { S.loan -= back; S.cash -= back; }
    S.marginDay = null;
    G.log({ type: 'msg', title: '銀行強制還款', body: '追繳期限已到，銀行處分了你的資產' + (did.length ? '（' + did.join('、') + '）' : '') + '，收回 ' + G.money(back) + '。目前借款 ' + G.money(S.loan) + '。', major: true, stop: true });
  }

  G.moneyDay = function () {
    var S = G.S;
    marginCheck();
    if (G.sideDay) G.sideDay();
    if (S.deposit > 0) S.deposit += S.deposit * G.depositRate() / 100 / 365;
    if (S.stockUnits > 0) S.stockUnits *= 1 + 0.022 / 365;      // 大盤 ETF 的配息自動再投入，約 2.2%
  };

  G.moneyMonth = function () {
    var S = G.S;
    G.payday();
    if (G.sideMonth) G.sideMonth();
    S.reputation = clamp(S.reputation - Math.max(0, S.reputation - 60) * 0.03, 0, 100);      // 名聲要持續經營，不會一直維持滿格
    if (S.cash < 0) coverShortfall();
  };

  // 現金不足：依序變現，真的沒東西了就破產
  G.coverShortfall = coverShortfall;
  function coverShortfall() {
    var S = G.S, did = [];
    if (S.cash < 0 && S.deposit > 0 && S.frozenUntil <= S.day) { G.depositOut(-S.cash); did.push('領定存'); }
    if (S.cash < 0 && S.stockUnits > 0) { G.sellStocks(-S.cash * 1.01); did.push('賣大盤'); }
    Object.keys(S.holdings).forEach(function (id) {
      if (S.cash >= 0 || G.holdingValue(id) <= 0) return;
      G.sellStock(id, -S.cash * 1.01, true);
      did.push('賣 ' + G.stock(id).name);
    });
    while (S.cash < 0 && S.props.length) { G.sellProperty(); did.push('賣房子'); }
    if (S.cash < 0 && S.loan < G.maxLoan()) { G.borrow(-S.cash + 3000); did.push('跟銀行借錢'); }
    G.portfolio().forEach(function (c) {
      if (S.cash >= 0 || c.status !== 'alive' || !c.mine.shares) return;
      var price = G.stakePrice(c.id, 'market');
      if (price <= 0) return;
      S.cash += price; S.stats.returned += price; c.mine.returned += price; c.mine.shares = 0; c.mine.sold = true;
      did.push('賤賣 ' + c.name + ' 持股');
    });
    if (S.cash < -1) return G.finish('bankrupt');
    G.log({ type: 'msg', title: '現金見底', body: '為了付帳單，你被迫：' + did.join('、') + '。', major: true, stop: true });
  }

  G.decide = function (id, i, auto) {
    var S = G.S;
    var d = S.decisions.filter(function (x) { return x.id === id; })[0];
    if (!d) return { ok: false, msg: '這件事已經結束了。' };
    var cost = d.costs ? (auto ? 0 : d.costs[i] || 0) : i === 0 && !auto && d.amount && d.type !== 'rivalBuy' ? d.amount : 0;
    // 只要還有一個負擔得起的選項，就不能硬選負擔不起的
    var can = function (k) { var c = d.costs ? d.costs[k] || 0 : k === 0 && d.amount && d.type !== 'rivalBuy' ? d.amount : 0; return c <= Math.max(0, S.cash) && !(d.energy && d.energy[k] > S.energy); };
    var any = d.options.some(function (o, k) { return can(k); });
    if (!auto && any && cost > S.cash) return bad('現金不夠，先去「資產」頁籌錢，或選另一個。');
    if (!auto && any && d.energy && d.energy[i] > S.energy) return bad('這週精力不夠，週一恢復後再決定，或改選別的。');
    S.decisions.splice(S.decisions.indexOf(d), 1);
    var msg;
    if (d.type === 'life') msg = G.resolveLife(d, i);
    else if (d.type === 'follow' || d.type === 'bridge') msg = G.resolveCompany(d, i, auto);
    else if (d.type === 'crisis') msg = G.resolveCrisis(d, i, auto);
    else if (d.type === 'dilemma') msg = G.resolveDilemma(d, i, auto);
    else if (d.type === 'move') msg = G.resolveMove(d, i, auto);
    else msg = G.resolveRival(d, auto ? 1 : i);
    if (S.cash < 0) coverShortfall();
    return good(msg);
  };

  G.leaderboard = function () {
    var S = G.S;
    var list = [{ id: 'me', name: '你', worth: G.netWorth(), multiple: G.netWorth() / S.start }];
    S.rivals.forEach(function (r) {
      var w = G.rivalWorth(r);
      list.push({ id: r.id, name: r.name, worth: w, multiple: w / r.start });
    });
    return list.sort(function (a, b) { return b.multiple - a.multiple; });
  };

  G.ACHIEVEMENTS = {
    first: ['第一張支票', '完成第一筆投資'],
    ten: ['分散布局', '投資 10 家以上公司'],
    ipo: ['掛牌時刻', '投到一家上市公司'],
    x10: ['十倍獵手', '單一公司回收超過 10 倍'],
    helper: ['好股東', '幫助被投公司 15 次以上'],
    villain: ['手段老練', '坑人 5 次以上'],
    clean: ['清白紀錄', '撐完十年且從沒碰灰色手段'],
    triple: ['三倍俱樂部', '結束時資產 3 倍以上'],
    ten_x: ['傳奇天使', '結束時資產 10 倍以上'],
    champion: ['天使王', '結局排名第一'],
    miss: ['遺珠之憾', '錯過 3 家後來大成功的公司'],
    survivor: ['十年資歷', '撐完整整十年'],
    broke: ['重大教訓', '破產一次'],
    founder: ['創業家', '自己創辦的公司成功上市或被併購']
  };

  // 結局分數：未上市股份只算六成
  G.finalWorth = function () {
    var S = G.S, v = S.cash + S.deposit + G.stockValue() + G.holdingsValue() + G.propertyValue() + G.earnoutValue() - S.loan;
    // 未上市股份至少要算到「現在就能賣給市場」的價格，不然最後一天清倉會比計分高
    G.portfolio().forEach(function (c) { v += Math.max(G.stakeValue(c) * (c.status === 'ipo' ? 0.9 : 0.5), c.status === 'alive' ? G.stakePrice(c.id, 'market') : 0); });
    return v;
  };

  G.finish = function (reason) {
    var S = G.S;
    if (S.over) return;
    var worth = reason === 'bankrupt' ? 0 : Math.max(0, G.finalWorth());
    var multiple = worth / S.start;
    var board = G.leaderboard().map(function (r) {
      if (r.id === 'me') { r.multiple = multiple; r.worth = worth; }
      else { var rv = G.rival(r.id); r.worth = G.rivalWorth(rv, true); r.multiple = r.worth / rv.start; }
      return r;
    })
      .sort(function (a, b) { return b.multiple - a.multiple; });
    var rank = board.map(function (r) { return r.id; }).indexOf('me') + 1;
    var st = S.stats;
    var title, text;
    if (reason === 'bankrupt') { title = '破產的天使'; text = '資金耗盡，你被迫退出投資圈。這十年的紀錄提醒你：單筆部位與現金水位，和選案眼光一樣重要。'; }
    else if (!G.portfolio().length) { title = '場邊觀眾'; text = '十年間你一次都沒有出手。本金還在不在是一回事，天使投資的滋味你沒有嘗到。'; }
    else if (multiple >= 10) { title = '傳奇天使'; text = '創業者爭相邀請你參與募資，媒體稱你眼光獨到。你清楚其中運氣占了多少。'; }
    else if (multiple >= 3) { title = '頂尖投資人'; text = '十年下來，你的眼光贏過多數基金。'; }
    else if (multiple >= 1.5) { title = '穩健玩家'; text = '有賺有賠，整體是賺的。這在天使投資裡已經不簡單。'; }
    else if (multiple >= 0.8) { title = '打平大師'; text = '十年下來本金大致打平，累積了經驗與人脈。'; }
    else { title = '艱困的十年'; text = '多數投資未能回收。早期投資的風險，你親身走過了一遍。'; }
    var style = st.betrayals + st.shadyActs >= 6 ? '行事風格：笑裡藏刀。大家跟你吃飯會先錄音。'
      : st.helps >= 15 ? '行事風格：創業者之友。倒掉的公司創辦人還是會寄賀卡給你。'
        : st.betrayals + st.shadyActs === 0 ? '行事風格：正派經營。'
          : '行事風格：該狠的時候也能狠。';
    var got = [];
    var inv = G.portfolio();
    if (inv.length >= 1) got.push('first');
    if (inv.length >= 10) got.push('ten');
    if (st.ipos > 0) got.push('ipo');
    if (inv.some(function (c) { return c.mine.returned + G.holdingValue(c.id) >= c.mine.invested * 10; })) got.push('x10');
    if (st.helps >= 15) got.push('helper');
    if (st.betrayals >= 5) got.push('villain');
    if (reason === 'time' && st.betrayals + st.shadyActs === 0) got.push('clean');
    if (multiple >= 3) got.push('triple');
    if (multiple >= 10) got.push('ten_x');
    if (rank === 1 && (st.invested > 0 || G.holdingsValue() > 0 || G.stockValue() > 0)) got.push('champion');       // 完全沒投資不算
    if (st.missed >= 3) got.push('miss');
    if (reason === 'time') got.push('survivor');
    if (reason === 'bankrupt') got.push('broke');
    if (inv.some(function (c) { return c.own && (c.status === 'acq' || c.status === 'ipo' || c.status === 'done') && c.mine.returned + G.holdingValue(c.id) + G.earnoutValue1(c) > 0; })) got.push('founder');
    S.over = { reason: reason, worth: worth, multiple: multiple, rank: rank, board: board, title: title, text: text, style: style, achievements: got };
    S.decisions = [];
    S.stopFlag = true;
  };
})(typeof window !== 'undefined' ? (window.G = window.G || {}) : (globalThis.G = globalThis.G || {}));
