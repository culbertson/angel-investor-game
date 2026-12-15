// 副業：用精力、名聲、人脈換收入。金額以台幣記，引擎內部金額 × G.FX ＝ 台幣
(function (G) {
  var clamp = G.clamp;

  G.SIDE = {
    consult: { name: { engineer: '技術顧問接案', banker: '財務顧問接案', rich: '家族企業顧問' }, icon: '🧾', energy: 4, wait: 21 },
    talk: { name: '演講與授課', icon: '🎙️', energy: 3, wait: 45, rep: 40 },
    director: { name: '上市公司獨立董事', icon: '🪑', energy: 3, wait: 60, rep: 55, net: 40, fee: 30000, max: 2 },
    column: { name: '付費投資電子報', icon: '✍️', energy: 6, price: 100 },
    endorse: { name: '收費站台代言', icon: '📢', energy: 2, wait: 150 }
  };

  function side() {
    var S = G.S;
    return S.side || (S.side = { last: {}, seats: [], column: null, total: 0, log: [], trouble: [] });
  }
  G.sideState = side;

  G.sideName = function (key) {
    var n = G.SIDE[key].name;
    return typeof n === 'string' ? n : n[G.S.char] || n.engineer;
  };

  function earn(name, twd) {
    var S = G.S, s = side();
    twd = Math.round(twd / 1000) * 1000;
    S.cash += twd / G.FX;
    s.total += twd;
    s.log.unshift({ d: S.day, n: name, v: twd });
    if (s.log.length > 12) s.log.pop();
    return twd;
  }

  // 回傳不能做的原因；可以做就回傳空字串
  G.sideBlock = function (key) {
    var S = G.S, s = side(), a = G.SIDE[key];
    if (G.inHospital()) return '住院中';
    if (a.rep && S.reputation < a.rep) return '名聲要到 ' + a.rep;
    if (a.net && S.network < a.net) return '至少要認識 ' + Math.ceil(20 * a.net / (100 - a.net)) + ' 人';
    if (key === 'director' && s.seats.length >= a.max) return '最多兼 ' + a.max + ' 席';
    if (key === 'column' && s.column) return '已經開張';
    if (a.wait && s.last[key] != null && S.day - s.last[key] < a.wait) return (a.wait - (S.day - s.last[key])) + ' 天後';
    if (S.energy < a.energy) return '本週精力不足';
    return '';
  };

  // 每週固定要花的精力（獨董開會、寫電子報）
  G.sideUpkeep = function () {
    var s = G.S.side;
    return s ? s.seats.length * 2 + (s.column ? 1 : 0) : 0;
  };

  var ok = function (m) { return { ok: true, msg: m }; };
  var bad = function (m) { return { ok: false, msg: m }; };

  G.doSide = function (key) {
    var S = G.S, a = G.SIDE[key];
    if (!a) return bad('沒有這個選項。');
    var why = G.sideBlock(key);
    if (why) return bad(why + '。');
    var s = side(), name = G.sideName(key), rep = S.reputation, v;
    S.energy -= a.energy;
    s.last[key] = S.day;
    if (key === 'consult') {
      if (G.chance(0.1)) {
        v = earn(name, G.range(8000, 14000) * (0.7 + rep / 150));
        S.reputation = clamp(rep - 2, 0, 100);
        return ok('客戶對成果不滿意，只付了部分款項 ' + G.twd(v) + '，還在圈內抱怨了幾句（名聲 -2）。');
      }
      v = earn(name, G.range(20000, 35000) * (0.7 + rep / 150));
      S.reputation = clamp(rep + 0.3, 0, 100);
      return ok('案子交件，顧問費 ' + G.twd(v) + ' 入帳。');
    }
    if (key === 'talk') {
      if (G.chance(0.08)) {
        v = earn(name, G.range(6000, 10000));
        S.reputation = clamp(rep - 1.5, 0, 100);
        return ok('現場冷清，提問時還被挑出一個數字錯誤。主辦單位只付車馬費 ' + G.twd(v) + '（名聲 -1.5）。');
      }
      v = earn(name, G.range(15000, 25000) * (rep / 55));
      S.reputation = clamp(rep + 1, 0, 100);
      var met = G.addPeople(G.int(2, 4));
      return ok('講座反應不錯，酬勞 ' + G.twd(v) + '。' + (met.length ? '會後認識了 ' + met.length + ' 位新朋友（' + met.map(function (x) { return x.name; }).join('、') + '）。' : ''));
    }
    if (key === 'director') {
      if (!G.chance(clamp(0.35 + S.network / 200, 0, 0.9))) return ok('提名委員會最後選了別人。過一陣子可以再爭取。');
      var taken = s.seats.map(function (x) { return x.id; });
      var pool = G.listStocks().filter(function (st) { return !st.delisted && !st.startup && taken.indexOf(st.id) < 0; });
      var st = G.pick(pool);
      s.seats.push({ id: st.id, since: S.day });
      return ok('你當選' + st.name + '的獨立董事。每月董事酬勞 ' + G.twd(a.fee) + '，每週要花 ⚡2 開會審案。公司出事時，你也要負責。');
    }
    if (key === 'column') {
      s.column = { since: S.day, subs: 30 };
      return ok('電子報開張，先有 30 位付費讀者。名聲越高、投出的成績越好，訂戶越多。每週要花 ⚡1 寫稿。');
    }
    v = earn(name, G.range(200000, 400000) * (0.6 + rep / 100));
    G.applyPlayerFx({ shady: 12 });
    if (G.chance(0.3)) s.trouble.push({ day: S.day + G.int(90, 260), pay: v });
    return ok('你出席發表會替對方背書，收了 ' + G.twd(v) + '。嫌疑值 +12。');
  };

  // 內線交易：利用董事會先知道的消息買賣。違法，賺得快，被查到賠得更多
  G.INSIDER_WAIT = 120;
  G.insiderStake = 1000000;      // 台幣
  G.insiderWait = function () { var last = side().last.insider; return last == null ? 0 : Math.max(0, G.INSIDER_WAIT - (G.S.day - last)); };
  G.insiderTrade = function (id) {
    var S = G.S, s = side(), st = G.stock(id);
    if (s.seats.map(function (x) { return x.id; }).indexOf(id) < 0 || !st || st.delisted) return bad('你不是這家公司的董事。');
    if (G.inHospital()) return bad('住院中。');
    if (G.insiderWait()) return bad('風聲還緊，' + G.insiderWait() + ' 天後再說。');
    if (S.energy < 1) return bad('精力不足。');
    var put = G.insiderStake / G.FX;
    if (S.cash < put) return bad('現金不到 ' + G.twd(G.insiderStake) + '。');
    S.energy -= 1;
    s.last.insider = S.day;
    var rate = G.chance(0.85) ? G.range(0.08, 0.25) : -G.range(0.03, 0.1);
    var gain = Math.round(G.insiderStake * rate / 1000) * 1000;
    S.cash += gain / G.FX;
    s.total += gain;
    s.log.unshift({ d: S.day, n: '內線交易：' + st.name, v: gain });
    if (s.log.length > 12) s.log.pop();
    S.stats.shadyActs++;
    G.applyPlayerFx({ shady: 18 });
    if (G.chance(0.22)) s.trouble.push({ day: S.day + G.int(60, 300), insider: id, pay: Math.max(gain, 100000) });
    return ok('你在消息公布前進場，' + (gain >= 0 ? '獲利 ' + G.twd(gain) : '沒想到市場反應相反，虧了 ' + G.twd(-gain)) + '。嫌疑值 +18。');
  };

  G.resignSeat = function (id) {
    var s = side(), i = s.seats.map(function (x) { return x.id; }).indexOf(id);
    if (i < 0) return bad('沒有這個席次。');
    var st = G.stock(id);
    s.seats.splice(i, 1);
    return ok('你辭去' + st.name + '的獨立董事。');
  };

  G.stopColumn = function () {
    var s = side();
    if (!s.column) return bad('沒有在寫。');
    s.column = null;
    return ok('電子報停刊。');
  };

  // 仲介募資：不自己投，把案子介紹給其他投資人，成交收 2%。兩個月只能成交一件（人情要省著用）
  G.brokerFee = function (c) { return Math.round(G.dealTerms(c).askAmount * G.FX * 0.02 / 1000) * 1000; };
  G.brokerWait = function () { var last = side().last.broker; return last == null ? 0 : Math.max(0, 60 - (G.S.day - last)); };
  G.brokerOdds = function () { return clamp(0.2 + G.S.network / 200, 0.2, 0.75); };
  G.brokerDeal = function (cid) {
    var S = G.S, c = G.company(cid);
    if (!c || !c.deal) return bad('這個案子已經結束了。');
    if (G.inHospital()) return bad('住院中。');
    if (c.deal.brokered) return bad('這個案子已經幫忙問過了。');
    if (G.brokerWait()) return bad('最近才幫人牽過線，' + G.brokerWait() + ' 天後再說。');
    if (S.energy < 2) return bad('精力不夠。');
    S.energy -= 2;
    c.deal.brokered = true;
    c.looked = true;
    if (!G.chance(G.brokerOdds())) return ok('你幫忙問了幾位投資人，這次沒有人接。');
    side().last.broker = S.day;
    var fee = earn('募資仲介：' + c.name, G.brokerFee(c));
    G.addPeople(1);
    G.closeDeal(c);
    G.log({ type: 'msg', cid: c.id, title: '仲介成功：' + c.name, body: '你介紹的投資人接下了這一輪，仲介費 ' + G.twd(fee) + ' 入帳。' });
    return { ok: true, closed: true, msg: '投資人接下了這一輪，仲介費 ' + G.twd(fee) + ' 入帳。' };
  };

  G.sideDay = function () {
    var S = G.S, s = S.side;
    if (!s) return;
    s.trouble.slice().forEach(function (t) {
      if (S.day < t.day) return;
      s.trouble.splice(s.trouble.indexOf(t), 1);
      if (t.insider) {
        var cost = Math.max(600000, Math.round(t.pay * 3 / 1000) * 1000);
        S.cash -= cost / G.FX;
        S.reputation = clamp(S.reputation - 30, 0, 100);
        s.seats = s.seats.filter(function (x) { return x.id !== t.insider; });
        G.log({ type: 'msg', title: '檢調約談：內線交易', body: '交易紀錄被比對出來，你繳回不法所得並受罰 ' + G.twd(cost) + '，董事職務解除，名聲重挫。', major: true, stop: true });
        if (S.cash < 0) G.coverShortfall();
        return;
      }
      var fine = Math.round(t.pay * 0.8 / 1000) * 1000;
      S.cash -= fine / G.FX;
      S.reputation = clamp(S.reputation - 18, 0, 100);
      G.log({ type: 'msg', title: '你代言的公司爆發爭議', body: '投資人指控廣告不實，你被列為被告，和解金 ' + G.twd(fine) + '，名聲重挫。', major: true, stop: true });
      if (S.cash < 0) G.coverShortfall();
    });
  };

  G.sideMonth = function () {
    var S = G.S, s = S.side;
    if (!s) return;
    s.seats.slice().forEach(function (seat) {
      var st = G.stock(seat.id);
      if (!st) return;
      // 財務有問題的公司比較容易出事
      var risk = st.delisted ? 1 : st.integ < 0.3 ? 0.05 : 0.002;
      if (G.chance(risk)) {
        var fine = G.int(20, 80) * 10000;
        s.seats.splice(s.seats.indexOf(seat), 1);
        S.cash -= fine / G.FX;
        S.reputation = clamp(S.reputation - 15, 0, 100);
        G.log({ type: 'msg', title: st.name + ' 出事，你被究責', body: '公司爆發財務弊案，身為獨立董事的你被投資人求償 ' + G.twd(fine) + '，並辭去董事職務。', major: true, stop: true });
      } else earn('獨董酬勞：' + st.name, G.SIDE.director.fee);
    });
    if (s.column) {
      var target = S.reputation * 4 + (S.stats.ipos || 0) * 50 + (S.stats.exits || 0) * 25;
      s.column.subs = Math.max(10, Math.round(s.column.subs + (target - s.column.subs) * 0.08 + G.gauss() * 6));
      s.column.subs = Math.min(700, s.column.subs);
      if (G.chance(0.025)) {
        s.column.subs = Math.max(10, Math.round(s.column.subs * 0.7));
        S.reputation = clamp(S.reputation - 3, 0, 100);
        G.log({ type: 'msg', title: '電子報掀起爭議', body: '一篇看法失準的文章被讀者轉傳批評，訂戶少了三成，名聲 -3。' });
      }
      earn('電子報訂閱（' + s.column.subs + ' 人）', s.column.subs * G.SIDE.column.price);
    }
  };
})(typeof window !== 'undefined' ? (window.G = window.G || {}) : (globalThis.G = globalThis.G || {}));
