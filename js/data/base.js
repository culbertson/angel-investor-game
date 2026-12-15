(function (G) {
  G.INDUSTRIES = {
    ai: 'AI 模型與應用', chip: '晶片半導體', bio: '生技醫療', ecom: '電商零售',
    fintech: '金融科技', energy: '能源', robot: '機器人', space: '太空',
    game: '遊戲娛樂', food: '食品農業', security: '資安', mobility: '交通移動'
  };
  G.STAGES = ['種子輪', 'A 輪', 'B 輪', 'C 輪', '上市前'];
  G.ASPECTS = { team: '團隊', product: '產品', market: '市場', finance: '財務', integrity: '誠信' };

  // 劇本階段：heat 與指標會慢慢往這些目標靠近
  G.PHASES = {
    rush:      { liquidity: 75, economy: 25, rate: 3.5, heat: { ai: 85, chip: 85, energy: 65, robot: 55, security: 60 } },
    burst:     { liquidity: 25, economy: -35, rate: 4.5, heat: { ai: 25, chip: 30, energy: 45, food: 55, security: 55, robot: 35, space: 35 } },
    soft:      { liquidity: 55, economy: 5, rate: 3.2, heat: { ai: 60, chip: 55, bio: 60, fintech: 58, robot: 55 } },
    mania:     { liquidity: 92, economy: 40, rate: 2.5, heat: { ai: 96, chip: 92, robot: 75, space: 65, game: 60 } },
    backlash:  { liquidity: 45, economy: -15, rate: 3.5, regulation: 70, heat: { ai: 45, security: 80, food: 65, game: 62, robot: 40, fintech: 35 } },
    diffusion: { liquidity: 65, economy: 20, rate: 3.0, heat: { robot: 88, ai: 65, mobility: 72, ecom: 55, chip: 62 } },
    longevity: { liquidity: 70, economy: 15, rate: 3.0, heat: { bio: 94, food: 66, ai: 58 } },
    fusion:    { liquidity: 70, economy: 25, rate: 2.8, heat: { energy: 95, mobility: 70, chip: 60 } },
    orbit:     { liquidity: 72, economy: 20, rate: 3.0, heat: { space: 94, robot: 70, security: 62, energy: 60 } }
  };

  // cash＝起始存款（內部金額，×30＝台幣）；salary、expenses 直接是台幣。大家都住家裡，沒有房租
  G.CHARS = {
    engineer: { name: '工程師', desc: '看得懂技術。調查「產品」「團隊」更準、更省力。', cash: 15000000 / 30, salary: 70000, reputation: 30, network: 25, sharp: ['product', 'team'],
      expenses: [['孝親費', 8000], ['伙食', 8000], ['交通', 3000], ['手機網路', 1500], ['保險', 2000], ['娛樂社交', 4500]] },
    banker:   { name: '銀行員', desc: '看得懂帳。調查「財務」「市場」更準、更省力，借錢利率較低。', cash: 20000000 / 30, salary: 85000, reputation: 30, network: 35, sharp: ['finance', 'market'],
      expenses: [['孝親費', 10000], ['伙食', 10000], ['交通', 3000], ['手機網路', 1500], ['保險', 3500], ['治裝應酬', 8000]] },
    rich:     { name: '富二代', desc: '本金最多、人脈廣，但生活開銷高、薪資僅為掛名，業界信任度需要自行建立。', cash: 40000000 / 30, salary: 50000, reputation: 18, network: 60, sharp: [],
      expenses: [['伙食聚餐', 25000], ['養車油錢', 15000], ['手機網路', 2000], ['保險', 8000], ['玩樂', 30000]] }
  };

  // 對手的投資風格由資料決定：
  //  w 各項看法的權重（heat 題材熱度、q 團隊與產品、integ 誠信、eff 財務效率、hype 簡報漂亮程度、cold 冷門程度）
  //  inds 偏愛的產業加分；only 為真時，不在清單內的產業會扣分；stage 偏好的輪次 [最早, 最晚]
  //  th 出手門檻；noise 看走眼的程度；bid 出價相對開價的範圍；sharp 情報的雜訊（越小越準）
  //  look 看到一個案子會去研究的機率（沒寫就是 1）
  //  fool 放假消息的成功率；pump 抬價的成功率；herd 看到別的對手已經入股就加分
  G.RIVALS = [
    { id: 'jia', name: '賈浩南', nick: '趨勢派', desc: '追當前熱門題材，哪裡紅就往哪裡去，出手快、價格也敢給。', cash: 500000, ticket: 50000, close: 0.4,
      w: { heat: 0.5, hype: 0.3, q: 0.2 }, noise: 0.09, th: 0.58, noshift: false, bid: [0.85, 1.08], sharp: 0.2, fool: 0.85, pump: 0.7 },
    { id: 'shen', name: '沈萬鈞', nick: '價值派', desc: '出手謹慎，判斷精準，不容易被消息或氣氛帶著走。', cash: 800000, ticket: 50000, close: 0.25,
      w: { q: 0.55, integ: 0.2, eff: 0.15, hype: 0.1 }, noshift: true, noise: 0.19, th: 0.67, bid: [0.72, 0.9], sharp: 0.07, fool: 0.4, pump: 0.2 },
    { id: 'tang', name: '唐麗莎', nick: '資本派', desc: '資金雄厚，願意重押，偏愛 A 到 C 輪、已經有規模的公司。', cash: 2000000, ticket: 150000, close: 0.7,
      w: { q: 0.45, hype: 0.2, heat: 0.2, eff: 0.15 }, noise: 0.1, th: 0.6, bid: [0.92, 1.1], sharp: 0.2, fool: 0.85, pump: 0.7, stage: [1, 3] },
    { id: 'lin', name: '林語彤', nick: '硬科技派', desc: '專攻晶片、機器人、太空、能源與 AI，願意在種子輪就陪跑。', cash: 700000, ticket: 60000, close: 0.35,
      w: { q: 0.5, eff: 0.2, integ: 0.1, heat: 0.1, hype: 0.1 }, inds: { chip: 0.15, robot: 0.15, space: 0.15, energy: 0.12, ai: 0.08 }, only: true, stage: [0, 1],
      noise: 0.15, th: 0.64, bid: [0.8, 0.98], sharp: 0.12, look: 0.55, fool: 0.6, pump: 0.4 },
    { id: 'zhou', name: '周正宇', nick: '生醫派', desc: '只看生技醫療與食品農業，耐心很長，不追風口，重視誠信。', cash: 900000, ticket: 80000, close: 0.3,
      w: { q: 0.45, integ: 0.3, eff: 0.15, hype: 0.1 }, inds: { bio: 0.22, food: 0.14 }, only: true, stage: [0, 2],
      noise: 0.12, th: 0.66, bid: [0.75, 0.92], sharp: 0.1, look: 0.55, fool: 0.35, pump: 0.25 },
    { id: 'chen', name: '陳靜怡', nick: '消費派', desc: '懂消費者：電商、遊戲、食品、交通。看客戶成長和話題度。', cash: 600000, ticket: 50000, close: 0.45,
      w: { q: 0.4, eff: 0.25, heat: 0.15, hype: 0.2 }, inds: { ecom: 0.22, game: 0.22, food: 0.18, mobility: 0.18 }, only: false,
      noise: 0.12, th: 0.6, bid: [0.85, 1.05], sharp: 0.15, look: 0.55, fool: 0.75, pump: 0.6 },
    { id: 'guo', name: '郭志豪', nick: '逆向派', desc: '專挑被冷落的產業，別人搶的他不碰，喜歡便宜撿，也不吃抬價那一套。', cash: 700000, ticket: 50000, close: 0.3,
      w: { cold: 0.3, q: 0.4, integ: 0.15, eff: 0.15 }, noise: 0.13, th: 0.62, bid: [0.7, 0.88], sharp: 0.15, look: 0.55, fool: 0.5, pump: 0.12 },
    { id: 'cai', name: '蔡佳穎', nick: '跟投派', desc: '看別人投什麼就跟什麼，已經有對手入股的案子她特別有興趣，也愛跟你一起投。', cash: 800000, ticket: 60000, close: 0.5,
      w: { q: 0.4, integ: 0.15, hype: 0.25, heat: 0.2 }, herd: 0.12, stage: [1, 3], noise: 0.15, th: 0.6, bid: [0.88, 1.06], sharp: 0.2, look: 0.55, fool: 0.8, pump: 0.65 },
    { id: 'wu', name: '吳大成', nick: '創業老兵', desc: '自己創過業，只看團隊和產品，不管題材熱不熱，專投種子輪，情報很準。', cash: 450000, ticket: 40000, close: 0.55,
      w: { q: 0.6, eff: 0.25, integ: 0.15 }, stage: [0, 0], hardStage: true, noshift: true, noise: 0.1, th: 0.62, bid: [0.88, 1.0], sharp: 0.09, look: 0.55, fool: 0.5, pump: 0.3 },
    { id: 'ye', name: '葉承恩', nick: '海外基金', desc: '外資基金代表，只投 B、C 輪的成熟公司，看財務，出手大、講究紀律。', cash: 2500000, ticket: 250000, close: 0.65,
      w: { eff: 0.4, q: 0.3, integ: 0.2, heat: 0.1 }, stage: [2, 3], hardStage: true, noshift: true, noise: 0.1, th: 0.6, bid: [0.92, 1.1], sharp: 0.12, look: 0.55, fool: 0.6, pump: 0.5 }
  ];

  // 這些詞太常出現，只收在名詞表，不在內文畫虛線（免得手機上一直誤觸）
  G.NOLINK = { '市值': 1, '合投': 1, '精力': 1, '人脈': 1, '名聲': 1, '倍數': 1 };

  G.GLOSSARY = {
    '天使投資': '在公司很早期、還很小的時候投錢，換取股份。風險很高，多數會賠光。',
    '估值': '大家同意這家公司現在值多少錢。你投的錢 ÷ 估值，大約就是你拿到的股份比例。',
    '股份稀釋': '公司再募資時會發新股給新投資人，你的持股比例就變小了。',
    '募資輪次': '新創分好幾次募資，依序是種子輪、A 輪、B 輪、C 輪、上市前。輪次越後面，公司越大、風險越低，但入股也越貴。',
    '出場': '投資的錢拿回來的時候：公司上市後賣股票，或被併購分到現金。',
    '跟投': '公司下一輪募資時，你再投一筆，避免持股被稀釋。',
    '過橋借款': '公司快沒錢、下一輪還沒募到時的救急資金。可能救活公司，也可能一起沉。',
    '燒錢速度': '公司每個月實際少掉的錢（支出扣掉收入之後的淨額）。',
    '跑道': '帳上現金 ÷ 每月淨支出，也就是還能撐幾個月。淨支出已經扣掉收入。',
    '倍數': '你現在的身家是起始資金的幾倍，也就是這一局的成績。1.00× 代表打平。',
    '市值': '以目前狀況估計整家公司值多少錢。沒上市的公司只是估計，真正成交才算數。',
    '合投': '找另一位投資人一起投同一輪，各出各的錢。',
    '精力': '這週能做事的量。調查、幫公司、應酬都要花，每週一恢復。健康差、副業多會變少。',
    '人脈': '認識的人。做事時有對口的人脈，成功率和效果都更好。',
    '名聲': '業界對你的評價。影響案源、談判、副業酬勞。',
    '盡職調查': '投錢之前查清楚團隊、產品、市場、帳目和人品。查到的是線索，不一定是真相。',
    '優先清算權': '公司被賣掉時，投資人可以先拿回本金，剩下才輪到創辦人。',
    '併購': '大公司把這家公司買下來，股東拿現金。',
    '上市': '股票公開買賣。通常要等半年的閉鎖期才能賣。',
    '董事會': '決定公司大事的小圈子。有席次就能撤換創辦人。',
    '轉讓持股': '把你的股份賣給別人。還沒上市的股份通常要打折。',
    '大盤': '股市整體的指數。買它等於一次買很多大公司。',
    '利率': '借錢的價格。利率高，大家比較不敢投風險高的公司。',
    '嫌疑值': '你做灰色手段累積的風險。越高，越可能被調查。'
  };
})(typeof window !== 'undefined' ? (window.G = window.G || {}) : (globalThis.G = globalThis.G || {}));
