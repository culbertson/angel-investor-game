// 併購：找買家 → 約兩週後多家出價 → 加價、互相競價、接受或婉拒
// 價格是「整家公司」的內部金額；你實拿多少看持股與優先清算權（G.payout）
(function (G) {
  var clamp = G.clamp;
  var ok = function (m) { return { ok: true, msg: m }; };
  var bad = function (m) { return { ok: false, msg: m }; };

  var REPLY_DAYS = 14, OPEN_DAYS = 30;

  // f：相對估計市值的出價傾向；up：簽約時先付的比例（其餘一年後看公司表現）
  var BUYERS = [
    { type: '同業大廠', names: ['曜石科技', '北辰電子', '青穹系統', '澄海集團'], f: [1, 1.15], up: 1, note: '看上客戶與技術，團隊併入事業部。' },
    { type: '外商', names: ['Northbridge（美商）', 'Kitayama（日商）', 'Lindqvist（歐商）'], f: [1.05, 1.25], up: 0.7, note: '想當亞太據點，要求經營團隊留任。' },
    { type: '私募基金', names: ['磐石私募基金', '長河資本', '朝暉成長基金'], f: [0.82, 1], up: 1, note: '保留現有團隊，整頓後幾年再轉手。' },
    { type: '競爭對手', names: ['迅捷數位', '百川科技', '銳鋒工業'], f: [0.9, 1.18], up: 1, note: '目的是拿走客戶，產品線可能停掉。' },
    { type: '跨業上市公司', names: ['永岳工業', '寶樹控股', '聯成實業'], f: [0.95, 1.2], up: 0.8, note: '本業成長趨緩，想靠併購切入新領域。' }
  ];

  function growing(c) { return c.traction / c.lastTraction > 1; }
  function hot(c) { return G.S.world.heat[c.ind] > 60; }

  function makeOffers(c, count) {
    var sick = G.runway(c) < 4;
    var base = sick ? G.range(0.08, 0.3) : growing(c) ? G.range(0.9, 1.25) : G.range(0.25, 0.65);      // 快沒錢的公司只剩人才和技術可賣
    base *= 0.8 + G.S.world.stocks / 500;
    if (c.maFail != null && G.S.day - c.maFail < 365) base *= 0.92;       // 一年內談過沒成交，買家出手會保守
    var types = BUYERS.slice(), out = [];
    while (out.length < count && types.length) {
      var t = types.splice(G.int(0, types.length - 1), 1)[0];
      out.push({
        id: 'o' + (++G.S.seq), name: G.pick(t.names), type: t.type, note: t.note, up: t.up,
        price: Math.max(1, Math.round(G.markVal(c) * base * G.range(t.f[0], t.f[1]))), pushes: 0, firm: false
      });
    }
    return out.sort(function (a, b) { return b.price - a.price; });
  }
  function howMany(c) {
    var q = 0.3 + (hot(c) ? 0.2 : 0), n = growing(c) ? 2 : 1;        // 有在成長的公司至少兩家來搶
    for (var i = 0; i < 3; i++) if (G.chance(q)) n++;
    return n;
  }
  function open(c, offers, title, body) {
    c.ma = { ready: G.S.day, offers: offers, expires: G.S.day + OPEN_DAYS, final: false };
    G.log({ type: 'company', cid: c.id, title: title, body: body, major: true, stop: true });
    G.pushUpdate(c, '併購出價', body);
  }
  function close(c) { c.ma = null; c.maFail = G.S.day; }

  // 找買家有回音的機率：種子輪小公司也有人想買（人才、技術、客戶），有成長時機會更大
  G.buyerOdds = function (c) {
    var p = c.stage < 1 ? (growing(c) ? 0.6 : 0.4) : G.runway(c) < 4 ? 0.25 : growing(c) ? 0.65 : 0.25;
    if (c.stage < 1 && G.runway(c) < 4) p = Math.min(p, 0.22);
    p += hot(c) ? 0.1 : 0;
    if (c.mine && !c.mine.board) p *= 0.75;          // 沒有董事席次，只能請創辦人幫忙牽線，使不上力
    if (c.maFail != null && G.S.day - c.maFail < 365) p *= growing(c) ? 0.85 : (c.stage < 1 ? 0.7 : 0.5);      // 一直在找買家，市場會覺得你急著脫手
    return clamp(p, 0, 0.92);
  };

  G.findBuyer = function (cid) {
    var c0 = G.needMine(cid);
    if (c0 && c0.ma) return bad('上一輪併購還在談。');
    var r = G.useHelp(cid, 'findBuyer');
    if (!r.c) return bad(r.msg);
    var c = r.c, p = G.readyContact('investor');
    if (p) p.used = G.S.day;
    c.ma = { ready: G.S.day + REPLY_DAYS, offers: null, boost: p ? 0.1 : 0 };
    var text = (p ? '你請' + p.name + '（' + p.title + '）一起找買家。' : '你和董事會整理了公司資料，開始接洽潛在買家。') + '大約兩週後會知道有誰出價。';
    G.pushUpdate(c, '併購牽線', text);
    return ok(text);
  };

  // 有董事席次時，主動上門的買家也先讓你看價（回傳 false：照舊由公司自己決定）
  G.maApproach = function (c) {
    if (!c.mine || !(c.mine.shares > 0) || !c.mine.board) return false;
    if (!c.ma) {
      var list = makeOffers(c, howMany(c));
      open(c, list, c.name + '：有買家主動上門', '有 ' + list.length + ' 家公司提出併購，' + (c.own ? '你是創辦人兼執行長，要不要賣、賣給誰由你決定。' : '你是董事，要不要賣、賣給誰由你表示意見。') + OPEN_DAYS + ' 天內有效。');
    }
    return true;
  };

  G.maDay = function () {
    var S = G.S;
    G.listCompanies().forEach(function (c) {
      var m = c.ma;
      if (!m) return;
      if (c.status !== 'alive' || !c.mine || !(c.mine.shares > 0)) { c.ma = null; return; }
      if (!m.offers) {
        if (S.day < m.ready) return;
        var p = G.buyerOdds(c) + (m.boost || 0);
        if (!G.chance(clamp(p, 0, 0.95))) {
          close(c);
          G.log({ type: 'company', cid: c.id, title: c.name + '：併購牽線沒有下文', body: '接洽過的公司都沒有出價。公司成長起來或題材變熱時，比較有人要。', stop: true });
          G.pushUpdate(c, '併購牽線', '接洽過的公司都沒有出價。');
          return;
        }
        var list = makeOffers(c, howMany(c));
        open(c, list, c.name + '：' + list.length + ' 家公司出價', '併購牽線有回音了：' + list.map(function (o) { return o.name; }).join('、') + ' 提出併購。到公司頁比較條件，' + OPEN_DAYS + ' 天內有效。');
      } else if (S.day > m.expires) {
        close(c);
        G.log({ type: 'company', cid: c.id, title: c.name + '：併購出價到期', body: '超過期限沒有回覆，買家撤回了出價。' });
        G.pushUpdate(c, '併購出價', '超過期限，買家撤回出價。');
      }
    });
  };

  function need(cid, oid) {
    var c = G.needMine(cid);
    if (!c || !c.ma || !c.ma.offers) return {};
    return { c: c, o: c.ma.offers.filter(function (x) { return x.id === oid; })[0] };
  }
  function drop(c, o) { c.ma.offers = c.ma.offers.filter(function (x) { return x !== o; }); }

  G.maPush = function (cid, oid) {
    var r = need(cid, oid), c = r.c, o = r.o;
    if (!o) return bad('這個出價已經不在了。');
    if (o.firm) return bad(o.name + '已經表明這是最後價格。');
    if (G.S.energy < 1) return bad('精力不夠。');
    G.S.energy -= 1;
    var others = c.ma.offers.length - 1;
    if (G.chance(clamp(0.35 + 0.15 * others, 0, 0.75))) {
      var up = G.range(1.05, 1.15);
      o.price = Math.round(o.price * up);
      if (++o.pushes >= 2) o.firm = true;
      return ok(o.name + '願意加價約 ' + Math.round((up - 1) * 100) + '%，整家公司出到 ' + G.money(o.price) + '。' + (o.firm ? '對方說不會再加了。' : ''));
    }
    if (G.chance(Math.max(0.06, 0.3 - 0.08 * others))) {
      drop(c, o);
      if (!c.ma.offers.length) close(c);
      return ok(o.name + '覺得你開口太大，撤回了出價。' + (c.ma ? '' : '目前沒有其他買家，這次併購破局。'));
    }
    o.firm = true;
    return ok(o.name + '不肯加價，出價維持不變。');
  };

  // 一次請所有買家交最後出價：要有兩家以上才有競爭
  G.maFinal = function (cid) {
    var c = G.needMine(cid);
    if (!c || !c.ma || !c.ma.offers) return bad('目前沒有出價。');
    if (c.ma.final) return bad('已經收過最後出價了。');
    if (c.ma.offers.length < 2) return bad('只有一家出價，沒辦法讓他們互相競爭。');
    if (G.S.energy < 2) return bad('精力不夠。');
    G.S.energy -= 2;
    c.ma.final = true;
    var lines = [], left = [];
    c.ma.offers.forEach(function (o) {
      var roll = G.rand();
      if (!o.firm && roll < 0.65) {
        var up = G.range(1.03, 1.18);
        o.price = Math.round(o.price * up);
        lines.push(o.name + '加價到 ' + G.money(o.price));
      } else if (!o.firm && roll > 0.9) { lines.push(o.name + '退出'); return; }
      else lines.push(o.name + '維持原價');
      o.firm = true;
      left.push(o);
    });
    if (!left.length) { c.ma.offers[0].firm = true; left = [c.ma.offers[0]]; lines.push(left[0].name + '最後決定保留原出價'); }
    c.ma.offers = left.sort(function (a, b) { return b.price - a.price; });
    return ok('最後出價結果：' + lines.join('；') + '。');
  };

  G.maAccept = function (cid, oid) {
    var r = need(cid, oid);
    if (!r.o) return bad('這個出價已經不在了。');
    return ok(G.closeSale(r.c, r.o.price, r.o.up, r.o.name));
  };
  G.maReject = function (cid) {
    var c = G.needMine(cid);
    if (!c || !c.ma) return bad('目前沒有在談。');
    close(c);
    G.pushUpdate(c, '併購出價', '董事會婉拒了所有出價。');
    return ok('你婉拒了所有出價，公司繼續自己走。');
  };
})(typeof window !== 'undefined' ? (window.G = window.G || {}) : (globalThis.G = globalThis.G || {}));
