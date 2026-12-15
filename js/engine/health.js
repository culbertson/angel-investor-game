// 健康：每週起伏、生病、住院、保養
(function (G) {
  var clamp = G.clamp;
  var ILLNESS = [
    ['重感冒', '高燒與咳嗽影響了本週的行程。'], ['腰部拉傷', '久坐加上勞累，行動不便。'], ['腸胃炎', '連日應酬後腸胃不適。'],
    ['失眠', '長期壓力導致睡眠品質下降。'], ['偏頭痛', '連續審閱資料後發作。']
  ];

  G.inHospital = function () { return (G.S.hospitalUntil || 0) > G.S.day; };

  function admit(reason) {
    var S = G.S;
    var days = G.int(14, 35);
    var bill = G.int(8, 30) * 100;      // 台幣約 2.4～9 萬
    S.hospitalUntil = S.day + days;
    S.cash -= bill;
    if (S.cash < 0) G.coverShortfall();
    S.energy = 0;
    S.stats.hospital = (S.stats.hospital || 0) + 1;
    G.log({ type: 'msg', title: '🏥 你住院了', body: reason + ' 要住 ' + days + ' 天，醫藥費 ' + G.money(bill) + '。住院期間沒有精力調查或幫忙公司，投資決定還是可以用手機做。', major: true, stop: true });
  }

  // 每週一，在精力重置之前呼叫
  G.healthWeek = function () {
    var S = G.S;
    if (G.inHospital()) return;
    var year = S.day / 365;
    var load = S.energy <= 4 ? -0.55 : S.energy >= 14 ? 0.4 : -0.1;       // 上週把精力榨乾很傷身
    var age = -0.1 - year * 0.03;
    var stress = S.loan > 200000 ? -0.6 : 0;
    S.health += (70 - S.health) * 0.04 + load + age + stress + G.gauss() * 2.2;
    var guarded = (S.checkupUntil || 0) > S.day;
    if (G.chance(guarded ? 0.006 : 0.013)) {
      var ill = G.pick(ILLNESS), hit = G.int(8, 22);
      S.health -= hit;
      G.log({ type: 'life', title: '身體警訊：' + ill[0], body: ill[1] + '（健康 -' + hit + '）' });
    }
    S.health = clamp(S.health, 5, 100);
    if (S.health < 25) admit('身體撐不住了，被送進急診。');
    else if (S.health < 40) {
      if (G.chance(0.04)) admit('長期硬撐，醫生要你立刻住院。');
      else if (!S.healthWarned || S.day - S.healthWarned > 90) {
        S.healthWarned = S.day;
        G.log({ type: 'msg', title: '健康亮紅燈', body: '你最近臉色很差。點上方的「健康」可以安排運動、健檢或休假，再不管可能會住院。', stop: true });
      }
    }
  };

  G.healthDay = function () {
    var S = G.S;
    if (S.hospitalUntil && S.day >= S.hospitalUntil) {
      S.hospitalUntil = 0;
      S.health = clamp(Math.max(S.health, G.int(62, 76)), 5, 100);
      S.energy = 10;
      G.log({ type: 'msg', title: '出院了', body: '醫生叮嚀：規律作息、減少應酬飲酒。', stop: true });
    }
  };

  G.CARE = {
    exercise: { name: '去運動', icon: '🏃', cost: 0, energy: 2, gain: 3, wait: 7, desc: '健康 +3，花 2 點精力，每週一次。' },
    checkup: { name: '全身健檢', icon: '🩺', cost: 500, energy: 1, gain: 4, wait: 30, desc: '健康 +4，三個月內生病機率減半，每月一次。' },
    vacation: { name: '出國休假', icon: '🏝️', cost: 2000, energy: 5, gain: 18, wait: 30, desc: '健康 +18，花 5 點精力，每月一次。' }
  };

  G.care = function (id) {
    var S = G.S, a = G.CARE[id];
    if (!a) return { ok: false, msg: '沒有這個選項。' };
    if (G.inHospital()) return { ok: false, msg: '你還在住院，先好好躺著。' };
    var last = (S.careLast || (S.careLast = {}))[id];
    if (last != null && S.day - last < a.wait) return { ok: false, msg: '還要 ' + (a.wait - (S.day - last)) + ' 天才能再安排。' };
    if (S.cash < a.cost) return { ok: false, msg: '現金不夠。' };
    if (S.energy < a.energy) return { ok: false, msg: '這週精力不夠。' };
    S.cash -= a.cost;
    S.energy -= a.energy;
    S.health = clamp(S.health + a.gain, 5, 100);
    S.careLast[id] = S.day;
    if (id === 'checkup') S.checkupUntil = S.day + 90;
    return { ok: true, msg: a.name + '完成，健康 +' + a.gain + '。' };
  };
})(typeof window !== 'undefined' ? (window.G = window.G || {}) : (globalThis.G = globalThis.G || {}));
