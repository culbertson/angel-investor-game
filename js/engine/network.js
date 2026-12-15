// 人脈、投後幫忙（宣傳、找客戶、挖角）、危機處理、創辦人會議與接班人
// 金額：畫面上是台幣，引擎內部 ＝ 台幣 ÷ G.FX
(function (G) {
  var clamp = G.clamp;
  var ok = function (m) { return { ok: true, msg: m }; };
  var bad = function (m) { return { ok: false, msg: m }; };
  var cost = function (twd) { return twd / G.FX; };

  var SUR = ['陳', '林', '黃', '張', '李', '王', '吳', '劉', '蔡', '楊', '許', '鄭', '謝', '郭', '洪', '邱', '曾', '廖', '賴', '周', '葉', '蘇', '徐', '莊', '呂', '江', '何', '蕭', '羅', '高', '潘', '簡'];
  var GIVEN = ['怡君', '雅婷', '冠宇', '家豪', '淑芬', '宗翰', '佩珊', '俊傑', '詩涵', '承恩', '柏翰', '郁婷', '志明', '欣怡', '宥廷', '品妤', '彥廷', '思妤', '哲瑋', '筱婷', '建宏', '子晴', '明哲', '若瑄',
    '俊宏', '雅雯', '智偉', '美玲', '柏宇', '佳穎', '冠霖', '怡安', '政憲', '淑惠', '家瑜', '信宏', '佩君', '立偉', '依婷', '振豪', '曉青', '育誠', '靜宜', '凱文', '玉婷', '文傑', '孟潔', '聖傑'];
  function newName() {
    var used = {};
    (G.S.contacts || []).forEach(function (c) { used[c.name] = 1; });
    var n, tries = 0;
    do { n = G.pick(SUR) + G.pick(GIVEN); } while (used[n] && ++tries < 30);
    return n;
  }

  // ---------- 人脈：就是你認識的人，越多越好 ----------
  G.ROLES = {
    customer: { name: '企業採購主管', icon: '🏢', help: '幫公司找客戶，成功率大增' },
    media: { name: '媒體記者', icon: '📰', help: '幫公司宣傳，效果加倍' },
    engineer: { name: '資深工程師', icon: '🛠️', help: '挖角、產品出包、工程師出走時幫得上忙' },
    investor: { name: '投資圈朋友', icon: '💼', help: '協助募資、找買家時幫得上忙' },
    lawyer: { name: '律師', icon: '⚖️', help: '遇到訴訟、合約、專利時幫得上忙' },
    advisor: { name: '企業顧問', icon: '🧭', help: '募資簡報、產業判斷、找營運人才時幫得上忙' }
  };
  var TITLES = {
    customer: ['連鎖通路採購經理', '製造業資訊長', '金控數位處副總', '電信公司採購主管', '醫院資材室主任', '百貨集團營運長', '物流公司總經理', '車廠供應鏈主管', '飯店集團採購總監', '政府標案承辦科長', '食品大廠行銷副總', '連鎖藥局營業主管'],
    media: ['財經週刊資深記者', '科技媒體主編', '商業頻道製作人', '電子報主筆', '產業雜誌採訪主任', '財經節目主持人', '科技部落客', '通訊社記者', '公關公司總監', '影音頻道創作者'],
    engineer: ['晶片大廠資深工程師', '雲端公司架構師', '研究院研究員', '系統廠研發副理', '資安公司技術長', '手機廠硬體主管', 'AI 實驗室研究員', '軟體公司前技術總監', '工業自動化工程師', '生技公司研發經理', '電池材料研究員', '遊戲公司主程式'],
    investor: ['創投合夥人', '家族辦公室投資長', '銀行投資部主管', '天使投資人', '企業創投經理', '私募基金副總', '券商承銷部主管', '加速器營運長', '壽險投資處協理', '上市公司策略長'],
    lawyer: ['專利律師', '公司法律師', '事務所合夥律師', '勞資爭議律師', '智財事務所所長', '併購律師', '資安與個資律師', '國際貿易律師'],
    advisor: ['管理顧問公司合夥人', '財務顧問', '退休的上市公司總經理', '產業研究院顧問', '會計師事務所副所長', '人資顧問', '品牌策略顧問', '供應鏈顧問']
  };
  var START = { engineer: 7, banker: 11, rich: 30 };
  var FIRST = { engineer: ['engineer', 'engineer', 'customer'], banker: ['investor', 'lawyer', 'customer'], rich: ['investor', 'media', 'customer', 'lawyer'] };
  var REST = 45;        // 用過一次人情，要隔多久才能再拜託
  G.CONTACT_MAX = 600;  // 只是避免存檔無限長大，實際玩不太到

  // 內部仍用 0–100 的影響力計算機率：人越多越高，但越後面加得越少
  function sync() { var n = G.S.contacts.length; G.S.network = 100 * n / (n + 20); }
  function addContact(role) {
    var c = { id: 'p' + (++G.S.seq), name: newName(), role: role, title: G.pick(TITLES[role]), since: G.S.day, used: -999 };
    G.S.contacts.push(c);
    return c;
  }
  function anyRole() { return G.pick(Object.keys(G.ROLES)); }
  G.contacts = function () {
    var S = G.S;
    if (!S.contacts) {
      S.contacts = [];
      var ch = FIRST[S.char] ? S.char : 'engineer';
      FIRST[ch].forEach(addContact);
      while (S.contacts.length < START[ch]) addContact(anyRole());
      S.peopleV = 1;
      sync();
    } else if (!S.peopleV) {                    // 舊存檔：原本的人脈數值換算成實際認識的人
      var p = Math.min(80, S.network || 0), want = Math.ceil(20 * p / (100 - p));
      while (S.contacts.length < want) addContact(anyRole());
      S.peopleV = 1;
      sync();
    }
    return S.contacts;
  };
  G.contactRest = function (p) { return Math.max(0, REST - (G.S.day - p.used)); };
  G.readyContact = function (role) { return G.contacts().filter(function (p) { return p.role === role && !G.contactRest(p); })[0] || null; };
  function useContact(role) {
    var p = G.readyContact(role);
    if (p) p.used = G.S.day;
    return p;
  }
  G.gainContact = function (role) {
    if (G.contacts().length >= G.CONTACT_MAX) return null;
    var p = addContact(role || anyRole());
    sync();
    return p;
  };
  // 事件造成的人脈增減：正數多認識幾位，負數有人不再往來
  G.addPeople = function (d) {
    var list = G.contacts(), n = Math.round(d);
    if (d > 0 && n < 1) n = 1;
    if (d < 0 && n > -1) n = -1;
    var out = [];
    for (var i = 0; i < n; i++) { var p = G.gainContact(); if (p) out.push(p); }
    for (var j = 0; j < -n && list.length; j++) list.splice(G.int(0, list.length - 1), 1);
    sync();
    var S = G.S;
    if (d < 0 && list.length <= 3 && (S.fewWarn == null || S.day - S.fewWarn > 120)) {
      S.fewWarn = S.day;
      G.log({ type: 'msg', title: '你認識的人越來越少', body: '你認識的人只剩 ' + list.length + ' 位。有些選項會讓你失去朋友（選項上有標示）；到頂端「🤝 人脈」約飯，可以重新認識新朋友。' });
    }
    return out;
  };
  G.socializeWait = function () { var last = G.S.socialized; return last == null ? 0 : Math.max(0, 2 - (G.S.day - last)); };
  G.socialize = function (role) {
    var S = G.S;
    if (G.inHospital()) return bad('住院中。');
    if (!G.ROLES[role]) return bad('沒有這個選項。');
    if (G.socializeWait()) return bad('最近應酬夠多了，' + G.socializeWait() + ' 天後再約。');
    if (S.energy < 2) return bad('精力不夠。');
    if (S.cash < cost(3000)) return bad('現金不夠。');
    S.energy -= 2;
    S.cash -= cost(3000);
    S.socialized = S.day;
    var p = G.gainContact(role);
    if (!p) return ok('和老朋友吃了頓飯，聊得很盡興。');
    var more = [], extra = G.chance(0.3 + S.reputation / 150) ? (G.chance(0.35) ? 2 : 1) : 0;
    for (var i = 0; i < extra; i++) { var q = G.gainContact(); if (q) more.push(q.title + ' ' + q.name); }
    return ok('你認識了' + p.title + ' ' + p.name + '。' + (more.length ? '席間朋友又介紹了' + more.join('、') + '。' : ''));
  };

  // ---------- 投後幫忙 ----------
  function spentOnCompany(v) { G.S.stats.helpSpent = (G.S.stats.helpSpent || 0) + v; }
  function effect(c, before, extra) {
    var up = (c.traction / before - 1) * 100;
    G.recordOps(c);
    return '業務量約 +' + up.toFixed(1) + '%。' + (up < 0.8 ? '（短期內幫太多次，效果打折，下個月會恢復。）' : '') + (extra || '');
  }
  G.promote = function (cid) {
    if (G.S.cash < cost(50000)) return bad('宣傳要花 ' + G.twd(50000) + '，現金不夠。');
    var r = G.useHelp(cid, 'promote');
    if (!r.c) return bad(r.msg);
    var c = r.c, before = c.traction, p = useContact('media');
    G.S.cash -= cost(50000);
    spentOnCompany(cost(50000));
    c.traction *= 1 + (p ? 0.075 : 0.035) * G.HELP_POWER * G.aidUse(c);
    var text = (p ? '你請' + p.name + '（' + p.title + '）做了一篇專訪，' : '你出錢幫公司投放廣告、辦了一場發表會，') + effect(c, before);
    text += G.closeNeed(c, ['media'], p ? p.name : '廣告與發表會');
    G.pushUpdate(c, '協助宣傳', text);
    return ok(text);
  };
  G.findCustomer = function (cid) {
    var r = G.useHelp(cid, 'customer');
    if (!r.c) return bad(r.msg);
    var c = r.c, before = c.traction, p = useContact('customer');
    var win = G.chance(p ? 0.9 : clamp(0.35 + G.S.network / 250, 0.35, 0.75));
    var text;
    if (!win) text = '你帶著創辦人拜訪了幾家企業，這次沒有談成。' + (p ? '' : '認識「企業採購主管」會容易很多。');
    else {
      c.traction *= 1 + (p ? 0.09 : 0.055) * G.HELP_POWER * G.aidUse(c);
      text = (p ? '透過' + p.name + '（' + p.title + '）引薦，' : '拜訪了幾家企業後，') + '公司簽下一個新客戶，' + effect(c, before);
      text += G.closeNeed(c, ['customer'], p ? p.name + '引薦' : '你陪同拜訪');
    }
    G.pushUpdate(c, '尋找客戶', text);
    return ok(text);
  };

  // 挖角：從同業或對手投的公司把人請過來
  G.poachTargets = function (cid) {
    var S = G.S, c = G.company(cid), out = [], pos = G.hireWanted(c);
    S.rivals.forEach(function (r) {
      var t = G.listCompanies().filter(function (x) { return x.status === 'alive' && x.id !== cid && x.ind === c.ind && x.rivals && x.rivals[r.id] && x.rivals[r.id].shares > 0; })[0];
      if (t && out.length < 1) out.push({ key: t.id, label: t.name + '（' + r.name + '投的公司）的' + (pos || '主管'), note: '挖得到很有幫助，但' + r.name + '會記仇', rid: r.id, bonus: 0.15 });
    });
    out.push({ key: 'big', label: '大型企業的' + (pos || '主管'), note: '能力強，薪水高、比較難挖', bonus: -0.1 });
    out.push({ key: 'peer', label: '同業的' + (pos || '資深工程師'), note: '比較好談', bonus: 0.1 });
    return out;
  };
  G.poachOdds = function (cid, key) {
    var t = G.poachTargets(cid).filter(function (x) { return x.key === key; })[0];
    if (!t) return 0;
    return clamp(0.35 + G.S.network / 300 + (G.readyContact('engineer') ? 0.25 : 0) + t.bonus, 0.15, 0.9);
  };
  G.poach = function (cid, key) {
    var S = G.S, t = G.poachTargets(cid).filter(function (x) { return x.key === key; })[0];
    if (!t) return bad('這個對象現在不在了。');
    if (S.cash < cost(200000)) return bad('簽約金要 ' + G.twd(200000) + '，現金不夠。');
    var odds = G.poachOdds(cid, key);
    var r = G.useHelp(cid, 'poach');
    if (!r.c) return bad(r.msg);
    var c = r.c, before = c.traction, p = useContact('engineer'), text;
    if (!G.chance(odds)) {
      text = '你和對方吃了兩次飯，他最後決定留在原公司。簽約金沒有付出去。';
      G.pushUpdate(c, '挖角', text);
      return ok(text);
    }
    S.cash -= cost(200000);
    spentOnCompany(cost(200000));
    var f = G.aidUse(c), big = key === 'big' ? 1.3 : 1;
    c.hired = (c.hired || 0) + 1;
    c.eff = clamp(c.eff + 0.07 * f * big, 0.05, 0.9);
    G.lift(c, 0.008 * f * big);
    c.traction *= 1 + 0.045 * G.HELP_POWER * f * big;
    c.burn = Math.round(c.burn * 1.04);
    var pos = G.hireWanted(c);
    text = (p ? '靠' + p.name + '牽線，' : '') + (pos ? '挖到一位' + pos + '。' : '人挖到了。') + effect(c, before, '每月支出略增。');
    if (pos) text += G.closeNeed(c, ['hire'], '挖角到任');
    if (t.rid) {
      var rv = G.rival(t.rid), other = G.company(t.key);
      rv.relation = clamp(rv.relation - 12, -100, 100);
      rv.grudge = (rv.grudge || 0) + 15;
      if (other) other.traction *= 0.92;
      text += rv.name + '很不高興。';
    }
    G.pushUpdate(c, '挖角', text);
    return ok(text);
  };

  // ---------- 危機 ----------
  // 每個選項：label、花費（台幣）、精力、相關人脈、成功率
  var CRISIS = {
    defect: {
      title: '產品出現瑕疵', body: '{c}的產品爆出瑕疵，客戶開始抱怨，出貨被迫延後。',
      opts: [{ label: '派懂技術的人協助排除', energy: 3, role: 'engineer', p: 0.55 }, { label: '出錢補償客戶、先穩住關係', money: 300000, p: 0.75 }]
    },
    client: {
      title: '最大客戶要轉單', body: '{c}最大的客戶表示打算改用競爭對手的方案。',
      opts: [{ label: '幫忙開發替代客戶', energy: 3, role: 'customer', p: 0.5 }, { label: '陪創辦人登門挽留', energy: 2, p: 0.45 }]
    },
    talent: {
      title: '核心工程師被挖角', body: '一家大廠開出雙倍薪水，要挖走{c}的核心工程師。',
      opts: [{ label: '出錢加薪、發股票留人', money: 500000, p: 0.8 }, { label: '從你的人脈找人遞補', energy: 2, role: 'engineer', p: 0.5 }]
    },
    price: {
      title: '競爭者殺價搶市', body: '對手用低價搶{c}的客戶，業務開始受影響。',
      opts: [{ label: '和創辦人一起調整定位', energy: 2, p: 0.5 }, { label: '出錢做行銷反擊', money: 300000, role: 'media', p: 0.6 }]
    },
    lawsuit: {
      title: '被控專利侵權', body: '同業對{c}提出專利侵權告訴，管理層忙著應訴。',
      opts: [{ label: '介紹可靠的律師', energy: 2, role: 'lawyer', p: 0.6 }, { label: '出錢和解', money: 500000, p: 0.9 }]
    }
  };

  var fill = function (t, c) { return String(t).replace(/\{c\}/g, c.name).replace(/\{f\}/g, c.founder); };
  var find = function (list, id) { return (list || []).filter(function (x) { return x.id === id; })[0]; };
  // 公司越大、你持股越多，出手處理的花費越高
  function stakeScale(c) {
    var size = [0.5, 1, 1.7, 2.6, 3.5][Math.min(4, c.stage || 0)];
    var own = c.mine.shares > 0.15 ? 1.2 : c.mine.shares < 0.04 ? 0.7 : 1;
    return size * own;
  }
  var scaled = function (twd, k) { return twd ? Math.max(10000, Math.round(twd * k / 10000) * 10000) : 0; };
  // 依產業與階段挑一則：這家公司沒遇過的優先，其次是最久沒出現的；同產業的事件比重高
  function pickStory(list, c, usedKey) {
    var S = G.S, seen = c[usedKey] || (c[usedKey] = []), last = S[usedKey] || (S[usedKey] = {});
    var fit = (list || []).filter(function (x) { return (!x.ind || x.ind === c.ind || (x.ind.indexOf && typeof x.ind !== 'string' && x.ind.indexOf(c.ind) >= 0)) && (!x.minStage || c.stage >= x.minStage); });
    var pool = fit.filter(function (x) { return seen.indexOf(x.id) < 0 && (last[x.id] == null || S.day - last[x.id] > 500); });
    if (!pool.length) pool = fit.filter(function (x) { return seen.indexOf(x.id) < 0; });
    if (!pool.length) pool = fit;
    if (!pool.length) return null;
    var weighted = [];
    pool.forEach(function (x) { weighted.push(x); if (x.ind) { weighted.push(x); weighted.push(x); } });
    var it = G.pick(weighted);
    seen.push(it.id);
    if (seen.length > 40) seen.shift();
    last[it.id] = S.day;
    return it;
  }
  function optionLabel(o, money) {
    var tags = [], fx0 = o.fx || o.effect || {}, ff = (o.fail && o.fail.effect) || {};
    if (fx0.network < 0) tags.push('會失去 ' + (-fx0.network) + ' 位朋友');
    else if (ff.network < 0) tags.push('失敗會失去朋友');
    if (money) tags.push(G.twd(money));
    if (o.energy) tags.push('⚡' + o.energy);
    if (o.role && G.ROLES[o.role]) tags.push(G.readyContact(o.role) ? '有' + G.ROLES[o.role].name + '人脈，勝算高' : '有' + G.ROLES[o.role].name + '人脈會更好');
    return o.label + (tags.length ? '（' + tags.join('、') + '）' : '');
  }
  function roleHint(opts) {
    var miss = [];
    opts.forEach(function (o) { if (o.role && G.ROLES[o.role] && !G.readyContact(o.role) && miss.indexOf(G.ROLES[o.role].name) < 0) miss.push(G.ROLES[o.role].name); });
    return miss.length ? '（你目前沒有可拜託的' + miss.join('、') + '。想提高勝算，可以先到頂端「🤝 人脈」約飯認識，再回來處理。）' : '';
  }
  function companyFx(c, fx) {
    if (!fx) return;
    if (fx.burn) c.burn = Math.max(1, Math.round(c.burn * fx.burn));
    if (fx.quality) G.lift(c, fx.quality);
    if (fx.cash) c.cash = Math.max(0, c.cash + fx.cash * c.burn);
  }
  function playerFx(fx) {
    if (!fx) return;
    var p = {};
    ['reputation', 'network', 'shady'].forEach(function (k) { if (fx[k]) p[k] = fx[k]; });
    G.applyPlayerFx(p);
  }
  function fxNote(fx, mine) {
    var out = [];
    if (fx && fx.burn && fx.burn !== 1) out.push('公司每月支出 ' + (fx.burn > 1 ? '+' : '−') + Math.abs(Math.round((fx.burn - 1) * 100)) + '%');
    if (fx && fx.cash) out.push('公司現金 ' + (fx.cash > 0 ? '+' : '−') + Math.abs(fx.cash).toFixed(1) + ' 個月');
    if (mine && fx) [['reputation', '名聲'], ['network', '認識的人'], ['shady', '嫌疑值']].forEach(function (k) {
      if (fx[k[0]]) out.push(k[1] + ' ' + (fx[k[0]] > 0 ? '+' : '−') + Math.abs(fx[k[0]]));
    });
    return out.length ? '（' + out.join('、') + '）' : '';
  }

  G.crisis = function (c) {
    var S = G.S;
    if (c.own) return;
    if (S.decisions.some(function (d) { return (d.type === 'crisis' || d.type === 'dilemma') && d.cid === c.id; })) return;
    var k = pickStory(G.CRISIS, c, 'crisisSeen');
    if (!k) return;
    var size = G.range(k.size[0], k.size[1]), scale = stakeScale(c);
    var money = k.opts.map(function (o) { return scaled(o.money, scale); }).concat([0]);
    var labels = k.opts.map(function (o, i) { return optionLabel(o, money[i]); }).concat(['讓他們自己處理']);
    G.ask({
      type: 'crisis', cid: c.id, key: k.id, size: size, expires: S.day + 12,
      title: c.name + '：' + k.title,
      body: fill(G.pick(k.bodies), c) + '如果沒處理好，業務量可能掉約 ' + Math.round((1 - Math.exp(-size)) * 100) + '%。' + roleHint(k.opts),
      options: labels, spend: money,
      costs: money.map(function (m) { return m ? cost(m) : 0; }),
      energy: k.opts.map(function (o) { return o.energy || 0; }).concat([0])
    });
  };

  G.resolveCrisis = function (d, i, auto) {
    var S = G.S, c = G.company(d.cid), k = find(G.CRISIS, d.key) || CRISIS[d.key];      // CRISIS：舊存檔裡還沒處理的事件
    if (!c || !c.mine || c.status !== 'alive' || !k) return '這家公司的狀況已經變了。';
    var o = auto ? null : k.opts[i], extra = '';
    var hurt, text;
    if (o) {
      var paid = d.spend ? d.spend[i] : o.money;
      S.cash -= paid ? cost(paid) : 0;
      if (paid) spentOnCompany(cost(paid));
      S.energy -= o.energy || 0;
      companyFx(c, o.fx);
      playerFx(o.fx);
      extra = fxNote(o.fx, true);
      var p = o.role ? useContact(o.role) : null;
      var win = G.chance(clamp(o.p + (p ? 0.3 : 0), 0, 0.95));
      hurt = win ? 0.1 : 0.7;
      S.stats.helps++;
      var line = win ? o.win : o.lose;
      text = (p ? '你請' + p.name + '出手。' : '') + (line ? fill(G.pick(line), c) : win ? '處理得很順利，影響壓到最小。' : '盡力了，但效果有限。') + extra;
      if (win) S.reputation = clamp(S.reputation + 1, 0, 100);
    } else {
      var self = G.chance(c.q * 0.45);
      hurt = self ? 0.3 : 1;
      var own = k.self && (self ? k.self.win : k.self.lose);
      text = own ? fill(G.pick(own), c) : self ? c.founder + '自己把事情處理得不錯。' : '沒有人幫忙，事情一路擴大。';
    }
    var before = G.markVal(c), loss = d.size * hurt;
    c.traction = Math.max(0.15, c.traction * Math.exp(-loss));
    c.mark = Math.round(before * Math.exp(-loss * 0.7));
    G.recordOps(c);
    text += '業務量 -' + ((1 - Math.exp(-loss)) * 100).toFixed(1) + '%，估計市值 ' + G.money(before) + ' → ' + G.money(c.mark) + '。';
    G.pushUpdate(c, k.title, text);
    return text;
  };

  // ---------- 經營抉擇：每個選項都有好處也有代價 ----------
  var DILEMMA_GAP = 35;
  G.dilemmaTick = function () {
    var S = G.S;
    if (S.day - (S.dilemmaDay || 0) < DILEMMA_GAP || !G.chance(0.4)) return;
    if (S.decisions.some(function (d) { return d.type === 'dilemma'; })) return;
    var pool = G.portfolio().filter(function (c) {
      return c.status === 'alive' && c.mine.shares > 0 && !c.own && c.born !== S.day && S.day - (c.dilemmaDay || -999) > 150 &&
        !S.decisions.some(function (d) { return d.cid === c.id; });
    });
    if (!pool.length) return;
    var c = G.pick(pool), k = pickStory(G.DILEMMA, c, 'dilemmaSeen');
    if (!k) return;
    S.dilemmaDay = c.dilemmaDay = S.day;
    var money = k.opts.map(function (o) { return scaled(o.money, stakeScale(c)); }).concat([0]);
    G.ask({
      type: 'dilemma', cid: c.id, key: k.id, expires: S.day + 12,
      title: c.name + '：' + k.title, body: fill(G.pick(k.bodies), c) + roleHint(k.opts),
      options: k.opts.map(function (o, i) { return optionLabel(o, money[i]) + (o.p != null && o.p < 1 ? '・有風險' : ''); }).concat(['讓創辦人自己決定']),
      spend: money,
      costs: money.map(function (m) { return m ? cost(m) : 0; }),
      energy: k.opts.map(function (o) { return o.energy || 0; }).concat([0])
    });
  };

  G.resolveDilemma = function (d, i, auto) {
    var S = G.S, c = G.company(d.cid), k = find(G.DILEMMA, d.key);
    if (!c || !c.mine || c.status !== 'alive' || !k) return '這家公司的狀況已經變了。';
    var mine = !auto && i < k.opts.length;
    var o = mine ? k.opts[i] : G.pick(k.opts);
    var role = null;
    if (mine) {
      var paid = d.spend ? d.spend[i] : 0;
      if (paid) { S.cash -= cost(paid); spentOnCompany(cost(paid)); }
      S.energy -= o.energy || 0;
      role = o.role ? useContact(o.role) : null;
      if (o.energy || paid) S.stats.helps++;
    }
    var win = o.p == null || o.p >= 1 || G.chance(clamp(o.p + (role ? 0.2 : 0), 0, 0.97));
    var fx = (win || !o.fail ? o.effect : o.fail.effect) || {};
    var lines = (win || !o.fail ? o.text : o.fail.text) || [''];
    var before = G.markVal(c), move = (fx.business || 0) * 0.8 - 0.008;
    c.traction = Math.max(0.15, c.traction * Math.exp(move));
    c.mark = Math.round(before * Math.exp(move * 0.7));
    companyFx(c, fx);
    if (mine) playerFx(fx);
    G.recordOps(c);
    var head = mine ? '' : c.founder + '自己做了決定：「' + o.label + '」。';
    var text = head + (role ? role.name + '幫了忙。' : '') + fill(G.pick(lines), c) +
      '業務量 ' + (move >= 0 ? '+' : '−') + Math.abs((Math.exp(move) - 1) * 100).toFixed(1) + '%' + fxNote(fx, mine) + '。';
    G.pushUpdate(c, k.title, text);
    return text;
  };

  // ---------- 創辦人 ----------
  var STYLES = {
    grow: { name: '衝刺型', how: '先搶市占再談獲利，擴張很快，錢也燒得快。' },
    steady: { name: '穩健型', how: '每一步都算得很細，寧可慢也不讓現金見底。' },
    tech: { name: '技術型', how: '把產品做到最好放第一，業務推廣比較弱。' },
    sales: { name: '業務型', how: '親自跑客戶，營收拉得快，產品偶爾跟不上承諾。' }
  };
  G.STYLES = STYLES;
  G.founderStyle = function (c) {
    if (c.style) return c.style;
    var h = 0;
    for (var i = 0; i < c.id.length; i++) h = (h * 31 + c.id.charCodeAt(i)) % 997;
    return (c.style = Object.keys(STYLES)[h % 4]);
  };

  // 經營方向：每兩個月可以重新建議一次
  G.STRATEGY = {
    grow: { name: '衝成長', desc: '業務量每月多成長約 1%，支出多一成五', g: 0.01, burn: 1.15 },
    save: { name: '省現金', desc: '支出少兩成，撐得更久，成長稍慢', g: -0.008, burn: 0.8 },
    product: { name: '磨產品', desc: '體質慢慢變好（募資與長期表現較佳），短期成長不變', g: 0, burn: 1, q: 0.004 }
  };
  var STRATEGY_DAYS = 62;       // 兩個月（多兩天，確保兩次月結都算到）
  function capStrategy(c) { if (c.strategy) c.strategy.until = Math.min(c.strategy.until, G.S.day + STRATEGY_DAYS); }   // 舊存檔原本是半年
  G.strategyOf = function (c) { capStrategy(c); return c.strategy && c.strategy.until > G.S.day ? c.strategy : null; };
  function endStrategy(c) {
    if (!c.strategy) return;
    c.burn = Math.round(c.burn / G.STRATEGY[c.strategy.key].burn);
    c.strategy = null;
  }
  // 每月：回傳這個月額外的成長率
  G.strategyMonth = function (c) {
    if (!c.strategy) return 0;
    capStrategy(c);
    if (c.strategy.until <= G.S.day) { endStrategy(c); return 0; }
    var s = G.STRATEGY[c.strategy.key];
    if (s.q) G.lift(c, s.q);
    return s.g;
  };
  G.setStrategy = function (cid, key) {
    var S = G.S, c = G.needMine(cid), s = G.STRATEGY[key];
    if (!c || !s) return bad('現在沒辦法。');
    if (G.strategyOf(c)) return bad('方向才剛定下，' + G.dateText(c.strategy.until) + ' 之後再檢討。');
    if (c.mine.pitched != null && S.day - c.mine.pitched < 60) return bad(c.founder + '最近才婉拒過你的建議，' + (60 - (S.day - c.mine.pitched)) + ' 天後再談。');
    if (S.energy < 2) return bad('精力不夠。');
    S.energy -= 2;
    var agree = c.mine.board || G.chance(clamp(0.45 + S.reputation / 200 + (G.founderStyle(c) === 'steady' && key === 'save' ? 0.2 : 0), 0, 0.95));
    if (!agree) {
      c.mine.pitched = S.day;
      return ok(c.founder + '聽完後說想照原本的步調走。有董事會席次的話，他就得照辦。');
    }
    endStrategy(c);
    c.strategy = { key: key, until: S.day + STRATEGY_DAYS };
    c.burn = Math.round(c.burn * s.burn);
    var text = '接下來兩個月的方向定為「' + s.name + '」：' + s.desc + '。';
    G.pushUpdate(c, '經營方向', text);
    return ok(text);
  };

  // 會議內容：創辦人怎麼帶公司、接下來打算做什麼、希望你幫什麼
  G.founderBrief = function (c) {
    var style = STYLES[G.founderStyle(c)], run = G.runway(c), growth = c.traction / c.lastTraction - 1;
    var plan, need;
    if (run < 5) { plan = '先把錢找到：縮減非必要支出，同時開始接觸投資人。'; need = '希望你協助募資，或直接追加投資。'; }
    else if (growth < 0.05) {
      plan = { grow: '加大行銷、多聘業務，硬把成長拉起來。', steady: '守住現有客戶，調整定價，不急著擴張。', tech: '花三個月重做核心功能，做好再推。', sales: '親自拜訪二十家目標客戶，先拿下幾張指標訂單。' }[c.style];
      need = '最缺客戶和曝光，希望你幫忙找客戶或宣傳。';
    } else {
      plan = { grow: '趁勢擴編，進入第二個市場。', steady: '把毛利做上來，一步一步擴大。', tech: '推出下一代產品，拉開與對手的差距。', sales: '複製現在的成功案例到更多產業。' }[c.style];
      need = '要接的單變多，希望你幫忙找人。';
    }
    var worry = run < 7 ? '現金只剩約 ' + run.toFixed(1) + ' 個月。' : G.startupDemand(c) < -0.15 ? '產業需求在轉弱，客戶決策變慢。' : c.q < 0.4 ? '團隊分工混亂，幾個里程碑都延後了。' : '怕大公司切進來做一樣的東西。';
    // 有擴充的說法就換著講；同一家公司同一季固定同一句
    var B = G.BRIEF;
    if (B) {
      var seed = 0, i;
      for (i = 0; i < c.id.length; i++) seed = (seed * 31 + c.id.charCodeAt(i)) % 100003;
      seed += Math.floor(G.S.day / 90);
      var say = function (list, fallback, salt) { return list && list.length ? list[(seed + (salt || 0)) % list.length] : fallback; };
      var state = run < 5 ? 'broke' : growth < 0.05 ? 'stalled' : 'growing';
      var key = G.founderStyle(c);
      plan = say(B.plan && B.plan[key] && B.plan[key][state], plan);
      var kind = run < 7 ? 'broke' : G.startupDemand(c) < -0.15 ? 'demand' : c.q < 0.4 ? 'team' : 'other';
      var more = say(B.worry && B.worry[kind], null, 7);
      if (more) worry = kind === 'broke' ? worry + more : more;
    }
    if (G.NEEDS) {
      var req = G.needOf(c);
      need = req.done != null ? '上次拜託你的事已經解決了，目前沒有新的。' : req.def.ask;
    }
    return { style: style, plan: plan, worry: worry, need: need };
  };

  // ---------- 創辦人指定的需求 ----------
  var NEED_LIFE = 90, NEED_GAP = 60, NEED_RETRY = 14;
  // 可以用人脈或花錢解決的幾種需求（客戶、曝光、資金走原本的幫忙按鈕）
  G.NEED_ROUTES = {
    hire: {
      contact: { energy: 2, p: 0.85 },
      agency: { name: '獵才公司', energy: 1, fee: 150000, onWin: true, p: 0.75 },
      self: { name: '自己打聽、幫忙面試', energy: 3, p: 0.35 }
    },
    advisor: {
      contact: { energy: 2, p: 0.9 },
      agency: { name: '顧問公司', energy: 1, fee: 120000, p: 0.8 },
      self: { name: '自己陪他想', energy: 3, p: 0.35 }
    },
    lawyer: {
      contact: { energy: 2, p: 0.9 },
      agency: { name: '律師事務所', energy: 1, fee: 100000, p: 0.85 }
    }
  };
  function needState(c) { return G.runway(c) < 5 ? 'broke' : c.traction / c.lastTraction - 1 < 0.05 ? 'stalled' : 'growing'; }
  G.needOf = function (c) {
    var day = G.S.day, n = c.need, state = needState(c), def = n && find(G.NEEDS, n.id);
    var flip = n && (state === 'broke') !== (n.state === 'broke');
    var stale = !def || (n.done != null ? day - n.done >= NEED_GAP || (flip && state === 'broke') : flip || day - n.day >= NEED_LIFE);
    if (stale) {
      var list = G.NEEDS.filter(function (x) { return x.state === state; }), seed = 0;
      for (var i = 0; i < c.id.length; i++) seed = (seed * 31 + c.id.charCodeAt(i)) % 100003;
      c.needN = (c.needN || 0) + 1;
      def = list[(seed + c.needN) % list.length];
      n = c.need = { id: def.id, state: state, day: day };
    }
    return {
      def: def, done: n.done != null ? n.done : null, found: n.found || '',
      wait: n.tried != null ? Math.max(0, NEED_RETRY - (day - n.tried)) : 0,
      next: n.done != null ? NEED_GAP - (day - n.done) : 0
    };
  };
  G.hireWanted = function (c) {
    if (!G.NEEDS || !c) return '';
    var n = G.needOf(c);
    return n.done == null && n.def.kind === 'hire' ? n.def.pos : '';
  };
  // 幫的忙剛好是創辦人要的：標記解決
  G.closeNeed = function (c, kinds, found) {
    if (!G.NEEDS || !c.mine || !c.mine.shares) return '';
    var n = G.needOf(c);
    if (n.done != null || kinds.indexOf(n.def.kind) < 0) return '';
    c.need.done = G.S.day;
    c.need.found = found;
    G.S.reputation = clamp(G.S.reputation + 1, 0, 100);
    return '✅ 這正是創辦人要的「' + n.def.pos + '」，需求解決。';
  };
  G.needOdds = function (c, key) {
    var r = G.NEED_ROUTES[G.needOf(c).def.kind];
    if (!r || !r[key]) return 0;
    return clamp(r[key].p + (key === 'self' ? G.S.network / 300 : 0), 0, 0.95);
  };
  G.meetNeed = function (cid, key) {
    var S = G.S, c = G.needMine(cid);
    if (!c) return bad('現在沒辦法。');
    var n = G.needOf(c), def = n.def, route = (G.NEED_ROUTES[def.kind] || {})[key];
    if (!route || n.done != null) return bad('目前沒有這個需求。');
    if (n.wait) return bad('剛試過，' + n.wait + ' 天後再找。');
    if (key === 'contact' && !G.readyContact(def.role)) return bad('目前沒有可以拜託的' + G.ROLES[def.role].name + '。');
    if (S.energy < route.energy) return bad('精力不夠。');
    var fee = route.fee || 0;
    if (S.cash < cost(fee)) return bad(route.name + '要 ' + G.twd(fee) + '，現金不夠。');
    var odds = G.needOdds(c, key);
    S.energy -= route.energy;
    S.stats.helps++;
    var p = key === 'contact' ? useContact(def.role) : null;
    var win = G.chance(odds);
    if (fee && (win || !route.onWin)) { S.cash -= cost(fee); spentOnCompany(cost(fee)); }
    var via = p ? '你請' + p.name + '（' + p.title + '）幫忙，' : key === 'agency' ? '你委託' + route.name + '，' : '你自己四處打聽，';
    if (!win) {
      c.need.tried = S.day;
      var miss = via + '這次沒有找到合適的「' + def.pos + '」。' + NEED_RETRY + ' 天後可以再試。' + (fee && route.onWin ? '沒找到人，不收費。' : '');
      G.pushUpdate(c, '幫忙找' + def.pos, miss);
      return ok(miss);
    }
    var f = G.aidUse(c), before = c.traction, name, extra = '';
    if (def.kind === 'hire') {
      name = newName();
      G.lift(c, 0.01 * f);
      c.eff = clamp(c.eff + 0.09 * f, 0.05, 0.9);
      c.hired = (c.hired || 0) + 1;
      c.traction *= 1 + 0.07 * G.HELP_POWER * f;
      c.burn = Math.round(c.burn * 1.03);
      extra = '每月支出略增。';
    } else {
      name = p ? p.name : route.name || '你本人';
      G.lift(c, (def.kind === 'advisor' ? 0.012 : 0.01) * f);
      c.traction *= 1 + (def.kind === 'advisor' ? 0.05 : 0.02) * G.HELP_POWER * f;
    }
    var found = def.kind === 'hire' ? name + '到任' : name + '協助';
    var head = def.kind === 'hire' ? '找到' + def.pos + name + '。' : def.pos + '的問題由' + name + '協助處理。';
    var text = via + head + effect(c, before, extra) + G.closeNeed(c, [def.kind], found);
    G.pushUpdate(c, '幫忙找' + def.pos, text);
    return ok(text);
  };

  // 接班人人選
  var PAST = ['大型電商前營運長', '晶片公司前事業群主管', '連續創業者，上一家公司被併購', '顧問公司前合夥人', '金融科技公司前產品長', '製造業前廠長', '國際藥廠前區域總經理', '軟體公司前業務副總'];
  G.successors = function (cid) {
    var c = G.company(cid);
    if (c.candidates && c.candidates.day === G.S.day) return c.candidates.list;
    var keys = Object.keys(STYLES), list = [];
    for (var i = 0; i < 3; i++) {
      var q = clamp(c.q + G.gauss() * 0.16 + 0.02, 0.05, 0.92), seen = q + G.gauss() * 0.1;
      var name;
      do { name = G.pick(SUR) + G.pick(GIVEN); } while (name === c.founder || list.some(function (x) { return x.name === name; }));
      list.push({
        name: name, bg: G.pick(PAST), style: keys[G.int(0, 3)], q: q, integ: G.range(0.45, 1),
        ref: seen > 0.65 ? '前同事評價很高' : seen > 0.45 ? '前同事評價普通偏好' : seen > 0.3 ? '前同事評價有好有壞' : '前同事不太願意多談'
      });
    }
    c.candidates = { day: G.S.day, list: list };
    return list;
  };
  G.replaceWait = function (c) { var d = c.mine && c.mine.replacedDay; return d == null ? 0 : Math.max(0, 180 - (G.S.day - d)); };
  G.replaceFounder = function (cid, index) {
    var S = G.S, c = G.needMine(cid);
    if (!c) return bad('現在沒辦法。');
    if (!c.mine.board) return bad('你沒有董事會席次（單家投資滿 ' + G.money(100000) + ' 或持股 10% 才有）。');
    if (G.replaceWait(c)) return bad('新人才剛上任，' + G.replaceWait(c) + ' 天後才能再換。');
    if (S.energy < 4) return bad('精力不夠。');
    var pick = G.successors(cid)[index || 0];
    if (!pick) return bad('沒有這個人選。');
    S.energy -= 4;
    var old = c.founder;
    c.founder = pick.name;
    c.bg = pick.bg;
    c.style = pick.style;
    c.q = pick.q;
    c.integ = pick.integ;
    c.successor = true;
    c.candidates = null;
    c.mine.replacedDay = S.day;
    c.traction *= 0.93;
    S.reputation = clamp(S.reputation - 2, 0, 100);
    var text = old + '卸任，' + pick.name + '（' + pick.bg + '，' + STYLES[pick.style].name + '）接任執行長。團隊需要適應，業務量短期小幅下滑。';
    G.pushUpdate(c, '更換執行長', text);
    return ok(text);
  };
})(typeof window !== 'undefined' ? (window.G = window.G || {}) : (globalThis.G = globalThis.G || {}));
