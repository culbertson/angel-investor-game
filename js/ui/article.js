// 新聞全文頁、找案源與婉拒按鈕
(function (G) {
  var UI = window.UI, esc = UI.esc, T = UI.T, btn = UI.btn, tag = UI.tag, acts = UI.acts;

  function view(n) {
    var item = G.S.feed.filter(function (f) { return f.n === n; })[0];
    if (!item) return null;
    var a = G.articleFor(item);
    var html = '<article class="article"><p class="hint">' + esc(G.dateText(item.day)) + (item.type === 'news' ? ' · 新聞' : '') +
      (item.major ? ' ' + tag('重大', 'hot') : '') + (item.rumor ? ' ' + tag('未證實', 'rumortag') : '') + '</p>';
    if (item.type === 'report') {
      html += '<ol class="reportlist">' + String(item.body || '').split('　').filter(Boolean).map(function (line) {
        return '<li>' + esc(line.replace(/^\d+\.\s*/, '')) + '</li>';
      }).join('') + '</ol>';
    } else html += '<p class="lead">' + T(a.lead) + '</p>';
    html += a.paras.map(function (p) { return '<p>' + T(p) + '</p>'; }).join('');
    if (a.note) html += '<p class="hint">' + esc(a.note) + '</p>';
    if (a.impacts.length) {
      html += '<h4>可能的影響</h4><div class="impacts">' + a.impacts.map(function (x) {
        return tag(esc(x.label) + (x.up ? ' ↑' : ' ↓'));
      }).join('') + '</div>';
    }
    var stocks = a.stocks.map(UI.stock).filter(Boolean);
    if (stocks.length) html += '<h4>相關個股</h4><ul class="stocks card">' + stocks.map(UI.stockRow).join('') + '</ul>';
    var c = UI.company(item.cid);
    if (c && c.status !== 'hidden') html += btn('查看 ' + esc(c.name) + ' ›', 'company', { id: c.id }, 'wide');
    return { title: a.title, html: html + '</article>' };
  }

  acts.article = function (el) {
    var n = Number(el.dataset.n);
    UI.openSheet(function () { return view(n); });
  };
  acts.source = function (el) {
    UI.run(function () { return G.source(el.dataset.k); });
  };
  acts.toggleSourcing = function () {
    // <summary> 會自己開合，這裡只記住狀態，重畫時保持一致
    setTimeout(function () {
      var d = document.querySelector('.sourcing');
      if (d) UI.sourcingOpen = d.open;
    }, 0);
  };
  acts.declineDeal = function (el) {
    var id = el.dataset.id, c = G.company(id);
    UI.confirm('婉拒這個案子？', '<p>' + UI.esc(c ? c.name : '這個案子') + ' 會從提案清單消失，之後不一定還會再來。</p>', '婉拒', function () {
      UI.run(function () { return G.pass(id); });
    });
  };
})(window.G);
