(function (G) {
  // 題材：股價跟著題材熱度走。ind＝連動的產業熱度（null＝只看自己）
  G.THEMES = {
    aiserver:  { name: 'AI 伺服器', ind: 'ai' },
    semi:      { name: '先進製程與晶片設計', ind: 'chip' },
    advpack:   { name: '先進封裝', ind: 'chip' },
    glass:     { name: '玻璃基板', ind: 'chip' },
    cpo:       { name: '矽光子與高速光通訊', ind: 'ai' },
    cooling:   { name: '液冷散熱', ind: 'ai' },
    memory:    { name: '記憶體', ind: 'chip' },
    leo:       { name: '低軌衛星', ind: 'space' },
    defense:   { name: '軍工與無人機', ind: null },
    security:  { name: '資安與軟體', ind: 'security' },
    robotics:  { name: '機器人與自動化', ind: 'robot' },
    ev:        { name: '電動車與車用電子', ind: 'mobility' },
    grid:      { name: '重電與電網', ind: 'energy' },
    newenergy: { name: '儲能與新能源', ind: 'energy' },
    biomed:    { name: '生技醫療', ind: 'bio' },
    consumer:  { name: '民生消費', ind: 'food', mature: true },
    electronics: { name: '消費性電子', ind: null, mature: true },
    gaming:    { name: '遊戲娛樂', ind: 'game' },
    commerce:  { name: '電商與物流', ind: 'ecom' },
    finance:   { name: '金融', ind: 'fintech', mature: true },
    quantum:   { name: '量子運算', ind: null },
    display:   { name: '面板顯示', ind: null, mature: true },
    telecom:   { name: '電信網通', ind: null, mature: true },
    shipping:  { name: '航運', ind: null, mature: true },
    materials: { name: '鋼鐵塑化原物料', ind: null, mature: true },
    property:  { name: '營建資產', ind: null, mature: true }
  };

  // 股市頁的大分類
  G.GROUPS = [
    { id: 'chip', icon: '🔲', name: '半導體與零件', sectors: ['icdesign', 'foundry', 'packtest', 'memorymod', 'passive', 'pcb'] },
    { id: 'comm', icon: '📡', name: '光電與通訊', sectors: ['optical', 'panel', 'satant', 'netcom', 'telco', 'lens'] },
    { id: 'it', icon: '💻', name: '電腦、AI 與軟體', sectors: ['server', 'thermal', 'power', 'casing', 'software', 'gameco'] },
    { id: 'auto', icon: '⚙️', name: '車用、機械與軍工', sectors: ['autopart', 'machine', 'aero'] },
    { id: 'energy', icon: '⚡', name: '重電與能源', sectors: ['heavy', 'solar'] },
    { id: 'bio', icon: '🧬', name: '生技醫療', sectors: ['pharma', 'meddev'] },
    { id: 'trad', icon: '🚢', name: '傳產與航運', sectors: ['steel', 'chemical', 'shipco', 'textile'] },
    { id: 'life', icon: '🏦', name: '金融、消費與營建', sectors: ['bank', 'food', 'retail', 'tourism', 'construct'] }
  ];

  // 本業：theme＝目前屬於哪個題材；paths＝可能轉型的方向
  function s(name, theme, paths) { return { name: name, theme: theme, paths: paths }; }
  // 本業已經明確屬於新興題材的公司（其他公司依產業歸類）
  G.STOCK_THEME = {
    L_optical_01: 'cpo', L_optical_03: 'cpo', L_optical_09: 'cpo', L2_optical_02: 'cpo', L2_optical_06: 'cpo', L2_foundry_05: 'cpo',
    L_thermal_01: 'cooling', L_thermal_03: 'cooling', L_thermal_06: 'cooling', L2_thermal_01: 'cooling', L2_thermal_04: 'cooling', L2_thermal_05: 'cooling',
    L_machine_04: 'robotics', L_machine_06: 'robotics', L2_machine_02: 'robotics',
    L_retail_01: 'commerce', L_retail_06: 'commerce', L2_shipco_03: 'commerce',
    L_panel_11: 'glass'
  };

  // 供應鏈：各產業的營收跟哪些題材的需求連動（比重合計不超過 1，其餘看自家經營與景氣）
  G.SUPPLY = {
    optical:   { cpo: 0.5, telecom: 0.3, aiserver: 0.2 },
    panel:     { display: 0.8, advpack: 0.1, glass: 0.1 },
    satant:    { leo: 0.8, defense: 0.15 },
    icdesign:  { semi: 0.5, aiserver: 0.4 },
    foundry:   { semi: 0.55, aiserver: 0.35, advpack: 0.1 },
    packtest:  { advpack: 0.65, aiserver: 0.35 },
    pcb:       { aiserver: 0.6, telecom: 0.2, leo: 0.1, glass: 0.1 },
    thermal:   { aiserver: 0.4, cooling: 0.4, electronics: 0.2 },
    power:     { aiserver: 0.45, grid: 0.2, ev: 0.15, electronics: 0.2 },
    server:    { aiserver: 0.85, cooling: 0.1 },
    memorymod: { memory: 0.65, aiserver: 0.35 },
    passive:   { aiserver: 0.35, ev: 0.35, telecom: 0.3 },
    netcom:    { telecom: 0.4, aiserver: 0.25, cpo: 0.2, leo: 0.15 },
    lens:      { electronics: 0.6, ev: 0.25, robotics: 0.15 },
    casing:    { aiserver: 0.45, electronics: 0.45, robotics: 0.1 },
    machine:   { materials: 0.4, robotics: 0.35, semi: 0.15, defense: 0.1 },
    heavy:     { grid: 0.8, newenergy: 0.2 },
    solar:     { newenergy: 0.8, grid: 0.2 },
    autopart:  { ev: 0.8, robotics: 0.1 },
    shipco:    { shipping: 0.85, commerce: 0.1 },
    steel:     { materials: 0.7, property: 0.15, grid: 0.15 },
    chemical:  { materials: 0.7, semi: 0.15, glass: 0.1 },
    bank:      { finance: 1 },
    telco:     { telecom: 0.8 },
    food:      { consumer: 0.6 },
    retail:    { consumer: 0.6, commerce: 0.3 },
    pharma:    { biomed: 0.85 },
    meddev:    { biomed: 0.8, robotics: 0.1 },
    software:  { security: 0.6, aiserver: 0.35 },
    gameco:    { gaming: 0.9 },
    construct: { property: 0.8, grid: 0.1 },
    textile:   { consumer: 0.6, defense: 0.1 },
    tourism:   { consumer: 0.7 },
    aero:      { defense: 0.75, leo: 0.2 }
  };
  // 單一公司的連動清單 [[題材, 比重]]，大的在前
  G.exposure = function (st) {
    var base = G.SUPPLY[st.sector] || {}, own = (G.SECTORS[st.sector] || {}).theme;
    var moved = st.theme && st.theme !== own;              // 本業屬新興題材，或已轉型
    var salt = 0, out = {};
    for (var i = 0; i < st.id.length; i++) salt = (salt * 31 + st.id.charCodeAt(i)) % 9973;
    Object.keys(base).forEach(function (k, n) {
      var deep = 0.6 + ((salt >> n) % 9) / 10;             // 同產業的公司，切入深淺不同
      out[k] = base[k] * deep * (moved ? 0.35 : 1);
    });
    if (moved) out[st.theme] = (out[st.theme] || 0) + 0.65;
    var total = Object.keys(out).reduce(function (a, k) { return a + out[k]; }, 0);
    return Object.keys(out).map(function (k) { return [k, total > 1 ? out[k] / total : out[k]]; })
      .sort(function (a, b) { return b[1] - a[1]; });
  };
  // 訂單需求：-1（全面降溫）到 1（全面火熱），0 為平常
  G.demand = function (st) {
    var th = G.S.market.themes;
    return G.exposure(st).reduce(function (a, e) { return a + e[1] * ((th[e[0]] == null ? 50 : th[e[0]]) - 50) / 50; }, 0);
  };

  G.SECTORS = {
    optical:   s('光通訊', 'telecom', ['cpo', 'leo']),
    panel:     s('面板', 'display', ['leo', 'glass', 'advpack']),
    satant:    s('衛星天線', 'leo', ['defense', 'ev']),
    icdesign:  s('IC 設計', 'semi', ['aiserver', 'ev', 'quantum']),
    foundry:   s('晶圓代工', 'semi', ['advpack', 'quantum']),
    packtest:  s('封裝測試', 'advpack', ['glass', 'cpo']),
    pcb:       s('電路板', 'telecom', ['aiserver', 'glass', 'leo']),
    thermal:   s('散熱模組', 'electronics', ['cooling', 'ev']),
    power:     s('電源供應器', 'electronics', ['aiserver', 'grid', 'ev']),
    server:    s('伺服器代工', 'aiserver', ['cooling', 'robotics']),
    memorymod: s('記憶體', 'memory', ['aiserver', 'ev']),
    passive:   s('被動元件', 'telecom', ['ev', 'aiserver']),
    netcom:    s('網通設備', 'telecom', ['leo', 'cpo', 'security']),
    lens:      s('光學鏡頭', 'electronics', ['ev', 'robotics', 'cpo']),
    casing:    s('機殼機構件', 'electronics', ['aiserver', 'robotics', 'leo']),
    machine:   s('工具機', 'materials', ['robotics', 'defense', 'semi']),
    heavy:     s('重電設備', 'grid', ['newenergy']),
    solar:     s('太陽能', 'newenergy', ['grid', 'advpack']),
    autopart:  s('汽車零件', 'ev', ['robotics', 'defense']),
    shipco:    s('航運', 'shipping', ['newenergy', 'commerce']),
    steel:     s('鋼鐵', 'materials', ['grid', 'defense', 'property']),
    chemical:  s('塑化材料', 'materials', ['glass', 'newenergy', 'biomed']),
    bank:      s('金融', 'finance', ['security']),
    telco:     s('電信', 'telecom', ['leo', 'security', 'aiserver']),
    food:      s('食品', 'consumer', ['biomed', 'commerce']),
    retail:    s('零售通路', 'consumer', ['commerce', 'finance']),
    pharma:    s('製藥生技', 'biomed', ['quantum', 'consumer']),
    meddev:    s('醫療器材', 'biomed', ['robotics']),
    software:  s('軟體服務', 'security', ['aiserver', 'finance']),
    gameco:    s('遊戲', 'gaming', ['aiserver', 'security']),
    construct: s('營建', 'property', ['grid', 'aiserver']),
    textile:   s('紡織', 'consumer', ['defense', 'biomed', 'leo']),
    tourism:   s('觀光餐旅', 'consumer', ['property', 'gaming']),
    aero:      s('航太軍工', 'defense', ['leo', 'robotics'])
  };
})(typeof window !== 'undefined' ? (window.G = window.G || {}) : (globalThis.G = globalThis.G || {}));
