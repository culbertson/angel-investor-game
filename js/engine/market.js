// 股市：上市公司、題材熱度、股價、股利、轉型
(function (G) {
  var clamp = G.clamp;
  var FEE = 0.003;

  function fill(t, c, theme) {
    return String(t).replace(/\{c\}/g, c.name)
      .replace(/\{s\}/g, (G.SECTORS[c.sector] || { name: '本業' }).name)
      .replace(/\{t\}/g, theme ? G.THEMES[theme].name : '新事業');
  }
  function line(list, c, theme, fallback) { return fill(list && list.length ? G.pick(list) : fallback, c, theme); }

  var info = null;
  function source(id) {
    if (!info) { info = {}; (G.LISTED || []).forEach(function (x) { info[x.id] = x; }); }
    return info[id];
  }

  G.stock = function (id) { return G.S.market.stocks[id]; };
  // 主力產品：[{name, use, share}]，第一項是主力。上市公司來自清單；創業公司上市沿用它原本的產品
  G.stockProducts = function (st) {
    var r = (G.LISTED_PROD || {})[st.id];
    if (r) return r.map(function (p) { return { name: p[0], use: p[1], share: p[2] }; });
    var c = st.startup && G.company(st.startup), p = c && G.productOf(c);
    return p ? [{ name: p.name, use: p.use, share: 100 }] : [];
  };
  G.listStocks = function () { return Object.keys(G.S.market.stocks).map(function (k) { return G.S.market.stocks[k]; }); };

  // ---------- 開局 ----------
  G.initMarket = function () {
    var S = G.S, themes = {}, trend = {};
    Object.keys(G.THEMES).forEach(function (k) {
      var ind = G.THEMES[k].ind;
      // 每局每個題材有自己的爆發時間，沒人事先知道
      trend[k] = { start: G.int(0, 2900), len: G.int(450, 1300), peak: G.int(-15, 40) };
      themes[k] = clamp((ind ? S.world.heat[ind] : 50) * 0.5 + 25 + G.gauss() * 5, 5, 95);
    });
    S.market = { themes: themes, trend: trend, stocks: {}, lastIndex: S.world.stocks, hypeV: 1 };
    S.holdings = {};
    info = null;
    G.addNewStocks();
  };

  // 把清單裡還沒掛牌的公司補上（開局與舊存檔都用）
  G.addNewStocks = function () {
    var S = G.S, themes = S.market.themes;
    (G.LISTED || []).forEach(function (src) {
      if (S.market.stocks[src.id]) return;
      var sec = G.SECTORS[src.sector];
      if (!sec) return;
      var q = clamp(0.5 + G.gauss() * 0.2, 0.05, 0.95);
      var size = src.size === 'large' ? 0 : src.size === 'small' ? 2 : 1;
      var price = Math.round(G.range([60, 25, 12][size], [320, 180, 90][size]) * 10) / 10;
      var st = {
        id: src.id, name: src.name, desc: src.desc, sector: src.sector, theme: (G.STOCK_THEME || {})[src.id] || sec.theme, size: src.size || 'mid',
        yield: src.yield || 0, q: q, integ: G.chance(0.07) ? G.range(0.05, 0.3) : G.range(0.45, 1),
        beta: G.range([0.7, 0.8, 0.9][size], [1.1, 1.35, 1.6][size]), vol: [0.02, 0.03, 0.042][size],
        m: 1, f: 0, price: price, watch: false, notes: [], pivot: null, pivoted: null, delisted: false, tr: 0
      };
      st.m = multipleTarget(themes[st.theme]) * G.hype(st);
      st.f = price / (st.m * indexFactor(st));
      S.market.stocks[st.id] = st;
      G.backfill(st);
      G.makeFin(st);
      G.seedNews(st);
    });
  };

  function multipleTarget(heat) { return 0.75 + heat / 100 * 0.5; }
  // 夢想溢價：資金只追當下最熱的幾個題材。熱度明顯高過大盤平均時，市場願意付的倍數急速拉高，
  // 本益比可以到上百倍；退燒（或別的題材更熱）就打回原形。
  // 小型股最敢炒（最多約 12 倍），大型股約 3 倍；成熟產業只有三分之一的幅度
  var HYPE = { small: 2.5, mid: 1.9, large: 1.1 };
  G.hype = function (st, theme) {
    var themes = G.S.market.themes, k = theme || st.theme, heat = themes[k];
    if (heat == null) return 1;
    var keys = Object.keys(themes), avg = keys.reduce(function (a, x) { return a + themes[x]; }, 0) / keys.length;
    var h = clamp((heat - Math.max(56, avg + 8)) / 28, 0, 1);
    return Math.exp((HYPE[st.size] || HYPE.mid) * ((G.THEMES[k] || {}).mature ? 0.35 : 1) * h);
  };
  function indexFactor(st) { return Math.pow(G.S.world.stocks / 100, st.beta); }
  function priced(st) { return Math.max(0.5, Math.round(st.f * st.m * indexFactor(st) * 100) / 100); }

  // 新聞或事件推動股價；收盤時才反映，而且一天最多漲跌 10%
  function bump(st, factor) {
    st.m = clamp(st.m * factor, 0.15, 24);
    if (st.fin) st.fin.boost = clamp(st.fin.boost + (factor - 1) * 0.2, -0.12, 0.12);
  }

  // 消息造成的重估是永久的：直接改基本價值。超過 10% 時股價一天反映不完，會連續漲停或跌停
  function shock(st, s) {
    st.f *= Math.exp(s - s * s * 0.5);       // 扣掉波動本身造成的虛胖，長期期望值持平
    if (st.fin) st.fin.boost = clamp(st.fin.boost + s * 0.15, -0.12, 0.12);
  }

  // 產業、題材新聞推動相關個股，回傳附在新聞後面的盤面反應
  G.newsImpact = function (n) {
    var S = G.S, fx = n.fx, mk = S.market;
    if (!fx || !mk) return '';
    var keys = [];
    Object.keys(fx).forEach(function (k) {
      if (k.indexOf('theme.') === 0) keys.push({ themes: [k.slice(6)], v: fx[k] });
      else if (k.indexOf('heat.') === 0) keys.push({ themes: Object.keys(G.THEMES).filter(function (t) { return G.THEMES[t].ind === k.slice(5); }), v: fx[k] });
    });
    if (!keys.length) return '';
    var hit = [], all = G.listStocks().filter(function (st) { return !st.delisted; }), sum = 0;
    all.forEach(function (st) {
      var total = 0, ex = null;
      keys.forEach(function (key) {
        if (!ex) ex = G.exposure(st);
        var w = 0;
        ex.forEach(function (e) { if (key.themes.indexOf(e[0]) >= 0) w += e[1]; });
        if (key.themes.indexOf(st.theme) >= 0) w = Math.max(w, 0.8);
        if (w < 0.2) return;
        var heat = key.themes.reduce(function (a, t) { return a + (mk.themes[t] == null ? 50 : mk.themes[t]); }, 0) / Math.max(1, key.themes.length);
        var room = key.v > 0 ? 1 - clamp((heat - 65) / 50, 0, 0.6) : 1 - clamp((35 - heat) / 50, 0, 0.6);     // 已經很熱的利多、很冷的利空，反應較小
        total += key.v * 0.017 * w * room;
      });
      if (!total) return;
      total = clamp(total * G.range(0.5, 1.35) * (n.rumor ? 0.6 : 1), -0.4, 0.4);
      // 消息接二連三時，市場早有預期，反應會越來越小
      var nb = st.nb || 0;
      total /= 1 + nb * 1.5;
      st.nb = nb + Math.abs(total);
      sum += total;
      shock(st, total);
      if (Math.abs(total) >= 0.07) hit.push({ st: st, s: total });
    });
    // 資金是輪動的：有人大漲，其他股票就略受排擠（整體市場的漲跌由大盤決定）
    var drain = sum / Math.max(1, all.length);
    all.forEach(function (st) { st.f *= Math.exp(-drain); });
    if (!hit.length) return '';
    hit.sort(function (a, b) { return (mine(b.st) - mine(a.st)) || Math.abs(b.s) - Math.abs(a.s); });
    var up = hit.filter(function (h) { return h.s > 0; }), down = hit.filter(function (h) { return h.s < 0; });
    var names = function (list) { return list.slice(0, 3).map(function (h) { return h.st.name; }).join('、') + (list.length > 3 ? '等 ' + list.length + ' 家' : ''); };
    var parts = [];
    if (up.length) parts.push(names(up) + (up.some(function (h) { return h.s > 0.1; }) ? '大漲，部分直奔漲停' : '走揚'));
    if (down.length) parts.push(names(down) + (down.some(function (h) { return h.s < -0.1; }) ? '重挫，部分跌停鎖死' : '走低'));
    return '　盤面反應：' + parts.join('；') + '。';
  };

  G.themeFx = function (k, v) {
    var th = G.S.market && G.S.market.themes;
    if (th && k in th) th[k] = clamp(th[k] + v, 0, 100);
  };

  // ---------- 每週 ----------
  function themeWeek() {
    var S = G.S, mk = S.market;
    Object.keys(mk.themes).forEach(function (k) {
      var ind = G.THEMES[k].ind, t = mk.trend[k];
      var base = ind ? S.world.heat[ind] * 0.55 + 22 : 46;
      var x = (S.day - t.start) / t.len;
      if (x > 0 && x < 1) base += t.peak * Math.sin(Math.PI * x);
      else if (x >= 1) base += t.peak * 0.15;
      var before = mk.themes[k];
      var now = clamp(before + (base - before) * 0.035 + G.gauss() * 1.8, 0, 100);
      mk.themes[k] = now;
      if (before < 72 && now >= 72 && (!t.said || S.day - t.said > 400)) {
        t.said = S.day;
        var chain = Object.keys(G.SUPPLY).filter(function (s) { return G.SUPPLY[s][k] >= 0.3; }).map(function (s) { return G.SECTORS[s].name; });
        G.log({ type: 'news', cat: 'industry', theme: k, title: '「' + G.THEMES[k].name + '」成為市場新寵', body: '相關族群成交量明顯放大，多家券商上修目標價。' +
          (chain.length ? '供應鏈中的' + chain.join('、') + '業者訂單能見度提高，營收可望在幾個月內反映。' : '') });
      }
    });
  }

  // 每個交易日收盤
  function priceDay() {
    var S = G.S, mk = S.market;
    G.listStocks().forEach(function (st) {
      if (st.delisted) return;
      var heat = mk.themes[st.theme] * 0.5 + (50 + 50 * G.demand(st)) * 0.5;
      if (st.nb) st.nb *= 0.997;
      st.tr = (st.tr || 0) * 0.96 + G.gauss() * 0.0005;      // 短期趨勢
      st.f *= 1 + (st.q - 0.52) * 0.0005 + S.world.economy * 0.0000016 + st.tr * 0.6 + G.gauss() * 0.0026 + G.gauss() * st.vol * 0.3;      // 隨機波動算在基本價值裡，不會自己彈回來
      st.m = clamp(st.m + (multipleTarget(heat) * G.hype(st) - st.m) * 0.02 + G.gauss() * st.vol * 0.1 * st.m, 0.15, 24);
      G.finTick(st);                                 // 財報、營收當天公布，當天收盤就反映
      if (st.fin) {                                  // 便宜到不合理（扣掉題材溢價後本益比不到 11 倍），會有價值型買盤慢慢撿
        var q = st.fin.qs, n = q.length, eps = n >= 4 ? q[n - 1][4] + q[n - 2][4] + q[n - 3][4] + q[n - 4][4] : 0;
        if (eps > 0) {
          var cheap = 11 - st.price / G.hype(st) / eps;
          if (cheap > 0) st.f *= 1 + cheap * 0.00012;
        }
      }
      var was = st.lock || 0, target = priced(st), prev = st.d[st.d.length - 1];
      if (st.tn === G.tradeNo(S.day) && st.d.length > 1) prev = st.d[st.d.length - 2];
      if (st.ex) { prev *= 1 - st.ex; delete st.ex; }            // 除息日：漲跌停以除息後的參考價計算
      var up = Math.floor(prev * 110) / 100, down = Math.ceil(prev * 90) / 100;
      st.price = clamp(target, down, up);
      st.lock = target > up * 1.005 ? 1 : target < down * 0.995 ? -1 : 0;     // 漲停或跌停鎖住
      G.pushClose(st);
      if (st.lock && st.lock !== was && mine(st)) {
        G.log({ type: 'company', cat: 'industry', sid: st.id, title: st.name + (st.lock > 0 ? ' 漲停鎖住' : ' 跌停鎖住'),
          body: st.lock > 0 ? '買單大量排隊，今天收在漲停。買盤還沒消化完，明天可能繼續往上。' : '賣單大量湧出，今天收在跌停，賣不掉。賣壓還沒消化完，明天可能繼續下跌。' });
      }
    });
  }

  function mine(st) { return !!(S_holding(st.id) || st.watch); }
  function S_holding(id) { return G.S.holdings[id]; }

  // ---------- 轉型 ----------
  function startPivot(st) {
    var S = G.S;
    var paths = ((G.SECTORS[st.sector] || {}).paths || []).filter(function (p) { return p !== st.theme; });
    if (!paths.length) return false;
    var total = 0, weights = paths.map(function (p) { var w = Math.pow(S.market.themes[p] / 50, 3) + 0.1; total += w; return w; });
    var r = G.rand() * total, to = paths[0];
    for (var i = 0; i < paths.length; i++) { r -= weights[i]; if (r <= 0) { to = paths[i]; break; } }
    var hype = st.integ < 0.35 || G.chance(0.12);         // 只是蹭題材
    st.pivot = { to: to, since: S.day, due: S.day + G.int(270, 560), win: !hype && G.chance(clamp(0.1 + st.q * 0.75, 0, 0.9)) };
    // 宣布當天，股價先反映「成功機率加權後」的預期；之後成敗揭曉才是意外（預期值中性，追轉型題材沒有白吃的空間）
    var pr = clamp(0.1 + st.q * 0.75, 0, 0.9) * 0.88;
    st.pivot.E = 0.7 + pr;
    st.f *= st.pivot.E;
    var held = mine(st);
    var title = st.name + ' 宣布跨入' + G.THEMES[to].name;
    var body = line(G.PIVOT_TEXT && G.PIVOT_TEXT.announce, st, to, '{c}宣布從{s}跨入{t}。');
    G.pushStockNews(st, { d: S.day, tone: 'good', title: title, body: body });
    G.log({ type: held ? 'company' : 'news', cat: 'industry', sid: st.id, title: title, body: body, stop: held });
    return true;
  }

  function finishPivot(st) {
    var p = st.pivot, held = mine(st), title, body;
    st.pivot = null;
    if (p.win) {
      st.pivoted = (G.SECTORS[st.sector] || {}).name + ' → ' + G.THEMES[p.to].name;
      st.theme = p.to;
      st.f *= G.range(1.5, 1.9) / (p.E || 1);
      title = st.name + ' 轉型' + G.THEMES[p.to].name + '開花結果';
      body = line(G.PIVOT_TEXT && G.PIVOT_TEXT.success, st, p.to, '{c}的{t}業務開始貢獻營收。');
    } else {
      st.f *= G.range(0.62, 0.8) / (p.E || 1);
      title = st.name + ' 的' + G.THEMES[p.to].name + '大夢暫停';
      body = line(G.PIVOT_TEXT && G.PIVOT_TEXT.fail, st, p.to, '{c}悄悄縮編{t}團隊。');
    }
    G.pushStockNews(st, { d: G.S.day, tone: p.win ? 'good' : 'bad', title: title, body: body });
    if (held || G.chance(0.3)) G.log({ type: held ? 'company' : 'news', cat: 'industry', sid: st.id, title: title, body: body, stop: held, major: held });
  }

  function eventWeek() {
    var S = G.S, list = G.listStocks().filter(function (s) { return !s.delisted; });
    if (!list.length) return;
    list.forEach(function (st) {
      if (st.pivot) { if (S.day >= st.pivot.due) finishPivot(st); return; }
      var paths = (G.SECTORS[st.sector] || {}).paths || [];
      var hottest = paths.reduce(function (a, p) { return Math.max(a, S.market.themes[p]); }, 0);
      if (!st.pivoted && G.chance(hottest > 65 ? 0.0022 : 0.00045)) startPivot(st);
    });
    // 個股消息：持股與自選股比較常看到
    var focus = list.filter(mine);
    if (G.chance(0.35)) {
      var st = focus.length && G.chance(0.45) ? G.pick(focus) : G.pick(list);
      var up = G.chance(0.32 + st.q * 0.38);
      var mag = G.chance(0.2) ? G.range(0.15, 0.3) : G.range(0.04, 0.1);
      // 一半的個股消息跟產品有關：從公司的產品裡依占營收比重抽一項，占比小的產品影響也小
      var prods = G.stockProducts(st), prod = null;
      if (prods.length && G.chance(0.5)) {
        var roll = G.range(0, 100), acc = 0;
        prods.forEach(function (p) { acc += p.share; if (!prod && roll <= acc) prod = p; });
        prod = prod || prods[0];
        mag *= 0.45 + 0.55 * Math.min(1, prod.share / 60);
      }
      shock(st, up ? mag : -mag);
      var title = st.name + (up ? ' 股價走揚' : ' 股價重挫');
      var body = prod ? G.pick(G.STOCK_PNEWS[up ? 'good' : 'bad']).replace(/\{c\}/g, st.name).replace(/\{p\}/g, prod.name) :
        line(G.STOCK_NEWS && G.STOCK_NEWS[up ? 'good' : 'bad'], st, null, up ? '{c}傳出接獲大單。' : '{c}傳出訂單流失。');
      G.pushStockNews(st, { d: S.day, tone: up ? 'good' : 'bad', title: title, body: body });
      if (mine(st) || G.chance(0.15)) {
        G.log({ type: mine(st) ? 'company' : 'news', cat: 'industry', sid: st.id, title: title, body: body });
      }
    }
    // 一般公司消息：每週約百分之五的公司有重大訊息
    list.forEach(function (st) {
      if (!G.chance(0.05)) return;
      var tone = G.chance(0.3) ? 'neutral' : G.chance(0.3 + st.q * 0.4) ? 'good' : 'bad';
      var i = G.pickCompanyNews(tone);
      if (i == null) return;
      G.pushStockNews(st, { d: S.day, i: i });
      if (tone !== 'neutral') {
        var size = G.chance(0.12) ? G.range(0.12, 0.3) : G.range(0.02, 0.07);
        shock(st, tone === 'good' ? size : -size);
      }
      if (mine(st)) {
        var n = G.CNEWS[i], fillIn = function (t) { return t.replace(/\{c\}/g, st.name).replace(/\{s\}/g, (G.SECTORS[st.sector] || {}).name || '本業'); };
        G.log({ type: 'company', cat: 'industry', sid: st.id, sn: i, title: fillIn(n.title), body: fillIn(n.body) });
      }
    });
    // 偶爾有公司爆雷
    var shaky = list.filter(function (s) { return s.integ < 0.3; });
    if (shaky.length && G.chance(S.fraudWave > 0 ? 0.03 : 0.006)) {
      var bad = G.pick(shaky), held = mine(bad);
      var out = G.chance(0.3);
      bad.f *= out ? 0.08 : 0.5;
      bad.integ = 0.6;
      if (bad.fin) { bad.fin.boost = -0.12; bad.fin.ar += 40; }
      if (out) { bad.delisted = true; bad.lock = 0; bad.price = priced(bad); G.pushClose(bad); }
      var title = bad.name + (out ? ' 財報造假，下市' : ' 爆出財務疑雲');
      var body = out ? '檢調上門，股票停止交易，持股幾乎歸零。' : '會計師拒絕簽證，股價連續跌停。';
      G.pushStockNews(bad, { d: S.day, tone: 'bad', title: title, body: body });
      G.log({ type: held ? 'company' : 'news', cat: 'finance', sid: bad.id, title: title, body: body, major: held, stop: held });
    }
  }

  // 除息：股價同日下調等於股利的金額，領到股利的人沒有多賺
  function dividends() {
    var S = G.S, total = 0, y = G.date(S.day).y - 1;
    G.listStocks().forEach(function (st) {
      var dps = G.dividendPerShare(st, y);
      if (!(dps > 0)) return;
      var cut = Math.min(0.6, dps / Math.max(0.5, st.price));
      st.f *= 1 - cut;
      st.ex = cut;
      var h = S.holdings[st.id];
      if (h) total += h.units * dps;
    });
    total = Math.round(total);
    if (total > 0) { S.cash += total; G.log({ type: 'msg', title: '股利入帳', body: '今年的股利 ' + G.money(total) + ' 已匯入。' }); }
  }

  G.marketDay = function () {
    var S = G.S, d = G.date(S.day);
    if (d.w >= 1 && d.w <= 5) {
      // 除息日遇假日順延到下一個交易日；先除息，當天收盤價就反映
      if (d.m === 7 && d.d >= 15 && S.market.divYear !== d.y) { S.market.divYear = d.y; dividends(); }
      S.world.stocks = Math.max(20, S.world.stocks * (1 + 0.00022 + S.world.economy * 0.0000056 + G.gauss() * 0.006));
      if (d.w === 1) { themeWeek(); eventWeek(); }
      priceDay();
    }
  };

  // ---------- 買賣 ----------
  G.holdingValue = function (id) {
    var h = G.S.holdings[id], st = G.stock(id);
    return h && st ? h.units * st.price : 0;
  };
  G.holdingsValue = function () { return Object.keys(G.S.holdings).reduce(function (a, id) { return a + G.holdingValue(id); }, 0); };

  G.buyStock = function (id, amount) {
    var S = G.S, st = G.stock(id);
    if (!st || st.delisted) return { ok: false, msg: '這檔股票不能交易。' };
    if (!G.marketOpen()) return { ok: false, msg: '週末休市，週一才能下單。' };
    if (st.lock === 1) return { ok: false, msg: st.name + ' 漲停鎖住，目前買不到。' };
    amount = Math.min(amount, S.cash);
    if (!(amount > 0)) return { ok: false, msg: '沒有可用的現金。' };
    var cap = G.orderCap(st);
    var day = S.market.bought && S.market.bought.day === S.day ? S.market.bought : (S.market.bought = { day: S.day, by: {} });
    var used = day.by[id] || 0;
    if (used + amount > cap * 1.001) return { ok: false, msg: st.name + ' 成交量有限，一天最多買到 ' + G.money(cap) + '（約公司市值的 2%）' + (used ? '，今天已買 ' + G.money(used) : '') + '。' };
    day.by[id] = used + amount;
    var h = S.holdings[id] || (S.holdings[id] = { units: 0, cost: 0 });
    h.units += amount * (1 - FEE) / st.price;
    h.cost += amount;
    S.cash -= amount;
    return { ok: true, msg: '買進 ' + st.name + ' ' + G.money(amount) + '。' };
  };

  G.marketOpen = function () { var w = G.date(G.S.day).w; return w >= 1 && w <= 5; };

  // 單筆委託上限：公司市值的 2%（小型股流動性有限）
  G.orderCap = function (st) {
    var f = st.fin;
    return f ? Math.max(30000, st.price * f.shares * 1e6 * 0.02 / G.FX) : 1e12;
  };

  // amount 超過持股市值就全部賣掉
  G.sellStock = function (id, amount, force) {      // force：銀行強制處分，不受週末限制
    var S = G.S, st = G.stock(id), h = S.holdings[id];
    if (!st || !h) return { ok: false, msg: '你沒有這檔股票。' };
    if (st.delisted) return { ok: false, msg: '已經下市，賣不掉了。' };
    if (!force && !G.marketOpen()) return { ok: false, msg: '週末休市，週一才能下單。' };
    if (st.lock === -1) return { ok: false, msg: st.name + ' 跌停鎖住，目前賣不掉。' };
    var value = h.units * st.price;
    var frac = value > 0 ? Math.min(1, amount / value) : 1;
    if (!(frac > 0)) return { ok: false, msg: '請輸入金額。' };
    var got = value * frac * (1 - FEE);
    S.cash += got;
    h.units *= 1 - frac;
    h.cost *= 1 - frac;
    if (h.startup) {
      var c = G.company(h.startup);
      if (c && c.mine) { c.mine.returned += got; S.stats.returned += got; }
    }
    if (frac > 0.999) delete S.holdings[id];
    return { ok: true, msg: '賣出 ' + st.name + '，入帳 ' + G.money(got) + '。' };
  };

  G.toggleWatch = function (id) {
    var st = G.stock(id);
    if (!st) return { ok: false, msg: '' };
    st.watch = !st.watch;
    return { ok: true, msg: st.watch ? '已加入自選。' : '已移出自選。' };
  };

  G.researchStock = function (id) {
    var S = G.S, st = G.stock(id);
    if (!st || st.delisted) return { ok: false, msg: '查不到了。' };
    var key = st.pivot ? 'pivot' : 'quality';
    if (st.notes.some(function (n) { return n.key === key && S.day - n.day < 120; })) return { ok: false, msg: '最近研究過了。' };
    var cost = G.CHARS[S.char].sharp.indexOf('finance') >= 0 ? 1 : 2;
    if (S.energy < cost) return { ok: false, msg: '這週精力不夠了。' };
    S.energy -= cost;
    var truth = key === 'pivot' ? (st.pivot.win ? 0.64 : 0.36) : st.q * 0.75 + st.integ * 0.25;
    var seen = truth + G.gauss() * (cost === 1 ? 0.18 : 0.26);
    var level = seen > 0.62 ? 'good' : seen < 0.4 ? 'bad' : 'mid';
    var set = G.STOCK_CLUES && G.STOCK_CLUES[key] && G.STOCK_CLUES[key][level];
    var text = line(set, st, st.pivot && st.pivot.to, { good: '訂單能見度高。', mid: '沒什麼特別。', bad: '庫存堆得有點高。' }[level]);
    st.notes.unshift({ key: key, day: S.day, text: text });
    if (st.notes.length > 4) st.notes.pop();
    return { ok: true, msg: text };
  };

  // 新創上市後掛牌；閉鎖期滿換成你的個股
  var SECTOR_OF = { ai: 'software', chip: 'icdesign', bio: 'pharma', ecom: 'retail', fintech: 'bank', energy: 'heavy', robot: 'machine', space: 'aero', game: 'gameco', food: 'food', security: 'software', mobility: 'autopart' };
  G.listStartup = function (c) {
    var S = G.S, sector = SECTOR_OF[c.ind] || 'software';
    var theme = G.SECTORS[sector].theme;
    var m = multipleTarget(S.market.themes[theme]) * G.hype({ size: 'small' }, theme);
    var st = { id: c.id, name: c.name, desc: c.pitch, sector: sector, theme: theme, size: 'small', yield: 0, q: c.q, integ: c.integ,
      beta: 1.3, vol: 0.045, m: m, f: 0, price: 100, watch: false, notes: [], pivot: null, pivoted: null, delisted: false, startup: true, tr: 0 };
    st.f = 100 / (m * indexFactor(st));
    S.market.stocks[c.id] = st;
    G.freshQuote(st);
    st.news = [];
    G.makeFin(st, Math.max(20, (c.exitVal || c.val) * G.FX / 1e6 / 60));
  };

  G.unlockStartup = function (c) {
    var S = G.S, st = G.stock(c.id);
    if (!st) { G.listStartup(c); st = G.stock(c.id); }
    var units = c.mine.shares * c.exitVal / 100;
    var h = S.holdings[c.id] || (S.holdings[c.id] = { units: 0, cost: 0 });
    h.units += units;
    h.cost += c.mine.invested;
    h.startup = c.id;
    c.mine.shares = 0;
    return units * st.price;
  };
})(typeof window !== 'undefined' ? (window.G = window.G || {}) : (globalThis.G = globalThis.G || {}));
