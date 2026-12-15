// 股市：清單、個股詳情、買賣、研究、自選
// 注意：q、integ、m、f、pivot.win 是隱藏值，介面一律不顯示
(function (G) {
  var UI = window.UI, esc = UI.esc, T = UI.T, money = UI.money, btn = UI.btn, tag = UI.tag, kv = UI.kv, acts = UI.acts;
  var BATCH = 40;
  var CATS = [['held', '我的持股'], ['watch', '自選'], ['all', '全部'], ['up', '漲最多'], ['down', '跌最多']];
  var SIZES = { large: '大型股', mid: '中型股', small: '小型股' };

  // 引擎名詞表沒有的詞，介面這邊補上
  var EXTRA = {
    '個股': '單一家上市公司的股票。漲跌比大盤劇烈，押對賺很多，押錯賠很慘。',
    '股利': '公司把賺的錢分給股東。這個遊戲每年 7 月 15 日發一次。股利率越高，領得越多。',
    '本業轉型': '公司跨進新的生意。可能成功、可能失敗，也可能只是喊喊口號炒股價。',
    '題材': '市場正在追捧的故事。題材越熱，相關公司的股價越容易漲；熱度退了也會跌回來。',
    'ETF': '像股票一樣買賣的一籃子股票。大盤 ETF 跟著整個股市指數走。'
  };
  G.GLOSSARY = G.GLOSSARY || {};
  Object.keys(EXTRA).forEach(function (k) { if (!G.GLOSSARY[k]) G.GLOSSARY[k] = EXTRA[k]; });

  UI.stockFilter = { cat: 'all', q: '', group: '', sector: '', theme: '', sort: '', limit: BATCH };
  UI.resetStockFilter = function () { UI.stockFilter = { cat: 'all', q: '', group: '', sector: '', theme: '', sort: '', limit: BATCH }; };
  var groupOf = function (id) { return G.GROUPS.filter(function (g) { return g.id === id; })[0]; };

  UI.stock = function (id) {
    return id && G.S && G.S.market && Object.prototype.hasOwnProperty.call(G.S.market.stocks, id) ? G.S.market.stocks[id] : null;
  };
  UI.holdingIds = function () {
    return Object.keys(G.S.holdings || {}).filter(function (id) { return UI.stock(id); })
      .sort(function (a, b) { return G.holdingValue(b) - G.holdingValue(a); });
  };

  var themeName = function (k) { return (G.THEMES[k] || {}).name || k; };
  var sectorName = function (k) { return (G.SECTORS[k] || {}).name || k; };
  var price = UI.price = function (p) { return 'NT$' + Number(p).toFixed(p >= 100 ? 1 : 2); };

  // 今日、近一年漲跌（%），資料不足回傳 null
  function change(st, weeks) {
    var h = weeks ? st.w : st.d;
    if (!h || h.length < 2) return null;
    var base = h[Math.max(0, h.length - 1 - (weeks || 1))];
    return base ? (st.price / base - 1) * 100 : null;
  }

  // 股號：清單順序固定，新創上市的從 7001 起
  var codes = null;
  UI.code = function (id) {
    if (!codes) {
      codes = {};
      (G.LISTED || []).forEach(function (x, i) { codes[x.id] = String(1101 + i * 11); });
    }
    if (codes[id]) return codes[id];
    var ids = Object.keys(G.S.market.stocks).filter(function (k) { return !codes[k]; });
    return String(7001 + ids.indexOf(id));
  };

  var SORTS = [['', '排序：預設'], ['day', '今日漲幅高'], ['dayDown', '今日跌幅大'], ['vol', '成交量大'], ['year', '近一年漲幅高'],
    ['pe', '本益比低'], ['pb', '股價淨值比低'], ['yield', '殖利率高'], ['yoy', '月營收年增高'], ['gm', '毛利率高'], ['roe', 'ROE 高'], ['cap', '市值大']];
  function sortValue(st, key) {
    if (key === 'day') return change(st, 0);
    if (key === 'dayDown') { var d = change(st, 0); return d == null ? null : -d; }
    if (key === 'year') return change(st, 52);
    if (key === 'vol') return G.lastBar(st).v;
    var f = G.fundamentals(st);
    if (key === 'pe') return f.pe ? -f.pe : null;
    if (key === 'pb') return f.pb ? -f.pb : null;
    return key === 'yield' ? f.yield : key === 'yoy' ? f.yoy : key === 'gm' ? f.gm : key === 'roe' ? f.roe : f.mktcap;
  }
  function pct(v) {
    if (v == null) return '<span class="flat">—</span>';
    var cls = v > 0.05 ? 'up' : v < -0.05 ? 'down' : 'flat';
    return '<span class="' + cls + '">' + (v > 0.05 ? '+' : '') + v.toFixed(1) + '%</span>';
  }

  function sectorText(st) { return st.pivoted ? st.pivoted : sectorName(st.sector); }

  function badges(st) {
    return (st.delisted ? tag('下市', 'st-dead') : '') +
      (st.pivot && !st.delisted ? tag('轉型中：' + esc(themeName(st.pivot.to)), 'pivot') : '');
  }

  UI.stockRow = function (st) {
    var h = G.S.holdings[st.id];
    var own = '';
    if (h) {
      var v = G.holdingValue(st.id);
      own = '<span class="sown">持股 ' + money(v) + ' · 損益 ' + UI.signed(v - h.cost) + (h.startup ? ' · 新創轉入' : '') + '</span>';
    }
    var f = G.fundamentals(st), day = change(st, 0);
    var dayCls = day > 0.005 ? 'up' : day < -0.005 ? 'down' : 'flat';
    return '<li class="srow' + (st.delisted ? ' off' : '') + '" data-act="stock" data-id="' + esc(st.id) + '" tabindex="0">' +
      '<span class="sinfo"><b>' + (st.watch ? '<i class="star">★</i>' : '') + esc(st.name) + '</b>' +
      '<span class="smeta">' + UI.code(st.id) + ' · ' + esc(sectorText(st)) + (themeName(st.theme) === sectorText(st) ? '' : ' · ' + esc(themeName(st.theme))) + '</span>' +
      (f ? '<span class="smeta">本益比 ' + (f.pe ? f.pe.toFixed(1) : '虧損') + ' · 殖利率 ' + f.yield.toFixed(1) + '% · 營收年增 ' + f.yoy.toFixed(0) + '%</span>' : '') +
      (badges(st) ? '<span class="sbadges">' + badges(st) + '</span>' : '') + own + '</span>' +
      '<span class="snum"><b class="' + dayCls + '">' + price(st.price) + '</b><span>' + (st.lock ? (st.lock > 0 ? '漲停 ' : '跌停 ') : '今 ') + pct(day) + '</span><span>年 ' + pct(change(st, 52)) + '</span></span></li>';
  };

  // ---------- 清單 ----------
  function filtered() {
    var f = UI.stockFilter, S = G.S, q = f.q.trim().toLowerCase();
    var own = f.cat === 'held' || f.cat === 'watch';          // 持股和自選不受分類、題材篩選影響
    var list = G.listStocks().filter(function (st) {
      if (f.cat === 'held' && !S.holdings[st.id]) return false;
      if (f.cat === 'watch' && !st.watch) return false;
      if ((f.cat === 'up' || f.cat === 'down') && st.delisted) return false;
      if (!own && f.sector && st.sector !== f.sector) return false;
      if (!own && f.group && !f.sector && groupOf(f.group).sectors.indexOf(st.sector) < 0) return false;
      if (!own && f.theme && st.theme !== f.theme && !(st.pivot && st.pivot.to === f.theme)) return false;   // 轉型中的也算相關
      if (q) {
        var text = (UI.code(st.id) + ' ' + st.name + ' ' + sectorName(st.sector) + ' ' + sectorText(st) + ' ' + themeName(st.theme)).toLowerCase();
        if (text.indexOf(q) < 0) return false;
      }
      return true;
    });
    var sort = f.sort || (f.cat === 'up' ? 'day' : f.cat === 'down' ? 'dayDown' : '');
    if (sort) {
      var key = {};
      list.forEach(function (st) { var v = sortValue(st, sort); key[st.id] = v == null ? -Infinity : v; });
      if (f.cat === 'up') list = list.filter(function (st) { return change(st, 0) > 0; });
      if (f.cat === 'down') list = list.filter(function (st) { return change(st, 0) < 0; });
      list.sort(function (a, b) { return key[b.id] - key[a.id]; });
    } else if (f.cat === 'held') {
      list.sort(function (a, b) { return G.holdingValue(b.id) - G.holdingValue(a.id); });
    }
    return list;
  }

  // 還沒選任何條件時，先給分類選單，不丟一長串
  function menuHtml() {
    var count = {};
    G.listStocks().forEach(function (st) { count[st.sector] = (count[st.sector] || 0) + 1; });
    return '<p class="hint">先選一個分類（共 ' + G.listStocks().length + ' 檔）</p><div class="groups">' + G.GROUPS.map(function (g) {
      var n = g.sectors.reduce(function (a, k) { return a + (count[k] || 0); }, 0);
      return '<button type="button" class="gcard" data-act="stockGroup" data-v="' + g.id + '"><span class="gicon">' + g.icon + '</span><b>' + g.name + '</b>' +
        '<small>' + n + ' 檔 · ' + g.sectors.map(sectorName).slice(0, 3).join('、') + (g.sectors.length > 3 ? '…' : '') + '</small></button>';
    }).join('') + '</div>';
  }

  function crumbHtml() {
    var f = UI.stockFilter, g = f.group && groupOf(f.group);
    if (!g) return '';
    return '<div class="crumb">' + btn('‹ 回分類', 'stockGroup', { v: '' }, 'small') + '<b>' + g.icon + ' ' + g.name + '</b></div>' +
      '<div class="chips">' + btn('全部', 'stockSector', { v: '' }, 'small' + (f.sector ? '' : ' on')) +
      g.sectors.map(function (k) { return btn(sectorName(k), 'stockSector', { v: k }, 'small' + (f.sector === k ? ' on' : '')); }).join('') + '</div>';
  }

  function listHtml() {
    var f = UI.stockFilter;
    if (f.cat === 'all' && !f.group && !f.sector && !f.theme && !f.sort && !f.q.trim()) return menuHtml();
    var list = filtered(), crumb = f.cat === 'held' || f.cat === 'watch' ? '' : crumbHtml();
    var maybe = f.theme && f.cat === 'all' ? potential(list) : '';
    if (!list.length && maybe) return crumb + '<p class="hint">目前沒有公司以「' + esc(themeName(f.theme)) + '」為本業。</p>' + maybe;
    if (!list.length) {
      var why = f.cat === 'held' ? '你還沒有任何持股。到「全部」挑一檔吧。'
        : f.cat === 'watch' ? '還沒有自選股。打開個股按「加入自選」。'
          : f.cat === 'up' || f.cat === 'down' ? '今天沒有符合的股票。'
            : f.group || f.theme ? '目前的分類或題材裡找不到。先清掉篩選再搜尋。' : '找不到符合的股票，換個關鍵字試試。';
      return crumb + '<div class="empty"><div class="big">🔎</div><p>' + why + '</p></div>';
    }
    var head = '<p class="hint">共 ' + list.length + ' 檔</p>';
    return crumb + head + '<ul class="stocks card">' + list.slice(0, f.limit).map(UI.stockRow).join('') + '</ul>' +
      (list.length > f.limit ? btn('載入更多（還有 ' + (list.length - f.limit) + ' 檔）', 'moreStocks', {}, 'wide') : '') + maybe;
  }

  // 本業還不是這個題材、但所屬產業有機會切入的公司
  function potential(main) {
    var theme = UI.stockFilter.theme, q = UI.stockFilter.q.trim(), have = {};
    main.forEach(function (st) { have[st.id] = true; });
    var list = G.listStocks().filter(function (st) {
      if (have[st.id] || st.delisted || st.theme === theme) return false;
      if (q && (UI.code(st.id) + ' ' + st.name).indexOf(q) < 0) return false;
      return ((G.SECTORS[st.sector] || {}).paths || []).indexOf(theme) >= 0;
    });
    if (!list.length) return '';
    return '<h3 class="sectitle">有機會切入的公司 <small>' + list.length + ' 檔</small></h3>' +
      '<p class="hint">本業是其他領域，日後可能宣布轉型，也可能一直沒有動作。</p>' +
      '<ul class="stocks card">' + list.slice(0, UI.stockFilter.limit).map(UI.stockRow).join('') + '</ul>' +
      (list.length > UI.stockFilter.limit ? btn('載入更多', 'moreStocks', {}, 'wide') : '');
  }

  function select(key, label, map, nameOf) {
    return '<select data-filter="' + key + '" aria-label="' + label + '"><option value="">' + label + '：不限</option>' +
      Object.keys(map).map(function (k) {
        return '<option value="' + esc(k) + '"' + (UI.stockFilter[key] === k ? ' selected' : '') + '>' + esc(nameOf(k)) + '</option>';
      }).join('') + '</select>';
  }

  UI.stocksView = function () {
    if (!G.listStocks().length) {
      return '<div class="empty"><div class="big">🏗️</div><p>股市資料還沒準備好。<br>開新的一局後就會有股票可以買。</p></div>';
    }
    var f = UI.stockFilter;
    return '<div class="sfilter">' +
      '<input type="search" data-filter="q" placeholder="🔍 搜尋股號、公司名稱或本業" value="' + esc(f.q) + '" aria-label="搜尋股票">' +
      '<div class="selects">' + select('theme', '題材', G.THEMES, themeName) +
      '<select data-filter="sort" aria-label="排序">' + SORTS.map(function (o) {
        return '<option value="' + o[0] + '"' + ((f.sort || '') === o[0] ? ' selected' : '') + '>' + o[1] + '</option>';
      }).join('') + '</select></div>' +
      '<div class="cats">' + CATS.map(function (c) {
        return btn(c[1], 'stockCat', { v: c[0] }, 'small' + (f.cat === c[0] ? ' on' : ''));
      }).join('') + '</div></div>' +
      '<div id="stocklist">' + listHtml() + '</div>';
  };

  function redraw() {
    var el = UI.$('stocklist');
    if (el) el.innerHTML = listHtml();
  }

  function onFilter(e) {
    var el = e.target, key = el && el.dataset ? el.dataset.filter : null;
    if (!key || UI.stockFilter[key] === el.value) return;
    UI.stockFilter[key] = el.value;
    UI.stockFilter.limit = BATCH;
    redraw();
  }
  document.addEventListener('input', onFilter);
  document.addEventListener('change', onFilter);

  acts.stockCat = function (el) {
    UI.stockFilter.cat = el.dataset.v;
    UI.stockFilter.limit = BATCH;
    UI.render();
  };
  acts.stockGroup = function (el) {
    var f = UI.stockFilter;
    f.group = el.dataset.v;
    f.sector = '';
    f.limit = BATCH;
    if (!f.group) { f.theme = ''; f.q = ''; }
    UI.render();
    window.scrollTo(0, 0);
  };
  acts.stockSector = function (el) {
    UI.stockFilter.sector = el.dataset.v;
    UI.stockFilter.limit = BATCH;
    redraw();
  };
  acts.moreStocks = function () { UI.stockFilter.limit += BATCH; redraw(); };
  acts.themeStocks = function (el) {
    UI.resetStockFilter();
    UI.stockFilter.theme = el.dataset.k;
    UI.tab = 'stocks';
    UI.render();
    window.scrollTo(0, 0);
  };

  // 個股頁（報價、K 線、財報、下單）在 quote.js
  acts.stock = function (el) { UI.openStock(el.dataset.id); };

  acts.watch = function (el) { UI.run(function () { return G.toggleWatch(el.dataset.id); }); };
  acts.research = function (el) {
    UI.run(function () { return G.researchStock(el.dataset.id); }, { okText: '拿到一條研究筆記。' });
  };
  acts.buyStock = function (el) {
    var id = el.dataset.id, st = UI.stock(id);
    if (!st) return;
    if (el.dataset.amt !== 'all') {
      var amount = Number(el.dataset.amt);
      return UI.confirm('買進 ' + st.name + '？', '<p>用 <b>' + money(Math.min(amount, G.S.cash)) + '</b> 以市價買進，手續費 0.3%。</p>', '買進', function () {
        UI.run(function () { return G.buyStock(id, amount); });
      });
    }
    UI.confirm('全部現金買進？', '<p>把手上的 <b>' + money(G.S.cash) + '</b> 全部買 ' + esc(st.name) + '。記得每月還要付生活費。</p>', '全部買進', function () {
      UI.run(function () { return G.buyStock(id, G.S.cash); });
    });
  };
  acts.sellStock = function (el) {
    var id = el.dataset.id, st = UI.stock(id), how = el.dataset.amt;
    if (!st || st.delisted) return;
    var value = G.holdingValue(id);
    var go = function (amount) { UI.run(function () { return G.sellStock(id, amount); }); };
    if (how === 'half') return go(value / 2);
    if (how !== 'all') return go(Number(how.slice(1)));
    UI.confirm('全部賣出？', '<p>賣掉全部 ' + esc(st.name) + '，市值約 <b>' + money(value) + '</b>。</p>', '全部賣出', function () { go(1e15); });
  };
})(window.G);
