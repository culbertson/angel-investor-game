// 主控：畫面切換、時間推進、所有按鈕事件
(function (G) {
  var UI = window.UI, esc = UI.esc, T = UI.T, acts = UI.acts;

  UI.render = function () {
    var inGame = UI.screen === 'game' && G.S && !G.S.over;
    UI.$('game').hidden = !inGame;
    UI.$('screen').hidden = inGame;
    if (inGame) {
      UI.$('screen').innerHTML = '';
      UI.renderGame();
    } else if (UI.screen === 'game' && G.S) {
      UI.renderEnd();
    } else {
      UI.renderStart();
    }
  };

  function enter() {
    UI.closeSheet();
    UI.folioCat = '';
    UI.screen = 'game';
    UI.tab = 'feed';
    UI.feedLimit = 60;
    UI.render();
    window.scrollTo(0, 0);
  }

  UI.loadGame = function (raw) {
    UI.closeSheet();
    G.load(raw);
    // 舊存檔裡「上市閉鎖中」的公司沒有股票資料，補掛牌，否則閉鎖期滿會出錯
    Object.keys(G.S.companies).forEach(function (id) {
      var c = G.S.companies[id];
      if (c.status === 'ipo' && !G.S.market.stocks[id] && G.listStartup) G.listStartup(c);
    });
    UI.resetStockFilter();
    UI.newFrom = Infinity;
    enter();
  };

  function fail(e) {
    if (window.console) console.error(e);
    UI.toast('遊戲出了點狀況，這個動作沒有完成。重新整理頁面可從上次存檔繼續。', false);
  }

  // 執行一個引擎動作 → 顯示結果 → 存檔 → 重畫
  // opts.popup：用彈窗顯示成功結果；opts.okText：成功時改用的提示文字
  UI.run = function (fn, opts) {
    opts = opts || {};
    var r;
    try { r = fn(); } catch (e) { fail(e); return null; }
    UI.save();
    var isOver = G.S && G.S.over;
    if (isOver) UI.closeSheet();
    UI.render();
    UI.refreshSheet();
    if (isOver) window.scrollTo(0, 0);
    if (r && r.msg) {
      if (opts.popup && r.ok) UI.dialog(opts.popup, '<p>' + T(r.msg) + '</p>');
      else UI.toast(r.ok && opts.okText ? opts.okText : r.msg, r.ok);
    }
    return r;
  };

  acts.start = function (el) {
    var id = el.dataset.id;
    var go = function () {
      try {
        G.newGame(id);
      } catch (e) { return fail(e); }
      UI.resetStockFilter();
      UI.newFrom = Infinity;
      UI.save();
      enter();
    };
    var save = UI.savedGame();
    if (save && !save.over) {
      UI.confirm('開新的一局？', '<p>目前的存檔會被蓋掉。</p>', '開新局', go, 'danger');
    } else go();
  };

  acts['continue'] = function () {
    var raw = UI.store.get(UI.SAVE_KEY);
    if (raw && UI.parseSave(raw)) UI.loadGame(raw);
    else UI.toast('找不到可用的存檔。', false);
  };

  acts.toTitle = function () {
    UI.closeSheet();
    UI.save();
    UI.screen = 'start';
    UI.render();
    window.scrollTo(0, 0);
  };

  acts.restart = function () {
    UI.confirm('重新開始？', '<p>目前這一局的進度會刪除，無法復原。成就會保留。</p>', '刪除並重新開始', function () {
      UI.store.del(UI.SAVE_KEY);
      G.S = null;
      UI.closeSheet();
      UI.screen = 'start';
      UI.render();
      window.scrollTo(0, 0);
    }, 'danger');
  };

  acts.advance = function (el) {
    var S = G.S;
    if (!S || S.over) return;
    var n = Number(el.dataset.n) || 1;
    var before = S.decisions.slice();
    var from = S.seq, result;
    try { result = G.advance(n); } catch (e) { fail(e); UI.render(); return; }
    UI.closeSheet();
    // 「下一天」留在原本的頁面；快轉才跳到動態看發生了什麼
    var stay = n === 1 && !S.over;
    if (!stay || UI.tab === 'feed') { UI.newFrom = from; UI.feedLimit = Math.max(60, (result.items || []).length); }
    if (!stay) UI.tab = 'feed';
    var y = window.scrollY;
    UI.save();
    UI.render();
    window.scrollTo(0, stay ? y : 0);
    if (S.over) return;

    // 過期的決定引擎不會另外通知，這裡補一句
    var expired = before.filter(function (d) { return S.decisions.indexOf(d) < 0 && S.day >= d.expires; });
    if (expired.length) {
      UI.dialog('有事情過期了', '<ul>' + expired.map(function (d) {
        return '<li><b>' + esc(d.title) + '</b><br>自動選了「' + esc(d.options[d.options.length - 1]) + '」</li>';
      }).join('') + '</ul>');
    }
    var count = (result.items || []).length;
    var big = (result.items || []).filter(function (f) { return f.stop || f.major; })[0];
    if (n === 1) UI.toast(count ? G.dateText(S.day) + '：' + (big ? big.title : count + ' 則新消息') : '平靜的一天。', true);
    else UI.toast('過了 ' + result.days + ' 天，' + (count ? count + ' 則新消息' : '沒什麼大事'), true);
    if (result.warn && S.decisions.indexOf(result.warn) >= 0) {
      UI.toast('「' + result.warn.title + '」再 ' + Math.max(0, result.warn.expires - S.day) + ' 天就會自動作罷，請先處理。', false);
    }
  };

  acts.tab = function (el) {
    UI.tab = el.dataset.tab;
    UI.render();
    window.scrollTo(0, 0);
  };
  acts.moreFolio = function () { UI.folioLimit = (UI.folioLimit || 12) + 20; UI.render(); };
  acts.folioCat = function (el) {
    UI.folioLimit = 12;
    UI.folioCat = el.dataset.v;
    UI.render();
    window.scrollTo(0, 0);
  };
  acts.goDecide = function () {
    UI.tab = 'feed';
    UI.render();
    window.scrollTo(0, 0);
  };
  acts.moreFeed = function () { UI.feedLimit += 60; UI.render(); };
  acts.company = function (el) { UI.openCompany(el.dataset.id); };
  acts.decide = function (el) {
    UI.run(function () { return G.decide(el.dataset.id, Number(el.dataset.i)); }, { popup: '結果' });
  };

  acts.money = function (el) {
    var op = el.dataset.op;
    var amt = el.dataset.amt === 'all' ? 1e15 : Number(el.dataset.amt);
    var fns = { depositIn: G.depositIn, depositOut: G.depositOut, buyStocks: G.buyStocks, sellStocks: G.sellStocks, borrow: G.borrow, repay: G.repay };
    if (!fns[op]) return;
    var go = function () { UI.run(function () { return fns[op](amt); }); };
    var S = G.S, big = amt >= 1000000 / G.FX;
    if (op === 'borrow') {
      var sum = Math.min(amt, Math.max(0, G.maxLoan() - S.loan));
      if (!(sum > 0)) return go();
      return UI.confirm('向銀行借款？', '<p>借 <b>' + UI.money(sum) + '</b>，年利率 ' + G.loanRate().toFixed(1) + '%，每月利息約 ' + UI.money(sum * G.loanRate() / 1200) + '。</p>' +
        '<p class="hint">借款超過可變現資產的 75% 會被追繳，期限內沒還會被強制變賣。</p>', '借', go, 'danger');
    }
    if (op === 'buyStocks' && big) {
      var put = Math.min(amt, S.cash);
      if (put >= 1000000 / G.FX) return UI.confirm('買大盤 ETF？', '<p>投入 <b>' + UI.money(put) + '</b>，手上現金剩 ' + UI.money(S.cash - put) + '。</p>', '買進', go);
    }
    if (op === 'sellStocks' && el.dataset.amt === 'all' && G.stockValue() > 0) return UI.confirm('大盤 ETF 全部賣出？', '<p>市值約 <b>' + UI.money(G.stockValue()) + '</b>。</p>', '全部賣出', go);
    go();
  };
  acts.side = function (el) {
    var key = el.dataset.k;
    var go = function () { UI.run(function () { return G.doSide(key); }, { popup: G.sideName(key) }); };
    if (key === 'endorse') return UI.confirm('收費替人站台？', '<p>酬勞很高，但嫌疑值 +12。如果對方出事，你要賠錢、名聲也會重挫。</p>', '接下', go, 'danger');
    if (key === 'director') return UI.confirm('爭取獨立董事？', '<p>當選後每月有固定酬勞，但每週要花 ⚡2。公司若爆弊案，你要負責。</p>', '爭取', go);
    if (key === 'column') return UI.confirm('開一份付費電子報？', '<p>開張花 ⚡6，之後每週花 ⚡1 寫稿，每月收訂閱費。</p>', '開張', go);
    go();
  };
  acts.resign = function (el) {
    UI.confirm('辭去獨立董事？', '<p>之後就沒有這筆酬勞了。</p>', '辭任', function () { UI.run(function () { return G.resignSeat(el.dataset.id); }); });
  };
  acts.quietDeals = function (el) { G.S.quietDeals = !el.checked; UI.save(); };
  acts.insider = function (el) {
    var id = el.dataset.id, st = G.stock(id);
    if (!st) return;
    UI.confirm('用內部消息下單？', '<p>拿 ' + G.twd(G.insiderStake) + ' 在' + esc(st.name) + '公布消息前進場。多半會賺 8～25%。</p><p class="danger">這是違法行為：嫌疑值 +18，日後可能被檢調查到，罰款至少 ' + G.twd(600000) + '、名聲 -30、解除董事。</p>', '照做', function () {
      UI.run(function () { return G.insiderTrade(id); }, { popup: '內線交易' });
    }, 'danger');
  };
  acts.stopColumn = function () {
    UI.confirm('停刊？', '<p>訂戶會全部流失。</p>', '停刊', function () { UI.run(G.stopColumn); });
  };
  acts.buyProp = function () {
    UI.confirm('買一間房？', '<p>含手續費共 <b>' + UI.money(G.propertyPrice() * 1.02) + '</b>。</p>', '買', function () {
      UI.run(G.buyProperty);
    });
  };
  acts.sellProp = function () {
    UI.confirm('賣一間房？', '<p>扣掉手續費約可拿回 <b>' + UI.money(G.propertyPrice() * 0.96) + '</b>。</p>', '賣', function () {
      UI.run(G.sellProperty);
    });
  };

  // ---------- 名聲與人脈 ----------
  acts.rep = function () {
    UI.dialog('⭐ 名聲 ' + Math.round(G.S.reputation), '<p>名聲越高：案子越多、談判越有利、副業酬勞越高、能當獨董。</p>' +
      '<p><b>怎麼增加</b></p><ul>' +
      '<li>投資公司（每筆 +1）</li><li>幫投資的公司出主意（+1）、危機處理成功（+1）</li>' +
      '<li>公司上市或被併購讓你賺到錢（最多 +10）</li><li>副業的「演講與授課」（+1）、「顧問接案」（+0.3）</li>' +
      '<li>公司快沒錢時出手相助（+2）</li></ul>' +
      '<p><b>什麼會扣</b></p><ul><li>灰色手段被抓到、截胡、被監管調查</li><li>超過 60 之後，每個月會自然下降一點，要持續經營</li></ul>');
  };
  acts.network = function () {
    var S = G.S, list = G.contacts(), wait = G.socializeWait();
    var groups = Object.keys(G.ROLES).map(function (k) {
      var role = G.ROLES[k], mine = list.filter(function (p) { return p.role === k; });
      mine.sort(function (a, b) { return G.contactRest(a) - G.contactRest(b); });
      var ready = mine.filter(function (p) { return !G.contactRest(p); }).length;
      return '<div class="role"><p><b>' + role.icon + ' ' + role.name + '</b>（' + mine.length + ' 位，' + ready + ' 位可以幫忙）<small>' + role.help + '</small></p>' +
        (mine.length ? '<details class="more-list"><summary>看名單</summary><ul class="people">' + mine.map(function (p) {
          var rest = G.contactRest(p);
          return '<li><span>' + esc(p.name) + ' · ' + esc(p.title) + '</span><b>' + (rest ? rest + ' 天後可再拜託' : '可以幫忙') + '</b></li>';
        }).join('') + '</ul></details>' : '') +
        UI.btn(wait ? wait + ' 天後可再約' : '約飯認識（⚡2 · ' + G.twd(3000) + '）', 'socialize', { k: k }, 'small', !!wait) + '</div>';
    }).join('');
    UI.save();
    UI.dialog('🤝 我的人脈 ' + list.length + ' 人', '<p>認識的人越多越好：找客戶、挖角、幫忙牽線的成功率越高，同一類人脈多，也隨時有人能幫。</p><p class="hint">每 2 天可以約一次飯；參加創業聚會、演講也能認識人。同一個人的人情用過要隔 45 天。</p>' + groups, [{ label: '關閉', cls: 'primary' }]);
  };
  acts.socialize = function (el) {
    UI.closeDialog();
    UI.run(function () { return G.socialize(el.dataset.k); }, { popup: '飯局' });
  };

  // ---------- 健康 ----------
  acts.health = function () {
    var S = G.S, n = Math.round(S.health);
    var state = G.inHospital() ? '住院中，' + G.dateText(S.hospitalUntil) + ' 出院。' : n >= 60 ? '狀態不錯，每週有 20 點精力。' : n >= 35 ? '有點累，每週只剩 16 點精力。' : '很糟，每週只剩 12 點精力。';
    var rows = Object.keys(G.CARE).map(function (id) {
      var c = G.CARE[id];
      return '<p>' + UI.btn(c.icon + ' ' + c.name + (c.cost ? '（' + UI.money(c.cost) + '）' : ''), 'care', { id: id }, 'wide secondary') + '<small>' + c.desc + '</small></p>';
    }).join('');
    UI.dialog('❤️ 健康 ' + n, '<p>' + state + '</p>' + rows + '<p><small>把精力用光、欠很多錢、年紀增長都會傷身。健康低於 40 可能住院，低於 25 一定住院。</small></p>');
  };
  acts.shady = function () {
    var S = G.S, n = Math.round(S.shady);
    var state = n < 35 ? '目前安全，監管單位不會注意到你。' : '已進入風險區，每個月初都可能被調查（這個月的機率約 ' + Math.min(100, Math.round((S.shady - 30) / 3)) + '%）。';
    UI.dialog('🕵️ 嫌疑 ' + n, '<p>' + state + '</p>' +
      '<p><small>灰色手段會累積嫌疑：放假消息 +7、抬價 +4、美化數字 +16、談好後截胡 +5、副業「收費站台」+12、內線交易 +18。每週自然下降 0.5。<br>達 35 以上，每個月初會抽查一次，嫌疑越高越容易中：罰款（淨值的 12%，最低 NT$60 萬、最高 NT$600 萬）、名聲 −20，嫌疑值降 45。</small></p>');
  };
  acts.care = function (el) {
    var id = el.dataset.id, c = G.CARE[id];
    UI.closeDialog();
    var go = function () { UI.run(function () { return G.care(id); }); };
    if (!c.cost || c.cost < 50000 / G.FX) return go();
    UI.confirm(c.name + '？', '<p>要花 <b>' + UI.money(c.cost) + '</b>。' + c.desc + '</p>', '確定', go);
  };

  // ---------- 事件 ----------
  document.addEventListener('click', function (e) {
    // 點到面板外面的暗處就關閉
    if (e.target.id === 'sheet') return UI.closeSheet();
    if (e.target.id === 'dialog') return UI.closeDialog();
    if (e.target.id === 'toast') { e.target.className = ''; return; }
    UI.chartPoint(e);
    var el = e.target.closest ? e.target.closest('[data-act]') : null;
    if (!el || el.disabled) return;
    var fn = acts[el.dataset.act];
    if (fn) fn(el);
  });
  document.addEventListener('pointermove', function (e) { UI.chartPoint(e); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (!UI.$('dialog').hidden) UI.closeDialog();
      else if (!UI.$('sheet').hidden) UI.closeSheet();
      return;
    }
    // 讓可點的卡片和名詞也能用鍵盤開啟
    var el = e.target;
    if ((e.key === 'Enter' || e.key === ' ') && el.tagName !== 'BUTTON' && el.tagName !== 'INPUT' && el.dataset && el.dataset.act) {
      e.preventDefault();
      el.click();
    }
  });

  UI.render();
})(window.G);
