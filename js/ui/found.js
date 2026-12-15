// 自己創業：選產業 → 選產品概念 → 取名與投入資金
(function (G) {
  var UI = window.UI, esc = UI.esc, T = UI.T, money = UI.money, btn = UI.btn;
  var st = null;      // { ind, k, seed, name }

  // 「提案」頁最上面的卡片
  UI.founderCard = function () {
    var own = G.ownCompany(), why = G.canFound();
    if (own) {
      return '<section class="card guide"><h3>🚀 我的公司：' + esc(own.name) + '</h3><p>產品「' + esc(G.productOf(own).name) + '」，目前市值約 ' + money(G.markVal(own)) + '。每週精力要分 ⚡4 給公司。</p>' +
        btn('看我的公司 ›', 'company', { id: own.id }, 'small') + '</section>';
    }
    var past = G.ownedBefore();
    return '<section class="card guide"><h3>🚀 自己創業</h3><p>不只投資別人，你也可以自己當創辦人：選產業和產品，投入資金，每週花精力做產品、跑業務、招募、募資。成功了持股大、賺得多；你的精力會被分走，公司也可能倒。' +
      (past.length ? '（你創辦過 ' + past.length + ' 家。）' : '') + '</p>' + btn(why ? '現在還不能創業' : '🚀 創辦我的公司', 'foundStart', {}, 'small' + (why ? ' dim' : ' primary'), !!why) +
      (why ? '<p class="hint">' + esc(why) + '</p>' : '') + '</section>';
  };

  function stepIndustry() {
    var rows = Object.keys(G.INDUSTRIES).map(function (k) {
      return btn(esc(G.INDUSTRIES[k]) + '<small>' + Math.round(G.S.world.heat[k]) + ' 熱度</small>', 'foundInd', { v: k }, 'action');
    }).join('');
    UI.dialog('🚀 創業：選一個產業', '<p>先挑你要做的領域。熱度越高，募資越容易，但競爭也多。</p><div class="actions">' + rows + '</div>', [{ label: '先不創業', cls: 'ghost' }]);
  }
  function stepConcept() {
    var list = G.CONCEPTS.filter(function (k) { return k.ind === st.ind; });
    var rows = list.map(function (k) {
      var needs = k.needs.map(function (n) { return esc(G.capName(n.cap)); }).join('、');
      return '<div class="offer"><p><b>' + esc(k.name) + '</b>　' + UI.tag(['', '容易上手', '難度中等', '難、燒錢、上限高'][k.start]) + '</p><p>' + esc(k.pitch) + '</p>' +
        '<p class="hint">' + esc(k.tip) + '　還缺：' + needs + '</p>' + btn('選這個', 'foundPick', { k: k.id }, 'small') + '</div>';
    }).join('');
    UI.dialog('🚀 ' + esc(G.INDUSTRIES[st.ind]) + '：選產品概念', rows, [{ label: '上一步', cls: 'ghost', fn: function () { setTimeout(stepIndustry, 0); return false; } }, { label: '先不創業', cls: 'ghost' }]);
  }
  function stepName() {
    var k = G.CONCEPTS.filter(function (x) { return x.id === st.k; })[0];
    var seeds = G.seedOptions().map(function (o) {
      return btn(Math.round(o.twd / 10000) + ' 萬', 'foundSeed', { v: o.twd }, 'chip' + (st.seed === o.twd ? ' on' : ''), !o.ok);
    }).join('');
    var names = G.ownNames(k.ind).map(function (n) { return btn(esc(n), 'foundName', { v: n }, 'chip'); }).join('');
    UI.dialog('🚀 ' + esc(k.name), '<p>' + esc(k.use) + '</p>' +
      '<label>公司名稱<input type="text" id="foundName" maxlength="14" value="' + esc(st.name) + '"></label><div class="chips">' + names + '</div>' +
      '<p class="label">創業資金（你持股 85%，其餘是團隊與員工）</p><div class="chips">' + seeds + '</div>' +
      '<p class="hint">錢會進公司帳上，用來付團隊薪水和開發。燒完之前要募資，不然公司就倒了。創業後你現金至少要留 ' + G.twd(2000000) + '。每週精力少 4 點。</p>',
      [{ label: '上一步', cls: 'ghost', fn: function () { setTimeout(stepConcept, 0); return false; } },
        { label: '創辦公司', cls: 'primary', fn: function () {
          sync();
          var r = UI.run(function () { return G.found(st.k, st.name, st.seed); }, { popup: '公司成立' });
          if (r && r.ok) { var c = G.ownCompany(); if (c) setTimeout(function () { UI.openCompany(c.id); }, 0); return; }
          return false;
        } }]);
  }
  function sync() { var el = document.getElementById('foundName'); if (el) st.name = el.value; }

  UI.acts.foundStart = function () {
    var why = G.canFound();
    if (why) return UI.toast(why, false);
    st = { ind: null, k: null, seed: G.SEEDS[1], name: '' };
    if (!G.seedOptions().filter(function (o) { return o.twd === st.seed && o.ok; }).length) st.seed = G.SEEDS[0];
    stepIndustry();
  };
  UI.acts.foundInd = function (el) { st.ind = el.dataset.v; stepConcept(); };
  UI.acts.foundPick = function (el) { st.k = el.dataset.k; st.name = G.ownNames(st.ind)[0]; stepName(); };
  UI.acts.foundSeed = function (el) { sync(); st.seed = Number(el.dataset.v); stepName(); };
  UI.acts.foundName = function (el) { st.name = el.dataset.v; stepName(); };
})(window.G);
