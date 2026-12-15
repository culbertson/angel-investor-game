// 產品與缺口：每家公司都有自己的產品，執行長會提出「補強缺口」的策略（收購、當子公司、合作授權、挖團隊、自己研發），
// 跟你討論後才執行。執行後有幾個月的整合期，成敗看團隊與你的協助。
(function (G) {
  var clamp = G.clamp;
  var ok = function (m) { return { ok: true, msg: m }; };
  var bad = function (m) { return { ok: false, msg: m }; };

  // syn：成功後業務量增幅；months：整合月數；mult：價格相對目標公司的比例；bonus：成功率加成
  var KINDS = {
    buy: { name: '收購整合', syn: 0.22, months: 5, mult: 1, bonus: 0.03 },
    sub: { name: '收為子公司', syn: 0.14, months: 4, mult: 1.15, bonus: 0.13 },
    license: { name: '合作授權', syn: 0.08, months: 2, mult: 0.12, bonus: 0.25 },
    team: { name: '挖角團隊', syn: 0.12, months: 4, mult: 0.35, bonus: 0.06 },
    build: { name: '自己研發', syn: 0.16, months: 8, mult: 0.2, bonus: 0 }
  };
  G.MOVE_KINDS = KINDS;
  var WEIGHT = {        // 執行長風格偏好的做法
    grow: { buy: 3, sub: 2, license: 1, team: 1, build: 1 },
    steady: { buy: 1, sub: 2, license: 3, team: 1, build: 1 },
    tech: { buy: 2, sub: 1, license: 1, team: 3, build: 2 },
    sales: { buy: 3, sub: 1, license: 2, team: 1, build: 1 }
  };
  var PREFIX = ['宏', '聯', '昇', '鼎', '禾', '毅', '嘉', '泓', '凱', '睿', '崇', '耀', '穎', '曜', '宇', '奕', '承', '博'];
  var SUFFIX = ['科技', '精密', '系統', '實業', '工業', '電子'];
  var COOL = 120;               // 同一家公司兩次提案的間隔（天）

  // ---------- 資料存取 ----------
  G.productOf = function (c) { return (c && (c.product || (G.PRODUCTS || {})[c.id])) || null; };
  G.capName = function (cap) { return (G.CAPS[cap] || { label: cap }).label; };
  G.filledOf = function (c) { return c.filled || []; };
  G.gapsOf = function (c) {
    var p = G.productOf(c), done = G.filledOf(c).map(function (f) { return f.cap; });
    return p ? p.needs.filter(function (n) { return done.indexOf(n.cap) < 0; }) : [];
  };
  G.makesOf = function (c) { var p = G.productOf(c); return p ? p.makes : []; };
  G.partsOf = function (c) {       // 產品的兩個關鍵缺口：補齊了沒
    var p = G.productOf(c), fill = G.filledOf(c);
    return p ? p.needs.map(function (n) {
      var f = fill.filter(function (x) { return x.cap === n.cap; })[0];
      return { cap: n.cap, why: n.why, done: !!f, how: f && f.how, name: f && f.name };
    }) : [];
  };

  // ---------- 下一代產品 ----------
  // 這一代的缺口都補齊後，過一陣子公司會啟動下一代：換上兩個新的關鍵缺口。下一代比較難，進度慢、整合久、費用高。
  var GEN_NAME = ['', '', '二代', '三代', '四代', '五代'], GEN_MAX = 5;
  var GEN_WHY = [
    '要拉開跟對手的差距，下一代需要「{cap}」（{desc}）',
    '現有版本已經被客戶嫌不夠用，新一代需要「{cap}」：{desc}',
    '對手開始推出新一代，我們要跟上就得補上「{cap}」（{desc}）',
    '客戶提出更高的規格，下一代得有「{cap}」：{desc}'
  ];
  G.GEN_MAX = GEN_MAX;
  G.genOf = function (c) { return c.gen || 1; };
  G.genSlow = function (c) { return G.genOf(c) > 1 ? 0.6 : 1; };           // 下一代研發進度只有六成速
  G.genCost = function (c) { return G.genOf(c) > 1 ? 1.25 : 1; };           // 下一代費用高兩成半
  function genMonths(c, kind) { return Math.round(KINDS[kind].months * (G.genOf(c) > 1 ? 1.4 : 1)); }
  G.genPending = function (c) {            // 這一代完成、等著啟動下一代：回傳還要幾天（沒有就回 null）
    var p = G.productOf(c);
    if (!p || c.merge || G.gapsOf(c).length || G.genOf(c) >= GEN_MAX || c.genDue == null) return null;
    return Math.max(0, c.genDue - G.S.day);
  };
  function pickGenNeeds(c) {
    var p = G.productOf(c), used = {};
    (p.needs || []).forEach(function (n) { used[n.cap] = 1; });
    (c.filled || []).forEach(function (f) { used[f.cap] = 1; });
    (p.makes || []).forEach(function (k) { used[k] = 1; });
    var shuffle = function (a) { var b = a.slice(), i, j, t; for (i = b.length - 1; i > 0; i--) { j = G.int(0, i); t = b[i]; b[i] = b[j]; b[j] = t; } return b; };
    var same = shuffle(G.CAP_ORDER.filter(function (k) { return !used[k] && G.CAPS[k].ind === c.ind; }));
    var rest = shuffle(G.CAP_ORDER.filter(function (k) { return !used[k] && G.CAPS[k].ind !== c.ind; }));
    return same.concat(rest).slice(0, 2);
  }
  G.startNextGen = function (c) {
    var S = G.S, p = G.productOf(c);
    if (!p) return false;
    var gen = G.genOf(c) + 1, caps = pickGenNeeds(c);
    if (caps.length < 2 || gen > GEN_MAX) return false;
    var base = p.base || p.name, why = G.pick(GEN_WHY);
    c.product = {
      name: base + '（' + GEN_NAME[gen] + '）', base: base, use: '新一代：' + String(p.use).replace(/^新一代：/, ''),
      makes: (p.makes || []).slice(),
      needs: caps.map(function (k, i) {
        return { cap: k, why: GEN_WHY[(GEN_WHY.indexOf(why) + i) % GEN_WHY.length].replace('{cap}', G.CAPS[k].label).replace('{desc}', G.CAPS[k].desc) };
      })
    };
    c.gen = gen;
    c.genDue = null;
    c.genDay = S.day;
    var text = c.name + '的「' + base + '」上一代已經完整，公司開始規劃下一代「' + c.product.name + '」：還需要「' + G.capName(caps[0]) + '」和「' + G.capName(caps[1]) + '」兩項能力。' +
      '下一代比較難：自行研發進度慢、整合期較長、費用也更高，不用急。';
    G.pushUpdate(c, '下一代產品', text);
    G.log({ type: 'company', cid: c.id, title: c.name + '：啟動下一代產品', body: text, stop: !!c.own });
    return true;
  };
  function genMonth(c) {
    var S = G.S;
    if (c.status !== 'alive' || c.merge || !G.productOf(c) || G.gapsOf(c).length || G.genOf(c) >= GEN_MAX) return;
    if (c.genDue == null) { c.genDue = S.day + (c.own ? G.int(45, 100) : G.int(90, 220)); return; }
    if (S.day < c.genDue) return;
    if (G.runway(c) < 4) { c.genDue = S.day + 60; return; }          // 現金吃緊，先不開新坑
    G.startNextGen(c);
  }

  // ---------- 找對象 ----------
  function heatOf(c2) { return G.S.world.heat[c2.ind] || 50; }
  function targetVal(c2) {
    if (c2.val) return c2.val;
    return Math.round(G.range(0.5, 2) * (0.6 + heatOf(c2) / 110) * 1000000);
  }
  // 能做這項能力的公司：遊戲裡還沒出場的新創優先，不夠就生出幾家小供應商
  G.moveTargets = function (c, cap) {
    var S = G.S, mark = G.markVal(c), list = [];
    G.listCompanies().forEach(function (c2) {
      if (c2.id === c.id || c2.own || c2.mine || c2.parent) return;
      if (!(c2.status === 'hidden' || (c2.status === 'alive' && !c2.deal))) return;
      if (G.makesOf(c2).indexOf(cap) < 0) return;
      var price = clamp(Math.round(targetVal(c2) * G.range(0.7, 1.1)), Math.round(mark * 0.04), Math.round(mark * 0.2));
      list.push({ id: c2.id, name: c2.name, price: price, real: true, ind: c2.ind, desc: (G.productOf(c2) || {}).name || c2.pitch });
    });
    list.sort(function (a, b) { return (b.ind === c.ind ? 1 : 0) - (a.ind === c.ind ? 1 : 0) || a.price - b.price; });
    list = list.slice(0, 4);
    var tries = 0;
    while (list.length < 2 && tries++ < 12) {
      var name = G.pick(PREFIX) + G.pick(PREFIX) + G.CAPS[cap].vendor + G.pick(SUFFIX);
      if (list.some(function (t) { return t.name === name; })) continue;
      list.push({ name: name, price: Math.max(1000, Math.round(mark * G.range(0.05, 0.16))), real: false, ind: G.CAPS[cap].ind, desc: G.CAPS[cap].desc });
    }
    return list;
  };

  function priceOf(kind, t) { return Math.max(1000, Math.round(t.price * KINDS[kind].mult)); }
  // 公司自己出得起嗎：付完還要留 5 個月的現金
  function spare(c) { return Math.max(0, c.cash - c.burn * 5); }
  function ceoKind(c, skip) {
    var w = WEIGHT[G.founderStyle ? G.founderStyle(c) : 'grow'], total = 0, bag = [];
    Object.keys(KINDS).forEach(function (k) {
      if (skip && skip.indexOf(k) >= 0) return;
      if (c.own && k === 'build') return;
      total += w[k]; bag.push([k, w[k]]);
    });
    var r = G.rand() * total;
    for (var i = 0; i < bag.length; i++) { r -= bag[i][1]; if (r <= 0) return bag[i][0]; }
    return bag[0][0];
  }
  function verb(kind, t, own) {
    var n = '「' + t.name + '」';
    return {
      buy: (own ? '把' : '把') + n + '整個買下來併進公司',
      sub: '買下' + n + '，但讓它保持獨立營運，當我們的子公司',
      license: '跟' + n + '簽技術授權合作，不買公司，按月付授權費',
      team: '把' + n + '的核心團隊挖過來',
      build: '自己投入資源研發這一塊'
    }[kind];
  }

  // 建立一次討論：回傳決策，或 null（沒有缺口、沒有人選）
  G.openMove = function (c, cap, force) {
    var S = G.S, p = G.productOf(c);
    if (!p || c.merge) return null;
    var gaps = G.gapsOf(c).filter(function (n) { return force || !(c.moveFail && c.moveFail[n.cap] && S.day - c.moveFail[n.cap] < 150); });
    if (cap) gaps = gaps.filter(function (n) { return n.cap === cap; });
    if (!gaps.length) return null;
    var gap = G.pick(gaps), targets = G.moveTargets(c, gap.cap);
    if (!targets.length) return null;
    var t = targets[0], t2 = targets[1] || targets[0];
    var kind = ceoKind(c), alt = ceoKind(c, [kind]);
    var own = !!c.own, mine = c.mine, board = mine.board;
    var gc = G.genCost(c);
    var price = Math.round((kind === 'build' ? Math.max(1000, Math.round(t.price * KINDS.build.mult)) : priceOf(kind, t)) * gc);
    var altPrice = Math.round((alt === 'build' ? Math.max(1000, Math.round(t2.price * KINDS.build.mult)) : priceOf(alt, t2)) * gc);
    var lack = Math.max(0, price - spare(c));
    var money = G.money, acts = [], labels = [], costs = [], energy = [];
    var kn = KINDS[kind].name;
    if (lack <= 0) {
      acts.push({ op: 'go', kind: kind, fund: 'cash' });
      labels.push('同意：' + kn + (kind === 'build' ? '' : ' ' + t.name) + '，公司出 ' + money(price));
      costs.push(0); energy.push(0);
    } else {
      acts.push({ op: 'go', kind: kind, fund: 'you', lack: lack });
      labels.push('同意，公司現金不夠，由你追加投資 ' + money(lack) + '（換得相應股權）');
      costs.push(lack); energy.push(0);
      acts.push({ op: 'go', kind: kind, fund: 'equity', lack: lack });
      var pct = lack / (G.markVal(c) + lack) * 100;
      labels.push('同意，並對外增資 ' + money(lack) + '（你的持股被稀釋約 ' + pct.toFixed(1) + '%）');
      costs.push(0); energy.push(0);
    }
    if (kind === 'buy' || kind === 'sub' || kind === 'team') {
      acts.push({ op: 'haggle', kind: kind });
      labels.push('先壓價再談（⚡2；可能談成折扣，也可能被別人搶先）');
      costs.push(0); energy.push(2);
    }
    acts.push({ op: 'alt', kind: alt });
    labels.push('建議改成「' + KINDS[alt].name + '」' + (alt === 'build' ? '' : ' ' + t2.name) + '（約 ' + money(altPrice) + '）');
    costs.push(0); energy.push(0);
    acts.push({ op: 'skip' });
    labels.push('這次先不做');
    costs.push(0); energy.push(0);

    var run = G.runway(c);
    var body = (own ? '你盤點了自己的產品「' + p.name + '」，最大的限制是「' + G.capName(gap.cap) + '」：' + gap.why + '。' :
      c.founder + '約你開會：「我們的「' + p.name + '」目前最大的限制是「' + G.capName(gap.cap) + '」，' + gap.why + '。」') +
      (own ? '可以選擇' : '他建議') + verb(kind, t, own) + '。' +
      (t.real && kind !== 'build' ? '對方是「' + t.desc + '」。' : '') + '預估費用約 ' + money(price) + '，公司帳上現金 ' + money(c.cash) + '（約可支應 ' + run.toFixed(1) + ' 個月）。' +
      (G.genOf(c) > 1 ? '這是下一代產品，比上一代難，費用與時間都拉長。' : '') + '整合要 ' + genMonths(c, kind) + ' 個月，成敗看團隊與整合。' + (own ? '你是執行長，最後由你拍板。' : board ? '你有董事席次，意見很有分量。' : '你沒有董事席次，他會參考你的意見，但最後由他定奪。');
    return G.ask({
      type: 'move', cid: c.id, cap: gap.cap, kind: kind, target: t, alt: alt, altTarget: t2, price: price, altPrice: altPrice,
      expires: S.day + 14, title: c.name + '：' + (own ? '補強產品缺口' : '執行長想補強產品'), body: body,
      options: labels, acts: acts, costs: costs, energy: energy
    });
  };

  // 自己的公司：主動盤點缺口、列出選項，讓你自己拍板
  G.ownMove = function (cid) {
    var S = G.S, c = G.company(cid);
    if (!c || !c.own || c.status !== 'alive') return bad('現在沒辦法。');
    if (c.merge) return bad('公司正在進行另一件整合，等它完成。');
    if (S.decisions.some(function (d) { return d.type === 'move' && d.cid === cid; })) return bad('已經有一件待決定的案子，到「待辦」頁處理。');
    if (S.energy < 1) return bad('精力不夠。');
    var d = G.openMove(c, null, true);
    if (!d) return bad(G.gapsOf(c).length ? '目前找不到合適的對象，過一陣子再看看。' : '產品需要的能力都補齊了。');
    S.energy -= 1;
    return ok('你盤點了產品缺口，列出幾個做法，到「動態」頁選一個。');
  };

  G.moveTick = function () {
    var S = G.S;
    if (S.day - (S.moveDay || 0) < 25 || !G.chance(0.45)) return;
    if (S.decisions.some(function (d) { return d.type === 'move'; })) return;
    var pool = G.portfolio().filter(function (c) {
      return c.status === 'alive' && c.mine.shares > 0 && !c.own && !c.merge && c.born !== S.day &&
        S.day - (c.moveDay || -999) > COOL && G.runway(c) >= 3.5 && G.gapsOf(c).length &&
        !S.decisions.some(function (d) { return d.cid === c.id; });
    });
    if (!pool.length) return;
    var c = G.pick(pool);
    if (G.openMove(c)) S.moveDay = S.day;
  };

  // ---------- 執行 ----------
  function fundMove(c, act, price) {
    var S = G.S, lack = act.lack || 0, mark = G.markVal(c), note = '';
    if (act.fund === 'you') {
      if (S.cash < lack) return null;
      S.cash -= lack;
      G.dilute(c, mark / (mark + lack));
      c.mine.shares += lack / (mark + lack);
      c.mine.invested += lack;
      c.mine.added = S.day;
      S.stats.invested += lack;
      note = '你追加投入 ' + G.money(lack) + '，持股約 ' + (c.mine.shares * 100).toFixed(2) + '%。';
    } else if (act.fund === 'equity') {
      G.dilute(c, mark / (mark + lack));
      note = '公司對外增資 ' + G.money(lack) + '，你的持股稀釋為約 ' + (c.mine.shares * 100).toFixed(2) + '%。';
    }
    if (lack > 0) { c.val += lack; c.mark = mark + lack; c.extra = (c.extra || 0) + lack; c.cash += lack; }
    c.cash -= price;
    return note;
  }

  G.execMove = function (c, kind, t, price, act) {
    var S = G.S, k = KINDS[kind];
    var note = fundMove(c, act || { fund: 'cash' }, price);
    if (note == null) return '現金不夠，這次沒辦法。';
    c.moveDay = S.day;
    var tid = null;
    if (t && t.real) {
      var c2 = G.company(t.id);
      if (c2 && (kind === 'buy' || kind === 'sub')) {
        if (c2.rivals && G.distribute) G.distribute(c2, price);
        c2.status = 'acq'; c2.deal = null; c2.parent = c.id; tid = c2.id;
      }
    }
    c.merge = { kind: kind, cap: act && act.cap || G.currentCap, tname: t ? t.name : '', price: price, start: S.day, months: genMonths(c, kind), mo: 0, help: 0, trouble: 0, tid: tid };
    var text = verb(kind, t || { name: '' }, c.own).replace(/^把/, '') ;
    var line = (kind === 'build' ? '決定自己研發「' + G.capName(c.merge.cap) + '」' : '已' + KINDS[kind].name + '「' + t.name + '」') + '，費用 ' + G.money(price) + '，整合期 ' + k.months + ' 個月。' + note;
    G.pushUpdate(c, '補強產品缺口', line);
    G.log({ type: 'company', cid: c.id, title: c.name + '：' + k.name, body: line, stop: false });
    return line;
  };

  G.resolveMove = function (d, i, auto) {
    var S = G.S, c = G.company(d.cid);
    if (!c || !c.mine || !(c.mine.shares > 0) || c.status !== 'alive') return '這家公司的狀況已經變了。';
    if (c.merge) return '公司正在進行另一件整合，這件先擱著。';
    G.currentCap = d.cap;
    var a = auto ? { op: 'skip' } : d.acts[i];
    var own = !!c.own, who = own ? '你' : c.founder;
    var skip = function (why) {
      c.moveDay = S.day;
      var t = auto ? '你沒有回覆，' + who + (own ? '先擱置了這件事。' : '先把這個案子擱著。') : why;
      G.pushUpdate(c, '策略討論', t);
      return t;
    };
    if (a.op === 'skip') return skip(own ? '你決定這次先不動。' : '你請' + c.founder + '這次先不動，他表示尊重。');
    var board = c.mine.board;
    var cost = d.costs[i] || 0;
    if (S.energy < (d.energy[i] || 0)) return '這週精力不夠。';
    S.energy -= d.energy[i] || 0;
    var act = function (kind, t, price, fund) { var x = { fund: fund.fund, lack: fund.lack, cap: d.cap }; return G.execMove(c, kind, t, price, x); };
    var autoFund = function (price) {
      var lack = Math.max(0, price - spare(c));
      return lack > 0 ? { fund: 'equity', lack: lack } : { fund: 'cash' };
    };
    if (a.op === 'go') return act(a.kind, d.target, d.price, { fund: a.fund, lack: a.lack });
    if (a.op === 'haggle') {
      var r = G.rand(), p = G.readyContact && G.readyContact('banker');
      var cut = r < (p ? 0.7 : 0.55), snipe = !cut && r > (p ? 0.9 : 0.8);
      if (p) p.used = S.day;
      if (snipe) {
        c.moveDay = S.day;
        var lost = d.target.name + '被別家搶先談成了。' + (own ? '' : c.founder + '有點可惜，說之後會再找機會。');
        G.pushUpdate(c, '策略討論', '你請' + who + '壓價，過程拖太久。' + lost);
        return lost;
      }
      var price = cut ? Math.round(d.price * G.range(0.75, 0.9)) : d.price;
      var out = act(a.kind, d.target, price, autoFund(price));
      return (cut ? (p ? '你請' + p.name + '出面談，' : '') + '壓價成功，省下 ' + G.money(d.price - price) + '。' : '對方不肯讓步，照原價成交。') + out;
    }
    if (a.op === 'alt') {
      var agree = G.chance(clamp(0.5 + (board ? 0.25 : 0) + S.reputation / 500, 0.4, 0.92)) || own;
      if (!agree) return skip(who + '聽完想了想，說「我再評估一下」，先把案子擱著。');
      var out2 = act(a.kind, d.altTarget, d.altPrice, autoFund(d.altPrice));
      return (own ? '' : c.founder + '接受了你的建議。') + out2;
    }
    return '';
  };

  // ---------- 整合期 ----------
  var TROUBLE = [
    '兩邊的系統與流程對不起來，工程師花了不少時間修補。',
    '被併入的團隊有幾位骨幹提出離職。',
    '客戶對產品線調整反應不一，部分訂單延後。',
    '整合預算超支，財務要求重新排優先順序。',
    '兩邊的企業文化磨合不順，會議開不完。'
  ];
  var GOODNEWS = [
    '兩邊的產品開始互相串接，客戶試用反應不錯。',
    '被併入的團隊進入狀況，第一批整合功能提前交付。',
    '新的能力讓業務拿到幾張原本接不到的訂單。'
  ];
  G.mergeHelp = function (cid) {
    var S = G.S, c = G.needMine(cid);
    if (!c || !c.merge) return bad('現在沒有整合案。');
    if (c.merge.helpDay != null && S.day - c.merge.helpDay < 30) return bad('這個月已經出過力了。');
    if (S.energy < 3) return bad('精力不夠。');
    S.energy -= 3;
    c.merge.helpDay = S.day;
    c.merge.help = Math.min(3, c.merge.help + 1);
    c.merge.trouble = Math.max(0, c.merge.trouble - 1);
    S.stats.helps++;
    var text = '你親自到公司跟整合小組開了一整天會，把卡住的幾件事排出優先順序。成功率提高。';
    G.pushUpdate(c, '協助整合', text);
    return ok(text);
  };
  G.mergeOdds = function (c) {
    var m = c.merge, k = KINDS[m.kind];
    var size = clamp(m.price / Math.max(1, G.markVal(c)) - 0.3, 0, 0.5) * 0.5;
    return clamp(0.3 + c.q * 0.35 + c.eff * 0.2 + k.bonus + m.help * 0.05 - size - m.trouble * 0.05, 0.1, 0.93);
  };
  function mergeMonth(c) {
    var m = c.merge;
    if (!m) return;
    m.mo++;
    if (G.chance(0.2)) {
      m.trouble++;
      c.traction *= 0.985;
      G.pushUpdate(c, '整合近況', TROUBLE[G.int(0, TROUBLE.length - 1)]);
    } else if (G.chance(0.14)) {
      c.traction *= 1.01;
      G.pushUpdate(c, '整合近況', GOODNEWS[G.int(0, GOODNEWS.length - 1)]);
    }
    if (m.mo < m.months) return;
    finishMerge(c);
  }
  function finishMerge(c) {
    var S = G.S, m = c.merge, k = KINDS[m.kind], p = G.mergeOdds(c), win = G.chance(p);
    c.merge = null;
    var what = m.kind === 'build' ? '自行研發的「' + G.capName(m.cap) + '」' : '「' + m.tname + '」的整合';
    var text;
    if (win) {
      var syn = k.syn * G.range(0.75, 1.25);
      (c.filled || (c.filled = [])).push({ cap: m.cap, how: m.kind, name: m.tname || '自行研發', day: S.day });
      var before = G.markVal(c);
      c.traction *= 1 + syn;
      c.mark = Math.round(before * (1 + syn * 0.55));
      c.burn = Math.round(c.burn * (m.kind === 'license' ? 1.02 : 1.05));
      G.lift(c, 0.03);
      text = c.name + '完成' + what + '：「' + G.capName(m.cap) + '」的缺口補上了。業務量約 +' + (syn * 100).toFixed(0) + '%，估計市值 ' + G.money(before) + ' → ' + G.money(c.mark) + '。';
    } else {
      (c.moveFail || (c.moveFail = {}))[m.cap] = S.day;
      c.traction *= 0.94;
      c.burn = Math.round(c.burn * 1.05);
      text = c.name + '的' + what + '不如預期：' + (m.kind === 'license' ? '授權條件談不攏，合作中止。' : m.kind === 'build' ? '研發遇到瓶頸，投入的錢沒有換到成果。' : '整合問題拖垮進度，關鍵人員流失。') + '缺口還在，業務量 -6%，之後得想別的辦法。';
    }
    G.pushUpdate(c, win ? '整合完成' : '整合失敗', text);
    G.log({ type: 'company', cid: c.id, title: c.name + (win ? ' 整合完成' : ' 整合不順'), body: text, major: win, stop: true });
    G.recordOps(c);
  }
  G.mergeMonth = function () {
    G.portfolio().forEach(function (c) {
      if (c.merge && c.status === 'alive') mergeMonth(c);
      else genMonth(c);
    });
  };
})(typeof window !== 'undefined' ? (window.G = window.G || {}) : (globalThis.G = globalThis.G || {}));
