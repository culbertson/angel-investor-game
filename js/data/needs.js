// 創辦人指定的需求：每一條都有明確的對象（pos）和解決方式（kind）
// kind：hire 找人 / customer 找客戶 / media 曝光 / advisor 顧問 / lawyer 律師 / investor 資金
// role：哪一種人脈幫得上忙
(function (G) {
  function n(id, state, kind, role, pos, ask) { return { id: id, state: state, kind: kind, role: role, pos: pos, ask: ask }; }
  G.NEEDS = [
    n('b_lead', 'broke', 'investor', 'investor', '下一輪領投方', '最需要下一輪的資金，希望你幫忙引介領投方。'),
    n('b_follow', 'broke', 'investor', 'investor', '老股東追加資金', '希望你考慮追加投資，有老股東先表態，其他人比較願意跟。'),
    n('b_bridge', 'broke', 'investor', 'investor', '過渡資金', '想請你介紹願意做短期過渡資金的投資人，撐到下一個里程碑。'),
    n('b_deck', 'broke', 'advisor', 'advisor', '募資顧問', '請找人幫忙看募資簡報與估值，我們怕開價開錯，拖到沒時間重來。'),

    n('s_door', 'stalled', 'customer', 'customer', '大企業客戶窗口', '最需要有人幫忙敲開大企業採購的門，希望你介紹窗口。'),
    n('s_trial', 'stalled', 'customer', 'customer', '試用客戶', '想請你介紹兩三家可以試用的公司，拿到案例之後我們自己接著談。'),
    n('s_channel', 'stalled', 'customer', 'customer', '通路或經銷商', '如果認識通路或經銷商，請幫忙牽線，靠自己鋪貨太慢。'),
    n('s_press', 'stalled', 'media', 'media', '媒體曝光', '產品沒有人知道，希望你協助曝光，讓潛在客戶先聽過名字。'),
    n('s_story', 'stalled', 'media', 'media', '對外宣傳定位', '我們不太會說故事，希望你幫忙調整對外的定位與宣傳內容。'),
    n('s_advisor', 'stalled', 'advisor', 'advisor', '產業顧問', '想請你幫忙找一位熟悉這個產業的顧問，告訴我們客戶到底怎麼做決定。'),
    n('s_legal', 'stalled', 'lawyer', 'lawyer', '合約律師', '幾份大合約的條款我們看不懂，想請你介紹律師幫忙看。'),

    n('g_sales', 'growing', 'hire', 'customer', '業務主管', '缺一位能帶業務團隊的主管，希望你幫忙推薦人選。'),
    n('g_buyer', 'growing', 'hire', 'customer', '採購主管', '叫貨量變大，缺一位能談價格、管供應商的採購主管。'),
    n('g_eng', 'growing', 'hire', 'engineer', '資深工程師', '工程人力跟不上，若認識資深工程師，請幫忙引介。'),
    n('g_cfo', 'growing', 'hire', 'investor', '財務主管', '需要一位有制度經驗的財務主管，希望你幫忙找。'),
    n('g_coo', 'growing', 'hire', 'advisor', '營運長', '想找營運長分擔管理工作，請幫忙留意合適的人。'),
    n('g_mkt', 'growing', 'hire', 'media', '行銷主管', '客戶越來越多，卻沒有人專責行銷，想找一位行銷主管。'),
    n('g_legal', 'growing', 'hire', 'lawyer', '法務主管', '缺懂法規與合約的人，希望你介紹可全職的人選。'),
    n('g_site', 'growing', 'hire', 'customer', '新據點負責人', '要開新據點，需要當地能獨當一面的負責人，請幫忙打聽。'),
    n('g_law', 'growing', 'lawyer', 'lawyer', '專利律師', '競爭者開始注意我們，想請你介紹專利律師先把權利布好。')
  ];
})(typeof window !== 'undefined' ? (window.G = window.G || {}) : (globalThis.G = globalThis.G || {}));
