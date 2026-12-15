// 收入與支出：月薪、每年調薪、生活費、一年幾次的大筆開銷
// 薪水和開銷以台幣記；引擎內部金額 × G.FX ＝ 台幣
(function (G) {
  var INFLATION = 0.02;
  // 每年固定月份的額外開銷
  var YEARLY = {
    2: { name: '過年紅包與年節', amount: function () { return 40000; } },
    5: { name: '綜合所得稅', amount: function (S) { return S.salary * 12 * 0.05; } },
    8: { name: '年度旅行', amount: function () { return 35000; } }
  };

  G.initIncome = function () {
    var S = G.S;
    if (!S.salary) { S.salary = G.CHARS[S.char].salary; S.ledger = []; S.raises = []; }
  };

  G.priceLevel = function () { return Math.pow(1 + INFLATION, Math.max(0, G.date(G.S.day).y - 2027)); };

  // 每月固定支出明細（台幣）
  G.expenses = function () {
    var level = G.priceLevel();
    return G.CHARS[G.S.char].expenses.map(function (e) { return [e[0], Math.round(e[1] * level / 100) * 100]; });
  };
  G.monthlyExpense = function () { return G.expenses().reduce(function (a, e) { return a + e[1]; }, 0); };

  // 每月 1 日：發薪、扣生活費、收租、付利息
  G.payday = function () {
    var S = G.S;
    G.initIncome();
    var d = G.date(S.day);
    if (d.m === 1) {
      var pct = G.int(30, 100) / 10;
      var before = S.salary;
      S.salary = Math.round(S.salary * (1 + pct / 100) / 100) * 100;
      S.raises.push({ year: d.y, pct: pct, salary: S.salary });
      G.log({ type: 'msg', title: d.y + ' 年調薪通知', body: '公司幫你加薪 ' + pct.toFixed(1) + '%，月薪從 ' + G.twd(before) + ' 變成 ' + G.twd(S.salary) + '。' });
    }
    var extra = YEARLY[d.m];
    var row = {
      day: S.day,
      salary: S.salary,
      rent: Math.round(S.props.length * G.propertyPrice() * 0.0035 * G.FX),
      living: G.monthlyExpense(),
      extra: extra ? Math.round(extra.amount(S) * G.priceLevel() / 100) * 100 : 0,
      extraName: extra ? extra.name : '',
      interest: Math.round(S.loan * G.loanRate() / 100 / 12 * G.FX)
    };
    row.net = row.salary + row.rent - row.living - row.extra - row.interest;
    S.cash += row.net / G.FX;
    S.stats.payNet = (S.stats.payNet || 0) + row.net / G.FX;      // 結局拆帳用
    S.ledger.unshift(row);
    if (S.ledger.length > 12) S.ledger.pop();
  };
})(typeof window !== 'undefined' ? (window.G = window.G || {}) : (globalThis.G = globalThis.G || {}));
