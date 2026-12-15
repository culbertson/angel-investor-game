// 個股頁：券商看盤軟體的版面（報價、分時、K 線、五檔、籌碼、營收、財報、股利、基本資料、下單）
// 注意：q、integ、m、f、pivot.win 是隱藏值，介面一律不顯示
(function (G) {
  var UI = window.UI, esc = UI.esc, T = UI.T, money = UI.money, btn = UI.btn, tag = UI.tag, acts = UI.acts;
  var FEE = 0.003;

  var EXTRA = {
    'KD指標': '用最近 9 天的高低點衡量現在價位。K 往上穿過 D 叫黃金交叉，偏多；80 以上算過熱，20 以下算超賣。',
    'MACD': '長短天期均線的差距。柱狀體由負轉正代表動能轉強。',
    'RSI': '一段時間內上漲力道的比例。70 以上偏熱，30 以下偏冷。',
    '均線': 'MA5、MA20、MA60 是最近 5、20、60 根 K 棒的平均收盤價。股價站在均線之上、短均線在長均線之上，趨勢偏多。',
    '布林通道': '20 日均線上下各兩個標準差。股價多半在通道內遊走。',
    '本益比': '股價除以近四季每股盈餘。越低表示相對便宜，但獲利衰退的公司本益比低未必划算。當下最熱的大趨勢股（例如光通訊爆發時），市場看的是未來，本益比可以到一兩百倍以上；題材退燒時也會摔得很重。',
    '股價淨值比': '股價除以每股淨值。低於 1 代表股價比帳面價值還低。',
    '殖利率': '每年現金股利除以股價。',
    'EPS': '每股盈餘：公司賺的錢分到每一股是多少。',
    '毛利率': '營收扣掉製造成本後剩下的比例，反映產品競爭力。持續走升是好跡象。',
    '營益率': '毛利再扣掉研發、行銷、管理費用後的比例，反映本業賺錢能力。',
    '淨利率': '最後真正賺到的錢占營收的比例。',
    'ROE': '股東權益報酬率：公司用股東的錢一年賺回幾成。',
    '年增率': '跟去年同一個月比增減多少，排除淡旺季影響。',
    '月增率': '跟上個月比增減多少，容易受淡旺季影響。',
    '營業現金流': '本業實際收進來的現金。帳上賺錢但現金長期是負的，要提高警覺。',
    '應收帳款天數': '貨賣出去後平均幾天收到錢。天數一直拉長是警訊。',
    '負債比': '總負債占總資產的比例。越高，景氣差時壓力越大。',
    '外資': '國外機構投資人。買超代表買的比賣的多。',
    '投信': '國內基金公司。',
    '自營商': '券商用自有資金買賣的部門。',
    '融資': '散戶向券商借錢買股票。融資餘額大增常代表籌碼變亂。',
    '融券': '向券商借股票來賣，賭股價下跌。',
    '五檔': '目前掛單最接近成交價的五個買價與五個賣價。'
  };
  G.GLOSSARY = G.GLOSSARY || {};
  Object.keys(EXTRA).forEach(function (k) { if (!G.GLOSSARY[k]) G.GLOSSARY[k] = EXTRA[k]; });

  var TABS = [['tick', '分時'], ['k', 'K線'], ['book', '五檔'], ['chips', '籌碼'], ['rev', '營收'], ['fin', '財報'], ['div', '股利'], ['news', '新聞'], ['info', '基本'], ['trade', '下單']];
  var fresh = function () { return { tab: 'k', period: 'd', count: 60, overlay: 'ma', ind: 'kd', unit: 'lot', qty: '' }; };
  var V = UI.qview = fresh();
  var charts = {};

  // ---------- 小工具 ----------
  var px = UI.px = function (p) { return p == null ? '—' : Number(p).toFixed(p >= 100 ? 1 : 2); };
  var num = function (n) { return Math.round(n).toLocaleString('en-US'); };
  var cls = function (v) { return v > 1e-9 ? 'up' : v < -1e-9 ? 'down' : 'flat'; };
  var span = function (v, text) { return '<span class="' + cls(v) + '">' + text + '</span>'; };
  var signPct = function (v, n) { return span(v, (v > 0 ? '+' : '') + v.toFixed(n == null ? 2 : n) + '%'); };
  var signNum = function (v) { return span(v, (v > 0 ? '+' : '') + num(v)); };
  var yi = function (million) { return (million / 100).toFixed(Math.abs(million) >= 1000 ? 1 : 2); };   // 百萬 → 億
  var ymd = function (day) { var d = G.date(day); return d.y + '/' + d.m + '/' + d.d; };
  var themeName = function (k) { return (G.THEMES[k] || {}).name || k; };
  var sectorName = function (k) { return (G.SECTORS[k] || {}).name || k; };

  function cell(label, value) { return '<div class="qcell"><span>' + label + '</span><b>' + value + '</b></div>'; }
  function table(head, rows) {
    return '<div class="tblwrap"><table class="tbl"><thead><tr>' + head.map(function (h) { return '<th>' + h + '</th>'; }).join('') +
      '</tr></thead><tbody>' + rows.map(function (r) {
        return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>';
      }).join('') + '</tbody></table></div>';
  }
  function toggles(key, list) {
    return '<div class="seg">' + list.map(function (o) {
      return btn(o[1], 'qset', { k: key, v: o[0] }, 'small' + (String(V[key]) === String(o[0]) ? ' on' : ''));
    }).join('') + '</div>';
  }

  // ---------- SVG ----------
  var W = 600, L = 62, R = 8;      // 左邊留給價格數字（手機上字放大）
  function scale(lo, hi, top, h) { return function (v) { return top + h * (1 - (v - lo) / ((hi - lo) || 1)); }; }
  function gridY(y, lo, hi, n, fmt) {
    var s = '';
    for (var i = 0; i <= n; i++) {
      var v = lo + (hi - lo) * i / n;
      s += '<line class="grid" x1="' + L + '" x2="' + (W - R) + '" y1="' + y(v).toFixed(1) + '" y2="' + y(v).toFixed(1) + '"/>' +
        '<text x="' + (L - 4) + '" y="' + (y(v) + 4).toFixed(1) + '" text-anchor="end">' + fmt(v) + '</text>';
    }
    return s;
  }
  function path(values, x, y, c) {
    var pts = [];
    values.forEach(function (v, i) { if (v != null) pts.push(x(i).toFixed(1) + ',' + y(v).toFixed(1)); });
    return '<polyline class="ln ' + c + '" points="' + pts.join(' ') + '"/>';
  }
  function rect(cx, y1, y2, w, c) {
    return '<rect class="' + c + '" x="' + (cx - w / 2).toFixed(1) + '" y="' + Math.min(y1, y2).toFixed(1) + '" width="' + w.toFixed(1) +
      '" height="' + Math.max(1, Math.abs(y2 - y1)).toFixed(1) + '"/>';
  }
  function svg(name, h, body, label, n, readout) {
    charts[name] = { n: n, readout: readout };
    return '<div class="readout qread" id="read-' + name + '">' + readout(n - 1) + '</div>' +
      '<svg class="chart qchart" data-chart="' + name + '" viewBox="0 0 ' + W + ' ' + h + '" role="img" aria-label="' + label + '">' + body +
      '<line id="cross-' + name + '" class="cross" x1="0" x2="0" y1="0" y2="' + h + '" visibility="hidden"/></svg>';
  }
  var item = function (label, v, c) { return '<span class="' + (c || '') + '">' + label + ' ' + v + '</span>'; };

  // ---------- K 線 ----------
  function kline(st) {
    var all = V.period === 'w' ? G.weeklyBars(st) : V.period === 'm' ? G.monthlyBars(st) : G.dailyBars(st);
    var head = toggles('period', [['d', '日K'], ['w', '週K'], ['m', '月K']]) +
      toggles('count', [[40, '近'], [60, '中'], [120, '遠']]) +
      toggles('overlay', [['ma', '均線'], ['boll', '布林']]) + toggles('ind', [['kd', 'KD'], ['macd', 'MACD'], ['rsi', 'RSI']]);
    if (all.length < 2) return head + '<p class="sub">剛掛牌，過幾天才會有 K 線。</p>';
    var close = all.map(function (b) { return b.c; });
    var mas = [5, 10, 20, 60].map(function (n) { return G.ta.ma(close, n); });
    var boll = G.ta.boll(close, 20), kd = G.ta.kd(all), macd = G.ta.macd(close), rsi6 = G.ta.rsi(close, 6), rsi12 = G.ta.rsi(close, 12);
    var from = Math.max(0, all.length - Number(V.count));
    var cut = function (a) { return a.slice(from); };
    var bars = cut(all), n = bars.length;
    var step = (W - L - R) / n, bw = Math.max(1.5, step * 0.7);
    var x = function (i) { return L + step * (i + 0.5); };

    var lines = V.overlay === 'ma' ? mas.map(cut) : [cut(boll.up), cut(boll.mid), cut(boll.dn)];
    var vals = [];
    bars.forEach(function (b) { vals.push(b.h, b.l); });
    lines.forEach(function (a) { a.forEach(function (v) { if (v != null) vals.push(v); }); });
    var lo = Math.min.apply(null, vals), hi = Math.max.apply(null, vals);
    var y = scale(lo, hi, 8, 220);
    var body = gridY(y, lo, hi, 4, px);
    var maxV = Math.max.apply(null, bars.map(function (b) { return b.v; }));
    var yv = scale(0, maxV, 252, 56);
    body += '<text x="' + (L - 4) + '" y="262" text-anchor="end">量</text>';
    bars.forEach(function (b, i) {
      var c = b.c > b.o ? 'kup' : b.c < b.o ? 'kdn' : (from + i && b.c < all[from + i - 1].c ? 'kdn' : 'kup');
      body += '<line class="wick ' + c + '" x1="' + x(i).toFixed(1) + '" x2="' + x(i).toFixed(1) + '" y1="' + y(b.h).toFixed(1) + '" y2="' + y(b.l).toFixed(1) + '"/>' +
        rect(x(i), y(b.o), y(b.c), bw, c) + rect(x(i), yv(0), yv(b.v), bw, c + ' vol');
    });
    lines.forEach(function (a, i) { body += path(a, x, y, (V.overlay === 'ma' ? 'c' : 'b') + i); });

    // 副圖
    var ib = '';
    if (V.ind === 'kd') {
      var yk = scale(0, 100, 328, 90);
      ib = gridY(yk, 20, 80, 1, num) + path(cut(kd.k), x, yk, 'c0') + path(cut(kd.d), x, yk, 'c1');
    } else if (V.ind === 'rsi') {
      var yr = scale(0, 100, 328, 90);
      ib = gridY(yr, 30, 70, 1, num) + path(cut(rsi6), x, yr, 'c0') + path(cut(rsi12), x, yr, 'c1');
    } else {
      var m = [cut(macd.dif), cut(macd.macd), cut(macd.osc)];
      var big = Math.max.apply(null, m[0].concat(m[1], m[2]).map(Math.abs)) || 1;
      var ym = scale(-big, big, 328, 90);
      ib = gridY(ym, -big, big, 2, function (v) { return v.toFixed(big < 5 ? 2 : 1); });
      m[2].forEach(function (v, i) { ib += rect(x(i), ym(0), ym(v), bw, v >= 0 ? 'kup' : 'kdn'); });
      ib += path(m[0], x, ym, 'c0') + path(m[1], x, ym, 'c1');
    }
    body += ib + '<text x="' + L + '" y="436">' + ymd(bars[0].day) + '</text><text x="' + (W - R) + '" y="436" text-anchor="end">' + ymd(bars[n - 1].day) + '</text>';

    var read = function (i) {
      var k = from + i, b = all[k], prev = k ? all[k - 1].c : b.o, chg = b.c / prev - 1;
      var s = '<b>' + ymd(b.day) + '</b> ' + item('開', px(b.o)) + item('高', px(b.h)) + item('低', px(b.l)) +
        item('收', px(b.c), cls(chg)) + signPct(chg * 100) + ' ' + item('量', num(b.v) + ' 張') + '<br>';
      if (V.overlay === 'ma') s += [5, 10, 20, 60].map(function (p, j) { return item('MA' + p, px(mas[j][k]), 'c' + j); }).join('');
      else s += item('上軌', px(boll.up[k]), 'b0') + item('中線', px(boll.mid[k]), 'b1') + item('下軌', px(boll.dn[k]), 'b2');
      s += '<br>';
      if (V.ind === 'kd') s += item('K', kd.k[k].toFixed(1), 'c0') + item('D', kd.d[k].toFixed(1), 'c1');
      else if (V.ind === 'rsi') s += item('RSI6', rsi6[k].toFixed(1), 'c0') + item('RSI12', rsi12[k].toFixed(1), 'c1');
      else s += item('DIF', macd.dif[k].toFixed(2), 'c0') + item('MACD', macd.macd[k].toFixed(2), 'c1') + item('柱狀', macd.osc[k].toFixed(2), cls(macd.osc[k]));
      return s;
    };
    return head + svg('k', 442, body, 'K 線圖', n, read) +
      '<p class="hint">' + T('均線') + '　' + T('布林通道') + '　' + T('KD指標') + '　' + T('MACD') + '　' + T('RSI') + '</p>';
  }

  // ---------- 分時 ----------
  function ticks(st) {
    var t = G.intraday(st), pts = t.points, n = pts.length;
    var vals = pts.map(function (p) { return p.p; }).concat([t.prev]);
    var half = Math.max.apply(null, vals.map(function (v) { return Math.abs(v - t.prev); })) * 1.1 || t.prev * 0.01;
    var lo = t.prev - half, hi = t.prev + half;
    var y = scale(lo, hi, 8, 180), x = function (i) { return L + (W - L - R) * i / (n - 1); };
    var maxV = Math.max.apply(null, pts.map(function (p) { return p.v; })) || 1, yv = scale(0, maxV, 200, 50);
    var sum = 0, vol = 0, avg = pts.map(function (p) { sum += p.p * p.v; vol += p.v; return vol ? sum / vol : p.p; });
    var body = gridY(y, lo, hi, 4, px) + '<line class="base" x1="' + L + '" x2="' + (W - R) + '" y1="' + y(t.prev) + '" y2="' + y(t.prev) + '"/>';
    pts.forEach(function (p, i) { body += rect(x(i), yv(0), yv(p.v), (W - L - R) / n * 0.6, (p.p >= t.prev ? 'kup' : 'kdn') + ' vol'); });
    body += path(pts.map(function (p) { return p.p; }), x, y, t.bar.c >= t.prev ? 'rise' : 'fall') + path(avg, x, y, 'c1') +
      '<text x="' + L + '" y="266">09:00</text><text x="' + (W - R) + '" y="266" text-anchor="end">13:30</text>';
    var time = function (i) { var m = 540 + i * 5; return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); };
    var read = function (i) {
      return '<b>' + ymd(t.bar.day) + ' ' + time(i) + '</b> ' + item('成交', px(pts[i].p), cls(pts[i].p - t.prev)) +
        signPct((pts[i].p / t.prev - 1) * 100) + ' ' + item('均價', px(avg[i]), 'c1') + item('量', num(pts[i].v) + ' 張');
    };
    return svg('tick', 272, body, '分時走勢圖', n, read) + '<p class="hint">最近一個交易日的走勢。虛線是昨收。</p>';
  }

  // ---------- 五檔 ----------
  function book(st, q) {
    var b = q.bar, c = b.c, tk = G.tick(c);
    var seed = function (i) { var s = Math.sin(st.salt % 100000 + b.n * 13.7 + i * 7.3) * 43758.5453; return s - Math.floor(s); };
    var base = Math.max(1, b.v / 220);
    var rows = [], bidSum = 0, askSum = 0;
    for (var i = 0; i < 5; i++) {
      var bidP = c - tk * i, askP = c + tk * (i + 1);
      var bid = st.lock === -1 || bidP < q.limitDown ? 0 : Math.round(base * (0.3 + seed(i) * 1.7) * (st.lock === 1 && !i ? 20 : 1));
      var ask = st.lock === 1 || askP > q.limitUp ? 0 : Math.round(base * (0.3 + seed(i + 5) * 1.7) * (st.lock === -1 && !i ? 20 : 1));
      bidSum += bid;
      askSum += ask;
      rows.push([bid ? num(bid) : '—', bid ? span(bidP - q.prev, px(bidP)) : '—', ask ? span(askP - q.prev, px(askP)) : '—', ask ? num(ask) : '—']);
    }
    rows.push(['<b>' + num(bidSum) + '</b>', '委買合計', '委賣合計', '<b>' + num(askSum) + '</b>']);
    var out = Math.round(b.v * Math.max(0.15, Math.min(0.85, 0.5 + (c / b.o - 1) * 8 + (seed(11) - 0.5) * 0.1)));
    return (st.lock ? '<p class="' + (st.lock > 0 ? 'up' : 'down') + '"><b>' + (st.lock > 0 ? '漲停鎖住：沒有賣單，買不到。' : '跌停鎖住：沒有買單，賣不掉。') + '</b></p>' : '') +
      table(['買量', '買價', '賣價', '賣量'], rows) +
      '<div class="qgrid">' + cell('內盤', '<span class="down">' + num(b.v - out) + '</span>') + cell('外盤', '<span class="up">' + num(out) + '</span>') + '</div>' +
      '<p class="hint">' + T('五檔') + '：單位為張。</p>';
  }

  // ---------- 籌碼 ----------
  function chipsTab(st) {
    var rows = G.chips(st);
    if (rows.length < 2) return '<p class="sub">剛掛牌，還沒有籌碼資料。</p>';
    var data = rows.slice(-60), n = data.length;
    var step = (W - L - R) / n, x = function (i) { return L + step * (i + 0.5); };
    var total = data.map(function (r) { return r.foreign + r.trust + r.dealer; });
    var big = Math.max.apply(null, total.map(Math.abs)) || 1, y = scale(-big, big, 8, 130);
    var body = gridY(y, -big, big, 2, num);
    total.forEach(function (v, i) { body += rect(x(i), y(0), y(v), step * 0.7, v >= 0 ? 'kup' : 'kdn'); });
    var m = data.map(function (r) { return r.margin; }), lo = Math.min.apply(null, m), hi = Math.max.apply(null, m);
    var ym = scale(lo, hi, 165, 70);
    body += gridY(ym, lo, hi, 1, num) + path(m, x, ym, 'c1');
    var read = function (i) {
      var r = data[i];
      return '<b>' + ymd(r.day) + '</b> ' + item('三大法人', signNum(total[i])) + item('融資', num(r.margin) + ' 張', 'c1') + item('融券', num(r.short) + ' 張');
    };
    var last = rows[rows.length - 1];
    var sumN = function (k, d) { return rows.slice(-d).reduce(function (a, r) { return a + r[k]; }, 0); };
    return '<div class="qgrid">' + cell(T('外資') + '持股', last.hold.toFixed(1) + '%') + cell('外資 5 日', signNum(sumN('foreign', 5))) +
      cell('外資 20 日', signNum(sumN('foreign', 20))) + cell(T('投信') + ' 20 日', signNum(sumN('trust', 20))) +
      cell(T('融資') + '餘額', num(last.margin)) + cell(T('融券') + '餘額', num(last.short)) + '</div>' +
      '<p class="label">三大法人買賣超（上）與融資餘額（下），單位：張</p>' + svg('chips', 245, body, '法人買賣超', n, read) +
      table(['日期', '收盤', '外資', '投信', T('自營商'), '合計'], rows.slice(-10).reverse().map(function (r) {
        var d = G.date(r.day);
        return [d.m + '/' + d.d, span(r.ret, px(r.c)), signNum(r.foreign), signNum(r.trust), signNum(r.dealer), signNum(r.foreign + r.trust + r.dealer)];
      }));
  }

  // 營收跟哪些題材連動、現在需求如何
  function linkTable(st) {
    var th = G.S.market.themes;
    var rows = G.exposure(st).map(function (e) {
      var v = th[e[0]];
      var word = v >= 72 ? '<span class="up">火熱</span>' : v >= 60 ? '<span class="up">偏強</span>' : v >= 43 ? '持平' : v >= 28 ? '<span class="down">偏弱</span>' : '<span class="down">冰凍</span>';
      return [esc(themeName(e[0])), e[1] >= 0.45 ? '高' : e[1] >= 0.2 ? '中' : '低', word];
    });
    return '<h4>營收連動的題材</h4>' + table(['題材', '關聯程度', '目前需求'], rows) +
      '<p class="hint">需求升溫後，營收通常在幾個月內逐步反映，股價往往更早反應。各題材熱度可在「世界」頁查看。</p>';
  }

  // ---------- 營收 ----------
  function revTab(st) {
    var f = st.fin, n = f.rev.length, shown = Math.min(24, n), from = n - shown;
    var label = function (i) { var m = f.rm - (n - 1 - i); return Math.floor(m / 12) + '/' + (m % 12 + 1); };
    var yoy = function (i) { return i >= 12 ? (f.rev[i] / f.rev[i - 12] - 1) * 100 : null; };
    var mom = function (i) { return i >= 1 ? (f.rev[i] / f.rev[i - 1] - 1) * 100 : null; };
    var step = (W - L - R) / shown, x = function (i) { return L + step * (i + 0.5); };
    var vals = f.rev.slice(from), hi = Math.max.apply(null, vals);
    var y = scale(0, hi, 8, 140);
    var body = gridY(y, 0, hi, 3, yi);
    vals.forEach(function (v, i) { body += rect(x(i), y(0), y(v), step * 0.6, 'bar'); });
    var ys = vals.map(function (v, i) { return yoy(from + i) || 0; });
    var big = Math.max.apply(null, ys.map(Math.abs).concat([10]));
    var y2 = scale(-big, big, 165, 70);
    body += gridY(y2, -big, big, 2, function (v) { return Math.round(v) + '%'; }) + path(ys, x, y2, 'c0');
    var read = function (i) {
      var k = from + i;
      return '<b>' + label(k) + '</b> ' + item('營收', yi(f.rev[k]) + ' 億') + item('月增', mom(k) == null ? '—' : signPct(mom(k), 1)) + item('年增', yoy(k) == null ? '—' : signPct(yoy(k), 1));
    };
    var rows = [];
    for (var i = n - 1; i >= Math.max(0, n - 13); i--) {
      rows.push([label(i), yi(f.rev[i]), mom(i) == null ? '—' : signPct(mom(i), 1), yoy(i) == null ? '—' : signPct(yoy(i), 1)]);
    }
    var fd = G.fundamentals(st);
    return '<div class="qgrid">' + cell('最新月營收', yi(fd.rev) + ' 億') + cell(T('月增率'), signPct(fd.mom, 1)) +
      cell(T('年增率'), signPct(fd.yoy, 1)) + cell('近 12 月年增', signPct(fd.ytdYoy, 1)) + '</div>' +
      '<p class="label">月營收（億元，上）與年增率（下）</p>' + svg('rev', 245, body, '月營收', shown, read) +
      linkTable(st) +
      table(['月份', '營收(億)', '月增', '年增'], rows) + '<p class="hint">每月 10 日公布上個月營收。</p>';
  }

  // ---------- 財報 ----------
  function finTab(st) {
    var f = st.fin, qs = f.qs, n = qs.length;
    var label = function (i) { var q = f.qn - (n - 1 - i); return Math.floor(q / 4) + 'Q' + (q % 4 + 1); };
    var x = function (i) { return L + (W - L - R) * (i + 0.5) / n; };
    var series = [1, 2, 3].map(function (k) { return qs.map(function (q) { return q[k]; }); });
    var all = series[0].concat(series[1], series[2]);
    var lo = Math.min.apply(null, all.concat([0])), hi = Math.max.apply(null, all);
    var y = scale(lo, hi, 8, 140);
    var body = gridY(y, lo, hi, 4, function (v) { return Math.round(v) + '%'; });
    series.forEach(function (a, i) { body += path(a, x, y, 'c' + i); });
    var eps = qs.map(function (q) { return q[4]; }), big = Math.max.apply(null, eps.map(Math.abs)) || 1;
    var y2 = scale(Math.min(0, Math.min.apply(null, eps)), Math.max(0, big), 165, 70);
    eps.forEach(function (v, i) { body += rect(x(i), y2(0), y2(v), (W - L - R) / n * 0.5, v >= 0 ? 'kup' : 'kdn'); });
    body += '<text x="' + (L - 4) + '" y="204" text-anchor="end">EPS</text>';
    var read = function (i) {
      var q = qs[i];
      return '<b>' + label(i) + '</b> ' + item('毛利', q[1].toFixed(1) + '%', 'c0') + item('營益', q[2].toFixed(1) + '%', 'c1') +
        item('淨利', q[3].toFixed(1) + '%', 'c2') + item('EPS', q[4].toFixed(2), cls(q[4]));
    };
    var recent = qs.map(function (q, i) { return { q: q, i: i }; }).slice(-8).reverse();
    return '<p class="label">' + T('毛利率') + '、' + T('營益率') + '、' + T('淨利率') + '（上）與每股盈餘（下）</p>' + svg('fin', 245, body, '獲利能力', n, read) +
      '<h4>損益</h4>' + table(['季別', '營收(億)', '毛利率', '營益率', '淨利率', 'EPS'], recent.map(function (r) {
        var q = r.q;
        return [label(r.i), yi(q[0]), q[1].toFixed(1) + '%', q[2].toFixed(1) + '%', q[3].toFixed(1) + '%', span(q[4], q[4].toFixed(2))];
      })) +
      '<h4>現金流與收款</h4>' + table(['季別', '淨利(億)', T('營業現金流') + '(億)', T('應收帳款天數')], recent.map(function (r) {
        var q = r.q, ni = q[0] * q[3] / 100;
        return [label(r.i), span(ni, yi(ni)), span(q[5], yi(q[5])), q[6] + ' 天'];
      })) +
      '<p class="hint">財報公布日：5/15、8/14、11/14、3/31。</p>';
  }

  // ---------- 新聞 ----------
  function newsTab(st) {
    var list = G.stockNewsList(st);
    if (!list.length) return '<p class="hint">目前沒有這家公司的新聞。</p>';
    return '<div class="nlist">' + list.slice(0, 20).map(function (n) {
      var mark = n.kind ? tag(n.kind) : n.tone === 'good' ? tag('利多', 'good') : n.tone === 'bad' ? tag('利空', 'badnews') : tag('公告');
      return '<details><summary>' + mark + ' ' + esc(n.title) + '<small>' + esc(ymd(n.day)) + '</small></summary>' +
        '<p><b>' + esc(n.body) + '</b></p>' + n.detail.map(function (p) { return '<p>' + T(p) + '</p>'; }).join('') + '</details>';
    }).join('') + '</div>';
  }

  // ---------- 股利、基本 ----------
  function divTab(st) {
    var fd = G.fundamentals(st);
    return '<div class="qgrid">' + cell(T('殖利率'), fd.yield.toFixed(2) + '%') + cell('近四季 EPS', fd.eps.toFixed(2)) + '</div>' +
      table(['年度', '現金股利', T('EPS'), '配發率'], G.dividendHistory(st).map(function (r) {
        return [r[0], r[1].toFixed(2), r[3].toFixed(2), r[3] > 0 ? Math.round(r[1] / r[3] * 100) + '%' : '—'];
      })) + '<p class="hint">每年 7 月 15 日（遇假日順延）除息並發放股利，直接匯入現金；除息當天股價會扣掉股利金額。</p>';
  }

  function pipeHtml(st) {
    var pp = G.stockPipeline(st), log = st.plog || [], out = '', pg = G.prodGrowth(st);
    if (pg > 0.003) out += '<p class="hint">新產品正在放量，帶動公司營收成長，會慢慢反映在月營收與財報上。</p>';
    else if (pg < -0.003) out += '<p class="hint">舊產品退場、新產品還沒接上，營收成長受到拖累。</p>';
    if (pp) out += '<p class="hint">研發中：<b>' + esc(pp.name) + '</b>（預計約 ' + Math.max(1, Math.round((pp.due - G.S.day) / 30)) + ' 個月後量產）。' + esc(pp.use) + '</p>';
    if (log.length) out += '<details class="tips"><summary>產品動態（' + log.length + '）</summary><ul class="notes">' + log.map(function (n) { return '<li><span>' + esc(G.dateText(n.d)) + '</span>' + esc(n.text) + '</li>'; }).join('') + '</ul></details>';
    return out;
  }

  function infoTab(st) {
    var S = G.S, fd = G.fundamentals(st), w = st.w.slice(-52);
    var prods = G.stockProducts(st);
    var html = '<p>' + T(st.desc) + '</p>' + (prods.length ? '<h4>主力產品</h4><ul class="prods">' + prods.map(function (p, i) {
      return '<li><div><b>' + esc(p.name) + '</b>' + (prods.length > 1 ? '<span>' + (p.ph === 'ramp' ? '爬升中 · ' : p.ph === 'decline' ? '逐步退場 · ' : '') + '占營收約 ' + p.share + '%' + (i === 0 ? ' · 主力' : '') + '</span>' : '<span>主力產品</span>') + '</div><small>' + esc(p.use) + '</small>' +
        (prods.length > 1 ? '<i><u style="width:' + p.share + '%"></u></i>' : '') + '</li>';
    }).join('') + '</ul>' : '') + pipeHtml(st) + '<div class="qgrid">' +
      cell('產業', esc(st.pivoted || sectorName(st.sector))) + cell('題材', esc(themeName(st.theme))) +
      cell('市值', num(fd.mktcap) + ' 億') + cell('股本', fd.cap.toFixed(1) + ' 億') +
      cell(T('本益比'), fd.pe ? fd.pe.toFixed(1) : '虧損') + cell(T('股價淨值比'), fd.pb ? fd.pb.toFixed(2) : '—') +
      cell('每股淨值', fd.bv.toFixed(2)) + cell('近四季 ' + T('EPS'), fd.eps.toFixed(2)) +
      cell(T('ROE'), fd.roe.toFixed(1) + '%') + cell(T('負債比'), fd.debt.toFixed(1) + '%') +
      cell(T('毛利率'), fd.gm.toFixed(1) + '%') + cell(T('營益率'), fd.om.toFixed(1) + '%') +
      cell('52 週最高', px(Math.max.apply(null, w))) + cell('52 週最低', px(Math.min.apply(null, w))) + '</div>' +
      (fd.pe > 60 ? '<p class="hint">本益比很高：市場把好幾年後的成長先算進股價了' + (G.hype(st) > 1.8 ? '，目前「' + esc(themeName(st.theme)) + '」正熱' : '') + '。題材退燒或成長不如預期時，跌幅會很大。</p>' : '') +
      '<details class="tips"><summary>怎麼看一家公司好不好</summary><ul>' +
      '<li>營收：年增率是否連續好幾個月為正。</li>' +
      '<li>獲利：毛利率、營益率是否持平或走升。</li>' +
      '<li>品質：營業現金流是否跟得上淨利，應收帳款天數是否突然拉長。</li>' +
      '<li>價格：本益比、股價淨值比跟同產業比起來高不高。</li>' +
      '<li>籌碼：法人是否持續買超，融資是否暴增。</li>' +
      '<li>沒有任何指標保證會漲，好公司也可能買貴。</li></ul></details>';

    var key = st.pivot ? 'pivot' : 'quality';
    if (!st.delisted) {
      var done = (st.notes || []).some(function (n) { return n.key === key && S.day - n.day < 120; });
      var cost = (G.CHARS[S.char].sharp || []).indexOf('finance') >= 0 ? 1 : 2;
      html += '<h4>實地研究 <small>剩 ⚡' + S.energy + '</small></h4>' +
        btn((st.pivot ? '研究這次轉型是真是假' : '拜訪供應鏈、研究公司體質') + '<small>' + (done ? '最近研究過了' : '⚡' + cost) + '</small>',
          'research', { id: st.id }, 'wide' + (S.energy < cost && !done ? ' dim' : ''), done);
    }
    html += (st.notes || []).length ? '<ul class="notes">' + st.notes.map(function (n) {
      return '<li><span>' + (n.key === 'pivot' ? '轉型' : '體質') + ' · ' + esc(G.dateText(n.day)) + '</span>' + T(n.text) + '</li>';
    }).join('') + '</ul>' : '<p class="hint">研究到的是線索，不一定是真相。</p>';
    if (st.startup && UI.company(st.id)) html += btn('看這家公司的投資紀錄 ›', 'company', { id: st.id }, 'small');
    return html;
  }

  // ---------- 下單 ----------
  function position(st) {
    var h = G.S.holdings[st.id];
    if (!h) return null;
    var value = G.holdingValue(st.id);
    return { shares: h.units * G.FX, avg: h.cost / h.units, value: value, pl: value - h.cost, rate: h.cost > 0 ? (value / h.cost - 1) * 100 : 0, startup: h.startup };
  }
  var sharesText = function (s) {
    s = Math.floor(s + 1e-6);
    var lot = Math.floor(s / 1000), odd = s - lot * 1000;
    return (lot ? num(lot) + ' 張' : '') + (odd || !lot ? (lot ? ' ' : '') + num(odd) + ' 股' : '');
  };
  function estimate(st) {
    var shares = Math.floor(Number(V.qty) || 0) * (V.unit === 'lot' ? 1000 : 1);
    if (!(shares > 0)) return '輸入數量後，這裡會算出金額。';
    var gross = shares * st.price / G.FX;
    return sharesText(shares) + '，成交金額 ' + money(gross) + '<br>買進需付約 ' + money(gross / (1 - FEE)) + '　賣出可得約 ' + money(gross * (1 - FEE));
  }

  function trade(st) {
    var S = G.S, p = position(st), html = '';
    if (p) {
      html += '<h4>庫存</h4><div class="qgrid">' + cell('股數', sharesText(p.shares)) + cell('成本均價', px(p.avg)) +
        cell('市值', money(p.value)) + cell('損益', UI.signed(p.pl)) + cell('報酬率', signPct(p.rate, 1)) + '</div>' +
        (p.startup ? '<p class="hint">這是你投的新創上市後轉來的持股。</p>' : '');
    }
    if (st.delisted) return html + '<p class="danger">這檔股票已經下市，無法買賣。</p>';
    var shut = !G.marketOpen();
    if (shut) html += '<p class="card locked">🌙 週末休市，下週一開盤後才能下單。</p>';
    var afford = Math.floor(S.cash * (1 - FEE) * G.FX / st.price);
    html += '<h4>委託（市價）</h4>' + toggles('unit', [['lot', '整股（張）'], ['odd', '零股（股）']]) +
      '<input class="qty" type="number" inputmode="numeric" min="1" step="1" data-qty="' + esc(st.id) + '" value="' + esc(V.qty) + '" placeholder="' +
      (V.unit === 'lot' ? '幾張' : '幾股') + '" aria-label="委託數量">' +
      '<p class="hint" id="qest">' + estimate(st) + '</p>' +
      '<div class="row">' + btn('買進', 'qbuy', { id: st.id }, 'buy', shut || st.lock === 1) + btn('賣出', 'qsell', { id: st.id }, 'sell', shut || !p || st.lock === -1) + '</div>' +
      '<p class="hint">現金 ' + money(S.cash) + '，最多可買 ' + sharesText(Math.max(0, afford)) + '。手續費 0.3%。</p>' +
      '<h4>快速下單</h4><div class="trade">' + [[100000, '買 10 萬'], [500000, '買 50 萬'], [1000000, '買 100 萬']].map(function (a) {
        return btn(a[1], 'buyStock', { id: st.id, amt: a[0] / G.FX }, 'small', shut || st.lock === 1 || S.cash < a[0] / G.FX);
      }).join('') + btn('全部現金買進', 'buyStock', { id: st.id, amt: 'all' }, 'small', shut || st.lock === 1 || S.cash < 1) +
      btn('賣一半', 'sellStock', { id: st.id, amt: 'half' }, 'small', shut || !p || st.lock === -1) +
      btn('全部賣出', 'sellStock', { id: st.id, amt: 'all' }, 'small', shut || !p || st.lock === -1) + '</div>';
    return html;
  }

  // ---------- 整頁 ----------
  function quoteOf(st) {
    var d = st.d, n = d.length, c = d[n - 1], prev = n > 1 ? d[n - 2] : c;
    var bar = G.lastBar(st);
    return { bar: bar, prev: prev, chg: c - prev, rate: (c / prev - 1) * 100, limitUp: Math.floor(prev * 110) / 100, limitDown: Math.ceil(prev * 90) / 100 };
  }

  function view(id) {
    var S = G.S, st = UI.stock(id);
    if (!st) return null;
    var q = quoteOf(st), b = q.bar, mean = (b.o + b.h + b.l + b.c) / 4;
    charts = {};
    var c = st.startup ? UI.company(id) : null;
    var html = '<div class="qhead"><div class="qprice ' + cls(q.chg) + '"><b>' + px(st.price) + '</b><span>' +
      (q.chg > 0 ? '▲' : q.chg < 0 ? '▼' : '') + px(Math.abs(q.chg)) + '（' + (q.rate > 0 ? '+' : '') + q.rate.toFixed(2) + '%）</span></div>' +
      '<div class="qside"><span>' + esc(UI.code(id)) + ' · ' + esc(sectorName(st.sector)) + '</span><span>' + esc(ymd(b.day)) + ' 收盤</span>' +
      (st.lock ? tag(st.lock > 0 ? '漲停鎖住' : '跌停鎖住', st.lock > 0 ? 'lockup' : 'lockdn') : '') +
      (st.delisted ? tag('下市', 'st-dead') : '') + (st.pivot && !st.delisted ? tag('轉型中：' + esc(themeName(st.pivot.to)), 'pivot') : '') + '</div></div>' +
      '<div class="qgrid four">' + cell('開盤', span(b.o - q.prev, px(b.o))) + cell('最高', span(b.h - q.prev, px(b.h))) +
      cell('最低', span(b.l - q.prev, px(b.l))) + cell('昨收', px(q.prev)) + cell('總量(張)', num(b.v)) +
      cell('成交值(億)', (b.v * mean / 100000).toFixed(2)) + cell('漲停', '<span class="up">' + px(q.limitUp) + '</span>') +
      cell('跌停', '<span class="down">' + px(q.limitDown) + '</span>') + '</div>' +
      '<div class="row qbtns">' + btn(st.watch ? '★ 自選中' : '☆ 加自選', 'watch', { id: id }, 'small' + (st.watch ? ' on' : '')) +
      btn('下單', 'qset', { k: 'tab', v: 'trade' }, 'small primary') + '</div>';

    if (c && c.mine && c.status === 'ipo' && c.mine.shares > 0) {
      html += '<p class="card locked">🔒 你的原始持股（目前估 ' + money(G.stakeValue(c)) + '）還在閉鎖期，' + esc(G.dateText(c.unlock)) + ' 之後才會轉進股票庫存。</p>';
    }
    var tabs = { tick: ticks, k: kline, book: function (s) { return book(s, q); }, chips: chipsTab, rev: revTab, fin: finTab, div: divTab, news: newsTab, info: infoTab, trade: trade };
    html += '<div class="qtabs" role="tablist">' + TABS.map(function (t) {
      return btn(t[1], 'qset', { k: 'tab', v: t[0] }, 'qtab' + (V.tab === t[0] ? ' on' : ''));
    }).join('') + '</div><section class="card qbody">' + (tabs[V.tab] || kline)(st) + '</section>';
    return { title: st.name, html: html };
  }

  UI.openStock = function (id) {
    if (!UI.stock(id)) return;
    var keep = { period: V.period, count: V.count, overlay: V.overlay, ind: V.ind };
    V = UI.qview = fresh();
    Object.keys(keep).forEach(function (k) { V[k] = keep[k]; });
    UI.openSheet(function () { return view(id); });
  };
  acts.qset = function (el) {
    V[el.dataset.k] = el.dataset.v;
    UI.refreshSheet();
    // 上方的「下單」按鈕：直接捲到委託區
    if (el.dataset.v === 'trade') {
      var box = UI.$('sheet').querySelector('.qty') || UI.$('sheet').querySelector('.qbody');
      if (box) box.scrollIntoView({ block: 'center' });
    }
  };

  document.addEventListener('input', function (e) {
    var el = e.target;
    if (!el || !el.dataset || !el.dataset.qty) return;
    V.qty = el.value;
    var st = UI.stock(el.dataset.qty), out = UI.$('qest');
    if (st && out) out.innerHTML = estimate(st);
  });

  function order(id, side) {
    var st = UI.stock(id);
    if (!st) return;
    var shares = Math.floor(Number(V.qty) || 0) * (V.unit === 'lot' ? 1000 : 1);
    if (!(shares > 0)) return UI.toast('請先輸入數量。', false);
    if (V.unit !== 'lot' && shares >= 1000) return UI.toast('零股一次最多 999 股，1000 股以上請改用「整股（張）」。', false);
    var gross = shares * st.price / G.FX;
    if (side === 'buy') {
      var need = gross / (1 - FEE);
      if (need > G.S.cash + 1e-6) return UI.toast('現金不夠，最多可買 ' + sharesText(Math.floor(G.S.cash * (1 - FEE) * G.FX / st.price)) + '。', false);
      var rb = UI.run(function () { return G.buyStock(id, need); });
      if (rb && rb.ok) { V.qty = ''; UI.refreshSheet(); }      // 清掉數量，避免連點重複下單
      return rb;
    }
    var p = position(st);
    if (!p) return UI.toast('你沒有這檔股票。', false);
    if (shares > p.shares + 1) return UI.toast('庫存只有 ' + sharesText(p.shares) + '。', false);
    var rs = UI.run(function () { return G.sellStock(id, shares >= Math.floor(p.shares + 1e-6) ? 1e15 : gross); });
    if (rs && rs.ok) { V.qty = ''; UI.refreshSheet(); }
  }
  acts.qbuy = function (el) { order(el.dataset.id, 'buy'); };
  acts.qsell = function (el) { order(el.dataset.id, 'sell'); };

  // 滑過或點圖表，顯示那一根的數字
  var basePoint = UI.chartPoint;
  UI.chartPoint = function (e) {
    if (basePoint) basePoint(e);
    var el = e.target && e.target.closest ? e.target.closest('svg[data-chart]') : null;
    if (!el) return;
    var c = charts[el.dataset.chart];
    if (!c) return;
    var box = el.getBoundingClientRect();
    var at = (e.clientX - box.left) / box.width * W;
    var i = Math.max(0, Math.min(c.n - 1, Math.floor((at - L) / (W - L - R) * c.n)));
    var cross = UI.$('cross-' + el.dataset.chart), xx = L + (W - L - R) * (i + 0.5) / c.n;
    cross.setAttribute('x1', xx);
    cross.setAttribute('x2', xx);
    cross.setAttribute('visibility', 'visible');
    UI.$('read-' + el.dataset.chart).innerHTML = c.readout(i);
  };
})(window.G);
