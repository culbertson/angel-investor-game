// 介面共用工具：跳脫文字、名詞解釋、彈窗、提示、存檔
(function (G) {
  var UI = window.UI = {
    screen: 'start', tab: 'feed', newFrom: Infinity, feedLimit: 60,
    form: {}, sheetFn: null, dialogButtons: [], acts: {}
  };

  var $ = UI.$ = function (id) { return document.getElementById(id); };

  var esc = UI.esc = function (s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  };

  // 跳脫後，把名詞表裡的詞變成可點的
  var termRe = null;
  UI.T = function (s) {
    var out = esc(s);
    if (!termRe) {
      var keys = Object.keys(G.GLOSSARY || {}).filter(function (k) { return !(G.NOLINK || {})[k]; }).sort(function (a, b) { return b.length - a.length; });
      if (!keys.length) return out;
      termRe = new RegExp(keys.join('|'), 'g');
    }
    return out.replace(termRe, function (t) {
      return '<span class="term" role="button" tabindex="0" data-act="term" data-term="' + t + '">' + t + '</span>';
    });
  };

  UI.money = function (n) { return esc(G.money(Number(n) || 0)); };

  // 台灣習慣：紅色是賺、綠色是賠
  UI.signed = function (n) {
    var cls = n > 0.5 ? 'up' : n < -0.5 ? 'down' : 'flat';
    return '<span class="' + cls + '">' + (n > 0.5 ? '+' : '') + UI.money(n) + '</span>';
  };

  UI.btn = function (label, act, data, cls, disabled) {
    var attrs = '';
    Object.keys(data || {}).forEach(function (k) { attrs += ' data-' + k + '="' + esc(data[k]) + '"'; });
    return '<button type="button" class="btn ' + (cls || '') + '" data-act="' + act + '"' + attrs +
      (disabled ? ' disabled' : '') + '>' + label + '</button>';
  };

  // ---------- 儲存（有些環境不能用 localStorage） ----------
  UI.store = {
    get: function (k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { window.localStorage.setItem(k, v); return true; } catch (e) { return false; } },
    del: function (k) { try { window.localStorage.removeItem(k); } catch (e) { /* 略過 */ } }
  };
  UI.SAVE_KEY = 'angel_save_v1';
  UI.ACH_KEY = 'angel_ach_v1';

  UI.parseSave = function (json) {
    try {
      var o = JSON.parse(json);
      var ok = o && o.v === 1 && o.world && o.world.heat && o.companies && o.stats &&
        Array.isArray(o.order) && Array.isArray(o.feed) && Array.isArray(o.rivals) &&
        Array.isArray(o.decisions) && Array.isArray(o.history) && Array.isArray(o.phases);
      return ok ? o : null;
    } catch (e) { return null; }
  };

  var warned = false;
  UI.save = function () {
    if (!G.S) return;
    var ok = false;
    try { ok = UI.store.set(UI.SAVE_KEY, G.serialize()); } catch (e) { ok = false; }
    if (!ok && !warned) {
      warned = true;
      UI.toast('這個瀏覽器無法自動存檔，請從右上角選單「匯出存檔」自行保存。', false);
    }
  };

  UI.achievements = function () {
    try {
      var a = JSON.parse(UI.store.get(UI.ACH_KEY) || '[]');
      return Array.isArray(a) ? a : [];
    } catch (e) { return []; }
  };
  UI.addAchievements = function (list) {
    var have = UI.achievements();
    (list || []).forEach(function (k) { if (have.indexOf(k) < 0) have.push(k); });
    UI.store.set(UI.ACH_KEY, JSON.stringify(have));
  };

  // ---------- 提示 ----------
  var toastTimer = null;
  UI.toast = function (msg, ok) {
    var el = $('toast');
    el.textContent = msg || '';
    el.className = 'show' + (ok === false ? ' bad' : '');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.className = ''; }, Math.min(9000, 3200 + String(msg || '').length * 80));
  };

  // ---------- 彈窗 ----------
  function lockScroll() {
    document.body.classList.toggle('locked', !$('sheet').hidden || !$('dialog').hidden);
    syncBack();
  }

  // 手機的返回鍵：有面板或彈窗時，先關最上層，不要直接離開遊戲
  var guard = false, ignorePop = false, syncTimer = null;
  function syncBack() {
    if (!window.history || !window.history.pushState) return;
    clearTimeout(syncTimer);
    syncTimer = setTimeout(function () {
      var open = !$('sheet').hidden || !$('dialog').hidden;
      try {
        if (open && !guard) { window.history.pushState({ layer: 1 }, ''); guard = true; }
        else if (!open && guard) { guard = false; ignorePop = true; window.history.back(); }
      } catch (e) { guard = false; }
    }, 0);
  }
  window.addEventListener('popstate', function () {
    if (ignorePop) { ignorePop = false; return; }
    guard = false;
    if (!$('dialog').hidden) UI.closeDialog();
    else if (!$('sheet').hidden) { if (UI.sheetStack.length) UI.acts.backSheet(); else UI.closeSheet(); }
    syncBack();
  });

  // buttons: [{label, cls, fn}]；fn 回傳 false 代表不要關閉
  UI.dialog = function (title, html, buttons) {
    UI.dialogButtons = buttons && buttons.length ? buttons : [{ label: '知道了', cls: 'primary' }];
    var el = $('dialog');
    el.innerHTML = '<div class="box dialogbox" role="dialog" aria-modal="true">' +
      '<h2>' + esc(title) + '</h2><div class="dbody">' + html + '</div><div class="dbtns">' +
      UI.dialogButtons.map(function (b, i) { return UI.btn(esc(b.label), 'dbtn', { i: i }, b.cls || ''); }).join('') +
      '</div></div>';
    el.hidden = false;
    lockScroll();
  };
  UI.closeDialog = function () { $('dialog').hidden = true; $('dialog').innerHTML = ''; lockScroll(); };
  UI.confirm = function (title, html, okLabel, fn, cls) {
    UI.dialog(title, html, [{ label: '取消', cls: 'ghost' }, { label: okLabel, cls: cls || 'primary', fn: fn }]);
  };
  UI.acts.dbtn = function (el) {
    var b = UI.dialogButtons[Number(el.dataset.i)];
    if (!b) return;
    var box = $('dialog').firstChild;
    var keep = b.fn && b.fn() === false;
    // fn 裡如果又開了新彈窗，就不要把新的關掉
    if (!keep && $('dialog').firstChild === box) UI.closeDialog();
  };

  // ---------- 詳情面板：fn 回傳 {title, html}，null 代表關閉 ----------
  UI.sheetStack = [];
  function build() {
    var el = $('sheet');
    el.innerHTML = '<div class="box sheetbox" role="dialog" aria-modal="true">' +
      '<div class="shead">' + (UI.sheetStack.length ? UI.btn('‹ 返回', 'backSheet', {}, 'ghost small') : '') +
      '<h2></h2>' + UI.btn('✕', 'closeSheet', {}, 'ghost close') + '</div><div class="sbody"></div></div>';
    el.hidden = false;
  }
  UI.openSheet = function (fn) {
    var el = $('sheet');
    if (!el.hidden && UI.sheetFn) UI.sheetStack.push({ fn: UI.sheetFn, y: el.querySelector('.sbody').scrollTop });
    else UI.sheetStack = [];
    UI.sheetFn = fn;
    build();
    UI.refreshSheet();
    el.querySelector('.sbody').scrollTop = 0;
    lockScroll();
  };
  UI.acts.backSheet = function () {
    var prev = UI.sheetStack.pop();
    if (!prev) return UI.closeSheet();
    UI.sheetFn = prev.fn;
    build();
    UI.refreshSheet();
    var body = $('sheet').querySelector('.sbody');
    if (body) body.scrollTop = prev.y;
    lockScroll();
  };
  UI.refreshSheet = function () {
    if (!UI.sheetFn) return;
    var el = $('sheet');
    var v = UI.sheetFn();
    if (!v) return UI.closeSheet();
    var body = el.querySelector('.sbody'), y = body.scrollTop;
    el.querySelector('.shead h2').textContent = v.title;
    body.innerHTML = v.html;
    body.scrollTop = y;
  };
  UI.closeSheet = function () {
    UI.sheetStack = [];
    UI.sheetFn = null;
    $('sheet').hidden = true;
    $('sheet').innerHTML = '';
    lockScroll();
  };
  UI.acts.closeSheet = function () { UI.closeSheet(); };

  UI.acts.term = function (el) {
    var t = el.dataset.term;
    UI.dialog(t, '<p>' + esc((G.GLOSSARY || {})[t] || '') + '</p>');
  };
})(window.G = window.G || {});
