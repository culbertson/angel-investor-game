// 主畫面：狀態列、分頁、底部按鈕、各分頁（股市在 stocks.js）
(function (G) {
  var UI = window.UI, esc = UI.esc, T = UI.T, money = UI.money, btn = UI.btn;

  UI.TABS = [
    ['feed', '📰', '動態'], ['deals', '💼', '提案'], ['folio', '📊', '投組'], ['stocks', '📈', '股市'],
    ['assets', '💰', '資產'], ['world', '🌏', '世界'], ['rivals', '🏆', '對手']
  ];
  var WEEK = ['日', '一', '二', '三', '四', '五', '六'];
  var CATS = {
    finance: ['💹', '財經'], politics: ['🏛️', '政治'], industry: ['🏭', '產業'], tech: ['🔬', '科技'],
    gossip: ['🍿', '八卦'], society: ['👥', '社會'], life: ['🌿', '生活']
  };
  var TYPES = {
    msg: ['💬', '訊息'], deal: ['💼', '新提案'], company: ['🏢', '公司動態'],
    rival: ['⚔️', '對手'], life: ['🌿', '生活'], report: ['🏆', '季報']
  };
  var DECISION = {
    life: ['🌿', '人生選擇'], follow: ['📈', '跟投邀請'], bridge: ['🆘', '緊急求救'],
    rivalInvite: ['🤝', '合投邀請'], rivalBuy: ['💵', '有人想買'], rivalSell: ['📦', '有人想賣'], crisis: ['🚨', '公司出事了'], dilemma: ['⚖️', '創辦人想問你'], move: ['🧩', '產品策略討論']
  };

  UI.company = function (id) { return id && G.S.companies[id] || null; };

  UI.relationWord = function (r) {
    if (r.grudge > 40 || r.relation < -45) return ['記仇', 'r-worst'];
    if (r.grudge > 15 || r.relation < -15) return ['不爽', 'r-bad'];
    if (r.relation >= 40) return ['麻吉', 'r-best'];
    if (r.relation >= 12) return ['友好', 'r-good'];
    return ['普通', 'r-mid'];
  };

  // 新創上市後轉成股票的部分。extra＝之後自己在市場加碼的錢，算損益時要扣掉
  UI.startupBook = function (c) {
    var h = G.S.holdings[c.id];
    if (!h || !h.startup) return { value: 0, extra: 0 };
    return { value: G.holdingValue(c.id), extra: Math.max(0, h.cost - c.mine.invested) };
  };

  // 市值較上月漲跌（台股習慣：紅漲綠跌）
  UI.markChange = function (c) {
    if (!c.prevMark) return '';
    var v = (G.markVal(c) / c.prevMark - 1) * 100;
    if (Math.abs(v) < 0.05) return '';
    return ' <small class="' + (v > 0 ? 'up' : 'down') + '">' + (v > 0 ? '▲' : '▼') + Math.abs(v).toFixed(1) + '%</small>';
  };

  UI.status = function (c) {
    var m = c.mine;
    if ((c.status === 'ipo' || c.status === 'done') && G.holdingValue(c.id) > 0 && !(m && c.status === 'ipo' && m.shares > 0)) {
      return ['上市持股中', 'st-ipo'];
    }
    if (m && m.sold) return ['已出清', 'st-out'];
    if (c.status === 'dead') return ['倒閉', 'st-dead'];
    if (c.status === 'acq') return ['已併購', 'st-exit'];
    if (c.status === 'ipo') return ['已上市閉鎖中', 'st-ipo'];
    if (c.status === 'done' || (m && !(m.shares > 0))) return ['已出清', 'st-out'];
    return ['營運中', 'st-alive'];
  };

  function empty(icon, text) { return '<div class="empty"><div class="big">' + icon + '</div><p>' + text + '</p></div>'; }
  function tag(text, cls) { return '<span class="tag ' + (cls || '') + '">' + text + '</span>'; }
  function kv(label, value) { return '<div class="kv"><span>' + label + '</span><b>' + value + '</b></div>'; }
  UI.tag = tag;
  UI.kv = kv;

  // ---------- 狀態列 ----------
  UI.renderHeader = function () {
    var S = G.S, d = G.date(S.day), worth = G.netWorth(), mult = worth / S.start;
    var meter = function (icon, label, v, cls, act) {
      var n = Math.round(v);
      return '<div class="meter ' + cls + '"' + (act ? ' data-act="' + act + '" role="button" tabindex="0" style="cursor:pointer"' : '') + '><span>' + icon + ' ' + label + ' ' + n + '</span>' +
        '<i><u style="width:' + Math.max(0, Math.min(100, n)) + '%"></u></i></div>';
    };
    var stat = function (label, value, cls) {
      return '<div class="stat ' + (cls || '') + '"><span>' + label + '</span><b>' + value + '</b></div>';
    };
    var tabs = UI.TABS.map(function (t) {
      var n = 0;
      if (t[0] === 'feed') n = S.decisions.length;
      if (t[0] === 'deals') n = G.dealList().length;
      return '<button type="button" class="tab' + (UI.tab === t[0] ? ' on' : '') + '" data-act="tab" data-tab="' + t[0] + '">' +
        '<span class="ticon">' + t[1] + '</span><span>' + t[2] + '</span>' +
        (n ? '<em class="badge' + (t[0] === 'feed' ? ' alert' : '') + '">' + n + '</em>' : '') + '</button>';
    }).join('');
    UI.$('hdr').innerHTML =
      '<div class="wrap">' +
      '<div class="toprow"><b class="date">📅 ' + esc(G.dateText(S.day)) + '（' + WEEK[d.w] + '）</b>' +
      '<span class="hbtns">' + btn('📖 名詞', 'glossary', {}, 'ghost small') + btn('☰ 選單', 'menu', {}, 'ghost small') + '</span></div>' +
      '<div class="stats">' +
      stat('現金', money(S.cash), S.cash < 20000 ? 'warn' : '') +
      stat('淨值', money(worth)) +
      stat('<span data-act="term" data-term="倍數" role="button">倍數 ⓘ</span>', mult.toFixed(2) + '×', mult > 1.005 ? 'up' : mult < 0.995 ? 'down' : '') +
      stat('本週精力', '⚡' + S.energy) +
      '</div>' +
      '<div class="meters">' + meter(G.inHospital() ? '🏥' : '❤️', G.inHospital() ? '住院中' : '健康', S.health, 'health', 'health') + meter('⭐', '名聲', S.reputation, 'rep', 'rep') + meter('🤝', '人脈', G.contacts().length, 'net', 'network') +
      meter('🕵️', '嫌疑', S.shady, 'shady' + (S.shady >= 35 ? ' hot' : ''), 'shady') + '</div>' +
      '<nav class="tabs">' + tabs + '</nav></div>';
    UI.pinTabs();
  };
  // 小螢幕：往下捲時只留分頁列，上面的數字捲走，內容看得比較多
  UI.pinTabs = function () {
    var hdr = UI.$('hdr'), nav = hdr && hdr.querySelector('.tabs');
    if (!nav) return;
    var small = window.innerHeight < 900 && window.innerWidth < 700;
    hdr.style.top = small && nav.offsetTop ? -(nav.offsetTop - 2) + 'px' : '0px';
  };
  window.addEventListener('resize', function () { if (UI.pinTabs && UI.$('game') && !UI.$('game').hidden) UI.pinTabs(); });

  UI.renderBar = function () {
    var S = G.S, n = S.decisions.length;
    var warn = '';
    if (n) {
      var timed = S.decisions.filter(function (d) { return !d.noExpire; }).map(function (d) { return d.expires - S.day; });
      warn = '<button type="button" class="pendingbar" data-act="goDecide">⚠️ ' + n + ' 件待決定' + (timed.length ? ' · 最快剩 ' + Math.max(0, Math.min.apply(null, timed)) + ' 天' : '') + ' · 查看 ›</button>';
    }
    UI.$('bar').innerHTML = '<div class="wrap">' + warn + '<div class="barbtns">' +
      btn('下一天 ▶', 'advance', { n: 1 }, 'secondary') +
      btn('快轉到下一件事 ⏩', 'advance', { n: 30 }, 'primary') + '</div></div>';
  };

  // ---------- 動態 ----------
  function decisionCard(d) {
    var S = G.S, k = DECISION[d.type] || ['❓', '待決定'], c = UI.company(d.cid), left = d.expires - S.day;
    var opts = d.options.map(function (label, i) {
      var need = d.costs ? d.costs[i] || 0 : i === 0 && d.amount && d.type !== 'rivalBuy' ? d.amount : 0;
      var short = need > S.cash;
      return btn(esc(label) + (short ? '<small>現金不夠</small>' : ''), 'decide', { id: d.id, i: i }, i === 0 && d.type !== 'dilemma' ? 'primary' : '');
    }).join('');
    return '<article class="card decision">' +
      '<div class="meta"><span>' + k[0] + ' ' + k[1] + '</span>' + (d.noExpire ? tag('不限期限', '') : tag('剩 ' + Math.max(0, left) + ' 天', left <= 3 ? 'hot' : '')) + '</div>' +
      '<h3>' + T(d.title) + '</h3><p>' + T(d.body) + '</p>' +
      (c ? '<button type="button" class="linkbtn" data-act="company" data-id="' + esc(c.id) + '">先看看 ' + esc(c.name) + ' ›</button>' : '') +
      '<div class="choices">' + opts + '</div>' +
      (d.noExpire ? '<div class="hint">這件沒有期限，想好再決定。</div>' : '<div class="hint">到期沒選，會自動選最後一項。</div>') + '</article>';
  }

  function feedCard(f) {
    var k = f.type === 'news' ? (CATS[f.cat] || ['📰', '新聞']) : (TYPES[f.type] || ['•', '消息']);
    var c = UI.company(f.cid), st = UI.stock(f.sid);
    var link = st ? ['stock', st] : c ? ['company', c] : null;
    var fresh = f.n > UI.newFrom;
    var body = f.type === 'report'
      ? '<ol class="reportlist">' + String(f.body || '').split('　').filter(Boolean).map(function (line) {
        return '<li>' + esc(line.replace(/^\d+\.\s*/, '')) + '</li>';
      }).join('') + '</ol>'
      : '<p>' + T(f.body) + '</p>';
    var deeper = f.type === 'news' || !!link || /成為市場新寵$/.test(f.title || '');    // 只有真的有下一層內容才做成可以點
    var tap = f.type === 'deal' && link ? ' data-act="company" data-id="' + esc(link[1].id) + '" tabindex="0"' : deeper ? ' data-act="article" data-n="' + f.n + '" tabindex="0"' : '';
    return '<article class="card feed t-' + esc(f.type) + (f.major ? ' major' : '') + (f.rumor ? ' rumor' : '') + (fresh ? ' fresh' : '') + '"' + tap + '>' +
      '<div class="meta"><span>' + k[0] + ' ' + k[1] + ' · ' + esc(G.dateText(f.day)) + '</span><span>' +
      (fresh ? tag('NEW', 'new') : '') + (f.major ? tag('重大', 'hot') : '') + (f.rumor ? tag('未證實', 'rumortag') : '') + '</span></div>' +
      '<h3>' + T(f.title) + '</h3>' + body +
      (tap ? '<div class="more">' + (f.type === 'deal' && link ? '查看 ' + esc(link[1].name) : '看詳細內文') + ' ›</div>' : '') + '</article>';
  }

  // 置頂：第一次玩的步驟
  function guideCard() {
    if (G.S.day >= 45 || G.portfolio().length) return '';
    return '<section class="card guide"><h3>🧭 第一次玩，照這三步</h3><ol class="howto">' +
      '<li>到「提案」挑一家你看得懂的公司。</li>' +
      '<li>做幾項盡職調查，再出價（最少 15 萬，不必整輪吃下）。</li>' +
      '<li>按下方「下一天」或「快轉」，有事要你決定時會停下來。</li></ol></section>';
  }
  // 置頂：自己投的公司目前狀況，危險的排前面
  function mineCard() {
    var list = G.portfolio().filter(function (c) { return c.mine.shares > 0 && c.status === 'alive'; });
    if (!list.length) return '';
    var order = { r: 0, y: 1, g: 2 };
    var rows = list.map(function (c) { return { c: c, n: G.nextStep(c) }; }).sort(function (a, b) { return order[a.n.light] - order[b.n.light]; });
    var red = rows.filter(function (x) { return x.n.light === 'r'; }).length;
    var row = function (x) {
      var c = x.c, ops = c.ops || [], n = ops.length;
      var mom = n > 1 && ops[n - 2][1] ? (ops[n - 1][1] / ops[n - 2][1] - 1) * 100 : null;
      return '<li data-act="company" data-id="' + esc(c.id) + '" tabindex="0"><i class="dot ' + x.n.light + '"></i><div><b>' + esc(c.name) + '</b><small>' +
        x.n.verdict + '</small></div><span>' + (mom == null ? '' : '<span class="' + (mom > 0.5 ? 'up' : mom < -0.5 ? 'down' : 'flat') + '">營收 ' + (mom > 0 ? '+' : '') + mom.toFixed(0) + '%</span><br>') +
        '<small>跑道 ' + G.runway(c).toFixed(0) + ' 月</small></span></li>';
    };
    return '<section class="card mine"><h3>📋 我投的公司 <small>' + list.length + ' 家營運中' + (red ? '，' + red + ' 家有狀況' : '') + '</small></h3>' +
      '<ul class="minelist">' + rows.slice(0, 3).map(row).join('') + '</ul>' +
      (rows.length > 3 ? '<details class="more-list"><summary>看其他 ' + (rows.length - 3) + ' 家</summary><ul class="minelist">' + rows.slice(3).map(row).join('') + '</ul></details>' : '') + '</section>';
  }
  // 一般新聞連續好幾則時收成一疊
  function feedList(list) {
    var out = '', run = [];
    var flush = function () {
      if (run.length < 3) out += run.map(feedCard).join('');
      else {
        var fresh = run.filter(function (f) { return f.n > UI.newFrom; }).length;
        out += '<details class="card newsfold"><summary>🌏 ' + run.length + ' 則世界新聞' + (fresh ? ' ' + tag(fresh + ' 則新', 'new') : '') +
          '<small>' + esc(run[0].title) + '…</small></summary>' + run.map(feedCard).join('') + '</details>';
      }
      run = [];
    };
    list.forEach(function (f) {
      if (f.type === 'news' && !f.major) { run.push(f); return; }
      flush();
      out += feedCard(f);
    });
    flush();
    return out;
  }
  function feedView() {
    var S = G.S;
    var list = S.feed.slice().reverse();
    var html = S.decisions.map(decisionCard).join('') + guideCard() + mineCard();
    html += feedList(list.slice(0, UI.feedLimit));
    if (list.length > UI.feedLimit) html += btn('看更早的消息', 'moreFeed', {}, 'wide');
    return html || empty('📭', '還沒有任何消息。按「下一天」看看。');
  }

  // ---------- 提案 ----------
  function dealsView() {
    var S = G.S;
    var list = G.dealList().slice().sort(function (a, b) { return a.deal.expires - b.deal.expires; });
    var sourcing = (UI.founderCard ? UI.founderCard() : '') + sourcingCard();
    sourcing += '<label class="check quiet"><input type="checkbox" data-act="quietDeals"' + (S.quietDeals ? '' : ' checked') + '><span>快轉時，有新提案要停下來<small>投不起最低 15 萬時本來就不會停。</small></span></label>';
    if (!list.length) return sourcing + empty('📪', '目前沒有新的提案。<br>可以主動找案源，或按「快轉到下一件事」等下一個提案。');
    return sourcing + list.map(function (c) {
      var left = c.deal.expires - S.day;
      return '<article class="card deal" data-act="company" data-id="' + esc(c.id) + '" tabindex="0">' +
        '<div class="meta"><span>' + tag(esc(G.INDUSTRIES[c.ind] || c.ind), 'ind') + (c.late ? ' ' + tag('🏦 ' + esc(G.STAGES[c.stage]), 'hot') : '') + '</span><span>' +
        tag('⏳ 剩 ' + Math.max(0, left) + ' 天', left <= 3 ? 'hot' : '') + '</span></div>' +
        '<h3>' + esc(c.name) + '</h3><p class="pitch">' + T(c.pitch) + '</p>' +
        '<div class="grid2">' + kv('開價', money(G.dealTerms(c).askAmount) + ' 換 ' + c.deal.askPct + '%') + (c.late ? kv('估值', money(c.deal.val)) : kv('創辦人', esc(c.founder))) + '</div>' +
        '<p class="sub">' + (c.late ? esc(c.founder) + ' · ' : '') + T(c.bg) + '</p>' +
        '<div class="more">' + ((c.notes || []).length ? '🔍 已有 ' + c.notes.length + ' 則調查筆記 · ' : '') + (c.deal.offers.length ? '🦈 已有 ' + c.deal.offers.length + ' 位對手出價 · ' : '') + '看詳情與出價 ›</div>' +
        btn('婉拒這個案子', 'declineDeal', { id: c.id }, 'small ghost') + '</article>';
    }).join('');
  }

  function sourcingCard() {
    return '<details class="card sourcing"' + (UI.sourcingOpen ? ' open' : '') + '><summary data-act="toggleSourcing">🔭 主動找案源 <small>剩 ⚡' + G.S.energy + '</small></summary>' +
      Object.keys(G.SOURCING).map(function (k) {
        var a = G.SOURCING[k], why = G.sourcingState(k);
        var cost = '⚡' + a.energy + (a.cost ? '、' + G.twd(a.cost) : '');
        return '<div class="srcrow"><div><b>' + a.icon + ' ' + a.name + '</b><small>' + a.desc + '（' + cost + '）</small></div>' +
          btn(why || '安排', 'source', { k: k }, 'small' + (why ? ' dim' : ' primary'), !!why) + '</div>';
      }).join('') + '</details>';
  }

  // ---------- 投資組合 ----------
  function folioView() {
    var list = G.portfolio(), held = UI.holdingIds();
    var stocks = held.length ? '<h3 class="sectitle">📈 ' + T('個股') + '持股 <small>市值 ' + money(G.holdingsValue()) + '</small></h3>' +
      '<ul class="stocks card">' + held.map(function (id) { return UI.stockRow(UI.stock(id)); }).join('') + '</ul>' : '';
    if (!list.length) return stocks || empty('🌱', '你還沒投資任何公司。<br>到「提案」頁挑一家，或到「股市」買股票。');
    var invested = 0, back = 0, book = G.stakesValue() + G.earnoutValue(), extra = 0;
    list.forEach(function (c) {
      invested += c.mine.invested;
      back += c.mine.returned;
      var s = UI.startupBook(c);
      book += s.value;
      extra += s.extra;
    });
    var head = '<section class="card summary"><div class="grid2">' +
      kv('投過', list.length + ' 家') + kv('總投入', money(invested)) +
      kv('帳面價值', money(book)) + kv('已拿回', money(back)) + '</div>' +
      '<div class="total">整體 ' + UI.signed(book + back - invested - extra) + '<small>（只算新創投資；帳面價值還沒入袋）</small></div></section>';
    var rank = function (c) {
      return c.status === 'alive' && c.mine.shares > 0 ? 0 : (c.status === 'ipo' && c.mine.shares > 0) || G.holdingValue(c.id) > 0 ? 1 : 2;
    };
    // 營運中的：紅燈排最前面
    var step = {};
    list.forEach(function (c) { if (rank(c) === 0) step[c.id] = G.nextStep(c); });
    var heat = function (c) { return step[c.id] ? { r: 0, y: 1, g: 2 }[step[c.id].light] : 3; };
    list = list.slice().sort(function (a, b) { return rank(a) - rank(b) || heat(a) - heat(b) || b.mine.since - a.mine.since; });
    // 分類：營運中／上市持股／已結束，避免越玩越長
    var n = [0, 0, 0];
    list.forEach(function (c) { n[rank(c)]++; });
    var cat = UI.folioCat || (n[0] ? '0' : 'all');
    var chips = '<div class="chips">' + [['0', '營運中 ' + n[0]], ['1', '上市持股 ' + Math.max(n[1], held.length)], ['2', '已結束 ' + n[2]], ['all', '全部']].map(function (o) {
      return btn(o[1], 'folioCat', { v: o[0] }, 'small' + (cat === o[0] ? ' on' : ''));
    }).join('') + '</div>';
    if (cat === '0' || cat === '2') stocks = '';
    if (cat !== 'all') list = list.filter(function (c) { return String(rank(c)) === cat; });
    var none = !list.length && !stocks ? '<p class="hint">這一類目前沒有公司。</p>' : '';
    var limit = UI.folioLimit || 12;
    var cell = function (label, value) { return '<div><span>' + label + '</span><b>' + value + '</b></div>'; };
    var cards = list.slice(0, limit).map(function (c) {
      var m = c.mine, st = UI.status(c), live = m.shares > 0 && c.status === 'alive';
      var run = live ? G.runway(c) : 0, book = G.stakeValue(c) + UI.startupBook(c).value;
      return '<article class="card folio compact ' + st[1] + '" data-act="company" data-id="' + esc(c.id) + '" tabindex="0">' +
        '<div class="meta"><span>' + tag(esc(G.INDUSTRIES[c.ind] || c.ind), 'ind') + ' ' + esc(G.STAGES[c.stage] || '') + (m.board ? ' · 🪑 董事' : '') + (c.own ? ' · 🚀 我創辦的' : '') + '</span>' +
        tag(st[0], st[1]) + '</div><h3>' + esc(c.name) + '</h3><div class="grid3">' +
        (live ? cell('帳面／投入', money(book)) + cell('公司市值', money(G.markVal(c))) + cell('跑道', '<span class="' + (run < 5 ? 'danger' : '') + '">' + run.toFixed(1) + ' 月</span>')
          : cell('投入', money(m.invested)) + cell('帳面', money(book)) + cell('已拿回', money(m.returned))) +
        '</div>' + (live && step[c.id] ? '<p class="verdict"><i class="dot ' + step[c.id].light + '"></i>' + step[c.id].verdict + '</p>' : '') + (c.earnout && c.earnout.idx != null ? '<p class="verdict">📈 併購後業績 ' + Math.round(c.earnout.idx * 100) + '%，尾款預計拿 ' + Math.round(G.earnoutRatio(c.earnout) * 100) + '%（' + money(c.earnout.amount) + '）</p>' : '') + (live && c.ma && c.ma.offers ? '<p class="verdict">🏢 ' + c.ma.offers.length + ' 家出價，等你決定</p>' : '') + (live && G.NEEDS && G.needOf(c).done == null ? '<p class="hint">🙋 需要：' + G.needOf(c).def.pos + '</p>' : '') + '</article>';
    }).join('');
    if (list.length > limit) cards += btn('再看 ' + Math.min(20, list.length - limit) + ' 家（共 ' + list.length + ' 家）', 'moreFolio', {}, 'wide');
    return head + chips + none + stocks + (stocks && list.length ? '<h3 class="sectitle">🌱 新創投資</h3>' : '') + cards;
  }

  // ---------- 資產 ----------
  var QUICK = [[100000 / G.FX, '10 萬'], [500000 / G.FX, '50 萬'], [1000000 / G.FX, '100 萬'], ['all', '全部']];
  function quick(label, op) {
    return '<div class="quick"><span>' + label + '</span>' + QUICK.map(function (q) {
      return btn(q[1], 'money', { op: op, amt: q[0] }, 'small');
    }).join('') + '</div>';
  }
  // 收入與支出
  function budgetCard() {
    var S = G.S, items = G.expenses(), total = G.monthlyExpense();
    var line = function (label, value, cls) { return '<li><span>' + label + '</span><b class="' + (cls || '') + '">' + value + '</b></li>'; };
    var last = S.raises[S.raises.length - 1];
    var history = (S.ledger || []).slice(0, 6).map(function (r) {
      var d = G.date(r.day);
      return '<li><span>' + d.y + '/' + d.m + (r.extra ? ' · ' + esc(r.extraName) + ' ' + G.twd(r.extra) : '') + (r.interest ? ' · 利息 ' + G.twd(r.interest) : '') +
        '</span><b class="' + (r.net >= 0 ? 'up' : 'down') + '">' + (r.net >= 0 ? '+' : '') + G.twd(r.net) + '</b></li>';
    }).join('');
    return '<section class="card asset"><div class="meta"><span>💼 收入與支出</span>' + tag(last ? '今年調薪 ' + last.pct.toFixed(1) + '%' : '每年 1 月調薪 3–10%') + '</div>' +
      '<ul class="ledger">' + line('月薪', '+' + G.twd(S.salary), 'up') +
      items.map(function (e) { return line(e[0], '-' + G.twd(e[1]), 'down'); }).join('') +
      line('<b>每月結餘</b>', (S.salary >= total ? '+' : '') + G.twd(S.salary - total), S.salary >= total ? 'up' : 'down') + '</ul>' +
      '<p class="sub">另外 2 月過年、5 月繳稅、8 月旅行各有一筆開銷；生活費每年漲約 2%。房租收入與借款利息另計。</p>' +
      (history ? '<details><summary>最近的帳</summary><ul class="ledger">' + history + '</ul></details>' : '') + '</section>';
  }

  // 副業
  function sideCard() {
    var S = G.S, s = G.sideState();
    var item = function (key, sub) {
      var a = G.SIDE[key], why = G.sideBlock(key);
      return btn(a.icon + ' ' + G.sideName(key) + '<small>' + (why || '⚡' + a.energy + ' · ' + sub) + '</small>', 'side', { k: key }, 'action' + (key === 'endorse' ? ' grey' : ''), !!why);
    };
    var held = s.seats.map(function (x) {
      var st = G.stock(x.id);
      return '<li><span>🪑 ' + esc(st.name) + ' 獨董 · 每月 ' + G.twd(G.SIDE.director.fee) + '</span>' + '<span class="row">' + btn(G.insiderWait() ? '內線 ' + G.insiderWait() + ' 天' : '內線下單', 'insider', { id: x.id }, 'small grey', !!G.insiderWait()) + btn('辭任', 'resign', { id: x.id }, 'ghost small') + '</span></li>';
    }).join('') + (s.column ? '<li><span>✍️ 電子報 ' + s.column.subs + ' 位訂戶 · 每月約 ' + G.twd(s.column.subs * G.SIDE.column.price) + '</span>' + btn('停刊', 'stopColumn', {}, 'ghost small') + '</li>' : '');
    var history = s.log.slice(0, 8).map(function (r) {
      var d = G.date(r.d);
      return '<li><span>' + d.y + '/' + d.m + '/' + d.d + ' ' + esc(r.n) + '</span><b class="' + (r.v >= 0 ? 'up">+' : 'down">') + G.twd(r.v) + '</b></li>';
    }).join('');
    return '<section class="card asset"><div class="meta"><span>🧰 副業</span>' + tag('累計 ' + G.twd(s.total)) + '</div>' +
      '<div class="actions">' +
      item('consult', '每三週一次') + item('talk', '收入隨名聲') + item('director', '每月固定酬勞') +
      item('column', '每月訂閱收入') + item('endorse', '錢多、有風險') +
      '</div>' + (held ? '<ul class="ledger">' + held + '</ul>' : '') +
      '<p class="sub">副業和投資搶同一份精力。名聲、人脈越高，能做的越多、酬勞越好。不想投的提案，也可以在公司頁幫忙仲介、收 2% 費用。</p>' +
      (history ? '<details><summary>副業收入紀錄</summary><ul class="ledger">' + history + '</ul></details>' : '') + '</section>';
  }

  function assetsView() {
    var S = G.S, price = G.propertyPrice(), sv = G.stockValue();
    var frozen = S.frozenUntil > S.day;
    return '<section class="card asset"><div class="meta"><span>👛 現金</span></div><div class="amount">' + money(S.cash) + '</div>' +
      '<p class="sub">每月 1 日發薪、扣生活費。現金不夠時會被迫變賣資產。</p></section>' +
      budgetCard() +
      sideCard() +

      '<section class="card asset"><div class="meta"><span>🏦 定存</span>' + tag('年利率 ' + G.depositRate().toFixed(1) + '%') + '</div>' +
      '<div class="amount">' + money(S.deposit) + '</div>' +
      (frozen ? '<p class="danger">❄️ 銀行風波，存款凍結到 ' + esc(G.dateText(S.frozenUntil)) + '。</p>' : '') +
      quick('存', 'depositIn') + quick('領', 'depositOut') + '</section>' +

      '<section class="card asset"><div class="meta"><span>📈 ' + T('大盤') + ' ' + T('ETF') + '</span>' + tag('指數 ' + S.world.stocks.toFixed(1)) + '</div>' +
      '<div class="amount">' + money(sv) + '</div>' +
      '<p class="sub">投入成本 ' + money(S.stockCost) + '，損益 ' + UI.signed(sv - S.stockCost) + '（買賣各收 0.2% 手續費）</p>' +
      quick('買', 'buyStocks') + quick('賣', 'sellStocks') + '</section>' +

      '<section class="card asset"><div class="meta"><span>🏢 ' + T('個股') + '</span>' + tag(UI.holdingIds().length + ' 檔') + '</div>' +
      '<div class="amount">' + money(G.holdingsValue()) + '</div>' +
      '<div class="row">' + btn('到股市買賣 ›', 'tab', { tab: 'stocks' }, 'small') + '</div></section>' +

      '<section class="card asset"><div class="meta"><span>🏠 房地產</span>' + tag('每間市價 ' + money(price)) + '</div>' +
      '<div class="amount">' + S.props.length + ' 間 · ' + money(G.propertyValue()) + '</div>' +
      '<p class="sub">每月租金約 ' + money(S.props.length * price * 0.0035) + '。買進加 2% 手續費，賣出扣 4%。</p>' +
      '<div class="row">' + btn('買一間（' + money(price * 1.02) + '）', 'buyProp', {}, 'small') +
      btn('賣一間', 'sellProp', {}, 'small', !S.props.length) + '</div></section>' +

      '<section class="card asset"><div class="meta"><span>💳 借款</span>' + tag(T('利率') + ' ' + G.loanRate().toFixed(1) + '%') + '</div>' +
      '<div class="amount' + (S.loan > 0 ? ' danger' : '') + '">' + money(S.loan) + '</div>' +
      '<p class="sub">銀行最多借你 ' + money(G.maxLoan()) + '，還能借 ' + money(Math.max(0, G.maxLoan() - S.loan)) + '。利息每月扣。借款超過可變現資產的 75% 會被追繳。</p>' +
      (S.loan > 0 ? '<p class="sub">' + (S.marginDay != null ? '⚠ 已收到追繳通知，' + Math.max(0, 30 - (S.day - S.marginDay)) + ' 天內須還款。' : '目前借款占可變現資產 ' + Math.round(G.loanRatio() * 100) + '%。') + '</p>' : '') +
      quick('借', 'borrow') + quick('還', 'repay') + '</section>';
  }

  // ---------- 世界 ----------
  function bar(label, value, pct, word, cls) {
    return '<div class="gauge"><div class="ghead"><span>' + label + '</span><b>' + value + (word ? ' · ' + word : '') + '</b></div>' +
      '<div class="track"><i class="' + (cls || '') + '" style="width:' + Math.max(2, Math.min(100, pct)) + '%"></i></div></div>';
  }
  function pick(v, steps) {
    for (var i = 0; i < steps.length; i++) if (v >= steps[i][0]) return steps[i][1];
    return steps[steps.length - 1][1];
  }
  function worldView() {
    var S = G.S, w = S.world;
    var past = S.history[Math.max(0, S.history.length - 3)];
    var chg = past && past.stocks ? (w.stocks / past.stocks - 1) * 100 : 0;
    var arrow = function (v) {
      return '<span class="' + (v > 0.5 ? 'up' : v < -0.5 ? 'down' : 'flat') + '">' + (v > 0.5 ? '▲ +' : v < -0.5 ? '▼ ' : '— ') + v.toFixed(1) + '%</span>';
    };
    var heats = Object.keys(G.INDUSTRIES).sort(function (a, b) { return w.heat[b] - w.heat[a]; });
    return '<section class="card"><h3>大環境</h3>' +
      bar(T('利率'), w.rate.toFixed(1) + '%', w.rate * 10, pick(w.rate, [[6, '很高'], [4, '偏高'], [2, '適中'], [-1e9, '很低']])) +
      bar('景氣', Math.round(w.economy), (w.economy + 100) / 2, pick(w.economy, [[30, '繁榮'], [5, '不錯'], [-10, '持平'], [-35, '低迷'], [-1e9, '衰退']])) +
      bar('資金寬鬆度', Math.round(w.liquidity), w.liquidity, pick(w.liquidity, [[70, '熱錢滿天'], [45, '正常'], [25, '偏緊'], [-1e9, '銀根很緊']])) +
      bar('管制', Math.round(w.regulation), w.regulation, pick(w.regulation, [[65, '嚴格'], [40, '中等'], [-1e9, '寬鬆']])) +
      bar('地緣風險', Math.round(w.geo), w.geo, pick(w.geo, [[65, '緊張'], [40, '有點不安'], [-1e9, '平靜']])) +
      '</section>' +
      '<section class="card"><h3>市場</h3><div class="grid2">' +
      kv('股市指數', w.stocks.toFixed(1) + '<small>' + arrow(chg) + ' 近兩三個月</small>') +
      kv('房價指數', w.housing.toFixed(1) + '<small>' + arrow(w.housing - 100) + ' 相比開局</small>') +
      '</div></section>' +
      '<section class="card"><h3>產業熱度</h3>' + heats.map(function (k) {
        var v = w.heat[k];
        var word = pick(v, [[80, '🔥 火熱'], [62, '熱門'], [42, '普通'], [25, '偏冷'], [-1e9, '🧊 冰凍']]);
        return bar(esc(G.INDUSTRIES[k]), Math.round(v), v, word, v >= 62 ? 'warm' : v < 42 ? 'cold' : '');
      }).join('') + '</section>' + themeCard();
  }

  function themeCard() {
    var th = G.S.market && G.S.market.themes;
    if (!th) return '';
    var keys = Object.keys(th).filter(function (k) { return G.THEMES[k]; }).sort(function (a, b) { return th[b] - th[a]; });
    return '<section class="card"><h3>' + T('題材') + '熱度</h3><p class="hint">點一個題材，看相關股票。</p>' + keys.map(function (k) {
      var v = th[k];
      var word = pick(v, [[80, '🔥 火熱'], [62, '熱門'], [42, '普通'], [25, '偏冷'], [-1e9, '🧊 冰凍']]);
      return '<div class="themerow" data-act="themeStocks" data-k="' + esc(k) + '" tabindex="0">' +
        bar(esc(G.THEMES[k].name) + ' ›', Math.round(v), v, word, v >= 62 ? 'warm' : v < 42 ? 'cold' : '') + '</div>';
    }).join('') + '</section>';
  }

  // ---------- 對手 ----------
  // 顏色順序固定：你、賈浩南、沈萬鈞、唐麗莎；虛線樣式讓色弱也分得出來
  var SERIES = [['#3a86e8', ''], ['#c98a00', '9 5'], ['#12b5a0', '3 4'], ['#d6457f', '12 4 2 4'], ['#8e6bd8', '6 3'], ['#e0663c', '2 3'], ['#5f9e3a', '10 3 2 3'],
    ['#b0883a', '4 4'], ['#2fa0c9', '8 2'], ['#c4527a', '1 4'], ['#7a8794', '14 4']];
  var W = 600, H = 260, L = 64, R = 12, Top = 12, Bot = 28;
  var chartData = null;

  function buildChart() {
    var S = G.S;
    var rows = S.history.map(function (h) {
      return { day: h.day, v: [h.me / S.start].concat(S.rivals.map(function (r, i) { return h.rivals[i] != null ? h.rivals[i] / r.start : 1; })) };
    });
    var now = { day: S.day, v: currentMultiples() };
    if (rows.length && rows[rows.length - 1].day === S.day) rows[rows.length - 1] = now; else rows.push(now);
    var names = ['你'].concat(S.rivals.map(function (r) { return r.name; }));
    if (rows.length < 2) { chartData = null; return '<p class="sub">時間過得還不夠久，之後這裡會畫出大家的走勢。</p>'; }
    var all = [1];
    rows.forEach(function (r) { all = all.concat(r.v); });
    var min = Math.min.apply(null, all), max = Math.max.apply(null, all);
    var pad = Math.max(0.05, (max - min) * 0.08);
    min = Math.max(0, min - pad); max += pad;
    var d0 = rows[0].day, d1 = rows[rows.length - 1].day;
    var x = function (d) { return L + (W - L - R) * (d - d0) / Math.max(1, d1 - d0); };
    var y = function (v) { return Top + (H - Top - Bot) * (1 - (v - min) / (max - min)); };
    var grid = '';
    for (var i = 0; i <= 3; i++) {
      var v = min + (max - min) * i / 3;
      grid += '<line class="grid" x1="' + L + '" x2="' + (W - R) + '" y1="' + y(v) + '" y2="' + y(v) + '"/>' +
        '<text x="' + (L - 6) + '" y="' + (y(v) + 4) + '" text-anchor="end">' + v.toFixed(v >= 10 ? 0 : max - min < 1 ? 2 : 1) + '×</text>';
    }
    grid += '<line class="base" x1="' + L + '" x2="' + (W - R) + '" y1="' + y(1) + '" y2="' + y(1) + '"/>';
    // 十一條線擠在一起看不清：你和目前最強的三位對手畫粗、標在圖例，其餘畫淡
    var last = rows[rows.length - 1].v;
    var top3 = names.map(function (n, s) { return s; }).filter(function (s) { return s > 0; })
      .sort(function (a, b) { return last[b] - last[a]; }).slice(0, 3);
    var strong = function (s) { return s === 0 || top3.indexOf(s) >= 0; };
    var lines = names.map(function (n, s) {
      var s2 = SERIES[s] || SERIES[0];
      return '<polyline fill="none" stroke="' + s2[0] + '" stroke-width="' + (s ? strong(s) ? 2.4 : 1.3 : 3.5) + '" stroke-opacity="' + (strong(s) ? 1 : 0.4) + '" stroke-dasharray="' + s2[1] +
        '" stroke-linejoin="round" points="' + rows.map(function (r) { return x(r.day).toFixed(1) + ',' + y(r.v[s]).toFixed(1); }).join(' ') + '"/>';
    }).sort(function (a, b) {
      var sc = function (t) { return (t.indexOf('stroke-opacity="1"') >= 0 ? 1 : 0) + (t.indexOf('stroke-width="3.5"') >= 0 ? 1 : 0); };
      return sc(a) - sc(b);
    }).join('');
    chartData = { rows: rows, names: names, x: x };
    var legend = names.map(function (n, s) {
      if (!strong(s)) return '';
      return '<span><svg width="26" height="8"><line x1="0" x2="26" y1="4" y2="4" stroke="' + SERIES[s][0] + '" stroke-width="' + (s ? 2.4 : 3.5) +
        '" stroke-dasharray="' + SERIES[s][1] + '"/></svg>' + esc(n) + '</span>';
    }).join('') + '<span class="sub">其餘 ' + (names.length - 1 - top3.length) + ' 位對手畫成淡線，點圖表可看每個人的數字</span>';
    return '<div class="legend">' + legend + '</div>' +
      '<svg id="chart" class="chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="大家的資產倍數走勢">' + grid + lines +
      '<line id="cross" class="cross" x1="0" x2="0" y1="' + Top + '" y2="' + (H - Bot) + '" visibility="hidden"/>' +
      '<text x="' + L + '" y="' + (H - 8) + '">' + esc(G.dateText(d0)) + '</text>' +
      '<text x="' + (W - R) + '" y="' + (H - 8) + '" text-anchor="end">' + esc(G.dateText(d1)) + '</text></svg>' +
      '<div id="readout" class="readout">點一下或滑過圖表，查看某個月的數字。</div>';
  }

  // 目前各人倍數，順序固定
  function currentMultiples() {
    var S = G.S;
    return [G.netWorth() / S.start].concat(S.rivals.map(function (r) { return G.rivalWorth(r) / r.start; }));
  }

  UI.chartPoint = function (e) {
    var svg = e.target && e.target.closest ? e.target.closest('#chart') : null;
    if (!svg || !chartData) return;
    var box = svg.getBoundingClientRect();
    var px = (e.clientX - box.left) / box.width * W;
    var best = chartData.rows[0];
    chartData.rows.forEach(function (r) { if (Math.abs(chartData.x(r.day) - px) < Math.abs(chartData.x(best.day) - px)) best = r; });
    var cross = UI.$('cross');
    cross.setAttribute('x1', chartData.x(best.day));
    cross.setAttribute('x2', chartData.x(best.day));
    cross.setAttribute('visibility', 'visible');
    UI.$('readout').innerHTML = '<b>' + esc(G.dateText(best.day)) + '</b> ' + chartData.names.map(function (n, s) {
      return '<span><i style="background:' + SERIES[s][0] + '"></i>' + esc(n) + ' ' + best.v[s].toFixed(2) + '×</span>';
    }).join('');
  };

  function rivalsView() {
    var S = G.S;
    var board = G.leaderboard().map(function (r, i) {
      return '<li class="' + (r.id === 'me' ? 'me' : '') + '"><span class="rank">' + (i + 1) + '</span><span class="who">' + esc(r.name) +
        '</span><span class="mult">' + r.multiple.toFixed(2) + '×</span><span class="worth">' + money(r.worth) + '</span></li>';
    }).join('');
    var cards = S.rivals.map(function (r) {
      var rel = UI.relationWord(r);
      var pf = G.rivalProf(r), likes = pf.inds ? Object.keys(pf.inds).map(function (k) { return G.INDUSTRIES[k]; }) : [];
      var focus = (r.focus || []).map(function (k) { return G.INDUSTRIES[k]; });
      return '<section class="card rivalcard"><div class="meta"><span><b>' + esc(r.name) + '</b> · ' + esc(r.nick) + '</span>' +
        tag('對你：' + rel[0], rel[1]) + '</div><p>' + T(pf.desc) + '</p>' +
        (likes.length ? '<p class="sub">擅長：' + esc(likes.join('、')) + '</p>' : '') + (focus.length ? '<p class="sub">最近在看：' + esc(focus.join('、')) + '</p>' : '') + '</section>';
    }).join('');
    return '<section class="card"><h3>🏆 排行榜（資產倍數）</h3><ul class="board">' + board + '</ul></section>' +
      '<section class="card"><h3>走勢</h3>' + buildChart() + '</section>' + cards +
      '<p class="hint">想跟對手合作或過招？打開任何一個提案或持股就能找他們。</p>';
  }

  var VIEWS = { feed: feedView, deals: dealsView, folio: folioView, assets: assetsView, world: worldView, rivals: rivalsView, stocks: function () { return UI.stocksView(); } };

  UI.renderGame = function () {
    UI.renderHeader();
    UI.$('content').innerHTML = '<div class="wrap">' + (VIEWS[UI.tab] || feedView)() + '</div>';
    UI.renderBar();
  };
})(window.G);
