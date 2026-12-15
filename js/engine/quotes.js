// 行情資料：開局前走勢、月營收與季報、日週月 K、技術指標、籌碼
// 存檔只放收盤價與財報；開高低、成交量、法人買賣都由固定的雜湊值推算，同一天永遠算出一樣的結果。
(function (G) {
  var clamp = G.clamp;
  var DAYS = G.KEEP_DAYS = 200;     // 保留的日收盤
  var WEEKS = G.KEEP_WEEKS = 208;   // 保留的週收盤（4 年）
  var round2 = function (v) { return Math.round(v * 100) / 100; };
  var round1 = function (v) { return Math.round(v * 10) / 10; };

  // ---------- 交易日（週一到週五） ----------
  G.tradeNo = function (day) {
    var k = day + 4, w = Math.floor(k / 7);
    return w * 5 + Math.min(k - w * 7, 4);
  };
  G.tradeDay = function (n) {
    var w = Math.floor(n / 5);
    return w * 7 + (n - w * 5) - 4;
  };
  var weekNo = function (n) { return Math.floor(n / 5); };

  function hash(a, b, c) {
    var h = Math.imul(a ^ 0x9E3779B9, 0x85EBCA6B);
    h = Math.imul(h ^ (h >>> 13) ^ b, 0xC2B2AE35);
    h = Math.imul(h ^ (h >>> 16) ^ c, 0x27D4EB2F);
    return ((h ^ (h >>> 15)) >>> 0) / 4294967296;
  }

  // ---------- 開局前的股價 ----------
  // 往前模擬四年多，最後一天剛好等於現在的股價。體質好的公司長期偏向走升，但雜訊很大
  G.backfill = function (st) {
    var n = WEEKS * 5, path = [1], tr = 0;
    var drift = (st.q - 0.52) * 0.001, sigma = st.vol * 0.46;
    for (var i = 1; i < n; i++) {
      tr = tr * 0.97 + G.gauss() * 0.0006;
      var r = clamp(drift + tr + G.gauss() * sigma, -0.1, 0.1);
      path.push(path[i - 1] * (1 + r));
    }
    var k = st.price / path[n - 1];
    var px = path.map(function (v) { return Math.max(0.5, round2(v * k)); });
    st.d = px.slice(n - DAYS);
    st.tn = G.tradeNo(G.S.day);
    st.w = [];
    for (var j = n - 1; j >= 0 && st.w.length < WEEKS; j -= 5) st.w.unshift(px[j]);
    st.salt = G.int(1, 1e9);
    st.lock = 0;
    delete st.hist;
  };

  // 新掛牌：還沒有任何價格歷史
  G.freshQuote = function (st) {
    st.d = [st.price];
    st.w = [st.price];
    st.tn = G.tradeNo(G.S.day);
    st.salt = G.int(1, 1e9);
    st.lock = 0;
  };

  // 收盤：把今天的價格記下來
  G.pushClose = function (st) {
    var n = G.tradeNo(G.S.day);
    if (st.tn === n) st.d[st.d.length - 1] = st.price;
    else {
      if (weekNo(n) === weekNo(st.tn)) st.w[st.w.length - 1] = st.price;
      else st.w.push(st.price);
      st.d.push(st.price);
      st.tn = n;
    }
    st.w[st.w.length - 1] = st.price;
    if (st.d.length > DAYS) st.d.shift();
    if (st.w.length > WEEKS) st.w.shift();
  };

  // ---------- 財報 ----------
  var GM = {
    icdesign: 45, foundry: 38, packtest: 22, optical: 30, panel: 13, satant: 28, pcb: 20, thermal: 24, power: 21, server: 10,
    memorymod: 18, passive: 28, netcom: 24, lens: 40, casing: 18, machine: 26, heavy: 24, solar: 15, autopart: 22, shipco: 24,
    steel: 13, chemical: 18, bank: 55, telco: 35, food: 28, retail: 30, pharma: 55, meddev: 45, software: 52, gameco: 60,
    construct: 28, textile: 22, tourism: 35, aero: 26
  };
  var SEASON = [1.0, 0.82, 1.02, 0.97, 0.99, 1.0, 1.0, 1.03, 1.08, 1.06, 1.03, 1.0];

  function heatOf(st) { var t = G.S.market.themes[st.theme]; return t == null ? 50 : t; }
  // 月份編號：y*12 + (m-1)；季別編號：y*4 + (q-1)
  function expectedMonth(d) { return d.y * 12 + d.m - 1 - (d.d >= 10 ? 1 : 2); }
  function expectedQuarter(d) {
    var md = d.m * 100 + d.d, y = d.y * 4;
    if (md >= 1114) return y + 2;
    if (md >= 814) return y + 1;
    if (md >= 515) return y;
    if (md >= 331) return y - 1;
    return y - 2;
  }

  // 營收＝公司自身的成長 × 供應鏈景氣倍數。ramp 用在回推歷史：景氣是逐步走到現在的
  function revStep(st, month, ramp) {
    var f = st.fin, need = G.demand(st) * (ramp == null ? 1 : ramp);
    var target = clamp(1 + need * 1.1, 0.4, 2);
    f.cyc = ramp != null ? target : (f.cyc || 1) + (target - (f.cyc || 1)) * 0.22;     // 訂單到出貨有時間差
    var base = 0.0022 + (st.q - 0.5) * 0.012 + need * 0.003 + (ramp == null && G.prodGrowth ? G.prodGrowth(st) : 0);                          // 含整體經濟的名目成長（中位數一年約 3～4%）
    f.g = clamp(f.g * 0.75 + base * 0.25 + G.gauss() * 0.004, -0.05, 0.05);
    f.base *= Math.exp(f.g);
    f.boost *= 0.85;
    f.base = clamp(f.base, 1, 5e6);
    // 消息造成的訂單增減是一陣子的事，不會永遠滾下去
    f.rev.push(round1(f.base * f.cyc * Math.exp(f.boost * 1.5) * SEASON[((month % 12) + 12) % 12] * Math.exp(G.gauss() * 0.025)));
    if (f.rev.length > 36) f.rev.shift();
    f.rm = month;
  }

  // 一季：[營收, 毛利率, 營益率, 淨利率, EPS, 營業現金流, 應收帳款天數]
  function quarterStep(st, qn) {
    // 該季的三個月（季別 qn 對應 qn*3 ～ qn*3+2 月），公布時最新月營收可能已經多出一兩個月
    var f = st.fin, endIdx = f.rev.length - 1 - (f.rm - (qn * 3 + 2));
    var rev = (endIdx >= 2 ? f.rev.slice(endIdx - 2, endIdx + 1) : f.rev.slice(-3)).reduce(function (a, b) { return a + b; }, 0);
    var gm0 = GM[st.sector] || 25;
    var swing = (f.cyc || 1) - 1;                       // 產能利用率：訂單多，毛利率與營益率一起走高
    var target = gm0 + (st.q - 0.5) * 16 + swing * 9;
    f.gm = clamp(f.gm + (target - f.gm) * 0.4 + G.gauss() * 0.5, -5, 80);
    var om = f.gm - gm0 * 0.56 + swing * 2.5 + G.gauss() * 0.4;
    var nm = om * 0.82 + G.gauss() * 0.5;
    var ni = rev * nm / 100;
    var shady = st.integ < 0.32;                        // 帳上有獲利，現金卻收不回來
    // 造假公司偶爾也有看起來正常的季度；正常公司也會因備貨、收款週期出現現金流偏低
    var ocfRatio = shady ? (G.chance(0.3) ? 0.95 + G.gauss() * 0.3 : 0.15 + G.gauss() * 0.4) : (G.chance(0.07) ? G.range(0.1, 0.5) : 1.15 + G.gauss() * 0.3);
    var ocf = Math.abs(ni) * (ni < 0 ? -0.8 : 1) * ocfRatio;
    f.ar = clamp(shady ? f.ar + 4 + G.gauss() * 4 : f.ar + (58 - f.ar) * 0.2 + G.gauss() * 4, 20, 220);
    var eps = f.shares ? ni / f.shares : 0;
    if (f.shares) f.bv = Math.max(1, f.bv + eps * (1 - (st.payout != null ? st.payout : st.yield ? 0.5 : 0)));      // 盈餘扣掉配息後留在公司
    f.debt = clamp(f.debt + (25 + (1 - st.q) * 42 - f.debt) * 0.1 + G.gauss() * 1.5, 8, 92);
    f.qs.push([Math.round(rev), round1(f.gm), round1(om), round1(nm), round2(eps), Math.round(ocf), Math.round(f.ar)]);
    if (f.qs.length > 12) f.qs.shift();
    f.qn = qn;
  }

  // 建立三年的月營收與十二季財報，並訂出股本與淨值
  G.makeFin = function (st, scale) {
    var d = G.date(G.S.day);
    var size = { large: 6000, mid: 900, small: 150 }[st.size] || 600;
    var rm = expectedMonth(d), qn = expectedQuarter(d);
    var f = st.fin = {
      base: (scale || size * Math.exp(G.gauss() * 0.5)), g: 0, boost: 0, rev: [], rm: 0,
      gm: (GM[st.sector] || 25) + (st.q - 0.5) * 16 + G.gauss() * 2, ar: 55 + G.gauss() * 8,
      debt: 25 + (1 - st.q) * 42 + G.gauss() * 6, shares: 0, bv: 20, qs: [], qn: 0
    };
    var qEnd = qn * 3 + 2;                              // 最新一季的最後一個月
    var m = qEnd - 35;
    var first = m, span = Math.max(qEnd, rm) - first;
    for (; m <= qEnd; m++) {
      revStep(st, m, (m - first) / span);
      if (((m % 3) + 3) % 3 === 2) quarterStep(st, Math.floor(m / 3));
    }
    for (; m <= rm; m++) revStep(st, m, (m - first) / span);

    var last4 = f.qs.slice(-4);
    var ni = last4.reduce(function (a, x) { return a + x[0] * x[3] / 100; }, 0);
    var revYear = last4.reduce(function (a, x) { return a + x[0]; }, 0);
    var pe = clamp(11 + heatOf(st) * 0.2 + G.gauss() * 4, 7, 45) * G.hype(st);      // 熱門題材一開始就很貴
    f.shares = round1(Math.max(10, ni > 0 ? ni / (st.price / pe) : revYear / (st.price / 1.8)));
    f.qs.forEach(function (x) { x[4] = round2(x[0] * x[3] / 100 / f.shares); });
    f.bv = round2(st.price / clamp(0.8 + st.q * 2.4 + G.gauss() * 0.5, 0.6, 6));
  };

  // 時間到了就公布新的月營收與季報
  G.finTick = function (st) {
    if (!st.fin || st.delisted) return;
    var d = G.date(G.S.day), rm = expectedMonth(d), qn = expectedQuarter(d);
    while (st.fin.rm < rm) {
      var before = st.fin.cyc || 1;
      revStep(st, st.fin.rm + 1);
      st.f *= Math.pow(st.fin.cyc / before, 0.2);       // 基本面變化反映到股價
    }
    var ttm = function () { return st.fin.qs.slice(-4).reduce(function (a, x) { return a + x[4]; }, 0); };
    while (st.fin.qn < qn) {
      var e0 = ttm();
      quarterStep(st, st.fin.qn + 1);
      var e1 = ttm();
      if (e0 > 0.01 && e1 > 0) st.f *= Math.exp(0.5 * (Math.log(clamp(e1 / e0, 0.7, 1.4)) - 0.006));      // 近四季獲利比市場平均成長快或慢，股價跟著重新定價
    }
  };

  // ---------- K 線 ----------
  function bar(st, n, prev, c, spread, key) {
    var r = function (k) { return hash(st.salt, n * 7 + k, key); };
    var o = prev * (1 + (c / prev - 1) * 0.35 * r(1) + (r(2) - 0.5) * 0.012 * spread);
    o = clamp(o, prev * (1 - 0.1 * spread), prev * (1 + 0.1 * spread));
    var h = Math.max(o, c) * (1 + r(3) * r(3) * 0.022 * spread);
    var l = Math.min(o, c) * (1 - r(4) * r(4) * 0.022 * spread);
    var up = Math.max(prev * (1 + 0.1 * spread), c), dn = Math.min(prev * (1 - 0.1 * spread), c);
    return { n: n, day: G.tradeDay(n), o: round2(clamp(o, dn, up)), h: round2(Math.min(h, up)), l: round2(Math.max(l, dn)), c: c, v: 0 };
  }

  function volume(st, b, prev) {
    var shares = (st.fin && st.fin.shares) || 200;
    var ret = Math.abs(b.c / prev - 1);
    var v = shares * 4 * (0.35 + hash(st.salt, b.n, 91) * 1.1) * (1 + ret * 25) * (0.5 + heatOf(st) / 100);
    if (ret >= 0.097) v *= 0.35;                        // 漲跌停鎖住時成交量萎縮
    return Math.max(1, Math.round(v));
  }

  G.dailyBars = function (st) {
    var d = st.d, first = st.tn - d.length + 1;
    return d.map(function (c, i) {
      var prev = i ? d[i - 1] : c;
      var b = bar(st, first + i, prev, c, 1, 1);
      b.v = volume(st, b, prev);
      return b;
    });
  };

  G.lastBar = function (st) {
    var d = st.d, n = d.length, c = d[n - 1], prev = n > 1 ? d[n - 2] : c;
    var b = bar(st, st.tn, prev, c, 1, 1);
    b.v = volume(st, b, prev);
    return b;
  };

  function merge(group) {
    var a = group[0], z = group[group.length - 1];
    return {
      n: z.n, day: z.day, o: a.o, c: z.c,
      h: Math.max.apply(null, group.map(function (x) { return x.h; })),
      l: Math.min.apply(null, group.map(function (x) { return x.l; })),
      v: group.reduce(function (s, x) { return s + x.v; }, 0)
    };
  }
  function groupBy(bars, keyOf) {
    var out = [], key = null, cur = [];
    bars.forEach(function (b) {
      var k = keyOf(b);
      if (k !== key && cur.length) { out.push(merge(cur)); cur = []; }
      key = k;
      cur.push(b);
    });
    if (cur.length) out.push(merge(cur));
    return out;
  }

  G.weeklyBars = function (st) {
    var recent = groupBy(G.dailyBars(st), function (b) { return weekNo(b.n); });
    if (st.d.length >= DAYS) recent.shift();            // 最舊那週日資料不完整
    var lastWeek = weekNo(st.tn), firstRecent = recent.length ? weekNo(recent[0].n) : lastWeek + 1;
    var older = [];
    for (var i = 0; i < st.w.length; i++) {
      var wk = lastWeek - (st.w.length - 1 - i);
      if (wk >= firstRecent) break;
      var prev = i ? st.w[i - 1] : st.w[i];
      var b = bar(st, wk * 5 + 4, prev, st.w[i], 2.2, 2);
      b.v = volume(st, b, prev) * 5;
      older.push(b);
    }
    return older.concat(recent);
  };

  G.monthlyBars = function (st) {
    return groupBy(G.weeklyBars(st), function (b) { var d = G.date(b.day); return d.y * 12 + d.m; });
  };

  // 當日走勢：09:00–13:30 每 5 分鐘一點
  G.intraday = function (st) {
    var bars = G.dailyBars(st), b = bars[bars.length - 1], N = 54;
    var prev = bars.length > 1 ? bars[bars.length - 2].c : b.o;
    var hi = 4 + Math.floor(hash(st.salt, b.n, 11) * (N - 10));
    var lo = 4 + Math.floor(hash(st.salt, b.n, 12) * (N - 10));
    if (Math.abs(hi - lo) < 3) lo = (hi + N / 2) % (N - 6) | 0;
    var pins = [[0, b.o], [hi, b.h], [lo, b.l], [N, b.c]].sort(function (x, y) { return x[0] - y[0]; });
    var out = [], p = 0, total = 0, weights = [];
    for (var i = 0; i <= N; i++) {
      while (p < pins.length - 2 && i > pins[p + 1][0]) p++;
      var a = pins[p], z = pins[p + 1], t = (i - a[0]) / Math.max(1, z[0] - a[0]);
      var v = a[1] + (z[1] - a[1]) * t;
      if (i !== a[0] && i !== z[0]) v = clamp(v + (hash(st.salt, b.n * 61 + i, 13) - 0.5) * (b.h - b.l) * 0.35, b.l, b.h);
      var w = (0.4 + hash(st.salt, b.n * 61 + i, 14)) * (1 + 1.8 * Math.pow(Math.abs(i / N - 0.5) * 2, 4));
      total += w;
      weights.push(w);
      out.push({ p: round2(v), v: 0 });
    }
    out.forEach(function (x, i2) { x.v = Math.round(b.v * weights[i2] / total); });
    return { bar: b, prev: prev, points: out };
  };

  // ---------- 技術指標 ----------
  var ta = G.ta = {};
  ta.ma = function (v, n) {
    var sum = 0;
    return v.map(function (x, i) {
      sum += x;
      if (i >= n) sum -= v[i - n];
      return i >= n - 1 ? sum / n : null;
    });
  };
  ta.ema = function (v, n) {
    var e = v[0], k = 2 / (n + 1);
    return v.map(function (x) { e += (x - e) * k; return e; });
  };
  ta.kd = function (bars) {
    var k = 50, d = 50, K = [], D = [];
    bars.forEach(function (b, i) {
      var hi = -Infinity, lo = Infinity;
      for (var j = Math.max(0, i - 8); j <= i; j++) { hi = Math.max(hi, bars[j].h); lo = Math.min(lo, bars[j].l); }
      var rsv = hi > lo ? (b.c - lo) / (hi - lo) * 100 : 50;
      k = k * 2 / 3 + rsv / 3;
      d = d * 2 / 3 + k / 3;
      K.push(k);
      D.push(d);
    });
    return { k: K, d: D };
  };
  ta.macd = function (c) {
    var fast = ta.ema(c, 12), slow = ta.ema(c, 26);
    var dif = fast.map(function (x, i) { return x - slow[i]; });
    var sig = ta.ema(dif, 9);
    return { dif: dif, macd: sig, osc: dif.map(function (x, i) { return x - sig[i]; }) };
  };
  ta.rsi = function (c, n) {
    var up = 0, dn = 0;
    return c.map(function (x, i) {
      if (!i) return 50;
      var diff = x - c[i - 1], m = Math.min(i, n);
      up = (up * (m - 1) + Math.max(0, diff)) / m;
      dn = (dn * (m - 1) + Math.max(0, -diff)) / m;
      return up + dn ? up / (up + dn) * 100 : 50;
    });
  };
  ta.boll = function (c, n) {
    var mid = ta.ma(c, n);
    var up = [], dn = [];
    mid.forEach(function (m, i) {
      if (m == null) { up.push(null); dn.push(null); return; }
      var s = 0;
      for (var j = i - n + 1; j <= i; j++) s += (c[j] - m) * (c[j] - m);
      var sd = Math.sqrt(s / n);
      up.push(m + 2 * sd);
      dn.push(m - 2 * sd);
    });
    return { mid: mid, up: up, dn: dn };
  };

  // ---------- 籌碼：三大法人、融資融券（單位：張） ----------
  G.chips = function (st) {
    var bars = G.dailyBars(st), shares = (st.fin && st.fin.shares) || 200;
    var margin = shares * (12 + hash(st.salt, 1, 41) * 30), short = margin * (0.04 + hash(st.salt, 2, 41) * 0.1);
    var cum = 0;
    var rows = bars.map(function (b, i) {
      var prev = i ? bars[i - 1].c : b.c, ret = b.c / prev - 1;
      var h = function (k) { return hash(st.salt, b.n, k) - 0.5; };
      var foreign = Math.round(b.v * clamp(ret * 4 + (st.q - 0.52) * 0.18 + h(31) * 0.24, -0.4, 0.4));
      var trust = Math.round(b.v * clamp(ret * 1.6 + (st.q - 0.55) * 0.07 + h(32) * 0.09, -0.18, 0.18));
      var dealer = Math.round(b.v * clamp(ret * 1.2 + h(33) * 0.08, -0.14, 0.14));
      var dm = Math.round(b.v * (h(34) * 0.06 + ret * 0.6)), ds = Math.round(b.v * (h(35) * 0.012 + Math.max(0, ret) * 0.08 - 0.001));
      margin = Math.max(shares * 2, margin + dm);
      short = Math.max(shares * 0.2, short + ds);
      cum += foreign;
      return { day: b.day, c: b.c, ret: ret, v: b.v, foreign: foreign, trust: trust, dealer: dealer, margin: Math.round(margin), short: Math.round(short), cum: cum };
    });
    var now = clamp(8 + (st.size === 'large' ? 14 : st.size === 'small' ? 0 : 6) + hash(st.salt, 3, 41) * 22 + st.q * 3, 2, 75);     // 與體質無關
    rows.forEach(function (r) { r.hold = clamp(now - (cum - r.cum) / (shares * 1000) * 100, 0.5, 90); });
    return rows;
  };

  // ---------- 報價摘要與基本面 ----------
  G.tick = function (p) { return p < 10 ? 0.01 : p < 50 ? 0.05 : p < 100 ? 0.1 : p < 500 ? 0.5 : p < 1000 ? 1 : 5; };

  G.fundamentals = function (st) {
    var f = st.fin;
    if (!f) return null;
    var last4 = f.qs.slice(-4), q = f.qs[f.qs.length - 1];
    var eps = last4.reduce(function (a, x) { return a + x[4]; }, 0);
    var n = f.rev.length;
    var sum = function (a, b) { return f.rev.slice(a, b).reduce(function (s, x) { return s + x; }, 0); };
    var last = G.date(G.S.day).y - 1;
    if (f.qn < last * 4 + 3) last--;                  // 年報還沒公布，殖利率先看前一年
    var cash = G.dividendPerShare(st, last);
    return {
      eps: eps, pe: eps > 0 ? st.price / eps : null, pb: f.bv > 0 ? st.price / f.bv : null, bv: f.bv,
      roe: f.bv > 0 ? eps / f.bv * 100 : 0, cap: f.shares / 10, mktcap: st.price * f.shares / 100,
      yield: st.price ? cash / st.price * 100 : 0, debt: f.debt,
      gm: q ? q[1] : 0, om: q ? q[2] : 0, nm: q ? q[3] : 0,
      rev: f.rev[n - 1], mom: n > 1 ? (f.rev[n - 1] / f.rev[n - 2] - 1) * 100 : 0,
      yoy: n > 12 ? (f.rev[n - 1] / f.rev[n - 13] - 1) * 100 : 0,
      ytdYoy: n > 24 ? (sum(-12) / sum(-24, -12) - 1) * 100 : 0
    };
  };

  // 配發率：固定下來，股利一律「盈餘 × 配發率」，不會超過 EPS
  function payoutOf(st) {
    if (st.payout == null) {
      var eps = (st.fin.qs.slice(-4).reduce(function (a, x) { return a + x[4]; }, 0));
      st.payout = st.yield ? (eps > 0 ? clamp(st.yield * st.price / G.hype(st) / eps, 0.2, 0.9) : 0.4) : 0;
    }
    return st.payout;
  }
  // 某一年度的股利（隔年 7 月發放）：第一次需要時決定，之後固定，公告與實發同一個數字
  function divRow(st, y) {
    var rows = st.divs || (st.divs = {});
    if (rows[y]) return rows[y];
    var f = st.fin, k = Math.max(1, G.date(G.S.day).y - y);
    // 那一年的四季財報還在手上，就直接加總，和財報頁對得起來
    var from = f.qs.length - 1 - (f.qn - y * 4), known = from >= 0 && from + 3 < f.qs.length;
    var eps = f.qs.slice(-4).reduce(function (a, x) { return a + x[4]; }, 0);
    var e = known ? f.qs.slice(from, from + 4).reduce(function (a, x) { return a + x[4]; }, 0)
      : k === 1 ? eps : eps * Math.pow(1 - (st.q - 0.5) * 0.18, k - 1) * (0.8 + hash(st.salt, y, 51) * 0.4);
    var dps = st.yield ? Math.min(Math.max(0, e) * payoutOf(st) * (0.85 + hash(st.salt, y, 52) * 0.3), Math.max(0, e) * 0.9) : 0;
    return (rows[y] = [round2(dps), round2(e)]);
  }
  G.dividendPerShare = function (st, y) { return st.fin && !st.delisted ? divRow(st, y)[0] : 0; };

  // 歷年股利：[年度, 現金股利, 股票股利, EPS]
  G.dividendHistory = function (st) {
    if (!st.fin) return [];
    var year = G.date(G.S.day).y, out = [];
    var first = st.fin.qn < (year - 1) * 4 + 3 ? 2 : 1;        // 年報公布後才列出那一年的股利
    for (var i = first; i < first + 5; i++) { var r = divRow(st, year - i); out.push([year - i, r[0], 0, r[1]]); }
    return out;
  };
})(typeof window !== 'undefined' ? (window.G = window.G || {}) : (globalThis.G = globalThis.G || {}));
