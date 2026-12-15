// 公司詳情：調查、投資、投後行動、對手互動、轉讓持股
(function (G) {
  var UI = window.UI, esc = UI.esc, T = UI.T, money = UI.money, btn = UI.btn, tag = UI.tag, kv = UI.kv;

  function toAmount(wan) { return wan * 10000 / G.FX; }      // 萬台幣 → 內部金額

  UI.openCompany = function (cid) {
    if (!UI.company(cid)) return;
    var c = UI.company(cid), d = c.deal && G.dealTerms(c);
    // 金額以「萬台幣」填寫；預設帶入開價的一部分
    var wan = d ? Math.round(Math.min(d.askAmount, Math.max(5000, Math.floor(G.S.cash / 5000) * 5000), 50000) * G.FX / 10000) : 0;
    // 每一頁自己記住表單，返回上一頁時不會串到別家公司
    var form = { cid: cid, amt: wan, pct: d ? Math.floor(toAmount(wan) / d.val * 1000000) / 10000 : 0, ratio: 1, partner: '', dc: false, promise: false, rival: G.S.rivals[0] && G.S.rivals[0].id };
    UI.openSheet(function () { UI.form = form; return view(cid); });
  };

  function demandWord(c) {
    var d = G.startupDemand(c);
    return d >= 0.45 ? '<span class="up">火熱</span>' : d >= 0.15 ? '<span class="up">偏強</span>' : d > -0.15 ? '持平' : d > -0.45 ? '<span class="down">偏弱</span>' : '<span class="down">冰凍</span>';
  }

  function section(title, inner, cls, id) { return '<section class="card ' + (cls || '') + '"' + (id ? ' id="' + id + '"' : '') + '><h3>' + title + '</h3>' + inner + '</section>'; }

  function chips(act, list, current) {
    return '<div class="chips">' + list.map(function (o) {
      return btn(o[1], act, { v: o[0] }, 'chip' + (String(current) === String(o[0]) ? ' on' : ''), o[2]);
    }).join('') + '</div>';
  }

  function view(cid) {
    var S = G.S, c = UI.company(cid);
    if (!c) return null;
    var f = UI.form, m = c.mine, deal = c.deal, alive = c.status === 'alive';
    var holding = m && m.shares > 0 && alive;
    var st = m ? UI.status(c) : deal ? ['募資中', 'st-alive'] : c.status === 'dead' ? ['倒閉', 'st-dead'] :
      c.status === 'acq' ? ['已併購', 'st-exit'] : c.status === 'ipo' || c.status === 'done' ? ['已上市', 'st-ipo'] : ['募資結束', 'st-out'];

    var intro = '<p>' + T(c.story) + '</p>' +
      '<div class="founder"><span class="avatar">🧑‍💼</span><div><b>' + esc(c.founder) + '</b><small>' + T(c.bg) + '</small></div></div>';
    var html = '<div class="meta"><span>' + tag(esc(G.INDUSTRIES[c.ind] || c.ind), 'ind') + ' ' + tag(esc(G.STAGES[c.stage] || '')) + '</span>' +
      tag(st[0], st[1]) + '</div>' +
      '<p class="pitch">' + T(c.pitch) + '</p>';
    // 投資過的公司：先看下一步和能做的事，介紹收起來
    if (holding) {
      html += '<div class="jump">' + (c.ma ? [['sec-ma', '併購']] : []).concat(c.own ? [['sec-own', '我的公司'], ['sec-need', '缺人'], ['sec-prod', '產品'], ['sec-next', '下一步'], ['sec-ops', '數字'], ['sec-money', '追加']] : [['sec-need', '他需要'], ['sec-prod', '產品'], ['sec-next', '下一步'], ['sec-help', '幫忙'], ['sec-ops', '數字'], ['sec-money', '追加／轉讓']]).map(function (o) {
        return btn(o[1], 'jump', { to: o[0] }, 'small');
      }).join('') + '</div>';
    } else html += intro;
    if (alive || c.status === 'ipo') html += roadmap(c);
    if (c.earnout) html += earnoutSection(c);
    if (holding && c.own) html += ownSection(c) + needSection(c) + productSection(c) + maSection(c) + nextSection(c);
    else if (holding) html += maSection(c) + needSection(c) + productSection(c) + nextSection(c) + afterSection(c) + leaderSection(c);

    var others = S.rivals.filter(function (r) { var h = c.rivals && c.rivals[r.id]; return h && h.shares > 0; })
      .map(function (r) { return esc(r.name); });

    // 基本數字
    var facts = '';
    if (deal) {
      facts += kv('剩餘時間', Math.max(0, deal.expires - S.day) + ' 天');
    }
    if (m) {
      var asStock = G.holdingValue(c.id) > 0;
      facts += kv('投入', money(m.invested)) + kv('帳面價值', money(G.stakeValue(c) + UI.startupBook(c).value)) +
        kv('持股', !(m.shares > 0) && asStock ? '已轉為股票' : (m.shares * 100).toFixed(2) + '%') + kv('董事會席次', m.board ? '有' : '無');
      if (m.returned > 0) facts += kv('已拿回', money(m.returned));
      if (holding) {
        var run = G.runway(c);
        facts += kv('公司市值（估計）', money(G.markVal(c)) + UI.markChange(c)) + kv('上一輪估值', money(c.val - (c.extra || 0))) + (m.entryVal ? kv('你的成交估值', money(m.entryVal)) : '') + kv('產業需求', demandWord(c)) + kv(T('跑道'), '<span class="' + (run < 5 ? 'danger' : '') + '">' + run.toFixed(1) + ' 個月</span>');
      }
      if (c.status === 'ipo') facts += kv(T('上市') + '市值', money(c.exitVal)) + kv('可賣出日', esc(G.dateText(c.unlock)));
    }
    if (others.length) facts += kv('已投的對手', others.join('、'));
    if (facts) html += '<div class="grid2 facts">' + facts + '</div>';
    if (!holding) html += productSection(c);
    if (holding && m.entryVal && m.entryVal > G.markVal(c) * 1.05) {
      html += '<p class="hint">當初的成交估值高於公司目前的估計市值，帳面價值因此比投入金額低。市值每月 1 日重估，募資時才有正式定價。</p>';
    }
    if (UI.stock(c.id)) html += btn('📈 看股票走勢與買賣 ›', 'stock', { id: c.id }, 'wide');

    var canLook = alive && (deal || holding) && !c.own;

    // 調查
    var LV = { good: ['👍 偏好', 'clue-good'], bad: ['⚠️ 有疑慮', 'clue-bad'], mid: ['➖ 看不出來', ''] };
    var tally = { good: 0, bad: 0, mid: 0 };
    var notes = (c.notes || []).slice().reverse().map(function (n) {
      var lv = LV[n.lv];
      if (lv) tally[n.lv]++;
      return '<li class="' + (lv ? lv[1] : '') + '"><span>' + esc(G.ASPECTS[n.aspect] || '') + (lv ? ' · ' + lv[0] : '') +
        (n.day >= 0 ? ' · ' + esc(G.dateText(n.day)) : ' · 對手情報') + '</span>' + T(n.text) + '</li>';
    }).join('');
    var seen = tally.good + tally.bad + tally.mid;
    if (seen) {
      notes = '<li class="sumline"><span>小結（你查到的印象，可能看走眼）</span>👍 ' + tally.good + '　⚠️ ' + tally.bad + '　➖ ' + tally.mid + '　' +
        (tally.bad >= 2 ? '疑點不少，要很小心。' : tally.bad ? '有一個疑點，想清楚再出手。' : tally.good >= 2 ? '目前看到的多是正面訊號。' : seen < 3 ? '查得還不夠多。' : '沒有明顯好壞。') + '</li>' + notes;
    }
    if (canLook) {
      var buttons = Object.keys(G.ASPECTS).map(function (a) {
        var cost = G.investigateCost(a);
        var done = (c.notes || []).some(function (n) { return n.aspect === a && S.day - n.day < 180; });
        return btn(esc(G.ASPECTS[a]) + '<small>' + (done ? '已查過' : '⚡' + cost) + '</small>', 'investigate', { a: a },
          'invest-a' + (S.energy < cost && !done ? ' dim' : ''), done);
      }).join('');
      html += section('🔍 ' + T('盡職調查') + ' <small>剩 ⚡' + S.energy + '</small>',
        '<div class="aspects">' + buttons + '</div>' +
        (notes ? '<ul class="notes">' + notes + '</ul>' : '<p class="hint">查到的是線索，不一定是真相。</p>'));
    } else if (notes) {
      html += section('🔍 調查筆記', '<ul class="notes">' + notes + '</ul>');
    }

    if (deal) html += dealSection(c, f);
    if (m && (holding || (c.ops || []).length)) html += opsSection(c);
    if (holding) html += followSection(c);
    if (canLook) html += rivalSection(c, f);
    if (holding && !c.own) html += sellSection(c) + '<details class="card more-list"><summary>公司介紹與創辦人</summary>' + intro + '</details>';
    if (!canLook && m && m.shares > 0 && c.status === 'ipo') {
      html += '<p class="hint">閉鎖期結束後，持股會轉成股票，由你決定何時賣。</p>';
    }
    return { title: c.name, html: html };
  }

  // 出價換算出的估值，跟開價比
  function preview(c, f) {
    var d = c.deal, amount = toAmount(f.amt), pct = Number(f.pct);
    if (!(amount > 0 && pct > 0)) return '填入金額和股份，這裡會算出你出的估值。';
    var val = amount / pct * 100, ratio = val / d.val;
    var mood = ratio >= 0.999 ? '照開價以上，一定成交' : ratio >= 0.85 ? '小殺一刀' : ratio >= 0.7 ? '殺得有點兇' : '大砍價，小心對方翻臉';
    var bar = G.rivalBar(c);
    if (bar > d.val) mood = val >= bar ? '比對手出得高，創辦人會選你' : '對手出得比開價還高（估值 ' + money(bar) + '），你要至少出到這個價才搶得過';
    return '你出的' + T('估值') + '：<b>' + money(val) + '</b>（開價的 ' + Math.round(ratio * 100) + '%）· ' + mood +
      (amount > G.S.cash ? '<br><span class="danger">現金不夠（目前 ' + money(G.S.cash) + '）</span>' : '');
  }

  function dealSection(c, f) {
    var S = G.S, d = G.dealTerms(c);
    var html = '<div class="ask"><span class="avatar">🧑‍💼</span><p>「我們想募 <b>' + money(d.askAmount) + '</b>，出讓 <b>' + d.askPct + '%</b> ' + T('股份') + '。」' +
      '<small>等於估值 ' + money(d.val) + ' · 耐心 ' + '❤️'.repeat(d.patience) + '</small></p></div>';

    if (d.offers.length) {
      html += '<p class="label">🦈 其他鯊魚的出價</p><ul class="offers">' + d.offers.map(function (o) {
        var r = G.rival(o.rid);
        return '<li><b>' + esc(r.name) + '</b> ' + money(o.amount) + ' 換 ' + G.pctText(o.amount / o.val * 100) +
          '<small>估值 ' + money(o.val) + ' · ' + Math.max(0, o.closes - S.day) + ' 天後創辦人可能就答應</small></li>';
      }).join('') + '</ul>';
    }
    if (d.counter) {
      html += '<div class="counter"><p>對方還價：<b>' + money(d.counter.amount) + ' 換 ' + G.pctText(d.counter.pct) + '</b></p>' +
        btn('接受還價', 'counter', {}, 'primary wide', d.counter.amount > S.cash) + '</div>';
    }

    html += '<p class="label">你的出價</p><div class="offerform">' +
      '<label>出多少錢（萬台幣）<input type="number" inputmode="decimal" step="5" min="15" data-offer="amt" value="' + f.amt + '"></label>' +
      '<label>要幾 % 股份<input type="number" inputmode="decimal" step="any" min="0.0001" max="45" data-offer="pct" value="' + f.pct + '"></label></div>' +
      '<p class="hint">不必整輪吃下：最少出 15 萬，出多少錢就照同樣估值拿多少股份。</p>' +
      '<div class="chips">' + (G.rivalBar(c) > d.val ? [[Math.ceil(G.rivalBar(c) / d.val * 102), '贏過對手']] : []).concat([[100, '照開價'], [90, '殺到 9 折'], [80, '8 折'], [70, '7 折']]).map(function (o) {
        return btn(o[1], 'discount', { v: o[0] }, 'chip');
      }).join('') + '</div>' +
      '<p class="hint" id="offerPreview">' + preview(c, f) + '</p>';

    var partners = [['', '自己投']].concat(S.rivals.map(function (r) {
      return [r.id, esc(r.name) + '<small>' + UI.relationWord(r)[0] + '</small>'];
    }));
    html += '<label class="check"><input type="checkbox" data-act="promise"' + (f.promise ? ' checked' : '') + '>' +
      '<span><b>承諾親自輔導</b><small>花 ⚡3，對方比較願意讓價，公司也會做得好一點。</small></span></label>' +
      '<p class="label">要找誰合投？</p>' + chips('partner', partners, f.partner);
    if (f.partner) {
      html += '<label class="check"><input type="checkbox" data-act="dc"' + (f.dc ? ' checked' : '') + '>' +
        '<span><b>談好後截胡</b> ' + tag('灰色', 'grey') + '<small>讓對方幫忙談條件，最後你一個人吃下。會結仇、傷名聲，嫌疑值 +5。</small></span></label>' +
        '<p class="hint">對方沒興趣的話，不會扣你的錢。</p>';
    }
    html += btn('🦈 出價', 'offer', {}, 'primary wide') + btn('我退出（I\'m out）', 'pass', {}, 'ghost wide') +
      btn(d.brokered ? '已經幫忙問過投資人了' : G.brokerWait() ? '🤝 幫忙仲介（' + G.brokerWait() + ' 天後）' : '🤝 不投，幫他介紹投資人（⚡2）', 'broker', {}, 'ghost wide', !!d.brokered || !!G.brokerWait()) +
      '<p class="hint">成交可收仲介費 ' + G.twd(G.brokerFee(c)) + '（2%），成功機率約 ' + Math.round(G.brokerOdds() * 100) + '%，人脈越廣越高。成交一件後要隔兩個月；成交後你就不能投這一輪。</p>' +
      '<p class="hint">' + (c.late ? '這是 ' + G.STAGES[c.stage] + '，金額比種子輪大很多，可以只投一小部分。累計投到開價的 12%（' + money(Math.round(d.askAmount * 0.12)) + '）或持股 4%，可進' + T('董事會') + '。' : '單筆投滿 ' + money(100000) + ' 或持股 10% 可進' + T('董事會') + '。') + '</p>';
    return section('💵 談判', html, 'investbox');
  }

  // 營運近況：公司回報的數字與紀錄
  function opsSection(c) {
    var ops = c.ops || [], alive = c.status === 'alive';
    var html = '';
    if (alive) {
      var m = G.opMetrics(c), n = ops.length;
      var last = n ? ops[n - 1][1] : 0;
      var chg = function (back) {
        if (n <= back) return '—';
        var v = Math.round((last / ops[n - 1 - back][1] - 1) * 1000) / 10;
        if (v === 0) v = 0;
        return '<span class="' + (v > 0.5 ? 'up' : v < -0.5 ? 'down' : 'flat') + '">' + (v > 0 ? '+' : '') + v.toFixed(1) + '%</span>';
      };
      html += '<div class="grid2">' + kv('月營收', money(m.rev)) + kv('付費客戶', m.customers + ' 家') + kv('較上月', chg(1)) + kv('近三個月', chg(3)) +
        kv('團隊人數', m.staff + ' 人') + kv('帳上現金', money(m.cash)) + kv('<span class="term" role="button" tabindex="0" data-act="term" data-term="燒錢速度">每月淨支出</span>', money(m.burn)) + kv(T('跑道'), m.runway.toFixed(1) + ' 個月') + '</div>';
    }
    var worth = ops.filter(function (r) { return r[4] > 0; });
    if (worth.length > 1) {
      var top = Math.max.apply(null, worth.map(function (r) { return r[4]; }));
      var step = 600 / worth.length;
      html += '<p class="label">公司市值走勢（投資後）</p><svg class="chart" viewBox="0 0 600 120" role="img" aria-label="公司市值走勢">' +
        worth.map(function (r, i) {
          var h = Math.max(2, r[4] / top * 100);
          return '<rect class="bar" x="' + (i * step + step * 0.15).toFixed(1) + '" y="' + (110 - h).toFixed(1) + '" width="' + (step * 0.7).toFixed(1) + '" height="' + h.toFixed(1) + '"/>';
        }).join('') + '</svg><p class="hint">最新 ' + money(worth[worth.length - 1][4]) + '，最高 ' + money(top) + '。市值每月 1 日依營運與市場重估，募資時才有正式定價。</p>';
    }
    if (ops.length > 1) {
      var max = Math.max.apply(null, ops.map(function (r) { return r[1]; })) || 1;
      var w = 600 / ops.length;
      html += '<p class="label">月營收走勢（投資後）</p><svg class="chart" viewBox="0 0 600 120" role="img" aria-label="月營收走勢">' +
        ops.map(function (r, i) {
          var h = Math.max(2, r[1] / max * 100);
          return '<rect class="bar" x="' + (i * w + w * 0.15).toFixed(1) + '" y="' + (110 - h).toFixed(1) + '" width="' + (w * 0.7).toFixed(1) + '" height="' + h.toFixed(1) + '"/>';
        }).join('') + '</svg><p class="hint">最高一個月 ' + money(max) + '。數字由公司自行回報。</p>';
      html += '<table class="opstable"><thead><tr><th>月份</th><th>月營收</th><th>公司市值</th><th>人數</th></tr></thead><tbody>' +
        ops.slice(-6).reverse().map(function (r) {
          var d = G.date(r[0]);
          return '<tr><td>' + d.y + '/' + d.m + '/' + d.d + '</td><td>' + money(r[1]) + '</td><td>' + (r[4] > 0 ? money(r[4]) : '—') + '</td><td>' + r[3] + '</td></tr>';
        }).join('') + '</tbody></table>';
    } else {
      html += '<p class="hint">下個月起會收到創辦人月報，累積營收走勢。</p>';
    }
    var note = function (u) { return '<li><span>' + esc(u.t) + ' · ' + esc(G.dateText(u.d)) + '</span>' + T(u.x) + '</li>'; };
    var ups = c.updates || [];
    if (ups.length) html += '<ul class="notes">' + ups.slice(0, 2).map(note).join('') + '</ul>';
    if (ups.length > 2) html += '<details class="more-list"><summary>看更早的 ' + (ups.length - 2) + ' 則</summary><ul class="notes">' + ups.slice(2).map(note).join('') + '</ul></details>';
    return section('📊 營運近況', html, '', 'sec-ops');
  }

  // 成長地圖：種子輪到上市，目前走到哪
  function roadmap(c) {
    var steps = G.STAGES.concat('上市'), at = c.status === 'ipo' ? steps.length - 1 : c.stage;
    return '<ol class="roadmap">' + steps.map(function (n, i) {
      return '<li class="' + (i < at ? 'done' : i === at ? 'now' : '') + '">' + n + '</li>';
    }).join('') + '</ol>' +
      (c.status === 'alive' ? '<p class="hint">' + (c.mine ? '目前是' : '這次募的是') + '<b>' + G.STAGES[c.stage] + '</b>：' + G.STAGE_DESC[c.stage] + '</p>' : '');
  }

  // 併購：多家出價，可以加價、讓他們競爭
  // 被併購後一年的業績：決定尾款拿多少
  function earnoutSection(c) {
    var e = c.earnout, S = G.S, t = G.earnoutTarget();
    if (e.idx == null) return section('📈 併購後的業績', '<p>' + esc(e.buyer) + '正在整合公司，下個月起會每月更新業績。結算日 <b>' + esc(G.dateText(e.due)) + '</b>。</p>', 'nextbox', 'sec-eo');
    var ratio = G.earnoutRatio(e), pct = Math.round(e.idx * 100), left = Math.max(0, e.due - S.day);
    var cls = ratio >= 1 ? 'up' : ratio > 0 ? '' : 'danger';
    var hist = (e.hist || []).map(function (v) { return Math.round(v * 100); });
    var bar = '<div class="meter"><span>目前業績 ' + pct + '%　（達到 ' + Math.round(t * 100) + '% 拿全額，低於 90% 拿不到）</span><i><u style="width:' + Math.min(100, Math.round(e.idx / 1.3 * 100)) + '%;background:' + (ratio >= 1 ? 'var(--up, #2fb36f)' : ratio > 0 ? 'var(--gold, #e0a526)' : 'var(--down, #e5484d)') + '"></u></i></div>';
    return section('📈 併購後的業績', bar +
      '<div class="grid2 facts">' + kv('待收尾款', money(e.amount)) + kv('照目前業績可拿', '<span class="' + cls + '">' + money(Math.round(e.amount * ratio)) + '</span>') +
      kv('結算日', esc(G.dateText(e.due))) + kv('還有', left + ' 天') + '</div>' +
      (hist.length > 1 ? '<p class="hint">每月業績（併購時 = 100%）：' + hist.join(' → ') + '</p>' : '') +
      '<p class="hint">剛成交時業績算 100%，目前照比例大約只能拿五成；之後每月看公司表現，達到 ' + Math.round(t * 100) + '% 才拿全額。併購後公司由' + esc(e.buyer) + '經營，你不能干預，只能等結算。</p>', 'nextbox', 'sec-eo');
  }

  function maSection(c) {
    var m = c.ma;
    if (!m) return '';
    if (!m.offers) return section('🏢 併購牽線中', '<p>正在接洽買家，<b>' + esc(G.dateText(m.ready)) + '</b> 前後知道有誰出價。</p><p class="hint">按快轉等消息就好。</p>', 'nextbox', 'sec-ma');
    var mark = G.markVal(c);
    var list = m.offers.map(function (o) {
      var mine = G.payout(c, o.price), vs = Math.round((o.price / Math.max(1, mark) - 1) * 100);
      return '<div class="counter"><p><b>' + esc(o.name) + '</b>　' + tag(o.type) + '</p>' +
        '<p>整家公司出價 <b>' + money(o.price) + '</b><small>（比估計市值' + (vs >= 0 ? '高 ' + vs : '低 ' + -vs) + '%）</small></p>' +
        '<p>你大約拿到 <b>' + money(mine) + '</b><small>（投入 ' + money(c.mine.invested) + '）</small></p>' +
        '<p class="hint">' + (function (up) { return up < 1 ? '付款：先付 ' + Math.round(up * 100) + '%，其餘 ' + Math.round((1 - up) * 100) + '% 一年後看公司表現，可能打折。' + (c.own ? '你要留任一年。' : '') : '付款：一次付清現金。'; })(c.own ? Math.min(o.up, 0.7) : o.up) + o.note + '</p>' +
        '<div class="row">' + btn(o.firm ? '最後價格' : '要求加價<small>⚡1</small>', 'maPush', { o: o.id }, 'small', !!o.firm) +
        btn('接受這一家', 'maAccept', { o: o.id }, 'small') + '</div></div>';
    }).join('');
    // 賣價不夠高時，你拿回的是本金（優先清算權），出價高低對你沒差：講清楚
    if (m.offers.every(function (o) { return G.payout(c, o.price) <= c.mine.invested; })) {
      list = '<p class="hint">你持股 ' + (c.mine.shares * 100).toFixed(1) + '%。這些出價還沒高到讓持股的價值超過本金，投資人有優先權先拿回本金（賣太低時按比例分），所以加價對你的金額影響不大。</p>' + list;
    }
    var foot = '<div class="row">' +(m.offers.length > 1 ? btn(m.final ? '已收過最後出價' : '請各家出最後價格<small>⚡2</small>', 'maFinal', {}, 'small', m.final) : '') +
      btn('全部婉拒', 'maReject', {}, 'small') + '</div>' +
      '<p class="hint">' + esc(G.dateText(m.expires)) + ' 前有效。要求加價可能成功，也可能把對方嚇走；買家越多，你越有籌碼。</p>';
    return section('🏢 併購出價（' + m.offers.length + ' 家）', list + foot, 'nextbox', 'sec-ma');
  }

  var HOW = { buy: '收購整合', sub: '子公司', license: '合作授權', team: '挖角團隊', build: '自行研發' };
  // 產品：賣什麼、缺什麼、補強進度
  function productSection(c) {
    var p = G.productOf(c);
    if (!p) return '';
    var mineHere = c.mine && c.mine.shares > 0 && c.status === 'alive';
    var parts = G.partsOf(c);
    var rows = parts.map(function (x) {
      var dev = c.dev && c.dev[x.cap] && !x.done ? '（開發進度 ' + Math.round(c.dev[x.cap] * 100) + '%）' : '';
      return '<li class="' + (x.done ? 'clue-good' : '') + '"><span>' + (x.done ? '✅ 已補上' : '⚠️ 缺口') + ' · ' + esc(G.capName(x.cap)) + (x.done ? '（' + HOW[x.how] + (x.name && x.name !== '自行研發' ? '：' + esc(x.name) : '') + '）' : dev) + '</span>' + esc(x.why) + '</li>';
    }).join('');
    var makes = p.makes.map(function (k) { return esc(G.capName(k)); }).join('、');
    var html = '<p><b>' + esc(p.name) + '</b></p><p>' + esc(p.use) + '</p><p class="label">產品要做好，還需要</p><ul class="notes">' + rows + '</ul>' +
      '<p class="hint">這家公司的技術可以提供給別人的能力：' + makes + '。' + (c.parent && UI.company(c.parent) ? '已併入「' + esc(UI.company(c.parent).name) + '」旗下。' : mineHere ? '' : '同業可能會想買下或合作。') + '</p>';
    var m = c.merge;
    if (m && mineHere) {
      html += '<div class="offer"><p><b>🔗 進行中：' + HOW[m.kind] + (m.tname ? '「' + esc(m.tname) + '」' : '') + '</b>（' + esc(G.capName(m.cap)) + '）</p>' +
        '<p>整合第 ' + m.mo + ' / ' + m.months + ' 個月，目前預估成功率約 <b>' + Math.round(G.mergeOdds(c) * 100) + '%</b>。' + (m.trouble ? '已出現 ' + m.trouble + ' 個狀況。' : '') + '</p>' +
        btn('親自協助整合<small>' + (m.helpDay != null && G.S.day - m.helpDay < 30 ? (30 - (G.S.day - m.helpDay)) + ' 天後' : '⚡3，成功率 +5%') + '</small>', 'mergeHelp', {}, 'small', m.helpDay != null && G.S.day - m.helpDay < 30) + '</div>';
    } else if (mineHere && !c.own && G.gapsOf(c).length) {
      html += '<p class="hint">' + esc(c.founder) + '有想補的缺口時，會約你討論，到「動態」頁決定要不要做、怎麼做。' + (c.moveDay != null && G.S.day - c.moveDay < 120 ? '上次討論在 ' + esc(G.dateText(c.moveDay)) + '。' : '') + '</p>';
    } else if (mineHere && c.own && G.gapsOf(c).length && !m) {
      html += '<div class="row">' + btn('🧩 盤點缺口、找對象<small>⚡1</small>', 'ownMove', {}, 'small') + '</div>';
    }
    var gp = G.genPending(c), gen = G.genOf(c);
    if (mineHere && !c.merge && !G.gapsOf(c).length) {
      html += '<p class="hint">' + (gp != null ? '這一代產品已經完整。公司大約 ' + gp + ' 天後會開始規劃下一代產品，到時會出現兩個新的缺口。下一代比較難，進度慢、費用高，不用急。' : gen >= G.GEN_MAX ? '這已經是公司規劃中的最新一代產品了。' : '') + '</p>';
    } else if (gen > 1 && mineHere) {
      html += '<p class="hint">這是第 ' + gen + ' 代產品，比上一代難：自行研發進度只有約六成、整合期較長、費用高約兩成半。</p>';
    }
    var subs = G.filledOf(c).filter(function (x) { return x.how === 'buy' || x.how === 'sub'; });
    if (subs.length) html += '<p class="hint">旗下併入或持有的公司：' + subs.map(function (x) { return esc(x.name); }).join('、') + '。</p>';
    return section('📦 ' + T('產品'), html, '', 'sec-prod');
  }

  // 自己創辦的公司：每週投入
  function ownSection(c) {
    var S = G.S, e = G.effortOf(c), done = G.productDone(c);
    var bar = function (label, v, cls) { return '<div class="meter ' + cls + '"><span>' + label + ' ' + Math.round(v * 100) + '%</span><i><u style="width:' + Math.round(v * 100) + '%"></u></i></div>'; };
    var acts = Object.keys(G.OWN_ACTS).map(function (k) {
      var a = G.OWN_ACTS[k], w = G.ownWait(c, k), off = !!w || (k === 'build' && !G.gapsOf(c).length);
      return btn(a.icon + ' ' + a.name + '<small>' + (w ? w + ' 天後' : off ? (G.genPending(c) != null ? '下一代規劃 ' + G.genPending(c) + ' 天後' : '缺口都補齊了') :'⚡' + a.energy + '・' + money(a.cost)) + '</small>', 'ownAct', { k: k }, 'action', off);
    }).join('');
    var html = '<div class="meters">' + bar('產品完整度', done, 'rep') + bar('這個月的投入', e, 'net') + '</div>' +
      '<p>你是這家公司的創辦人兼執行長，持股 <b>' + (c.mine.shares * 100).toFixed(1) + '%</b>。每週有 ⚡4 留給公司；在這裡額外花精力，才能讓產品做出來、業務長起來。</p>' +
      '<div class="actions">' + acts + (c.ma ? btn('🏢 出售公司<small>洽談中</small>', 'jumpMa', {}, 'action') : help(c, 'findBuyer', '🏢 出售公司', '找買家出價')) + '</div>' +
      '<p class="hint">公司體質看「產品完整度」和「最近 30 天的投入」：放著不管，公司會慢慢萎縮。產品缺口補齊後，業務才有底氣。同一個動作連續做，效果會遞減，下個月恢復。</p>';
    return section('🚀 我的公司', html, 'nextbox', 'sec-own');
  }

  // 創辦人指定要什麼、怎麼幫才算數
  function needSection(c) {
    if (!G.NEEDS) return '';
    var n = G.needOf(c), d = n.def;
    if (n.done != null) {
      return section(c.own ? '🙋 公司缺的人與資源' : '🙋 創辦人需要的忙', '<p>✅ 已解決：<b>' + d.pos + '</b>（' + esc(n.found) + '）</p><p class="hint">下一個需求大約 ' + n.next + ' 天後提出。</p>', '', 'sec-need');
    }
    var html = c.own ? '<p>公司現在缺：<b>' + d.pos + '</b></p><p class="hint">你是執行長，這件事要靠你自己出面：用人脈、委託外面的公司，或自己去找。</p>' : '<p>指定要：<b>' + d.pos + '</b></p><p>「' + d.ask + '」</p>';
    var helpBtn = function (key, label) {
      var wait = G.helpWait(c, key);
      return btn(label + '<small>' + (wait ? wait + ' 天後' : actCost(key)) + '</small>', 'help', { k: key }, 'action', !!wait);
    };
    var routes = G.NEED_ROUTES[d.kind], note = '', list = '';
    if (d.kind === 'customer') { list = helpBtn('customer', '🛒 幫他找客戶'); note = '簽到新客戶就算解決。有' + G.ROLES.customer.name + '人脈成功率大增。'; }
    else if (d.kind === 'media') { list = helpBtn('promote', '📣 幫他宣傳'); note = '做一次宣傳就算解決。有' + G.ROLES.media.name + '人脈效果加倍。'; }
    else if (d.kind === 'investor') {
      list = helpBtn('roadshow', '🎯 幫他引介投資人') + btn('💰 自己追加投資<small>看下方金額</small>', 'jump', { to: 'sec-money' }, 'action');
      note = '兩種做一種就算解決。';
    } else {
      var who = G.ROLES[d.role].name, p = G.readyContact(d.role);
      list = Object.keys(routes).map(function (k) {
        var r = routes[k], label = k === 'contact' ? (p ? '🤝 請' + esc(p.name) + '幫忙' : '🤝 請人脈幫忙') : (k === 'agency' ? '🏢 找' : '🗣️ ') + r.name;
        var sub = k === 'contact' && !p ? '沒有可拜託的' + who : n.wait ? n.wait + ' 天後' :
          '⚡' + r.energy + (r.fee ? '・' + G.twd(r.fee) + (r.onWin ? '（找到才付）' : '') : '') + '・成功約 ' + Math.round(G.needOdds(c, k) * 100) + '%';
        return btn(label + '<small>' + sub + '</small>', 'need', { r: k }, 'action', !!n.wait || (k === 'contact' && !p));
      }).join('');
      if (d.kind === 'hire') list += btn('🎣 挖角一位' + d.pos + '<small>' + (G.helpWait(c, 'poach') ? G.helpWait(c, 'poach') + ' 天後' : '⚡3') + '</small>', 'poachMenu', {}, 'action', !!G.helpWait(c, 'poach'));
      note = '這些按鈕找的就是「' + d.pos + '」，成功就解決。' + (p ? '' : '想走人脈這條路，要先認識' + who + '。');
      if (!p) list += btn('🤝 去認識' + who + '<small>約飯 ⚡2</small>', 'network', {}, 'action');
    }
    return section(c.own ? '🙋 公司缺的人與資源' : '🙋 創辦人需要的忙', html + '<div class="actions">' + list + '</div><p class="hint">' + note + '</p>', 'nextbox', 'sec-need');
  }

  var ACT_NAME = { roadshow: '🎯 協助募資', costCut: '✂️ 控管支出', expand: '📈 擴編團隊', recruit: '🧑‍🔧 協助招募', advise: '💡 給建議', intro: '🤝 介紹人脈', customer: '🛒 找客戶', promote: '📣 宣傳' };
  function actCost(k) {
    if (k === 'advise') return '⚡2';
    if (k === 'intro') return '⚡3';
    var h = G.HELPS[k] || {};
    return '⚡' + h.energy + (k === 'promote' ? '・' + money(50000 / G.FX) : '');
  }
  function nextSection(c) {
    var n = G.nextStep(c);
    var buttons = c.own ? '' : n.acts.map(function (k) {
      var name = k === 'advise' || k === 'intro' ? k : 'help';
      return btn(ACT_NAME[k] + '<small>' + actCost(k) + '</small>', name, name === 'help' ? { k: k } : {}, 'small');
    }).join('');
    var tip = c.own ? '' : buttons ? '<p class="label">現在可以做</p><div class="row">' + buttons + '</div>' :
      '<p class="hint">暫時沒有要你做的事，按快轉等消息就好。</p>';
    if (n.runLow && !G.followTerms(c).wait) tip += '<p class="hint">現金偏少，也可以到下面的「追加投資」幫公司補錢。</p>';
    return section('🧭 下一步：' + n.next, '<p class="verdict"><i class="dot ' + n.light + '"></i>' + n.verdict + '</p>' +
      '<ul class="lights">' + n.lines.map(function (l) {
        return '<li><i class="dot ' + l.light + '"></i><b>' + l.label + '</b><span>' + l.text + '</span></li>';
      }).join('') + '</ul>' + tip + '<details class="more-list"><summary>什麼時候能把錢拿回來</summary><p>' + n.timing + '</p>' +
      n.exits.map(function (t) { return '<p class="hint">' + t + '</p>'; }).join('') + '</details>', 'nextbox', 'sec-next');
  }

  // 執行長：帶領方式與目前方向
  function leaderSection(c) {
    var style = G.STYLES[G.founderStyle(c)], cur = G.strategyOf(c), brief = G.founderBrief(c);
    var html = '<p><b>' + esc(c.founder) + '</b>　' + tag(style.name) + '</p><p>' + style.how + '</p>' +
      (c.mine.met != null && G.S.day - c.mine.met < 90
        ? '<p class="label">接下來的計畫</p><p>' + brief.plan + '</p><p class="hint">最擔心：' + brief.worry + '</p>'
        : '<p class="hint">還不清楚創辦人接下來的打算。到「投後幫忙」約創辦人開會，就會知道他的計畫和擔心的事。</p>');
    if (cur) html += '<p>目前方向：<b>' + G.STRATEGY[cur.key].name + '</b>（到 ' + esc(G.dateText(cur.until)) + '）</p>';
    else {
      html += '<p class="label">建議經營方向（⚡2，每兩個月一次）</p><div class="row">' + Object.keys(G.STRATEGY).map(function (k) {
        return btn(G.STRATEGY[k].name, 'strategy', { k: k }, 'small');
      }).join('') + '</div><p class="hint">' + Object.keys(G.STRATEGY).map(function (k) { return G.STRATEGY[k].name + '：' + G.STRATEGY[k].desc; }).join('；') + '。' +
        (c.mine.board ? '你有董事席次，創辦人會照辦。' : '沒有董事席次，創辦人不一定聽。') + '</p>';
    }
    return section('🧑‍💼 執行長', html);
  }

  function followSection(c) {
    var t = G.followTerms(c);
    var html = '';
    if (t.wait) html += '<p class="hint">你在 ' + esc(G.dateText(c.mine.added)) + ' 才投錢給這家公司，同一輪不再收錢。<b>' + esc(G.dateText(G.S.day + t.wait)) + '</b> 起（還有 ' + t.wait + ' 天）可以談追加。現在不用做任何事。</p>';
    else if (t.refuse) html += '<p class="hint">' + esc(t.refuse) + '</p>';
    else {
      var top = Math.min(t.max, G.S.cash);
      html += '<p>這次的認購估值：<b>' + money(t.price) + '</b>' + (t.factor > 1.01 ? '（比上一輪高 ' + Math.round((t.factor - 1) * 100) + '%）' : t.factor < 0.99 ? '（比上一輪低 ' + Math.round((1 - t.factor) * 100) + '%）' : '（與上一輪相同）') + '</p>' +
        '<p class="hint">' + (top >= t.min ? '你現在最多投得起 ' + money(top) + '（最少 ' + money(t.min) + '）。' : '現金不到最低金額 ' + money(t.min) + '。') + '公司不缺錢時，不會用比上一輪低的價格收錢；現金不足 6 個月的公司打 85 折。</p>' +
        '<div class="trade">' + [100000, 500000, 1000000, 3000000].map(function (v) {
          var a = v / G.FX;
          return btn('追加 ' + (v / 10000) + ' 萬', 'followOn', { amt: a }, 'small', a < t.min || a > t.max || a > G.S.cash);
        }).join('') + '</div>';
    }
    return section('💰 追加投資', html, '', 'sec-money');
  }

  function afterSection(c) {
    var S = G.S, m = c.mine;
    var act = function (label, sub, name, cls, off) {
      return btn(label + '<small>' + sub + '</small>', name, {}, 'action ' + (cls || ''), off);
    };
    var html = '<div class="actions">' +
      act('☕ 約創辦人開會', m.met != null && S.day - m.met < 30 ? (30 - (S.day - m.met)) + ' 天後' : '⚡1 · 了解近況', 'meet', '', m.met != null && S.day - m.met < 30) +
      act('💡 給建議', S.day - m.advised < G.ADVISE_WAIT ? (G.ADVISE_WAIT - (S.day - m.advised)) + ' 天後' : '⚡2', 'advise', '', S.day - m.advised < G.ADVISE_WAIT) +
      act('🤝 介紹人脈', S.day - m.intro < G.INTRO_WAIT ? (G.INTRO_WAIT - (S.day - m.intro)) + ' 天後' : '⚡3', 'intro', '', S.day - m.intro < G.INTRO_WAIT) +
      help(c, 'customer', '🛒 幫忙找客戶', G.readyContact('customer') ? '有採購人脈，勝算高' : '拜訪企業') +
      help(c, 'promote', '📣 幫忙宣傳', (G.readyContact('media') ? '有記者人脈・' : '') + money(50000 / G.FX)) +
      act('🎣 挖角人才', G.helpWait(c, 'poach') ? G.helpWait(c, 'poach') + ' 天後' : '⚡3 · 把高手請過來', 'poachMenu', '', !!G.helpWait(c, 'poach')) +
      help(c, 'recruit', '🧑‍🔧 協助招募', '招一般員工') + help(c, 'expand', '📈 擴編團隊', '加快成長、多燒錢') + help(c, 'roadshow', '🎯 協助募資', '找下一輪投資人') +
      help(c, 'costCut', '✂️ 控管支出', '延長跑道') + (c.ma ? act('🏢 併購牽線', '洽談中', 'jumpMa') : help(c, 'findBuyer', '🏢 併購牽線', '找買家出價')) +
      act('🔁 更換執行長', !m.board ? '需要董事席次' : G.replaceWait(c) ? G.replaceWait(c) + ' 天後' : '⚡4 · 挑接班人', 'replaceFounder', '', !m.board || !!G.replaceWait(c)) +
      act('✨ 美化數字 ' + tag('灰色', 'grey'), c.dressUntil > S.day ? '已經夠漂亮了' : '嫌疑值 +16', 'windowDress', 'grey', c.dressUntil > S.day) +
      '</div>' +
      '<p class="hint">要讓公司成長：找客戶、宣傳、給建議、介紹人脈都會直接增加業務量；招募、挖角、擴編讓團隊變強。短期內同一家幫越多次，效果越打折，下個月恢復。認識的人越多（頂端的「🤝 人脈」），做起來越有力。</p>';
    return section('🛠️ 投後幫忙', html, '', 'sec-help');
  }

  function help(c, key, label, what) {
    var h = G.HELPS[key], wait = G.helpWait(c, key), need = h.board && !c.mine.board;
    return btn(label + '<small>' + (need ? '需要董事席次' : wait ? wait + ' 天後' : '⚡' + h.energy + ' · ' + what) + '</small>', 'help', { k: key }, 'action', need || !!wait);
  }

  function rivalSection(c, f) {
    var S = G.S;
    var list = S.rivals.map(function (r) { return [r.id, esc(r.name) + '<small>' + UI.relationWord(r)[0] + '</small>']; });
    var act = function (label, sub, name, cls) { return btn(label + '<small>' + sub + '</small>', name, {}, 'action ' + (cls || '')); };
    var html = '<p class="hint">先選一位對手，再按下面的行動：換情報、放假消息、抬價。每個人的擅長在「對手」分頁。</p>' + chips('rival', list, f.rival) + '<div class="actions">' +
      act('🗣️ 換情報', '⚡1 · 真假不保證', 'trade') +
      (c.deal ? act('📣 放假消息 ' + tag('灰色', 'grey'), '⚡2 · 嚇退對方', 'rumor', 'grey') +
        act('🎈 抬價 ' + tag('灰色', 'grey'), '⚡2 · 讓對方買貴', 'pump', 'grey') : '') +
      '</div>';
    return section('⚔️ 找對手', html);
  }

  function sellSection(c) {
    var list = btn('🏪 賣給市場', 'sell', { to: 'market' }, 'small', !!G.sellBlock(c, 'market')) + G.S.rivals.map(function (r) {
      return btn('賣給 ' + esc(r.name), 'sell', { to: r.id }, 'small', !!G.sellBlock(c, r.id));
    }).join('');
    var block = G.sellBlock(c, 'market') || G.S.rivals.map(function (r) { return G.sellBlock(c, r.id); }).filter(Boolean)[0] || '';
    return section('📤 ' + T('轉讓持股'), '<div class="row">' + list + '</div>' + (block ? '<p class="hint">' + esc(block) + '</p>' : '') + '<p class="hint">按下去會先顯示價格，確認後才賣。整筆一次賣掉。</p>');
  }

  // ---------- 行動 ----------
  var acts = UI.acts;
  var cid = function () { return UI.form.cid; };
  function terms() {
    return { partner: UI.form.partner || '', doubleCross: UI.form.dc, promise: UI.form.promise };
  }
  // 打字時只更新試算，不重畫整個面板（不然游標會跑掉）
  document.addEventListener('input', function (e) {
    var key = e.target && e.target.dataset ? e.target.dataset.offer : null;
    if (!key || !UI.form) return;
    if (Number(e.target.value) < 0) e.target.value = 0;          // 不收負數
    UI.form[key] = e.target.value;
    var c = UI.company(UI.form.cid), el = UI.$('offerPreview');
    if (key === 'amt' && c && c.deal && Number(e.target.value) > 0) {            // 改金額時，股份跟著照同樣的估值倍數調整
      UI.form.pct = Math.floor(toAmount(e.target.value) / (c.deal.val * (UI.form.ratio || 1)) * 1000000) / 10000;
      var pe = document.querySelector('[data-offer="pct"]');
      if (pe) pe.value = UI.form.pct;
    } else if (key === 'pct' && c && c.deal && Number(UI.form.pct) > 0 && Number(UI.form.amt) > 0) {
      UI.form.ratio = toAmount(UI.form.amt) / (Number(UI.form.pct) / 100) / c.deal.val;     // 手動改股份：記住你想要的估值倍數
    }
    if (c && c.deal && el) el.innerHTML = preview(c, UI.form);
  });
  acts.discount = function (el) {
    var c = UI.company(cid());
    if (!c || !c.deal) return;
    var ratio = Number(el.dataset.v) / 100;
    if (!(Number(UI.form.amt) > 0)) return UI.toast('請先填入出價金額。', false);
    var pct = toAmount(UI.form.amt) / (c.deal.val * ratio) * 100;
    UI.form.ratio = ratio;
    UI.form.pct = Math.ceil(pct * 10000 - 1e-6) / 10000;
    if (ratio >= 1) UI.form.pct = Math.floor(pct * 10000) / 10000;      // 照開價以上：不要因進位讓估值變低
    UI.refreshSheet();
  };
  acts.promise = function (el) { UI.form.promise = !!el.checked; };
  acts.offer = function () {
    var f = UI.form, c = UI.company(f.cid);
    if (!c || !c.deal) return;
    if (!(Number(f.amt) > 0 && Number(f.pct) > 0)) return UI.toast('請先填入金額和股份。', false);
    var val = toAmount(f.amt) / f.pct * 100;
    UI.confirm('確認出價？', '<p>你出 <b>' + money(toAmount(f.amt)) + '</b>，換 <b>' + Number(f.pct) + '%</b> 股份。</p>' +
      '<p>等於估值 ' + money(val) + '（開價的 ' + Math.round(val / c.deal.val * 100) + '%）。照開價以上會直接成交，錢會立刻付出。</p>' +
      (val > G.markVal(c) * 1.03 ? '<p class="hint">這比公司目前的估計市值 ' + money(G.markVal(c)) + ' 貴約 ' + Math.round((val / G.markVal(c) - 1) * 100) + '%，投完帳面價值會先少一點。公司長大才賺得回來。</p>' : '') +
      (f.partner ? '<p>合投對象：<b>' + esc(G.rival(f.partner).name) + '</b>' + (f.dc ? '。<br>' + tag('灰色', 'grey') + ' 你打算在簽約時把對方踢掉：會結仇、名聲 -14、嫌疑值 +5。' : '，對方出自己的那一份。') + '</p>' : '') +
      '<p class="hint">買到的股份 ' + G.LOCK_DAYS + ' 天內不能轉讓。</p>', '送出', function () {
      teach(UI.run(function () { return G.offer(f.cid, toAmount(f.amt), f.pct, terms()); }, { popup: '創業者的回應' }));
    });
  };
  acts.counter = function () {
    var c = UI.company(cid()), d = c && c.deal && G.dealTerms(c);
    if (!d || !d.counter) return;
    UI.confirm('接受還價？', '<p>你出 <b>' + money(d.counter.amount) + '</b>，換 <b>' + G.pctText(d.counter.pct) + '</b> 股份，錢會立刻付出。</p>', '接受', function () {
      teach(UI.run(function () { return G.acceptCounter(cid(), terms()); }, { popup: '創業者的回應' }));
    });
  };
  // 第一次投資成功：說明接下來會發生什麼
  function teach(r) {
    if (!r || !r.ok || r.status !== 'accept' || G.S.taughtInvest) return;
    G.S.taughtInvest = true;
    UI.save();
    UI.dialog('投資完成，接下來呢？', '<p>' + T(r.msg) + '</p>' +
      '<p>公司要一輪一輪募資長大：<b>' + G.STAGES.concat('上市').join(' → ') + '</b></p>' +
      '<p>你的錢要等公司<b>出場</b>才拿得回來：上市後賣股票，或被併購直接分現金。倒閉就歸零。</p>' +
      '<p>你能做的是：讓公司在<b>現金用完前長得夠快</b>。「🧭 下一步」的紅黃綠燈會告訴你現在該做什麼。</p>',
      [{ label: '看下一步', cls: 'primary', fn: function () { setTimeout(function () { jumpTo('sec-next'); }, 0); } }]);
  }
  function jumpTo(id) {
    var el = UI.$(id);
    if (el && el.scrollIntoView) el.scrollIntoView({ block: 'start' });
  }
  UI.acts.jump = function (el) { jumpTo(el.dataset.to); };
  acts.partner = function (el) { UI.form.partner = el.dataset.v; if (!el.dataset.v) UI.form.dc = false; UI.refreshSheet(); };
  acts.dc = function (el) { UI.form.dc = !!el.checked; };
  acts.rival = function (el) { UI.form.rival = el.dataset.v; UI.refreshSheet(); };

  acts.investigate = function (el) { UI.run(function () { return G.investigate(cid(), el.dataset.a); }, { okText: '拿到一條新線索，寫進筆記了。' }); };
  acts.strategy = function (el) { UI.run(function () { return G.setStrategy(cid(), el.dataset.k); }, { popup: '經營方向' }); };
  acts.poachMenu = function () {
    var id = cid(), rows = G.poachTargets(id).map(function (t) {
      return '<p>' + btn(esc(t.label), 'poach', { k: t.key }, 'wide secondary') +
        '<small>成功機率約 ' + Math.round(G.poachOdds(id, t.key) * 100) + '%。' + esc(t.note) + '</small></p>';
    }).join('');
    UI.dialog('🎣 挖角人才', '<p>花 ⚡3，挖到人要付簽約金 ' + G.twd(200000) + '。' + (G.readyContact('engineer') ? '你有工程師人脈可以牽線。' : '認識資深工程師會大幅提高成功率。') + '</p>' + rows, [{ label: '先不挖', cls: 'ghost' }]);
  };
  acts.poach = function (el) {
    var id = cid(), key = el.dataset.k, t = G.poachTargets(id).filter(function (x) { return x.key === key; })[0];
    UI.closeDialog();
    if (!t) return;
    UI.confirm('去挖這個人？', '<p>' + esc(t.label) + '</p><p>成功機率約 ' + Math.round(G.poachOdds(id, key) * 100) + '%。花 ⚡3，成功要付 ' + G.twd(200000) + '。' + esc(t.note) + '。</p>', '出手', function () {
      UI.run(function () { return G.poach(id, key); }, { popup: '挖角結果' });
    });
  };
  acts.pickCeo = function (el) {
    var id = cid(), i = Number(el.dataset.i), p = G.successors(id)[i];
    UI.closeDialog();
    if (!p) return;
    UI.confirm('換成 ' + p.name + '？', '<p>' + esc(p.bg) + '（' + G.STYLES[p.style].name + '）。' + p.ref + '。</p><p class="hint">花 ⚡4，名聲小降，團隊要適應一陣子。</p>', '確定更換', function () {
      UI.run(function () { return G.replaceFounder(id, i); }, { popup: '人事異動' });
    });
  };
  acts.broker = function () {
    UI.confirm('幫忙介紹投資人？', '<p>成交的話，這一輪就由別人投，你只收仲介費。</p>', '去問', function () {
      var r = UI.run(function () { return G.brokerDeal(cid()); }, { popup: '結果' });
      if (r && r.closed) UI.closeSheet();
    });
  };
  acts.pass = function () {
    UI.confirm('退出這個案子？', '<p>這個提案會從清單消失，之後不一定還會再來。</p>', '退出', function () {
      var r = UI.run(function () { return G.pass(cid()); });
      if (r && r.ok) UI.closeSheet();
    });
  };
  acts.meet = function () {
    var r = UI.run(function () { return G.meet(cid()); }, { okText: '開完會了。' });
    var c = UI.company(cid());
    if (!r || !r.ok || !c) return;
    var b = G.founderBrief(c);
    UI.dialog('☕ 和' + c.founder + '開會', '<p><b>公司現況</b><br>' + T(r.msg) + '</p>' +
      '<p><b>他怎麼帶公司</b>（' + b.style.name + '）<br>' + b.style.how + '</p>' +
      '<p><b>接下來的計畫</b><br>' + b.plan + '</p>' +
      '<p><b>最擔心的事</b><br>' + b.worry + '</p>' +
      '<p><b>希望你幫忙</b><br>' + b.need + '</p><p class="hint">公司頁上方「🙋 創辦人需要的忙」可以直接處理。</p>' +
      '<p class="hint">不認同他的做法，可以在公司頁的「執行長」建議經營方向，或更換執行長。</p>');
  };
  acts.jumpMa = function () { jumpTo('sec-ma'); };
  acts.mergeHelp = function () { UI.run(function () { return G.mergeHelp(cid()); }, { popup: '協助整合' }); };
  acts.ownMove = function () { UI.run(function () { return G.ownMove(cid()); }, { popup: '策略討論' }); };
  acts.ownAct = function (el) { UI.run(function () { return G.ownAct(cid(), el.dataset.k); }, { popup: G.OWN_ACTS[el.dataset.k].name }); };
  acts.maPush = function (el) { UI.run(function () { return G.maPush(cid(), el.dataset.o); }, { popup: '談判' }); };
  acts.maFinal = function () {
    UI.confirm('請各家出最後價格？', '<p>花 ⚡2。大多數買家會加一點，也有人可能直接退出。之後就不能再要求加價。</p>', '送出', function () {
      UI.run(function () { return G.maFinal(cid()); }, { popup: '最後出價' });
    });
  };
  acts.maAccept = function (el) {
    var c = UI.company(cid()), o = c && c.ma && c.ma.offers && c.ma.offers.filter(function (x) { return x.id === el.dataset.o; })[0];
    if (!o) return;
    UI.confirm('把公司賣給' + esc(o.name) + '？', '<p>整家公司 <b>' + money(o.price) + '</b>，你大約拿到 <b>' + money(G.payout(c, o.price)) + '</b>' + (o.up < 1 ? '（先付 ' + Math.round(o.up * 100) + '%）' : '') + '。</p><p class="hint">成交後就不能再參與這家公司的成長。</p>', '成交', function () {
      UI.run(function () { return G.maAccept(cid(), o.id); }, { popup: '成交' });
    }, 'danger');
  };
  acts.maReject = function () {
    UI.confirm('全部婉拒？', '<p>所有出價都會撤回。一年內再找買家，出價會比較保守。</p>', '婉拒', function () {
      UI.run(function () { return G.maReject(cid()); });
    });
  };
  acts.need = function (el) { UI.run(function () { return G.meetNeed(cid(), el.dataset.r); }, { popup: '結果' }); };
  acts.help = function (el) {
    var key = el.dataset.k;
    var go = function () { UI.run(function () { return G[key === 'customer' ? 'findCustomer' : key](cid()); }, { popup: '結果' }); };
    if (key !== 'findBuyer') return go();
    var c = UI.company(cid()), odds = c && G.buyerOdds ? G.buyerOdds(c) : 0.3;
    var oddsText = odds >= 0.55 ? '有人出價的機會不小' : odds >= 0.3 ? '有一半左右的機會有人出價' : '有人出價的機會偏低';
    UI.confirm(c && c.own ? '出售你的公司？' : '替公司找買家？', '<p>花 ⚡4。大約兩週後知道有幾家出價，你可以比價、要求加價，也可以全部不接受。</p>' +
      '<p class="hint">以目前的狀況，' + oddsText + '（約 ' + Math.round(odds * 100) + '%）。公司業務有在成長、題材正熱時機會比較大；剛談過沒成交，買家會比較保守。</p>' +
      (c && c.own ? '<p class="hint">賣掉自己的公司，買家通常要你留任一年，至少三成尾款要一年後看公司表現才拿得到。</p>' : ''), '去接洽', go);
  };
  acts.followOn = function (el) {
    var amount = Number(el.dataset.amt), c = UI.company(cid());
    if (!c) return;
    UI.confirm('追加投資？', '<p>投入 <b>' + money(amount) + '</b> 到 ' + esc(c.name) + '。</p>', '確認追加', function () {
      UI.run(function () { return G.followOn(cid(), amount); });
    });
  };
  acts.advise = function () { UI.run(function () { return G.advise(cid()); }); };
  acts.intro = function () { UI.run(function () { return G.intro(cid()); }); };
  acts.replaceFounder = function () {
    var id = cid(), c = UI.company(id);
    if (!c) return;
    var rows = G.successors(id).map(function (p, i) {
      var st = G.STYLES[p.style];
      return '<p>' + UI.btn(esc(p.name) + '（' + st.name + '）', 'pickCeo', { i: i }, 'wide secondary') +
        '<small>' + esc(p.bg) + '。' + st.how + p.ref + '。</small></p>';
    }).join('');
    UI.save();
    UI.dialog('🔁 更換執行長', '<p>現任：<b>' + esc(c.founder) + '</b>。花 ⚡4，名聲小降，團隊要適應一陣子。半年後可以再換。</p>' +
      '<p class="hint">推薦信和評價只是參考，實際能力上任後才知道。</p>' + rows, [{ label: '先不換', cls: 'ghost' }]);
  };
  acts.windowDress = function () {
    UI.confirm('美化數字？', '<p>幫公司把數字「呈現得更樂觀」，下一輪比較好募，但這是' + tag('灰色手段', 'grey') +
      '，' + T('嫌疑值') + '會明顯上升，可能被調查罰款。</p>', '做了', function () {
      UI.run(function () { return G.windowDress(cid()); });
    }, 'danger');
  };
  acts.trade = function () {
    var rid = UI.form.rival;
    UI.run(function () { return G.tradeInfo(rid, cid()); }, { popup: '情報交換' });
  };
  function grey(title, text, fn) {
    var rid = UI.form.rival, r = G.rival(rid), c = UI.company(cid());
    if (!r || !c) return;
    UI.confirm(title, '<p>對象：<b>' + esc(r.name) + '</b>，案子：<b>' + esc(c.name) + '</b></p><p>' + text + '</p>', '就這麼做', function () {
      UI.run(function () { return fn(rid, c.id); }, { popup: title.replace('？', '') });
    }, 'danger');
  }
  acts.rumor = function () {
    grey('放假消息？', '花 ⚡2，嫌疑值 +7。被識破會結仇、傷名聲。', G.spreadRumor);
  };
  acts.pump = function () {
    grey('抬價？', '花 ⚡2，嫌疑值 +4。成功的話對方會用高價搶，但這輪對你也會變貴一成。', G.pumpDeal);
  };
  acts.sell = function (el) {
    var to = el.dataset.to, c = UI.company(cid());
    if (!c) return;
    var price = G.stakePrice(c.id, to);
    if (!price) return UI.toast('這筆持股現在賣不掉。', false);
    var r = to !== 'market' && G.rival(to);
    UI.save();
    UI.confirm('確認出售持股？', '<p><b>' + esc(c.name) + '</b> 的全部持股賣給' + (r ? esc(r.name) : '市場（透過仲介）') + '</p>' +
      '<div class="grid2">' + kv('成交價', money(price)) + kv('帳面價值', money(G.stakeValue(c))) + kv('你的投入', money(c.mine.invested)) + '</div>' +
      '<p class="hint">成交價是帳面價值的 ' + Math.round(price / Math.max(1, G.stakeValue(c)) * 100) + '%。' +
      (r ? '對手出多少，看他對這家公司的看法和你們的關係。' : '未上市股份沒有公開市場，買方一定要求折價；投資未滿一年折得更多，公司營收成長、市場資金寬鬆時折得少。等公司上市或被併購，就能按完整價格拿回。') + '</p>' +
      '<p class="hint">賣掉就拿不回來了。' + (r ? '對方也可能拒絕。' : '') + '</p>', '賣出', function () {
      UI.run(function () { return G.sellStake(c.id, to); });
    }, 'danger');
  };
})(window.G);
