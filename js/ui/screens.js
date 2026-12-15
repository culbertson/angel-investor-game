// 開始畫面、結局畫面、玩法、成就、名詞表、選單、匯出匯入
(function (G) {
  var UI = window.UI, esc = UI.esc, T = UI.T, money = UI.money, btn = UI.btn, kv = UI.kv, tag = UI.tag;
  var ICONS = { engineer: '🧑‍💻', banker: '🧑‍💼', rich: '🤵' };

  function howto() {
    return '<ul class="howto">' +
      '<li>你是一個' + T('天使投資') + '人，從 2027 年開始，最多玩十年。</li>' +
      '<li>按「下一天」慢慢走，或按「快轉到下一件事」跳到有事發生的那天。</li>' +
      '<li>「提案」頁有新創公司來找錢。先做' + T('盡職調查') + '，再決定投不投。多數新創會倒，別一次全押。</li>' +
      '<li>每週有固定精力 ⚡，調查、幫忙公司都要花。週一恢復。</li>' +
      '<li>投了之後可以開會、給建議、找客戶、介紹人脈；公司出事、募資、缺錢或遇到經營抉擇時會來問你，記得在期限內決定。</li>' +
      '<li>閒錢可以放定存、買大盤或房子，也可以借錢。每月 1 日要付生活費。</li>' +
      '<li>「股市」頁可以買上市公司的' + T('個股') + '；跟著' + T('題材') + '漲跌，投到的新創上市後也會變成股票放在這裡。</li>' +
      '<li>灰色手段能帶來短期好處，但' + T('嫌疑值') + '高了會被查。</li>' +
      '<li>底線有虛線的字可以點開看解釋。遊戲會自動存檔。</li></ul>';
  }

  function achList(earnedOnly) {
    var have = UI.achievements();
    var keys = earnedOnly || Object.keys(G.ACHIEVEMENTS || {});
    if (!keys.length) return '<p class="hint">這一局沒有拿到成就。</p>';
    return '<ul class="achs">' + keys.map(function (k) {
      var a = (G.ACHIEVEMENTS || {})[k];
      if (!a) return '';
      var got = earnedOnly || have.indexOf(k) >= 0;
      return '<li class="' + (got ? 'got' : '') + '"><span>' + (got ? '🏅' : '🔒') + '</span><div><b>' + esc(a[0]) + '</b><small>' + esc(a[1]) + '</small></div></li>';
    }).join('') + '</ul>';
  }

  UI.savedGame = function () {
    var raw = UI.store.get(UI.SAVE_KEY);
    return raw ? UI.parseSave(raw) : null;
  };

  UI.renderStart = function () {
    var save = UI.savedGame();
    var count = UI.achievements().length, total = Object.keys(G.ACHIEVEMENTS || {}).length;
    var cont = '';
    if (save) {
      var who = (G.CHARS[save.char] || {}).name || '';
      cont = btn((save.over ? '🏁 查看上一局結局' : '▶ 繼續遊戲') + '<small>' + esc(who) + ' · ' + esc(G.dateText(save.day)) + '</small>', 'continue', {}, 'primary wide continue');
    }
    var chars = Object.keys(G.CHARS).map(function (id) {
      var c = G.CHARS[id];
      return '<button type="button" class="char" data-act="start" data-id="' + esc(id) + '">' +
        '<span class="face">' + (ICONS[id] || '🙂') + '</span><span class="cinfo"><b>' + esc(c.name) + '</b>' +
        '<span>' + esc(c.desc) + '</span><small>存款 ' + money(c.cash) + ' · 月薪 ' + G.twd(c.salary) + ' · 每月開銷 ' + G.twd(c.expenses.reduce(function (a, e) { return a + e[1]; }, 0)) +
        ' · 名聲 ' + c.reputation + ' · 認識 ' + ({ engineer: 7, banker: 11, rich: 30 }[id] || 7) + ' 人</small></span></button>';
    }).join('');
    var missing = !(G.COMPANIES && G.COMPANIES.length)
      ? '<p class="card danger">⚠️ 公司資料還沒準備好，現在開始遊戲不會有提案。</p>' : '';
    UI.$('screen').innerHTML = '<div class="wrap start">' +
      '<div class="hero"><div class="logo">👼</div><h1>天使投資人</h1>' +
      '<p>2027 年，AI 熱潮正燙。你有一筆存款、一份工作、一支手機，以及陸續送來的募資提案。<br>十年後，你的投資組合會交出什麼成績？</p></div>' +
      cont + missing +
      '<h2>' + (save ? '開新的一局：選角色' : '選一個角色開始') + '</h2><div class="chars">' + chars + '</div>' +
      '<details class="card"><summary>📘 玩法說明</summary>' + howto() + '</details>' +
      '<details class="card"><summary>🏅 成就（' + count + ' / ' + total + '）</summary><p class="hint">成就在一局結束（十年期滿或破產）時結算解鎖。</p>' + achList() + '</details>' +
      '<div class="row center">' + btn('📖 名詞表', 'glossary', {}, 'ghost small') + btn('📥 匯入存檔', 'import', {}, 'ghost small') + '</div>' +
      '<p class="hint center">所有國家、公司與人物皆為虛構。</p></div>';
  };

  // ---------- 結局 ----------
  function recap() {
    var list = G.portfolio().map(function (c) {
      var book = UI.startupBook(c);
      var value = c.mine.returned + G.stakeValue(c) * (c.status === 'ipo' ? 0.9 : 0.6) + book.value - book.extra;
      return { c: c, gain: value - c.mine.invested, value: value };
    }).sort(function (a, b) { return b.gain - a.gain; });
    if (!list.length) return '<p class="hint">你這十年沒有投資任何公司。</p>';
    var row = function (x) {
      var times = x.c.mine.invested ? x.value / x.c.mine.invested : 0;
      return '<li><div><b>' + esc(x.c.name) + '</b><small>' + esc(G.INDUSTRIES[x.c.ind] || '') + ' · ' + UI.status(x.c)[0] +
        ' · 投 ' + money(x.c.mine.invested) + '</small></div><div class="right">' + UI.signed(x.gain) + '<small>' + times.toFixed(1) + ' 倍</small></div></li>';
    };
    var best = list.filter(function (x) { return x.gain > 0; }).slice(0, 3);
    var worst = list.filter(function (x) { return x.gain <= 0; }).slice(-3).reverse();
    return '<p class="label">最賺的</p>' + (best.length ? '<ul class="recap">' + best.map(row).join('') + '</ul>' : '<p class="hint">沒有一筆是賺的。</p>') +
      '<p class="label">最慘的</p>' + (worst.length ? '<ul class="recap">' + worst.map(row).join('') + '</ul>' : '<p class="hint">沒有任何一筆虧損。</p>') +
      '<p class="hint">共投過 ' + list.length + ' 家。未上市股份在結局只算六成。</p>';
  }

  function stockRecap() {
    var held = UI.holdingIds();
    if (!held.length) return '';
    return '<section class="card"><h3>手上的股票 <small>市值 ' + money(G.holdingsValue()) + '</small></h3><ul class="recap">' +
      held.slice(0, 10).map(function (id) {
        var v = G.holdingValue(id);
        return '<li><div><b>' + esc(UI.stock(id).name) + '</b><small>市值 ' + money(v) + '</small></div><div class="right">' +
          UI.signed(v - G.S.holdings[id].cost) + '</div></li>';
      }).join('') + '</ul>' + (held.length > 10 ? '<p class="hint">另有 ' + (held.length - 10) + ' 檔。</p>' : '') + '</section>';
  }

  // 身價是怎麼來的：薪水、副業、幫公司花的錢、其餘是投資與理財
  function breakdown(o) {
    var S = G.S, st = S.stats;
    var salary = st.payNet || 0, side = S.side ? S.side.total / G.FX : 0, help = st.helpSpent || 0;
    var rest = o.worth - S.start - salary - side + help;
    var line = function (label, v, sign) { return '<li><div>' + label + '</div><div class="right">' + (sign ? UI.signed(v) : money(v)) + '</div></li>'; };
    var list = G.portfolio(), put = 0, got = 0;
    list.forEach(function (c) {
      var book = UI.startupBook(c);
      put += c.mine.invested;
      got += (c.earnout ? G.earnoutValue1(c) : 0) + c.mine.returned + G.stakeValue(c) * (c.status === 'ipo' ? 0.9 : 0.6) + book.value - book.extra;
    });
    var note = !list.length ? '<p class="card">你十年間一家公司都沒投。' + (o.multiple >= 1 ? '錢是守住了，但靠的是薪水和理財，不是天使投資的眼光。' : '沒投新創也沒守住本金。') + '下一局試著出手看看。</p>' : '';
    return '<section class="card"><h3>身價怎麼來的</h3><ul class="recap">' +
      line('起始資金', S.start) + (o.reason === 'bankrupt' ? '' :
        line('薪水與房租扣掉生活開銷', salary, true) + line('副業收入', side, true) + line('幫公司花掉的錢', -help, true) +
        line('投資、理財與其他支出', rest, true)) +
      line('最終身價', o.worth) + '</ul>' +
      (list.length ? '<p class="hint">新創這部分：投入 ' + money(put) + '，拿回加上帳面（未上市打六折）' + money(got) + '，' + (got >= put ? '賺 ' : '賠 ') + money(Math.abs(got - put)) + '。</p>' : '') +
      note + '</section>';
  }

  UI.renderEnd = function () {
    var o = G.S.over;
    UI.addAchievements(o.achievements);
    var board = o.board.map(function (r, i) {
      return '<li class="' + (r.id === 'me' ? 'me' : '') + '"><span class="rank">' + (i + 1) + '</span><span class="who">' + esc(r.name) +
        '</span><span class="mult">' + r.multiple.toFixed(2) + '×</span><span class="worth">' + money(r.worth) + '</span></li>';
    }).join('');
    UI.$('screen').innerHTML = '<div class="wrap end">' +
      '<div class="hero"><div class="logo">' + (o.reason === 'bankrupt' ? '💸' : o.rank === 1 ? '👑' : '🏁') + '</div>' +
      '<p class="sub">' + esc(G.dateText(G.S.day)) + ' · ' + (o.reason === 'bankrupt' ? '提早出局' : '十年期滿') + '</p>' +
      '<h1>' + esc(o.title) + '</h1><p>' + T(o.text) + '</p><p class="style">' + esc(o.style) + '</p></div>' +
      '<section class="card"><div class="grid2">' + kv('最終身價', money(o.worth)) + kv('倍數', o.multiple.toFixed(2) + '×') +
      kv('排名', '第 ' + o.rank + ' 名') + kv('投資家數', G.portfolio().length + ' 家') + '</div></section>' +
      breakdown(o) +
      '<section class="card"><h3>最終排行</h3><ul class="board">' + board + '</ul></section>' +
      '<section class="card"><h3>投資回顧</h3>' + recap() + '</section>' + stockRecap() +
      '<section class="card"><h3>本局成就</h3>' + achList(o.achievements) + '</section>' +
      btn('🔄 重新開始', 'toTitle', {}, 'primary wide') + '</div>';
  };

  // ---------- 名詞表 ----------
  UI.acts.glossary = function () {
    UI.openSheet(function () {
      return {
        title: '名詞表',
        html: '<dl class="glossary">' + Object.keys(G.GLOSSARY || {}).map(function (k) {
          return '<dt>' + esc(k) + '</dt><dd>' + esc(G.GLOSSARY[k]) + '</dd>';
        }).join('') + '</dl>'
      };
    });
  };

  // ---------- 選單 ----------
  UI.acts.menu = function () {
    UI.openSheet(function () {
      return {
        title: '選單',
        html: '<div class="menu">' +
          btn('📘 玩法說明', 'howto', {}, 'wide') + btn('📖 名詞表', 'glossary', {}, 'wide') +
          btn('🏅 成就', 'achievements', {}, 'wide') + btn('📤 匯出存檔', 'export', {}, 'wide') +
          btn('📥 匯入存檔', 'import', {}, 'wide') + btn('🏠 回到標題（進度會保留）', 'toTitle', {}, 'wide') +
          btn('🔄 重新開始', 'restart', {}, 'wide danger') + '</div>'
      };
    });
  };
  UI.acts.howto = function () { UI.openSheet(function () { return { title: '玩法說明', html: howto() }; }); };
  UI.acts.achievements = function () { UI.openSheet(function () { return { title: '成就', html: achList() }; }); };

  UI.acts.export = function () {
    var text = G.serialize();
    UI.dialog('匯出存檔', '<p class="hint">建議按「下載檔案」，之後用「匯入存檔」選這個檔案。存檔很大，手機用複製貼上容易漏字。</p>' +
      '<textarea id="exportBox" readonly rows="5">' + esc(text) + '</textarea>', [
      { label: '關閉', cls: 'ghost' },
      {
        label: '下載檔案', cls: 'primary', fn: function () {
          try {
            var d = G.date(G.S.day), a = document.createElement('a');
            a.href = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
            a.download = '天使投資人存檔_' + d.y + '-' + d.m + '-' + d.d + '.json';
            document.body.appendChild(a);
            a.click();
            a.remove();
            setTimeout(function () { URL.revokeObjectURL(a.href); }, 5000);
            UI.toast('已下載存檔檔案。', true);
          } catch (e) { UI.toast('這個瀏覽器無法下載，請改用複製。', false); }
          return false;
        }
      },
      {
        label: '複製', cls: 'secondary', fn: function () {
          var box = UI.$('exportBox');
          var fallback = function () {
            box.focus();
            box.select();
            var ok = false;
            try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
            UI.toast(ok ? '已複製。' : '無法自動複製，請長按文字框全選後複製。', ok);
          };
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(box.value).then(function () { UI.toast('已複製。', true); }, fallback);
          } else fallback();
          return false;
        }
      }
    ]);
  };

  UI.acts.import = function () {
    UI.dialog('匯入存檔', '<p class="hint">選之前下載的存檔檔案，或貼上存檔文字。目前的進度會被取代。</p>' +
      '<input type="file" id="importFile" accept=".json,.txt,application/json,text/plain">' +
      '<textarea id="importBox" rows="5" placeholder="或貼在這裡"></textarea>', [
      { label: '取消', cls: 'ghost' },
      {
        label: '匯入', cls: 'primary', fn: function () {
          var raw = UI.$('importBox').value.trim();
          if (!UI.parseSave(raw)) {
            UI.toast('這串文字不是有效的存檔，請確認有完整複製。', false);
            return false;
          }
          UI.loadGame(raw);
          UI.save();
          UI.toast('存檔匯入成功。', true);
        }
      }
    ]);
  };

  // 選了存檔檔案就讀進文字框
  document.addEventListener('change', function (e) {
    var el = e.target;
    if (!el || el.id !== 'importFile' || !el.files || !el.files[0]) return;
    var r = new FileReader();
    r.onload = function () { var box = UI.$('importBox'); if (box) { box.value = String(r.result); UI.toast('檔案讀好了，按「匯入」。', true); } };
    r.onerror = function () { UI.toast('讀不到這個檔案。', false); };
    r.readAsText(el.files[0]);
  });
})(window.G);
