(function (G) {
  // 題材新聞：推動 theme.<代號> 熱度；傳聞用 next 接證實或闢謠。
  G.NEWS = G.NEWS || [];
  G.NEWS.push(

    // ───────── AI 伺服器 ─────────
    { id: 'th_aiserver_up', cat: 'industry', title: '雲端大廠上修 AI 資本支出', body: '蜂鳥雲宣布調高明年資料中心預算，財務長表示投資回收期仍在可控範圍。伺服器與散熱供應鏈受惠。', weight: 4, cooldown: 280, fx: { 'theme.aiserver': 9, 'theme.cooling': 4, 'heat.ai': 4, stocks: 0.012 } },
    { id: 'th_aiserver_down', cat: 'industry', title: '伺服器訂單傳出重複下單', body: '供應鏈查核發現，部分需求同時向多家代工廠下單。實際訂單量可能低於市場估計，代工族群承壓。', weight: 3, cooldown: 360, when: { 'theme.aiserver': [45, 100] }, fx: { 'theme.aiserver': -10, 'theme.semi': -4, stocks: -0.012 } },
    { id: 'th_aiserver_rumor', cat: 'industry', title: '市場傳雲端大廠考慮砍單三成', body: '供應鏈人士指出，部分雲端客戶近期放緩採購洽談。相關公司尚未回應。', rumor: true, weight: 3, cooldown: 420, fx: { 'theme.aiserver': -8, stocks: -0.01 }, next: [ { delay: [6, 20], options: [ { id: 'th_aiserver_yes', p: 0.35 }, { id: 'th_aiserver_no', p: 0.65 } ] } ] },
    { id: 'th_aiserver_yes', cat: 'industry', title: '雲端大廠證實放緩資料中心建置', body: '公司公告調整建置節奏，部分專案延後。伺服器代工族群全面重挫。', chainOnly: true, major: true, fx: { 'theme.aiserver': -18, 'theme.cooling': -9, 'theme.memory': -6, 'heat.ai': -7, stocks: -0.03 } },
    { id: 'th_aiserver_no', cat: 'industry', title: '雲端大廠否認砍單並追加訂單', body: '蜂鳥雲澄清傳聞，並追加整櫃系統訂單。先前遭放空的供應鏈個股回升。', chainOnly: true, fx: { 'theme.aiserver': 12, stocks: 0.014 } },

    // ───────── 先進製程與晶片設計 ─────────
    { id: 'th_semi_up', cat: 'tech', title: '琉光島晶圓廠宣布新製程提前量產', body: '新製程量產時間較原訂提前，主要客戶已預訂未來兩年產能。', weight: 3, cooldown: 400, fx: { 'theme.semi': 9, 'heat.chip': 5, stocks: 0.012 } },
    { id: 'th_semi_down', cat: 'industry', title: '鷹聯邦擴大晶片出口限制', body: '新版管制清單納入更多晶片與設備項目。晶片設計公司對受限市場的出貨將受影響。', weight: 3, cooldown: 400, fx: { 'theme.semi': -10, 'heat.chip': -5, geo: 5, stocks: -0.018 } },
    { id: 'th_semi_rumor', cat: 'industry', title: '市場傳巨核下一代晶片大單落在琉光島', body: '巨核創辦人羅震宇近日訪問琉光島並拜會晶圓廠高層。雙方未對訂單發表評論。', rumor: true, weight: 3, cooldown: 400, fx: { 'theme.semi': 6 }, next: [ { delay: [5, 18], options: [ { id: 'th_semi_yes', p: 0.65 }, { id: 'th_semi_no', p: 0.35 } ] } ] },
    { id: 'th_semi_yes', cat: 'industry', title: '巨核宣布加碼琉光島投片', body: '羅震宇公開表示將擴大在琉光島的生產合作，晶圓代工與先進封裝供應鏈受惠。', chainOnly: true, major: true, fx: { 'theme.semi': 14, 'theme.advpack': 7, 'heat.chip': 6, stocks: 0.025 } },
    { id: 'th_semi_no', cat: 'industry', title: '巨核表示正評估第二供應來源', body: '公司稱近期拜會屬一般交流，未涉及訂單承諾。晶片族群回吐先前漲幅。', chainOnly: true, fx: { 'theme.semi': -10, stocks: -0.012 } },

    // ───────── 先進封裝 ─────────
    { id: 'th_advpack_up', cat: 'industry', title: '先進封裝產能訂單排至後年', body: '主要封裝廠表示需求持續超過產能，客戶正爭取提前交貨。', weight: 4, cooldown: 300, fx: { 'theme.advpack': 9, 'heat.chip': 3 } },
    { id: 'th_advpack_down', cat: 'industry', title: '封裝廠同步擴產，市場憂供過於求', body: '本季多家業者宣布新建廠房，規模明顯高於需求預估。法人開始下修產能利用率。', weight: 3, cooldown: 400, when: { 'theme.advpack': [50, 100] }, fx: { 'theme.advpack': -10, stocks: -0.008 } },
    { id: 'th_advpack_rumor', cat: 'industry', title: '市場傳面板級封裝獲大客戶認證', body: '消息指稱舊世代面板產線可望轉作封裝用途。相關公司尚未證實。', rumor: true, weight: 2, cooldown: 500, fx: { 'theme.advpack': 6, 'theme.display': 6 }, next: [ { delay: [10, 30], options: [ { id: 'th_advpack_yes', p: 0.45 }, { id: 'th_advpack_no', p: 0.55 } ] } ] },
    { id: 'th_advpack_yes', cat: 'industry', title: '面板級封裝通過認證並首批出貨', body: '方形基板可容納更多晶片，生產效率提升。面板與封裝族群受惠。', chainOnly: true, major: true, fx: { 'theme.advpack': 14, 'theme.display': 12, stocks: 0.012 } },
    { id: 'th_advpack_no', cat: 'industry', title: '面板級封裝認證延後', body: '基板翹曲問題尚未解決，客戶要求重新測試。量產時程未定。', chainOnly: true, fx: { 'theme.advpack': -7, 'theme.display': -9 } },

    // ───────── 玻璃基板 ─────────
    { id: 'th_glass_up', cat: 'tech', title: '晶片大廠發表玻璃基板技術藍圖', body: '玻璃基板可望提升平整度、封裝面積與能源效率，量產時程仍需數年。', weight: 3, cooldown: 360, fx: { 'theme.glass': 10, 'theme.advpack': 4 } },
    { id: 'th_glass_down', cat: 'tech', title: '玻璃基板微裂問題受到關注', body: '研究指出切割產生的細微裂痕可能在受熱後擴大，量產可靠度受質疑。', weight: 3, cooldown: 360, when: { 'theme.glass': [40, 100] }, fx: { 'theme.glass': -9, 'theme.advpack': -3 } },
    { id: 'th_glass_rumor', cat: 'industry', title: '市場傳玻璃基板量產良率突破九成', body: '消息指出一家本土廠已取得重大進展。公司尚未發布正式說明。', rumor: true, weight: 3, cooldown: 420, fx: { 'theme.glass': 8 }, next: [ { delay: [8, 25], options: [ { id: 'th_glass_yes', p: 0.4 }, { id: 'th_glass_no', p: 0.6 } ] } ] },
    { id: 'th_glass_yes', cat: 'industry', title: '玻璃基板良率達標，公司宣布量產', body: '董事長於記者會確認量產時程，先進封裝供應鏈受惠。', chainOnly: true, major: true, fx: { 'theme.glass': 18, 'theme.advpack': 8, 'theme.display': 6, 'heat.chip': 5, stocks: 0.015 } },
    { id: 'th_glass_no', cat: 'industry', title: '公司澄清九成僅為單一製程良率', body: '公司說明整體良率須由各道製程相乘計算，實際數字遠低於市場認知。', chainOnly: true, fx: { 'theme.glass': -13, stocks: -0.008 } },

    // ───────── 矽光子與高速光通訊 ─────────
    { id: 'th_cpo_up', cat: 'tech', title: '巨核發表矽光子交換器', body: '新產品以光傳輸取代部分銅線連接，可降低資料中心功耗。光通訊供應鏈受惠。', weight: 3, cooldown: 400, fx: { 'theme.cpo': 12, 'theme.telecom': 4, 'heat.ai': 3, stocks: 0.01 } },
    { id: 'th_cpo_down', cat: 'tech', title: '大客戶表示銅線仍可沿用兩代', body: '新型銅纜成本較低且易於維護，矽光子大規模導入時程可能延後。', weight: 3, cooldown: 360, when: { 'theme.cpo': [40, 100] }, fx: { 'theme.cpo': -10 } },
    { id: 'th_cpo_rumor', cat: 'tech', title: '矽光子規格之爭浮上檯面', body: '兩大陣營傳出各自推動不同介面標準，供應鏈投資決策趨於保守。', rumor: true, weight: 3, cooldown: 450, fx: { 'theme.cpo': -5 }, next: [ { delay: [12, 35], options: [ { id: 'th_cpo_unify', p: 0.55 }, { id: 'th_cpo_split', p: 0.45 } ] } ] },
    { id: 'th_cpo_unify', cat: 'tech', title: '矽光子兩大陣營達成統一規格', body: '雙方同意整合介面與命名標準，供應鏈開始規劃擴產。', chainOnly: true, major: true, fx: { 'theme.cpo': 16, 'theme.telecom': 6, stocks: 0.012 } },
    { id: 'th_cpo_split', cat: 'tech', title: '規格談判破局，市場分為兩套標準', body: '模組廠須同時開發兩條產品線，研發與生產成本增加。', chainOnly: true, fx: { 'theme.cpo': -12, 'theme.telecom': -4 } },

    // ───────── 液冷散熱 ─────────
    { id: 'th_cooling_up', cat: 'industry', title: '新一代 AI 晶片功耗創新高', body: '傳統氣冷已難以負荷，液冷散熱與電力設備需求上升。', weight: 4, cooldown: 280, fx: { 'theme.cooling': 10, 'theme.grid': 4 } },
    { id: 'th_cooling_down', cat: 'industry', title: '資料中心發生漏液事故', body: '快速接頭鬆脫導致冷卻液滲入設備，多家客戶暫停水冷方案驗收。', weight: 2, cooldown: 500, fx: { 'theme.cooling': -13, 'theme.aiserver': -4, 'heat.ai': -3 } },
    { id: 'th_cooling_rumor', cat: 'tech', title: '市場傳下一代晶片功耗大降、無須液冷', body: '一份來源不明的規格表於市場流傳，原廠尚未回應。', rumor: true, weight: 3, cooldown: 420, fx: { 'theme.cooling': -9 }, next: [ { delay: [7, 21], options: [ { id: 'th_cooling_yes', p: 0.2 }, { id: 'th_cooling_no', p: 0.8 } ] } ] },
    { id: 'th_cooling_yes', cat: 'tech', title: '晶片新架構功耗大降，散熱需求下修', body: '原廠證實新產品以氣冷即可運作，液冷零組件供應商訂單前景轉弱。', chainOnly: true, major: true, fx: { 'theme.cooling': -16, 'theme.grid': -5, 'theme.semi': 6 } },
    { id: 'th_cooling_no', cat: 'tech', title: '原廠否認規格表，實際功耗更高', body: '正式版功耗較前代增加約四成，液冷需求進一步確立。', chainOnly: true, fx: { 'theme.cooling': 14 } },

    // ───────── 記憶體 ─────────
    { id: 'th_memory_up', cat: 'industry', title: '記憶體合約價單季大漲', body: '供給吃緊推升報價，模組廠庫存利益增加，下游組裝成本上升。', weight: 4, cooldown: 300, fx: { 'theme.memory': 10, 'heat.chip': 3 } },
    { id: 'th_memory_down', cat: 'industry', title: '龍盟記憶體廠大舉增加供給', body: '現貨報價連續下跌，通路商減少備貨。本地記憶體業者獲利承壓。', weight: 3, cooldown: 360, fx: { 'theme.memory': -11, geo: 2, stocks: -0.006 } },
    { id: 'th_memory_rumor', cat: 'industry', title: '市場傳記憶體原廠協議控制產能', body: '消息指出主要廠商高層近期會面。各公司均未回應。', rumor: true, weight: 2, cooldown: 500, fx: { 'theme.memory': 7 }, next: [ { delay: [15, 40], options: [ { id: 'th_memory_yes', p: 0.5 }, { id: 'th_memory_no', p: 0.5 } ] } ] },
    { id: 'th_memory_yes', cat: 'industry', title: '原廠同步減產，記憶體缺貨', body: '交期延長至明年，下游業者提前備貨，報價持續走高。', chainOnly: true, major: true, fx: { 'theme.memory': 17, 'theme.aiserver': -4, stocks: 0.008 } },
    { id: 'th_memory_no', cat: 'industry', title: '反壟斷主管機關約談記憶體廠', body: '各家業者隨即宣布擴產，市場預期供給過剩，報價下跌。', chainOnly: true, fx: { 'theme.memory': -13, regulation: 2 } },

    // ───────── 低軌衛星 ─────────
    { id: 'th_leo_up', cat: 'tech', title: '星門航太單次發射部署六十顆衛星', body: '低軌衛星網路覆蓋擴大，地面接收設備需求增加。', weight: 3, cooldown: 300, fx: { 'theme.leo': 10, 'heat.space': 6, stocks: 0.006 } },
    { id: 'th_leo_down', cat: 'industry', title: '衛星網路營運商延後擴建星系', body: '用戶成長低於預期，公司下修衛星部署計畫。', weight: 3, cooldown: 360, fx: { 'theme.leo': -10, 'heat.space': -5 } },
    { id: 'th_leo_rumor', cat: 'industry', title: '市場傳面板廠打入低軌衛星供應鏈', body: '消息指某面板廠的玻璃天線已送樣。公司回應不評論個別客戶。', rumor: true, weight: 3, cooldown: 420, fx: { 'theme.leo': 6, 'theme.display': 8 }, next: [ { delay: [10, 30], options: [ { id: 'th_leo_yes', p: 0.4 }, { id: 'th_leo_no', p: 0.6 } ] } ] },
    { id: 'th_leo_yes', cat: 'industry', title: '面板廠取得衛星天線量產訂單', body: '公司將部分面板產線轉作天線生產，董事長宣示切入太空供應鏈。', chainOnly: true, major: true, fx: { 'theme.leo': 13, 'theme.display': 18, 'heat.space': 5, stocks: 0.01 } },
    { id: 'th_leo_no', cat: 'industry', title: '面板廠澄清衛星天線僅屬研發階段', body: '公司說明送樣對象為學術研究單位，短期無營收貢獻。', chainOnly: true, fx: { 'theme.leo': -5, 'theme.display': -13 } },
    { id: 'th_leo_debris', cat: 'tech', title: '軌道碎片撞毀多顆通訊衛星', body: '後續發射任務暫停，衛星營運商與保險業者評估損失。', weight: 1, cooldown: 900, major: true, fx: { 'theme.leo': -18, 'heat.space': -12, stocks: -0.012 } },

    // ───────── 軍工與無人機 ─────────
    { id: 'th_defense_up', cat: 'industry', title: '鷹聯邦通過大幅增加國防預算', body: '總統霍爾簽署法案時強調嚇阻能力。無人機與國防電子業者詢單增加。', weight: 3, cooldown: 360, fx: { 'theme.defense': 10, geo: 3, 'heat.security': 4 } },
    { id: 'th_defense_down', cat: 'industry', title: '兩大強權簽署降溫備忘錄', body: '鷹聯邦與龍盟同意建立溝通機制，地緣風險下降，軍工股回檔。', weight: 2, cooldown: 500, when: { geo: [25, 100] }, fx: { 'theme.defense': -12, geo: -9, stocks: 0.014 } },
    { id: 'th_defense_rumor', cat: 'industry', title: '市場傳琉光島將啟動萬架無人機採購', body: '消息指稱規格要求零組件排除特定地區供應鏈。主管機關尚未公告。', rumor: true, weight: 3, cooldown: 420, fx: { 'theme.defense': 7 }, next: [ { delay: [10, 30], options: [ { id: 'th_defense_yes', p: 0.6 }, { id: 'th_defense_no', p: 0.4 } ] } ] },
    { id: 'th_defense_yes', cat: 'industry', title: '無人機大型標案正式公告', body: '採購分五年交貨，多家本土業者入列供應名單。', chainOnly: true, major: true, fx: { 'theme.defense': 15, 'theme.materials': 3, geo: 3 } },
    { id: 'th_defense_no', cat: 'industry', title: '無人機採購預算遭凍結', body: '國會要求補充測試驗證資料後再行審查，相關業者營收時程延後。', chainOnly: true, fx: { 'theme.defense': -11 } },

    // ───────── 資安與軟體 ─────────
    { id: 'th_security_up', cat: 'tech', title: '大型勒索攻擊癱瘓多家企業', body: '多家公司營運中斷並遭要求支付贖金，企業普遍提高資安預算。', weight: 3, cooldown: 320, fx: { 'theme.security': 10, 'heat.security': 7 } },
    { id: 'th_security_down', cat: 'tech', title: 'AI 代理人可自行開發軟體，訂閱股重挫', body: '市場質疑企業持續支付軟體訂閱費用的必要性，軟體族群評價下修。', weight: 3, cooldown: 420, fx: { 'theme.security': -12, 'heat.ai': 4, stocks: -0.008 } },
    { id: 'th_security_rumor', cat: 'tech', title: '市場傳知名防護軟體存在後門', body: '匿名貼文公布部分程式碼，指稱產品可遭遠端存取。公司尚未回應。', rumor: true, weight: 2, cooldown: 500, fx: { 'theme.security': -7 }, next: [ { delay: [5, 18], options: [ { id: 'th_security_yes', p: 0.3 }, { id: 'th_security_no', p: 0.7 } ] } ] },
    { id: 'th_security_yes', cat: 'tech', title: '防護軟體後門屬實，客戶終止合約', body: '調查確認程式存在未移除的存取通道，主管機關要求全產業重新稽核。', chainOnly: true, major: true, fx: { 'theme.security': -15, 'heat.security': -6, regulation: 4, stocks: -0.01 } },
    { id: 'th_security_no', cat: 'tech', title: '後門指控經查無實據', body: '第三方稽核確認產品安全，爭議程式碼來自公開教學範例。公司聲譽回升。', chainOnly: true, fx: { 'theme.security': 10 } },

    // ───────── 機器人與自動化 ─────────
    { id: 'th_robotics_up', cat: 'tech', title: '人形機器人進廠運作滿一季', body: '試行工廠公布出勤率逾九成九，製造業者陸續洽詢導入。', weight: 3, cooldown: 360, fx: { 'theme.robotics': 10, 'heat.robot': 6 } },
    { id: 'th_robotics_down', cat: 'industry', title: '機器人揮臂傷人，工廠全線停用', body: '初步調查指向影像辨識錯誤，勞動主管機關要求全面清查。', weight: 2, cooldown: 500, fx: { 'theme.robotics': -11, 'heat.robot': -6, regulation: 3 } },
    { id: 'th_robotics_rumor', cat: 'industry', title: '市場傳雷霆汽車將推平價人形機器人', body: '公司團隊發布機械手照片但未附說明，引發市場揣測。', rumor: true, weight: 3, cooldown: 420, fx: { 'theme.robotics': 7 }, next: [ { delay: [10, 28], options: [ { id: 'th_robotics_yes', p: 0.45 }, { id: 'th_robotics_no', p: 0.55 } ] } ] },
    { id: 'th_robotics_yes', cat: 'industry', title: '平價人形機器人開放預購即完售', body: '售價約當一輛中古車，減速機與馬達供應商訂單大增。', chainOnly: true, major: true, fx: { 'theme.robotics': 17, 'theme.ev': 4, 'heat.robot': 8, stocks: 0.012 } },
    { id: 'th_robotics_no', cat: 'industry', title: '發表會機器人當眾跌倒', body: '示範機未能自行恢復，市場質疑量產成熟度。', chainOnly: true, fx: { 'theme.robotics': -10, 'heat.robot': -4 } },

    // ───────── 電動車與車用電子 ─────────
    { id: 'th_ev_up', cat: 'industry', title: '多國重啟電動車購車補助', body: '展示間來客與訂單同步回升，車用供應鏈受惠。', weight: 3, cooldown: 360, fx: { 'theme.ev': 9, 'heat.mobility': 5 } },
    { id: 'th_ev_down', cat: 'industry', title: '電動車價格戰再度升高', body: '雷霆汽車一個月內兩度降價，同業跟進，毛利率普遍承壓。', weight: 4, cooldown: 300, fx: { 'theme.ev': -9, 'heat.mobility': -3 } },
    { id: 'th_ev_rumor', cat: 'tech', title: '市場傳固態電池提前兩年裝車', body: '消息指充電時間可大幅縮短，惟公開的佐證僅有一段影片。', rumor: true, weight: 2, cooldown: 500, fx: { 'theme.ev': 7, 'theme.newenergy': 4 }, next: [ { delay: [12, 35], options: [ { id: 'th_ev_yes', p: 0.3 }, { id: 'th_ev_no', p: 0.7 } ] } ] },
    { id: 'th_ev_yes', cat: 'tech', title: '固態電池車款確定上市', body: '公布續航里程達一千公里，電動車與儲能供應鏈受惠。', chainOnly: true, major: true, fx: { 'theme.ev': 15, 'theme.newenergy': 10, 'heat.mobility': 7, stocks: 0.012 } },
    { id: 'th_ev_no', cat: 'tech', title: '車廠坦承固態電池量產延後', body: '公司未提供新時間表，僅表示將於適當時機推出。', chainOnly: true, fx: { 'theme.ev': -10, 'theme.newenergy': -4 } },

    // ───────── 重電與電網 ─────────
    { id: 'th_grid_up', cat: 'industry', title: '強韌電網計畫追加預算', body: '變壓器與開關設備訂單排至五年後，重電業者擴大招募。', weight: 3, cooldown: 360, fx: { 'theme.grid': 11, 'theme.materials': 3, 'heat.energy': 4 } },
    { id: 'th_grid_down', cat: 'industry', title: '重電標案爆出圍標，檢調約談業者', body: '多家公司涉嫌協議輪流得標，相關族群評價下修。', weight: 2, cooldown: 500, fx: { 'theme.grid': -12, regulation: 2, stocks: -0.006 } },
    { id: 'th_grid_rumor', cat: 'industry', title: '市場傳政府擬收緊資料中心電力配額', body: '消息指新建資料中心可能須自行籌措電源。主管機關尚未表態。', rumor: true, weight: 3, cooldown: 420, fx: { 'theme.grid': 4, 'theme.aiserver': -6 }, next: [ { delay: [8, 25], options: [ { id: 'th_grid_yes', p: 0.5 }, { id: 'th_grid_no', p: 0.5 } ] } ] },
    { id: 'th_grid_yes', cat: 'industry', title: '限電政策上路，電網擴建列為急務', body: '資料中心核准暫緩，電力設備與儲能業者訂單增加。', chainOnly: true, major: true, fx: { 'theme.grid': 15, 'theme.newenergy': 8, 'theme.aiserver': -12, 'heat.ai': -4, stocks: -0.01 } },
    { id: 'th_grid_no', cat: 'industry', title: '電力主管單位表示供電充裕、無配額計畫', body: '政策不變，重電急單預期降溫，伺服器族群回升。', chainOnly: true, fx: { 'theme.grid': -9, 'theme.aiserver': 7 } },

    // ───────── 儲能與新能源 ─────────
    { id: 'th_newenergy_up', cat: 'industry', title: '企業綠電需求大增，儲能設備熱銷', body: '大型客戶要求供應鏈使用綠電，貨櫃型儲能系統交期拉長。', weight: 3, cooldown: 340, fx: { 'theme.newenergy': 9, 'heat.energy': 4 } },
    { id: 'th_newenergy_down', cat: 'industry', title: '儲能案場起火，審查全面收緊', body: '火勢歷時兩天撲滅，多個在建案場退回重審。', weight: 3, cooldown: 400, fx: { 'theme.newenergy': -12, 'heat.energy': -3, regulation: 2 } },
    { id: 'th_newenergy_rumor', cat: 'industry', title: '市場傳綠電補貼將大幅刪減', body: '在野領袖唐恩受訪時質疑風電成本，市場解讀政策可能轉向。', rumor: true, weight: 2, cooldown: 450, fx: { 'theme.newenergy': -8 }, next: [ { delay: [10, 30], options: [ { id: 'th_newenergy_yes', p: 0.35 }, { id: 'th_newenergy_no', p: 0.65 } ] } ] },
    { id: 'th_newenergy_yes', cat: 'industry', title: '綠電補貼削減法案通過', body: '多個案場停工，太陽能業者融資條件轉趨嚴格。', chainOnly: true, major: true, fx: { 'theme.newenergy': -15, 'heat.energy': -6, stocks: -0.008 } },
    { id: 'th_newenergy_no', cat: 'industry', title: '綠電補貼不減反增', body: '唐恩澄清先前發言並非主張刪減補貼，預算案通過並加碼儲能。', chainOnly: true, fx: { 'theme.newenergy': 13, 'theme.grid': 4 } },

    // ───────── 生技醫療 ─────────
    { id: 'th_biomed_up', cat: 'industry', title: '青禾生醫新藥三期解盲成功', body: '試驗達到主要療效指標，生技族群同步走高。', weight: 3, cooldown: 340, fx: { 'theme.biomed': 12, 'heat.bio': 7, stocks: 0.008 } },
    { id: 'th_biomed_down', cat: 'industry', title: '熱門新藥解盲失敗', body: '試驗未達主要指標，公司股價跌停，生技族群信心受挫。', weight: 3, cooldown: 340, fx: { 'theme.biomed': -13, 'heat.bio': -6 } },
    { id: 'th_biomed_rumor', cat: 'industry', title: '市場傳減重新藥具延壽效果', body: '一項尚未發表的小型研究廣為轉傳，學界認為仍須驗證。', rumor: true, weight: 2, cooldown: 500, fx: { 'theme.biomed': 8, 'theme.consumer': -3 }, next: [ { delay: [12, 35], options: [ { id: 'th_biomed_yes', p: 0.35 }, { id: 'th_biomed_no', p: 0.65 } ] } ] },
    { id: 'th_biomed_yes', cat: 'industry', title: '大型研究支持減重藥物延壽效果', body: '藥品需求激增，食品業者評估消費量下滑的影響。', chainOnly: true, major: true, fx: { 'theme.biomed': 18, 'theme.consumer': -7, 'heat.bio': 8, stocks: 0.012 } },
    { id: 'th_biomed_no', cat: 'industry', title: '延壽研究樣本僅十一隻小鼠', body: '藥廠發布聲明指出研究規模不足，不能推論至人體。', chainOnly: true, fx: { 'theme.biomed': -10, 'theme.consumer': 4 } },

    // ───────── 民生消費 ─────────
    { id: 'th_consumer_up', cat: 'industry', title: '政府發放消費券，百貨人潮回升', body: '零售與電商營業額明顯成長，景氣信心略有改善。', weight: 3, cooldown: 420, when: { economy: [-100, 30] }, fx: { 'theme.consumer': 10, 'theme.commerce': 4, economy: 3 } },
    { id: 'th_consumer_down', cat: 'industry', title: '原料與租金齊漲，餐飲業經營承壓', body: '多家業者調漲售價，消費者減少外食。', weight: 3, cooldown: 320, fx: { 'theme.consumer': -8, economy: -2 } },
    { id: 'th_consumer_rumor', cat: 'industry', title: '市場傳熱門零食原料含禁用添加物', body: '匿名人士公開一份檢驗報告，主管機關尚未確認真偽。', rumor: true, weight: 2, cooldown: 450, fx: { 'theme.consumer': -6, 'heat.food': -3 }, next: [ { delay: [4, 15], options: [ { id: 'th_consumer_yes', p: 0.35 }, { id: 'th_consumer_no', p: 0.65 } ] } ] },
    { id: 'th_consumer_yes', cat: 'industry', title: '問題原料案擴大，多品牌商品下架', body: '上游供應商產品流入多家業者，通路全面清查。', chainOnly: true, major: true, fx: { 'theme.consumer': -14, 'heat.food': -8, regulation: 3 } },
    { id: 'th_consumer_no', cat: 'industry', title: '檢驗報告經查為變造', body: '主管機關確認產品合格，受影響業者銷售回升。', chainOnly: true, fx: { 'theme.consumer': 9 } },

    // ───────── 遊戲娛樂 ─────────
    { id: 'th_gaming_up', cat: 'industry', title: '國產遊戲大作全球熱賣', body: '首週銷量大幅超出發行商預期，遊戲族群受矚目。', weight: 3, cooldown: 360, fx: { 'theme.gaming': 12, 'heat.game': 7 } },
    { id: 'th_gaming_down', cat: 'industry', title: '遊戲大作再度延期，玩家申請退款', body: '為第四次延期，投資人質疑開發管理能力。', weight: 3, cooldown: 340, fx: { 'theme.gaming': -10, 'heat.game': -4 } },
    { id: 'th_gaming_rumor', cat: 'industry', title: '市場傳龍盟將收緊遊戲版號核發', body: '官方媒體社論批評遊戲沉迷問題，遊戲族群下跌。', rumor: true, weight: 2, cooldown: 450, fx: { 'theme.gaming': -7 }, next: [ { delay: [7, 21], options: [ { id: 'th_gaming_yes', p: 0.4 }, { id: 'th_gaming_no', p: 0.6 } ] } ] },
    { id: 'th_gaming_yes', cat: 'industry', title: '龍盟遊戲新規上路，限制時數與消費', body: '未成年人每週遊玩時間上限三小時，業者營收預估下修。', chainOnly: true, major: true, fx: { 'theme.gaming': -15, 'heat.game': -7, regulation: 4, geo: 2 } },
    { id: 'th_gaming_no', cat: 'industry', title: '龍盟一次核發逾百款遊戲版號', body: '主管機關未推出新限制，遊戲族群回升。', chainOnly: true, fx: { 'theme.gaming': 11 } },

    // ───────── 電商與物流 ─────────
    { id: 'th_commerce_up', cat: 'industry', title: '速達購物節業績創新高', body: '訂單量大幅成長，物流與支付業者同步受惠。', weight: 4, cooldown: 320, fx: { 'theme.commerce': 9, 'heat.ecom': 5 } },
    { id: 'th_commerce_down', cat: 'industry', title: '鷹聯邦取消小額包裹免稅', body: '跨境電商成本上升，海關積件增加，航空與海運貨量受影響。', weight: 2, cooldown: 500, fx: { 'theme.commerce': -12, 'theme.shipping': -4, geo: 2, 'heat.ecom': -4 } },
    { id: 'th_commerce_rumor', cat: 'industry', title: '市場傳速達擬大舉併購物流業者', body: '速達高層近日頻繁拜訪一家貨運公司，雙方未回應。', rumor: true, weight: 2, cooldown: 420, fx: { 'theme.commerce': 7 }, next: [ { delay: [8, 22], options: [ { id: 'th_commerce_yes', p: 0.5 }, { id: 'th_commerce_no', p: 0.5 } ] } ] },
    { id: 'th_commerce_yes', cat: 'industry', title: '速達宣布併購物流業者', body: '收購價溢價五成，市場重新評估物流族群價值。', chainOnly: true, fx: { 'theme.commerce': 13, 'heat.ecom': 4 } },
    { id: 'th_commerce_no', cat: 'industry', title: '速達否認併購傳聞', body: '公司澄清雙方僅洽談一般業務合作，物流族群回落。', chainOnly: true, fx: { 'theme.commerce': -8 } },

    // ───────── 金融 ─────────
    { id: 'th_finance_up', cat: 'industry', title: '銀行獲利創新高並宣布加發股利', body: '鐵山銀行等大型行庫獲利成長，金融股受資金青睞。', weight: 3, cooldown: 340, fx: { 'theme.finance': 9, 'heat.fintech': 3, stocks: 0.008 } },
    { id: 'th_finance_down', cat: 'industry', title: '金融業海外投資出現大幅虧損', body: '多家機構持有的冷門債券價格重挫，市場流動性轉緊。', weight: 2, cooldown: 500, fx: { 'theme.finance': -11, liquidity: -3, stocks: -0.012 } },
    { id: 'th_finance_rumor', cat: 'industry', title: '市場傳兩家大型銀行洽談合併', body: '兩家銀行董事長近期被目擊出席同一場合，雙方未證實。', rumor: true, weight: 2, cooldown: 450, fx: { 'theme.finance': 6 }, next: [ { delay: [10, 28], options: [ { id: 'th_finance_yes', p: 0.4 }, { id: 'th_finance_no', p: 0.6 } ] } ] },
    { id: 'th_finance_yes', cat: 'industry', title: '金融業史上最大併購案敲定', body: '合併後資產規模躍居首位，市場看好綜效。', chainOnly: true, major: true, fx: { 'theme.finance': 14, stocks: 0.012 } },
    { id: 'th_finance_no', cat: 'industry', title: '銀行合併案破局', body: '雙方在經營權與董事長人選上未能達成共識。', chainOnly: true, fx: { 'theme.finance': -9 } },

    // ───────── 量子運算 ─────────
    { id: 'th_quantum_up', cat: 'tech', title: '北歐聯團隊宣布量子糾錯突破', body: '錯誤率首次隨系統規模擴大而下降，量子運算族群大漲。', weight: 2, cooldown: 420, fx: { 'theme.quantum': 14, 'theme.security': 3 } },
    { id: 'th_quantum_down', cat: 'tech', title: '傳統演算法追平量子優越性實驗', body: '研究團隊以一般電腦完成相同運算，量子商用時程受質疑。', weight: 3, cooldown: 380, when: { 'theme.quantum': [35, 100] }, fx: { 'theme.quantum': -12 } },
    { id: 'th_quantum_rumor', cat: 'tech', title: '市場傳實驗室以量子電腦破解舊式加密', body: '網路流傳解密內容，真實性尚未獲證實。', rumor: true, weight: 2, cooldown: 600, fx: { 'theme.quantum': 8, 'theme.security': 4, 'theme.finance': -4 }, next: [ { delay: [7, 25], options: [ { id: 'th_quantum_yes', p: 0.2 }, { id: 'th_quantum_no', p: 0.8 } ] } ] },
    { id: 'th_quantum_yes', cat: 'tech', title: '量子破密獲證實，全球緊急升級加密', body: '銀行與政府機關全面更換加密系統，抗量子方案供應商需求大增。', chainOnly: true, major: true, fx: { 'theme.quantum': 20, 'theme.security': 14, 'theme.finance': -12, stocks: -0.025 } },
    { id: 'th_quantum_no', cat: 'tech', title: '量子破密展示經查為募資手法', body: '解密內容由發布者自行製作，量子族群回落。', chainOnly: true, fx: { 'theme.quantum': -12 } },

    // ───────── 面板顯示 ─────────
    { id: 'th_display_up', cat: 'industry', title: '面板報價連續三個月上漲', body: '大型賽事與換機潮帶動電視需求，面板廠獲利改善。', weight: 3, cooldown: 340, fx: { 'theme.display': 9 } },
    { id: 'th_display_down', cat: 'industry', title: '龍盟面板新廠投產，價格崩跌', body: '大尺寸面板供給過剩，本地業者安排減班休息。', weight: 3, cooldown: 340, fx: { 'theme.display': -11, geo: 1 } },
    { id: 'th_display_rumor', cat: 'industry', title: '市場傳穿戴大廠包下微型顯示產能', body: '消息指下一代智慧眼鏡出貨規模龐大，供應商名單尚未確認。', rumor: true, weight: 2, cooldown: 450, fx: { 'theme.display': 8 }, next: [ { delay: [10, 30], options: [ { id: 'th_display_yes', p: 0.45 }, { id: 'th_display_no', p: 0.55 } ] } ] },
    { id: 'th_display_yes', cat: 'industry', title: '智慧眼鏡熱銷，微型顯示需求爆發', body: '微型顯示器訂單大增，面板廠評價回升。', chainOnly: true, major: true, fx: { 'theme.display': 15, 'theme.consumer': 3, stocks: 0.006 } },
    { id: 'th_display_no', cat: 'industry', title: '智慧眼鏡退貨率偏高，大單取消', body: '用戶反映配戴發熱與續航問題，品牌商下修訂單。', chainOnly: true, fx: { 'theme.display': -12 } },

    // ───────── 電信網通 ─────────
    { id: 'th_telecom_up', cat: 'industry', title: '各國啟動新一代網路建設', body: '大型標案陸續釋出，網通設備商接單看好。', weight: 3, cooldown: 360, fx: { 'theme.telecom': 10 } },
    { id: 'th_telecom_down', cat: 'industry', title: '電信商削減資本支出', body: '前一代網路投資尚未回收，網通廠訂單能見度下降。', weight: 3, cooldown: 340, fx: { 'theme.telecom': -9 } },
    { id: 'th_telecom_rumor', cat: 'industry', title: '市場傳鷹聯邦將全面禁用龍盟網通設備', body: '議員於聽證會提出安全疑慮，禁令內容尚未確定。', rumor: true, weight: 2, cooldown: 450, fx: { 'theme.telecom': 6, geo: 2 }, next: [ { delay: [10, 30], options: [ { id: 'th_telecom_yes', p: 0.55 }, { id: 'th_telecom_no', p: 0.45 } ] } ] },
    { id: 'th_telecom_yes', cat: 'industry', title: '禁用令生效，網通訂單轉向琉光島', body: '本地代工廠增加班次承接轉單。', chainOnly: true, major: true, fx: { 'theme.telecom': 15, 'theme.security': 4, geo: 5 } },
    { id: 'th_telecom_no', cat: 'industry', title: '網通設備禁令延後兩年實施', body: '電信業者表示汰換不及，轉單效益遞延。', chainOnly: true, fx: { 'theme.telecom': -8, geo: -2 } },

    // ───────── 航運 ─────────
    { id: 'th_shipping_up', cat: 'industry', title: '主要海峽通行受阻，運價飆升', body: '貨輪改道使航程增加約兩週，航運獲利預期上修，貿易成本上升。', weight: 2, cooldown: 500, fx: { 'theme.shipping': 17, 'theme.commerce': -5, geo: 5, stocks: -0.01 } },
    { id: 'th_shipping_down', cat: 'industry', title: '新船集中交付，運力過剩', body: '景氣高峰期訂造的船舶陸續投入營運，運價下跌。', weight: 3, cooldown: 340, fx: { 'theme.shipping': -11 } },
    { id: 'th_shipping_rumor', cat: 'industry', title: '市場傳大港碼頭工人醞釀罷工', body: '工會理事長公開發言語意不明，航運業者密切觀察。', rumor: true, weight: 2, cooldown: 420, fx: { 'theme.shipping': 6 }, next: [ { delay: [7, 20], options: [ { id: 'th_shipping_yes', p: 0.45 }, { id: 'th_shipping_no', p: 0.55 } ] } ] },
    { id: 'th_shipping_yes', cat: 'industry', title: '碼頭工人大罷工，運價急漲', body: '港口壅塞天數持續增加，零售業者面臨到貨延誤。', chainOnly: true, fx: { 'theme.shipping': 13, 'theme.commerce': -6, economy: -3 } },
    { id: 'th_shipping_no', cat: 'industry', title: '勞資達成協議，碼頭照常運作', body: '工會確認不發動罷工，運價回落。', chainOnly: true, fx: { 'theme.shipping': -8 } },

    // ───────── 鋼鐵塑化原物料 ─────────
    { id: 'th_materials_up', cat: 'industry', title: '全球基礎建設需求帶動鋼價上揚', body: '鋼廠產能利用率回升，業者上修展望。', weight: 3, cooldown: 340, fx: { 'theme.materials': 10 } },
    { id: 'th_materials_down', cat: 'industry', title: '龍盟過剩產能低價傾銷', body: '鋼品與塑化原料報價下跌，本地業者呼籲課徵反傾銷稅。', weight: 3, cooldown: 340, fx: { 'theme.materials': -11, geo: 2 } },
    { id: 'th_materials_rumor', cat: 'industry', title: '市場傳龍盟下令鋼鐵與石化限產', body: '衛星影像顯示多座高爐停火，亦可能為例行歲修。', rumor: true, weight: 2, cooldown: 420, fx: { 'theme.materials': 7 }, next: [ { delay: [10, 28], options: [ { id: 'th_materials_yes', p: 0.45 }, { id: 'th_materials_no', p: 0.55 } ] } ] },
    { id: 'th_materials_yes', cat: 'industry', title: '限產政策確認，原物料齊漲', body: '庫存利益增加，下游業者公告轉嫁成本。', chainOnly: true, fx: { 'theme.materials': 14, 'theme.property': -4, stocks: 0.006 } },
    { id: 'th_materials_no', cat: 'industry', title: '高爐重新點火，確認僅屬歲修', body: '供給恢復正常，鋼價回吐漲幅。', chainOnly: true, fx: { 'theme.materials': -9 } },

    // ───────── 營建資產 ─────────
    { id: 'th_property_up', cat: 'industry', title: '科學園區擴建，周邊地價大漲', body: '建案銷售熱絡，持有周邊土地的公司受惠。', weight: 3, cooldown: 360, fx: { 'theme.property': 10, housing: 0.012 } },
    { id: 'th_property_down', cat: 'industry', title: '央行限縮房貸成數', body: '預售屋成交量明顯下滑，建商與房貸業務受影響。', weight: 3, cooldown: 360, fx: { 'theme.property': -11, 'theme.finance': -3, housing: -0.012 } },
    { id: 'th_property_rumor', cat: 'industry', title: '市場傳老牌紡織廠舊廠區將變更地目', body: '市場估算土地開發價值遠高於公司市值，主管機關尚未公告。', rumor: true, weight: 2, cooldown: 450, fx: { 'theme.property': 6 }, next: [ { delay: [12, 35], options: [ { id: 'th_property_yes', p: 0.35 }, { id: 'th_property_no', p: 0.65 } ] } ] },
    { id: 'th_property_yes', cat: 'industry', title: '地目變更通過，資產股價值重估', body: '公司規畫開發舊廠區，其他持有舊廠房的公司同受關注。', chainOnly: true, fx: { 'theme.property': 13, housing: 0.006 } },
    { id: 'th_property_no', cat: 'industry', title: '地目變更申請遭駁回', body: '主管機關認定該區涉及保育範圍，開發計畫中止。', chainOnly: true, fx: { 'theme.property': -9 } },

    // ───────── 跨題材大事 ─────────
    { id: 'th_cross_ai_doubt', cat: 'tech', title: '研究指多數企業 AI 專案尚未獲利', body: '報告顯示多數導入案未達預期效益，AI 供應鏈全面回檔。', weight: 1, cooldown: 700, major: true, when: { 'theme.aiserver': [55, 100] }, fx: { 'theme.aiserver': -16, 'theme.cooling': -12, 'theme.cpo': -12, 'theme.semi': -8, 'heat.ai': -8, stocks: -0.035 } },
    { id: 'th_cross_ai_agent', cat: 'tech', title: 'AI 代理人應用普及，算力再度吃緊', body: '消費者與企業大量使用代理服務，伺服器、散熱與記憶體供不應求。', weight: 2, cooldown: 600, major: true, fx: { 'theme.aiserver': 14, 'theme.memory': 12, 'theme.cooling': 9, 'theme.cpo': 6, 'heat.ai': 7, stocks: 0.025 } },
    { id: 'th_cross_pivot_craze', cat: 'industry', title: '跨足衛星產業公告頻傳，主管機關關切', body: '本週多家傳統產業公司宣布投入太空業務，主管機關要求具體說明計畫內容。', weight: 2, cooldown: 500, fx: { 'theme.leo': -6, 'theme.glass': -4, regulation: 2 } },
    { id: 'th_cross_quake', cat: 'industry', title: '琉光島發生強震，晶圓廠停機檢查', body: '人員均安，部分晶圓報廢，全球供應鏈評估交期影響。', weight: 1, cooldown: 900, major: true, fx: { 'theme.semi': -14, 'theme.advpack': -12, 'theme.display': -7, 'theme.property': -4, 'theme.materials': 4, 'heat.chip': -6, stocks: -0.03 } },
    { id: 'th_cross_rate_value', cat: 'industry', title: '資金轉向高股息與成熟企業', body: '利率走高使投資人重視現金流與配息，高成長題材股回檔。', weight: 2, cooldown: 480, when: { rate: [3, 10] }, fx: { 'theme.finance': 8, 'theme.consumer': 6, 'theme.quantum': -10, 'theme.robotics': -6, 'theme.leo': -5 } },
    { id: 'th_cross_dream_money', cat: 'industry', title: '資金湧入長線成長題材', body: '市場流動性充沛，尚無營收的公司漲幅超過獲利穩健企業。', weight: 2, cooldown: 480, when: { liquidity: [60, 100] }, fx: { 'theme.quantum': 9, 'theme.leo': 7, 'theme.robotics': 7, 'theme.glass': 5, 'theme.finance': -4 } }
  );
})(typeof window !== 'undefined' ? (window.G = window.G || {}) : (globalThis.G = globalThis.G || {}));
