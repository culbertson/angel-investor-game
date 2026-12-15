// 追加新聞（金融、政治、社會、八卦）與高頻新聞的文字變體
(function (G) {
  G.NEWS = G.NEWS || [];
  G.NEWS.push(
    { id: 'xa_fin_001', cat: 'finance', title: '本幣急升，出口商匯損壓力浮現', body: '外資大舉匯入推升本幣匯價，單週升幅為近五年最大。多家出口企業表示，報價來不及調整。出口公會已向央行反映匯率波動過劇。',
      weight: 3, cooldown: 720, fx: { stocks: -0.008, economy: -1, liquidity: 2 } },
    { id: 'xa_fin_002', cat: 'finance', title: '本幣貶至多年低點，進口成本墊高', body: '油品、穀物與電子零件進口價格同步上揚，食品業者表示庫存用完後恐須調價。部分餐飲業者已開始調整菜單與份量。',
      weight: 3, cooldown: 720, fx: { stocks: -0.005, economy: -1, 'heat.food': -2, 'theme.shipping': 2 } },
    { id: 'xa_fin_003', cat: 'finance', title: '外幣定存掀起換匯熱潮', body: '銀行臨櫃換匯排隊人潮增加，部分分行外幣現鈔告急。理專主打高利外幣商品。理專業績競賽也被認為推了一把。',
      weight: 3, cooldown: 720, fx: { liquidity: -2 } },
    { id: 'xa_fin_004', cat: 'finance', title: '蛋價與雞肉連漲，早餐店集體調價', body: '禽流感撲殺加上飼料成本上揚，雞蛋批發價兩個月上漲四成，外食族直接感受到壓力。農政單位呼籲民眾不必囤貨。',
      weight: 3, cooldown: 720, fx: { economy: -1, 'heat.food': 3 } },
    { id: 'xa_fin_005', cat: 'finance', title: '包裝不變、內容縮水，消保團體點名食品大廠', body: '抽查顯示三十項熱銷零食平均重量減少一成二，售價維持原價。業者稱係成本考量。消保團體呼籲建立標示新制。',
      weight: 3, cooldown: 720, fx: { 'heat.food': -2 } },
    { id: 'xa_fin_006', cat: 'finance', title: '保險費年年調漲，家庭保費負擔加重', body: '住宅火險、車險與醫療險保費同步上調，保險業者歸因於理賠支出與天災損失增加。多數保戶在續約通知上才發現變動。',
      weight: 3, cooldown: 720, fx: { economy: -1, 'heat.fintech': 2 } },
    { id: 'xa_fin_007', cat: 'finance', title: '青年失業率攀升，新鮮人起薪停滯', body: '大學畢業生平均投遞履歷數增加一倍，多家企業暫緩儲備幹部招募，改聘有經驗者。求職平台形容是近年最冷的畢業季。',
      weight: 3, cooldown: 720, fx: { economy: -2 } },
    { id: 'xa_fin_008', cat: 'finance', title: '缺工潮蔓延服務業，餐飲時薪喊高', body: '連鎖餐飲與旅宿業開出高於法定標準三成的時薪仍招不滿，部分門市縮短營業時間。連鎖業者坦言旺季排班幾乎無解。',
      weight: 3, cooldown: 720, fx: { economy: 1, 'heat.robot': 3 } },
    { id: 'xa_fin_009', cat: 'finance', title: '年終獎金創高，科技業帶動消費', body: '人力調查顯示平均年終達兩點三個月，晶片與電子代工業最優，精品與旅遊訂單增加。百貨業者已提早備貨因應買氣。',
      weight: 3, cooldown: 720, fx: { economy: 2, 'heat.ecom': 2, stocks: 0.006, liquidity: 2, 'heat.game': 3, housing: 0.008 } },
    { id: 'xa_fin_010', cat: 'finance', title: '基本工資調升幅度超出預期', body: '審議會拍板調升百分之六，工商團體表示中小店家恐減班因應，勞團認為仍追不上房租。新制將自明年初起正式實施。',
      weight: 3, cooldown: 720, fx: { economy: 1, 'heat.food': -2, 'heat.robot': 2 } },
    { id: 'xa_fin_011', cat: 'finance', title: '出口訂單連五黑，製造業實施減班', body: '工具機與塑化業外銷訂單連續五個月衰退，中部工業區通報減班休息人數倍增。地方政府憂心失業潮擴大。',
      weight: 3, cooldown: 720, fx: { stocks: -0.01, economy: -3, 'heat.energy': -3, 'heat.robot': -3, 'heat.security': -3, 'heat.chip': -3 } },
    { id: 'xa_fin_012', cat: 'finance', title: '出口暢旺，貿易順差創同期新高', body: '電子零組件與伺服器出貨強勁，港口貨櫃量明顯增加，稅收優於預算。多家出口大廠上修全年營收目標。',
      weight: 3, cooldown: 720, fx: { stocks: 0.008, economy: 4, 'theme.shipping': 3, liquidity: 2, housing: 0.006 } },
    { id: 'xa_fin_013', cat: 'finance', title: '高股息基金募集破紀錄，散戶排隊申購', body: '單檔募集金額突破千億元，不少投資人以房貸增貸或信貸資金進場，監理單位表示關切。客服電話與臨櫃窗口湧入大量詢問。',
      weight: 3, cooldown: 720, fx: { stocks: 0.008, liquidity: 2, 'heat.fintech': 3 } },
    { id: 'xa_fin_014', cat: 'finance', title: '國民退休基金虧損，檢討聲浪升高', body: '年度投資虧損逾百分之七，外部委託代操績效落後大盤，立法委員要求公開持股。基金主委預定下週赴立院備詢。',
      weight: 3, cooldown: 720, fx: { stocks: -0.008, liquidity: -3, 'theme.finance': -2 } },
    { id: 'xa_fin_015', cat: 'finance', title: '黃金價格飆漲，銀樓出現回賣潮', body: '避險資金推升金價至歷史高位，民眾翻出舊金飾變現，投資金條一度缺貨。銀樓業者表示排隊人潮前所未見。',
      weight: 3, cooldown: 720, fx: { liquidity: -2, stocks: -0.004 } },
    { id: 'xa_fin_016', cat: 'finance', title: '國際穀物與金屬行情回落，原料壓力減輕', body: '小麥、銅與鋁價自高點回檔逾兩成，下游製造與食品業者毛利可望改善。業界認為成本高峰期已經過去。',
      weight: 3, cooldown: 720, fx: { economy: 2, stocks: 0.006, 'heat.food': 2 } },
    { id: 'xa_fin_017', cat: 'finance', title: '租金指數創新高，上班族三成薪水付房租', body: '都會區套房租金一年上漲一成一，換約漲價案件激增，租屋族向郊區移動。年輕租屋族合租比例同步上升。',
      weight: 3, cooldown: 720, fx: { economy: -2, housing: 0.008 } },
    { id: 'xa_fin_018', cat: 'finance', title: '空屋稅上路，投資客出清多餘房產', body: '持有三戶以上且長期閒置者稅率倍增，部分屋主急售或轉為出租，市場供給增加。房仲稱屋主心態出現明顯轉變。',
      weight: 3, cooldown: 720, fx: { housing: -0.012, economy: -1, 'theme.materials': -3 } },
    { id: 'xa_fin_019', cat: 'finance', title: '老屋重建獎勵加碼，營建業詢問暴增', body: '屋齡四十年以上建物可獲額外容積獎勵，建商積極拜訪社區整合住戶。社區說明會場場座無虛席。',
      weight: 3, cooldown: 720, fx: { housing: 0.01, economy: 2, 'theme.materials': 3, regulation: -3 } },
    { id: 'xa_fin_020', cat: 'finance', title: '商辦大樓空置率升高，業主祭出長免租期', body: '混合辦公普及使企業縮減坪數，新完工大樓出租率不到五成。精華地段的空置情況相對輕微。',
      weight: 3, cooldown: 720, fx: { housing: -0.008, stocks: -0.005 } },
    { id: 'xa_fin_021', cat: 'finance', title: '房貸寬限期陸續屆滿，月付金驟增', body: '數年前進場的首購族開始攤還本金，部分家庭每月支出增加逾萬元。銀行客服的展期詢問量明顯增加。',
      weight: 3, cooldown: 720, fx: { housing: -0.01, economy: -2 } },
    { id: 'xa_fin_022', cat: 'finance', title: '大型購物中心開發案帶動周邊房價', body: '速達與地產集團合資打造複合園區，預計提供八千個工作機會，地主惜售。開發團隊預計兩年內動工。',
      weight: 3, cooldown: 720, fx: { housing: 0.008, economy: 1, 'heat.ecom': 1 } },
    { id: 'xa_fin_023', cat: 'finance', title: '綜合所得稅扣除額提高，小家庭減稅有感', body: '標準扣除額與育兒扣除額同步上調，估計四百萬戶受惠，國庫年減收數百億元。新制適用於下一個申報年度。',
      weight: 3, cooldown: 720, fx: { economy: 2, liquidity: 1 } },
    { id: 'xa_fin_024', cat: 'finance', title: '證券交易稅減半措施到期，市場量能萎縮', body: '當沖交易量一週減少四成，券商呼籲延長優惠，財政部表示沒有規畫。當沖族抱怨交易成本大幅提高。',
      weight: 3, cooldown: 720, fx: { stocks: -0.012, liquidity: -3 } },
    { id: 'xa_fin_025', cat: 'finance', title: '投資天使新創可抵稅，方案放寬門檻', body: '個人投資成立未滿五年的公司可扣抵所得，持股年限由三年縮短為兩年。新制追溯適用當年度投資案。',
      weight: 3, cooldown: 720, fx: { liquidity: 3, economy: 1, regulation: -2 } },
    { id: 'xa_fin_026', cat: 'finance', title: '海外大型科技公司須繳數位服務稅', body: '針對線上廣告與平台抽成課徵百分之三，業者表示將轉嫁給廣告主與賣家。首期稅款將於明年第二季申報。',
      weight: 3, cooldown: 720, fx: { stocks: -0.006, regulation: 2, 'heat.ecom': 2 } },
    { id: 'xa_fin_027', cat: 'finance', title: '信用卡循環餘額攀高，銀行收緊核卡', body: '未繳清卡費的金額年增兩成，年輕持卡人逾期比例上升，監理單位示警。部分持卡人同時背負多家卡債。',
      weight: 3, cooldown: 720, fx: { economy: -2, liquidity: -2, 'heat.fintech': -3 } },
    { id: 'xa_fin_028', cat: 'finance', title: '信評機構調降鷹聯邦主權評等展望', body: '理由是債務占比持續攀升且兩黨缺乏減赤共識，財政部批評評估失準。消息公布後公債期貨立即下跌。',
      weight: 3, cooldown: 720, fx: { stocks: -0.012, liquidity: -3 } },
    { id: 'xa_fin_029', cat: 'finance', title: '庫藏股實施潮，上市公司宣示信心', body: '一週內逾八十家公司公告買回自家股票，部分企業同時提高股利。部分公司買回後預計全數註銷。',
      weight: 3, cooldown: 720, fx: { stocks: 0.012, liquidity: 2, economy: 2 } },
    { id: 'xa_fin_030', cat: 'finance', title: '企業聲請破產件數攀升，中小型公司首當其衝', body: '法院統計半年件數年增三成五，餐飲零售與未獲利科技公司占多數。破產管理人表示案量已應接不暇。',
      weight: 3, cooldown: 720, fx: { economy: -3, liquidity: -3, stocks: -0.008, 'heat.security': -4, 'heat.energy': -3, 'heat.bio': -4, 'heat.ai': -3, 'heat.space': -3, 'heat.robot': -2 } },
    { id: 'xa_fin_031', cat: 'finance', title: '銀行轉帳系統大當機，支付中斷半天', body: '跨行清算平台異常六小時，薪資入帳與商家收款受阻，監理單位要求檢討。平台於晚間宣布功能全數恢復。',
      weight: 3, cooldown: 720, fx: { 'heat.fintech': -4, 'heat.security': 3 } },
    { id: 'xa_fin_032', cat: 'finance', title: '券商下單系統癱瘓，投資人求償', body: '開盤時段大量委託無法送出或重複成交，券商坦承壓力測試不足。監理單位已派員進駐查核。',
      weight: 3, cooldown: 720, fx: { stocks: -0.005, 'heat.fintech': -3 } },
    { id: 'xa_fin_033', cat: 'finance', title: '壽險業匯兌損失擴大，多家啟動增資', body: '避險成本高漲加上匯率波動，業者單月虧損創紀錄，監理單位要求提出改善計畫。金融監理署要求每週回報部位。',
      weight: 3, cooldown: 720, fx: { stocks: -0.01, liquidity: -3, 'theme.finance': -4 } },
    { id: 'xa_fin_034', cat: 'finance', title: '金融股獲利回升，股利發放大方', body: '銀行手續費與財富管理收入成長，多家金控配息優於市場預期。多檔金控股價開盤即創波段新高。',
      weight: 3, cooldown: 720, fx: { stocks: 0.012, 'theme.finance': 4, liquidity: 2, economy: 2 } },
    { id: 'xa_fin_035', cat: 'finance', title: '企業發行公司債熱絡，資金成本壓低', body: '大型企業一季發債金額創同期新高，多用於擴廠與償還舊債。信用評等較佳者條件尤其優厚。',
      weight: 3, cooldown: 720, fx: { liquidity: 3, stocks: 0.006, economy: 3 } },
    { id: 'xa_fin_036', cat: 'finance', title: '民間借貸利率飆升，中小企業周轉吃緊', body: '銀行限縮無擔保放款後，部分老闆轉向地下管道，支票跳票張數增加。地方商會呼籲政府儘速紓困。',
      weight: 3, cooldown: 720, fx: { economy: -2, liquidity: -4, 'heat.bio': -3 } },
    { id: 'xa_fin_037', cat: 'finance', title: '政府發放全民消費券，通路搶客', body: '每人領取五千元電子券，限期半年使用，餐飲、百貨與電商推出加碼活動。超商與銀行臨櫃排起領取人潮。',
      weight: 3, cooldown: 720, fx: { economy: 4, 'heat.ecom': 3, 'heat.food': 2, liquidity: 2, stocks: 0.006, 'heat.game': 3 } },
    { id: 'xa_fin_038', cat: 'finance', title: '政府宣布歲出緊縮，公共工程延後', body: '為控制債務，新年度預算刪減百分之五，多項軌道與場館計畫暫緩。工程業者擔心下半年訂單斷層。',
      weight: 3, cooldown: 720, fx: { economy: -3, 'theme.materials': -4, 'heat.space': -5, 'heat.security': -5, 'heat.bio': -3, 'theme.defense': -4, 'heat.energy': -3 } },
    { id: 'xa_fin_039', cat: 'finance', title: '跨境支付新標準上路，匯款成本下降', body: '國際清算組織啟用即時匯款格式，企業海外收款時間由三天縮短至數分鐘。首批上線的銀行超過兩百家。',
      weight: 3, cooldown: 720, fx: { 'heat.fintech': 4, regulation: -2, stocks: 0.006 } },
    { id: 'xa_fin_040', cat: 'finance', title: '員工認股權課稅時點延後，科技業叫好', body: '改為實際出售股票時課稅，新創留才阻力降低。業界公會爭取多年終於過關。',
      weight: 3, cooldown: 720, fx: { 'heat.ai': 2, 'heat.chip': 2, liquidity: 1, economy: 1, stocks: 0.005, regulation: -3 } },
    { id: 'xa_fin_041', cat: 'finance', title: '家庭儲蓄率創高，錢留在帳戶不花', body: '受訪家庭近半表示延後大型支出，活期存款餘額持續累積。百貨週年慶業績首度不如預期。',
      weight: 3, cooldown: 720, fx: { economy: -2, liquidity: 2, 'heat.ecom': -3, 'theme.consumer': -4 } },
    { id: 'xa_fin_042', cat: 'finance', title: '指數編製公司調升本地市場權重', body: '全球被動基金須依新權重配置，估計帶來數千億元資金流入。調整將於下月最後一個交易日生效。',
      weight: 3, cooldown: 720, fx: { stocks: 0.015, liquidity: 4, economy: 2 } },
    { id: 'xa_fin_043', cat: 'finance', title: '外資連續賣超，資金撤出亞洲市場', body: '單月淨匯出金額創三年高點，權值股承壓，匯價同步走貶。市場人士形容賣壓又急又重。',
      weight: 3, cooldown: 720, fx: { stocks: -0.016, liquidity: -4 } },
    { id: 'xa_fin_044', cat: 'finance', title: '超商與賣場自有品牌熱賣，品牌商讓利', body: '消費者改買平價替代品，通路自有商品營收占比首次突破兩成。部分品牌已宣布凍漲以挽回客人。',
      weight: 3, cooldown: 720, fx: { economy: -1, 'heat.food': -3, 'heat.ecom': 2 } },
    { id: 'xa_fin_045', cat: 'finance', title: '旅遊消費爆發，航空與旅宿價格齊漲', body: '連假機票開賣即售罄，熱門地區飯店房價上漲兩成。旅宿業者同步擴大招募季節人力。',
      weight: 3, cooldown: 720, fx: { economy: 2, stocks: 0.005, 'theme.consumer': 4, liquidity: 2, 'heat.mobility': 4 } },
    { id: 'xa_pol_001', cat: 'politics', title: '鷹聯邦與北歐聯簽署數位貿易協定', body: '雙方同意資料跨境流通採互認機制，雲端與軟體業者進入門檻降低。雙方代表形容這是重要里程碑。',
      weight: 3, cooldown: 720, fx: { stocks: 0.008, economy: 2, 'heat.ecom': 3, 'heat.security': 2, regulation: -3 } },
    { id: 'xa_pol_002', cat: 'politics', title: '區域自由貿易談判破局', body: '農產品市場開放爭議無解，十二國代表未能簽署協議，下輪時間未定。各國代表返國後均須向國會說明。',
      weight: 3, cooldown: 720, fx: { economy: -2, stocks: -0.008, 'theme.shipping': -3 } },
    { id: 'xa_pol_003', cat: 'politics', title: '政府與南方諸國簽投資保障協定', body: '簽署避免雙重課稅與爭端仲裁條款，台商赴當地設廠風險降低。經濟部將組團實地考察投資環境。',
      weight: 3, cooldown: 720, fx: { economy: 2, stocks: 0.006, liquidity: 2, regulation: -2 } },
    { id: 'xa_pol_004', cat: 'politics', title: '龍盟暫停部分農漁產品進口', body: '以檢疫不合格為由，多項水果與養殖魚類無法通關，產地價格重挫。主管機關正向對方要求提供檢驗依據。',
      weight: 3, cooldown: 720, fx: { economy: -2, 'heat.food': -4 } },
    { id: 'xa_pol_005', cat: 'politics', title: '反傾銷稅課徵，進口鋼材價格上揚', body: '主管機關認定低價傾銷屬實，對熱軋與冷軋產品加徵最高三成稅率。鋼鐵公會對裁定表示肯定。',
      weight: 3, cooldown: 720, fx: { 'theme.materials': 4, economy: -1, housing: 0.004 } },
    { id: 'xa_pol_006', cat: 'politics', title: '國會通過供應鏈韌性法案', body: '要求關鍵物資盤點庫存與來源，提供在地生產投資抵減。朝野花了兩個會期協商才定案。',
      weight: 3, cooldown: 720, fx: { 'theme.semi': 3, 'heat.chip': 2, economy: 1 } },
    { id: 'xa_pol_007', cat: 'politics', title: '地方選舉結果出爐，執政黨丟掉三大城', body: '在野陣營以房價與交通為主軸勝出，市場預期中央政策出現調整。投票率比上屆高出近六個百分點。',
      weight: 3, cooldown: 720, fx: { stocks: -0.008, economy: -1 } },
    { id: 'xa_pol_008', cat: 'politics', title: '公投通過延後核電廠除役', body: '投票率過半，同意票逾六成，電力公司須提出延役安全評估。能源政策爭論再度成為焦點。',
      weight: 3, cooldown: 720, fx: { 'theme.newenergy': -3, 'heat.energy': 4 } },
    { id: 'xa_pol_009', cat: 'politics', title: '投票年齡下修修憲案通過', body: '十八歲起可行使公民權，各政黨開始調整青年政策與宣傳方式。各黨已著手調整青年政策主張。',
      weight: 3, cooldown: 720 },
    { id: 'xa_pol_010', cat: 'politics', title: '民調顯示政府支持度跌破三成', body: '物價與房價是主要不滿來源，執政黨內出現要求內閣改組聲音。府方發言人表示將虛心檢討。',
      weight: 3, cooldown: 720, fx: { stocks: -0.006 } },
    { id: 'xa_pol_011', cat: 'politics', title: '內閣改組，經濟團隊由產業界人士接掌', body: '新任經濟部長曾任科技公司營運長，宣示優先簡化投資審查。新團隊承諾百日內提出具體清單。',
      weight: 3, cooldown: 720, fx: { stocks: 0.008, economy: 1, regulation: -4 } },
    { id: 'xa_pol_012', cat: 'politics', title: '政府推動數位身分證，隱私爭議再起', body: '晶片卡整合健保與稅務功能，民團質疑資料庫串接風險。行政院表示此次不強制民眾換發。',
      weight: 3, cooldown: 720, fx: { 'heat.security': 3, 'heat.fintech': 3 } },
    { id: 'xa_pol_013', cat: 'politics', title: '國會通過最低工時彈性化修正案', body: '允許特定產業以季為單位調配工時，勞團場外抗議。朝野在表決前爆發激烈肢體衝突。',
      weight: 3, cooldown: 720, fx: { regulation: -3, economy: 1, 'heat.game': 2 } },
    { id: 'xa_pol_014', cat: 'politics', title: '外送與平台工作者納入勞保', body: '平台須為接單人員提繳保費，業者表示將調整抽成與運費。新制設有一年的緩衝期。',
      weight: 3, cooldown: 720, fx: { regulation: 3, 'heat.food': -3, 'heat.mobility': -2 } },
    { id: 'xa_pol_015', cat: 'politics', title: '移工引進協定擴大，紓解長照缺口', body: '與兩個新來源國簽署備忘錄，看護與營造名額增加。首批名額以家庭看護為優先。',
      weight: 3, cooldown: 720, fx: { economy: 1 } },
    { id: 'xa_pol_016', cat: 'politics', title: '專業人才永久居留條件放寬', body: '年薪門檻下修，配偶可直接工作，科技公會表示歡迎。新制公布當天諮詢電話大量湧入。',
      weight: 3, cooldown: 720, fx: { economy: 2, 'heat.ai': 3, 'heat.chip': 2, stocks: 0.005, housing: 0.004, regulation: -3 } },
    { id: 'xa_pol_017', cat: 'politics', title: '政府祭出碳費，高耗能產業成本上升', body: '每噸定價高於業界預期，鋼鐵、水泥與石化業首批適用。首次繳費期限訂在後年五月。',
      weight: 3, cooldown: 720, fx: { regulation: 3, stocks: -0.008, 'theme.newenergy': 3 } },
    { id: 'xa_pol_018', cat: 'politics', title: '國際氣候協議達成共識，減量時程提前', body: '近兩百國同意加速淘汰燃煤，並設立調適基金協助受災國家。閉幕時間比原訂延後了整整兩天。',
      weight: 3, cooldown: 720, fx: { 'theme.newenergy': 4, 'heat.energy': 2 } },
    { id: 'xa_pol_019', cat: 'politics', title: '政府宣布海纜與衛星備援計畫', body: '針對通訊中斷風險，三年投入兩百億元建置多重路由。首期工程預計明年招標。',
      weight: 3, cooldown: 720, fx: { 'heat.security': 3, 'heat.space': 4, 'theme.leo': 4 } },
    { id: 'xa_pol_020', cat: 'politics', title: '軍購特別預算通過，本地業者分食訂單', body: '涵蓋無人機與防空系統，要求一定比例在地生產。朝野協商超過二十小時仍未達共識。',
      weight: 3, cooldown: 720, fx: { 'theme.defense': 4, 'heat.robot': 2, economy: 2 } },
    { id: 'xa_pol_021', cat: 'politics', title: '三國領袖會談敲定能源合作', body: '長期天然氣供應合約與聯合儲備機制出爐，供電風險降低。各國能源部長同步簽署附屬文件。',
      weight: 3, cooldown: 720, fx: { 'heat.energy': 3, stocks: 0.008 } },
    { id: 'xa_pol_022', cat: 'politics', title: '邊境爭端升溫，兩國召回大使', body: '南方山區發生軍事對峙，國際航班改道，油價短線走高。外交部發布旅遊警示提醒國人注意。',
      weight: 3, cooldown: 720, fx: { stocks: -0.012, economy: -1 } },
    { id: 'xa_pol_023', cat: 'politics', title: '國際人道組織斡旋，換俘協議生效', body: '長期對立的兩方各釋放數十名人員，外界視為重啟對話的開端。獲釋人員返國時受到家屬迎接。',
      weight: 3, cooldown: 720, fx: { stocks: 0.006, economy: 2 } },
    { id: 'xa_pol_024', cat: 'politics', title: '霍爾簽署行政命令限制敏感技術對外投資', body: '鷹聯邦創投投資龍盟 AI 與量子公司須事前申報，部分案件將被禁止。白廳稱此舉是維護國家安全的必要措施。',
      weight: 3, cooldown: 720, fx: { regulation: 3, liquidity: -2, 'heat.ai': -3 } },
    { id: 'xa_pol_025', cat: 'politics', title: '龍盟宣布擴大開放外資持股', body: '金融與製造業多項持股上限取消，外資反應審慎樂觀。新版清單將在下個月起生效。',
      weight: 3, cooldown: 720, fx: { stocks: 0.012, liquidity: 3, economy: 3, regulation: -3 } },
    { id: 'xa_pol_026', cat: 'politics', title: '北歐聯碳邊境稅擴大適用品項', body: '扣件、家電與部分化學品納入，出口商須提交產品碳排資料。產業公會呼籲政府協助爭取過渡安排。',
      weight: 3, cooldown: 720, fx: { economy: -2, regulation: 2, 'theme.materials': -3 } },
    { id: 'xa_pol_027', cat: 'politics', title: '政府公布住宅政策：社宅十萬戶加速動工', body: '利用閒置公有地興建出租住宅，青年與育兒家庭優先承租。首批基地名單將於三個月內公布。',
      weight: 3, cooldown: 720, fx: { housing: -0.01, economy: 2, 'theme.property': -3 } },
    { id: 'xa_pol_028', cat: 'politics', title: '打擊詐欺專法施行，平台負連帶責任', body: '社群與電商未及時下架詐騙廣告須賠償，實名驗證成為義務。多家平台連夜更新廣告刊登規範。',
      weight: 3, cooldown: 720, fx: { regulation: 3, 'heat.fintech': -3, 'heat.security': 4, 'heat.ecom': -2 } },
    { id: 'xa_pol_029', cat: 'politics', title: '兩強氣象與公衛合作恢復', body: '中斷多年的資料交換重啟，疫苗研發單位可取得病原序列。兩方專家小組預定每季會面一次。',
      weight: 3, cooldown: 720, fx: { economy: 1, 'heat.bio': 3, stocks: 0.006 } },
    { id: 'xa_pol_030', cat: 'politics', title: '政府取消多項營業許可改為事後備查', body: '上百項小型業務免事前核准，開業時間由數週縮短至三天。新措施下個月起分批實施。',
      weight: 3, cooldown: 720, fx: { regulation: -5, economy: 1, stocks: 0.005 } },
    { id: 'xa_pol_031', cat: 'politics', title: '監管機關要求大型平台公開演算法風險評估', body: '每年提交獨立稽核報告，違者最高罰全球營收百分之四。首波適用名單包含十二家大型平台。',
      weight: 3, cooldown: 720, fx: { regulation: 4, 'heat.ai': -3, 'heat.ecom': -2 } },
    { id: 'xa_pol_032', cat: 'politics', title: '政府開放公部門資料供商業利用', body: '交通、氣象與不動產資料以標準介面釋出，免費或按量計價。首批開放的資料集超過八百項。',
      weight: 3, cooldown: 720, fx: { regulation: -3, 'heat.ai': 3, 'heat.fintech': 4, 'heat.mobility': 2, economy: 2 } },
    { id: 'xa_pol_033', cat: 'politics', title: '國會彈劾案通過，部長停職', body: '採購弊案調查牽涉多名官員，多項數位標案暫停撥款。停職部長聲明自身清白並將配合調查。',
      weight: 3, cooldown: 720, fx: { stocks: -0.01, economy: -1, 'heat.security': -4 } },
    { id: 'xa_pol_034', cat: 'politics', title: '兩黨罕見合作通過科研預算', body: '基礎研究經費增加兩成，並延長博士級研究員聘期。科學團體聯合發表聲明表示肯定。',
      weight: 3, cooldown: 720, fx: { 'heat.ai': 2, 'heat.bio': 4, 'heat.space': 2, economy: 2, stocks: 0.005, regulation: -2 } },
    { id: 'xa_pol_035', cat: 'politics', title: '北歐聯對社群平台實施未成年使用限制', body: '十六歲以下註冊須家長同意，夜間推播禁止。新規將在一年後全面上路。',
      weight: 3, cooldown: 720, fx: { regulation: 3, 'heat.game': -3, 'heat.ecom': -1 } },
    { id: 'xa_pol_036', cat: 'politics', title: '政府補貼企業導入本地雲端服務', body: '中小企業採購經認證方案可獲一半補助，首年預算三十億元。申請網站開放首日即湧入大量案件。',
      weight: 3, cooldown: 720, fx: { 'heat.security': 3, 'heat.ai': 2, economy: 1 } },
    { id: 'xa_pol_037', cat: 'politics', title: '兩強海上意外擦撞，雙方互批', body: '巡邏艦艇在爭議海域碰撞，無人傷亡，航運保費調高。雙方軍方發言人各執一詞。',
      weight: 3, cooldown: 720, fx: { stocks: -0.01, 'theme.defense': 3 } },
    { id: 'xa_pol_038', cat: 'politics', title: '政府宣布能源價格凍漲半年', body: '電價與天然氣維持現行費率，虧損由公營事業吸收。凍漲期間自下個月起計算。',
      weight: 3, cooldown: 720, fx: { economy: 2, 'heat.energy': -4, stocks: 0.004 } },
    { id: 'xa_pol_039', cat: 'politics', title: '電價調漲方案拍板，工業用戶漲幅最大', body: '大用戶平均調漲一成二，民生用電維持小幅調整。新費率將於下一期帳單起適用。',
      weight: 3, cooldown: 720, fx: { economy: -2, 'heat.energy': 4, 'theme.grid': 3, stocks: -0.005 } },
    { id: 'xa_soc_001', cat: 'society', title: '規模六點八地震重創東部，多處道路中斷', body: '深夜強震造成建物倒塌與停電，晶片廠部分機台停機檢查。氣象單位提醒一週內仍有較大餘震。',
      weight: 3, cooldown: 720, fx: { economy: -3, housing: -0.006, 'theme.materials': 3 } },
    { id: 'xa_soc_002', cat: 'society', title: '強颱登陸全台停班停課，農損逾三十億元', body: '蔬菜價格三天翻倍，超商與賣場出現搶購，多處淹水。中央災害應變中心維持一級開設。',
      weight: 3, cooldown: 720, fx: { economy: -2, 'heat.food': -3 } },
    { id: 'xa_soc_003', cat: 'society', title: '梅雨連下半月，南部工業區淹水停工', body: '排水系統不堪負荷，數十家工廠設備泡水，供應商交期延宕。地方政府已開設多處臨時收容所。',
      weight: 3, cooldown: 720, fx: { economy: -2, housing: -0.004 } },
    { id: 'xa_soc_004', cat: 'society', title: '水庫蓄水跌破兩成，多縣市啟動限水', body: '工業用水減量一成五，晶片廠調度水車，休耕補償爭議再起。水利單位呼籲民眾節約用水。',
      weight: 3, cooldown: 720, fx: { economy: -2, 'heat.food': -3, 'heat.chip': -2 } },
    { id: 'xa_soc_005', cat: 'society', title: '入夏高溫破紀錄，冷氣與能源需求暴增', body: '連續十二天超過三十八度，中暑就醫人次倍增，戶外工程停工。衛生單位發布高溫健康警示。',
      weight: 3, cooldown: 720, fx: { 'heat.energy': 4, economy: -1, 'theme.cooling': 2 } },
    { id: 'xa_soc_006', cat: 'society', title: '寒流重創養殖漁業，虱目魚大量暴斃', body: '沿海魚塭水溫驟降，損失估逾十億元，漁民盼提高救助額度。養殖協會緊急向農政單位求援。',
      weight: 3, cooldown: 720, fx: { 'heat.food': -3, economy: -1 } },
    { id: 'xa_soc_007', cat: 'society', title: '高鐵電力設備故障，南北交通癱瘓整日', body: '數萬旅客滯留車站，航空與客運臨時加班，公司承諾全額退費。交通部要求公司限期提出檢討報告。',
      weight: 3, cooldown: 720, fx: { economy: -1, 'heat.mobility': -3 } },
    { id: 'xa_soc_008', cat: 'society', title: '捷運新線通車，沿線商圈人潮湧現', body: '串連科學園區與舊市區，通勤時間縮短一半，租金開始調漲。市府表示第二期路線已進入規畫。',
      weight: 3, cooldown: 720, fx: { housing: 0.008, economy: 3, stocks: 0.006, 'heat.mobility': 3 } },
    { id: 'xa_soc_009', cat: 'society', title: '都會區擬收塞車費，通勤族反彈', body: '尖峰進入市中心的小客車按次收費，市府稱收入用於公車增班。草案預告期為六十天。',
      weight: 3, cooldown: 720, fx: { 'heat.mobility': -3 } },
    { id: 'xa_soc_010', cat: 'society', title: '電動車充電樁大排長龍，連假亂象引檢討', body: '國道服務區等待逾兩小時，車主爆發插隊爭執。多名車主在社群貼出現場影片。',
      weight: 3, cooldown: 720, fx: { 'theme.ev': -3, 'heat.energy': 2, 'heat.mobility': -2 } },
    { id: 'xa_soc_011', cat: 'society', title: '機場地勤罷工，數百航班延誤取消', body: '工會要求調薪與增補人力，旅客行李堆積，勞資重返談判桌。機場公司啟動緊急應變中心協調。',
      weight: 3, cooldown: 720, fx: { economy: -1, 'heat.mobility': -3 } },
    { id: 'xa_soc_012', cat: 'society', title: '少子化衝擊，偏鄉與私立學校接連停招', body: '多所大專院校招生缺額逾半，教職員資遣爭議浮現。教育部表示將建立退場輔導機制。',
      weight: 3, cooldown: 720, fx: { economy: -1, housing: -0.004 } },
    { id: 'xa_soc_013', cat: 'society', title: '理工科系熱潮，人文學科招生腰斬', body: '高中生選填志願集中資訊與電機，補習班推出程式衝刺班。大學端正研議調整系所名額。',
      weight: 3, cooldown: 720, fx: { 'heat.ai': 2, 'heat.chip': 2 } },
    { id: 'xa_soc_014', cat: 'society', title: '技職實作班夯，水電師傅收入超過上班族', body: '缺工使裝修與維修工班行情上漲，不少白領轉行受訓。技能競賽報名人數同步增加。',
      weight: 3, cooldown: 720, fx: { economy: 1 } },
    { id: 'xa_soc_015', cat: 'society', title: '學貸族負擔沉重，寬緩措施呼聲高', body: '逾八十萬人背負就學貸款，畢業五年仍有三成未還清一半。多個團體計畫赴立院陳情。',
      weight: 3, cooldown: 720, fx: { economy: -1, 'heat.ecom': -2 } },
    { id: 'xa_soc_016', cat: 'society', title: '出生人口再創新低，人口紅利加速消失', body: '年出生數首次跌破十萬，死亡人數為出生的兩倍。國發單位下修長期人口推估。',
      weight: 3, cooldown: 720, fx: { economy: -2, housing: -0.006 } },
    { id: 'xa_soc_017', cat: 'society', title: '超高齡社會到來，長照需求急升', body: '六十五歲以上人口占比突破兩成一，照服員缺口擴大。衛福部宣布擴大照服員培訓名額。',
      weight: 3, cooldown: 720, fx: { 'heat.bio': 3, 'heat.robot': 3, economy: -1 } },
    { id: 'xa_soc_018', cat: 'society', title: '獨居人口突破三百萬，單身經濟起飛', body: '小坪數住宅熱銷，一人份餐食與寵物服務成長快速。相關產品的廣告投放明顯增加。',
      weight: 3, cooldown: 720, fx: { 'heat.food': 3, 'heat.ecom': 2, housing: 0.004 } },
    { id: 'xa_soc_019', cat: 'society', title: '返鄉移居潮，中南部小城房市升溫', body: '遠距工作者離開大都會，閒置老屋改建成共享辦公室。多個縣市推出移居津貼吸引人口。',
      weight: 3, cooldown: 720, fx: { housing: 0.008, economy: 1 } },
    { id: 'xa_soc_020', cat: 'society', title: '過勞猝死案引發關注，科技公司遭勞檢', body: '家屬公開出勤紀錄，主管機關清查數十家企業加班情形。勞團呼籲修法明定下班後離線權。',
      weight: 3, cooldown: 720, fx: { regulation: 2, 'heat.game': -2, 'heat.ai': -2 } },
    { id: 'xa_soc_021', cat: 'society', title: '大型工會串聯爭取四天工作制', body: '科技與服務業工會聯合連署，資方表示人力成本難以承擔。連署人數在一個月內突破十萬。',
      weight: 3, cooldown: 720, fx: { economy: -1 } },
    { id: 'xa_soc_022', cat: 'society', title: '白領裁員後轉職受阻，中年失業成隱憂', body: '四十五歲以上求職時間平均逾九個月，再培訓名額供不應求。就業服務站的諮詢量創下新高。',
      weight: 3, cooldown: 720, fx: { economy: -2 } },
    { id: 'xa_soc_023', cat: 'society', title: '二手交易熱，舊衣與家電流通量倍增', body: '價格敏感與環保意識帶動，平台推出驗機與保固服務。環保團體樂見循環使用風氣。',
      weight: 3, cooldown: 720, fx: { economy: -1, 'heat.ecom': 3 } },
    { id: 'xa_soc_024', cat: 'society', title: '訂閱疲勞蔓延，用戶大量退訂', body: '受訪者平均持有七項訂閱，半數今年刪減，影音與軟體首當其衝。部分業者緊急推出年費折扣挽留用戶。',
      weight: 3, cooldown: 720, fx: { 'heat.ecom': -3, 'heat.game': -2, stocks: -0.004, 'heat.security': -4 } },
    { id: 'xa_soc_025', cat: 'society', title: '露營與戶外運動熱潮退燒，裝備店倒閉', body: '二手帳篷大量拋售，營地空位率上升。二手社團的轉售貼文暴增三倍。',
      weight: 3, cooldown: 720, fx: { economy: -1, 'theme.consumer': -3 } },
    { id: 'xa_soc_026', cat: 'society', title: '路跑與肌力訓練風行，運動科技熱銷', body: '穿戴裝置出貨成長三成，健身房排隊報名。運動中心的平日離峰時段也客滿。',
      weight: 3, cooldown: 720, fx: { 'heat.bio': 2, 'theme.consumer': 3, economy: 1 } },
    { id: 'xa_soc_027', cat: 'society', title: '寵物數量超過兒童，毛經濟成長兩位數', body: '寵物保險、鮮食與殯葬服務快速擴張。獸醫院假日掛號常須等候兩小時。',
      weight: 3, cooldown: 720, fx: { 'heat.food': 3, 'heat.bio': 2 } },
    { id: 'xa_soc_028', cat: 'society', title: '超商轉型社區服務站，代收代辦業務暴增', body: '包裹、洗衣、繳費一手包辦，加盟主抱怨工作量與薪資不成比例。總部宣布將提高部分代收手續費分潤。',
      weight: 3, cooldown: 720, fx: { 'heat.ecom': 2, 'heat.fintech': 2, 'heat.food': 3 } },
    { id: 'xa_soc_029', cat: 'society', title: '直播購物退貨糾紛激增', body: '限時喊價誘發衝動下單，商品與畫面不符申訴量年增六成。消保官呼籲下單前保留畫面紀錄。',
      weight: 3, cooldown: 720, fx: { 'heat.ecom': -4, regulation: 2 } },
    { id: 'xa_soc_030', cat: 'society', title: '連鎖健身房無預警歇業，會員預付款求償無門', body: '數萬名會員受害，履約保證僅涵蓋一小部分。受害會員已組成自救會集體提告。',
      weight: 3, cooldown: 720, fx: { economy: -1, 'heat.fintech': -2 } },
    { id: 'xa_soc_031', cat: 'society', title: '食安事件：餐飲集團使用過期原料', body: '內部員工檢舉改標，多家分店停業清查，股價重挫。公司發布聲明承諾全面檢討流程。',
      weight: 3, cooldown: 720, fx: { 'heat.food': -4 } },
    { id: 'xa_soc_032', cat: 'society', title: '假訊息引發擠購，衛生紙一夜缺貨', body: '網傳原料斷貨漲價，通路限購，業者出面澄清庫存充足。貼文在三小時內轉發超過十萬次。',
      weight: 3, cooldown: 720, fx: { 'heat.ecom': 2, economy: -1 } },
    { id: 'xa_soc_033', cat: 'society', title: '住宅社區集體抵制嫌惡設施，儲能案場卡關', body: '居民擔心火災與噪音，多個縣市暫停核發新執照。開發商表示已投入的資金恐難回收。',
      weight: 3, cooldown: 720, fx: { 'theme.newenergy': -3, housing: -0.004, economy: -1, 'heat.energy': -4 } },
    { id: 'xa_soc_034', cat: 'society', title: '大學生創業競賽熱潮，校園育成案件倍增', body: '多所大學成立種子基金，評審指出不少作品同質性高。創投受邀擔任評審的邀約明顯增加。',
      weight: 3, cooldown: 720, fx: { liquidity: 1, 'heat.ai': 2 } },
    { id: 'xa_soc_035', cat: 'society', title: '志工與捐款創新高，社會企業受矚目', body: '災後重建募款超過百億元，監督團體要求公開帳目。多個基金會聯合建立公開查詢平台。',
      weight: 3, cooldown: 720, fx: { liquidity: 1, 'heat.food': 2 } },
    { id: 'xa_soc_036', cat: 'society', title: '高所得族群移居海外增加，稅務顧問業務爆滿', body: '為規避稅負與分散風險，不少企業主辦理第二身分。相關說明會場次較去年增加一倍。',
      weight: 3, cooldown: 720, fx: { liquidity: -3, housing: -0.004 } },
    { id: 'xa_soc_037', cat: 'society', title: '青年理財社團爆紅，投資開戶年齡下降', body: '二十歲世代開戶數倍增，跟單與社群喊單風氣盛行。金融教育課程報名同步暴增。',
      weight: 3, cooldown: 720, fx: { stocks: 0.008, liquidity: 3, 'heat.fintech': 3 } },
    { id: 'xa_soc_038', cat: 'society', title: '大型展覽回歸，會展與商務交流熱絡', body: '科技展參觀人次突破三十萬，新創館詢單踴躍。主辦單位宣布明年擴大展館面積。',
      weight: 3, cooldown: 720, fx: { economy: 3, liquidity: 2, 'heat.robot': 2, 'heat.chip': 2, stocks: 0.008, 'heat.mobility': 2 } },
    { id: 'xa_soc_039', cat: 'society', title: '網購包裝垃圾暴增，限塑新規上路', body: '電商須使用回收材質並禁用過度包裝，違者按次開罰。新制將自明年三月起上路。',
      weight: 3, cooldown: 720, fx: { regulation: 2, 'heat.ecom': -3, 'theme.materials': 2 } },
    { id: 'xa_soc_040', cat: 'society', title: '大型醫院導入分級掛號，部分負擔調高', body: '小病直赴醫學中心須多付費用，診所與遠距看診需求增加。新制預定下一季開始實施。',
      weight: 3, cooldown: 720, fx: { 'heat.bio': 3, regulation: 2, economy: -1 } },
    { id: 'xa_soc_041', cat: 'society', title: '護理人力出走潮，多家醫院關閉病床', body: '工作負荷與薪資是主因，急診病患等床逾兩天。護理公會呼籲立法明定照護人數比。',
      weight: 3, cooldown: 720, fx: { 'heat.bio': -3, 'heat.robot': 2, economy: -1 } },
    { id: 'xa_soc_042', cat: 'society', title: '詐騙簡訊冒充稅務退款，銀髮族受害', body: '假網站騙取帳號密碼，單月通報損失逾兩億元。警方呼籲接獲簡訊應撥打專線查證。',
      weight: 3, cooldown: 720, fx: { 'heat.security': 3, 'heat.fintech': -2 } },
    { id: 'xa_soc_043', cat: 'society', title: '人工智慧生成影像氾濫，查證成本升高', body: '偽造災情照片廣傳，媒體成立查核小組，立院研議標示義務。多起假影像來源指向境外帳號。',
      weight: 3, cooldown: 720, fx: { 'heat.security': 3, 'heat.ai': -2, regulation: 2 } },
    { id: 'xa_soc_044', cat: 'society', title: '市民募資興建社區綠能屋頂', body: '上千戶出資認股，售電收益回饋社區基金。首批屋頂電廠預計半年後併網。',
      weight: 3, cooldown: 720, fx: { 'heat.energy': 3, economy: 1, regulation: -2 } },
    { id: 'xa_soc_045', cat: 'society', title: '糧食自給率下滑，室內農場受青睞', body: '耕地與農民老化使自給率跌至三成，超市簽長約採購水耕蔬菜。農政單位宣布擴大溫室設施補助。',
      weight: 3, cooldown: 720, fx: { 'heat.food': 3, economy: -1 } },
    { id: 'xa_soc_046', cat: 'society', title: '職場霸凌申訴暴增，企業建立調查機制', body: '新法要求雇主限期處理，多家公司爆出內部爭議。勞動部設立專線提供法律諮詢。',
      weight: 3, cooldown: 720, fx: { regulation: 2 } },
    { id: 'xa_gos_001', cat: 'gossip', title: '知名歌手入股咖啡連鎖，門市排隊三小時', body: '簽唱會與聯名杯款吸引粉絲，公司估值在募資文件中翻倍。聯名周邊商品在二手網站高價轉售。',
      weight: 2, cooldown: 720, fx: { 'heat.food': 3 } },
    { id: 'xa_gos_002', cat: 'gossip', title: '職棒明星投資團隊解散，球員稱遭顧問誤導', body: '多名運動員合資的基金認列虧損，雙方對投資決策各說各話。事件在體壇與投資圈引發熱議。',
      weight: 2, cooldown: 720, fx: { liquidity: -1 } },
    { id: 'xa_gos_003', cat: 'gossip', title: '網紅創業品牌遭爆代工廠與平價商品相同', body: '影片比對成分與包裝模具，售價相差三倍。相關影片一週內累積三百萬次觀看。',
      weight: 2, cooldown: 720, fx: { 'heat.ecom': -2 } },
    { id: 'xa_gos_004', cat: 'gossip', title: '知名主持人代言理財平台爆發無法出金', body: '投資人指廣告保證收益，代言人發聲明切割。受害者自救會人數仍在持續增加。',
      weight: 2, cooldown: 720, fx: { 'heat.fintech': -4, liquidity: -2 } },
    { id: 'xa_gos_005', cat: 'gossip', title: '創投合夥人拆夥，旗下基金投資案懸宕', body: '雙方對績效分潤認知不同，多家已談妥條件的公司撥款延後。雙方各自委任律師發出聲明。',
      weight: 2, cooldown: 720, fx: { liquidity: -3 } },
    { id: 'xa_gos_006', cat: 'gossip', title: '大廠技術長閃電跳槽對手公司', body: '原公司以違反競業禁止提告，索賠金額上億元。兩家公司股價當天走勢明顯分歧。',
      weight: 2, cooldown: 720, fx: { 'heat.chip': -2 } },
    { id: 'xa_gos_007', cat: 'gossip', title: '新創財務長離職留下匿名信', body: '信中指營收認列方式有疑慮，公司稱離職係個人生涯規畫。董事會已召開臨時會議討論此事。',
      weight: 2, cooldown: 720, fx: { liquidity: -2 } },
    { id: 'xa_gos_008', cat: 'gossip', title: '董事會內訌，上市公司爆委託書爭奪戰', body: '公司派與市場派各自徵求股東支持，股價劇烈波動。徵求委託書的通路開出不同贈品條件。',
      weight: 2, cooldown: 720, fx: { stocks: -0.004 } },
    { id: 'xa_gos_009', cat: 'gossip', title: '富二代接班首年大刀改革，老臣集體請辭', body: '接班人砍掉虧損事業並引進外部經理人，內部反彈公開化。家族內部對此事看法並不一致。',
      weight: 2, cooldown: 720, fx: { economy: -1 } },
    { id: 'xa_gos_010', cat: 'gossip', title: '明星創辦人撰寫的自傳成暢銷書', body: '書中描述三次瀕臨倒閉經歷，被部分前員工指美化事實。出版社表示已加印第五刷。',
      weight: 2, cooldown: 720, fx: { liquidity: 1, 'heat.ai': 1 } },
    { id: 'xa_gos_011', cat: 'gossip', title: '知名投資人公開道歉看錯案子', body: '曾大力背書的公司清算，對方撰文檢討盡職調查疏失。文章發布一天內分享數破萬。',
      weight: 2, cooldown: 720, fx: { liquidity: 1 } },
    { id: 'xa_gos_012', cat: 'gossip', title: '兩家新創互控抄襲，產品介面幾乎一致', body: '社群曝光逐頁比對圖，雙方均出示更早的設計稿。開發者社群分成兩派爭論不休。',
      weight: 2, cooldown: 720, fx: { 'heat.game': -2 } },
    { id: 'xa_gos_013', cat: 'gossip', title: '矽灘富豪豪宅募款晚宴名單外流', body: '出席者包括官員與多家企業主，輿論質疑利益輸送。受邀名單中有人事後否認出席。',
      weight: 2, cooldown: 720, fx: { regulation: 2 } },
    { id: 'xa_gos_014', cat: 'gossip', title: '創辦人半年不支薪引發熱議', body: '公司營收下滑，創辦人選擇停領薪水保住研發團隊。員工私下對公司前景看法不一。',
      weight: 2, cooldown: 720 },
    { id: 'xa_gos_015', cat: 'gossip', title: '高階主管社群貼文嘲諷客戶遭截圖', body: '公司緊急道歉並停職處分，多家企業客戶暫停續約。截圖在一天內傳遍業界群組。',
      weight: 2, cooldown: 720, fx: { 'heat.ecom': -2 } },
    { id: 'xa_gos_016', cat: 'gossip', title: '龍盟富豪投資人突然失聯', body: '旗下基金暫停撥款，外傳正接受監管單位約談。其助理拒絕回應任何媒體詢問。',
      weight: 2, cooldown: 720, fx: { liquidity: -2 } },
    { id: 'xa_gos_017', cat: 'gossip', title: '名廚餐廳集團爆欠薪，本人否認知情', body: '員工拉布條抗議，供應商貨款逾期三個月。餐廳部分分店已提前暫停營業。',
      weight: 2, cooldown: 720, fx: { 'heat.food': -2 } },
    { id: 'xa_gos_018', cat: 'gossip', title: '電競戰隊老闆高價挖角，賽季後解散', body: '簽約金創紀錄，贊助商撤出後無力支付。球迷社團對結果表示錯愕。',
      weight: 2, cooldown: 720, fx: { 'heat.game': -3 } },
    { id: 'xa_gos_019', cat: 'gossip', title: '大學教授技轉公司股權爭議', body: '學生指研究成果未列名，校方啟動調查。該博士生已委任律師處理後續事宜。',
      weight: 2, cooldown: 720, fx: { 'heat.bio': -3, regulation: 1 } },
    { id: 'xa_gos_020', cat: 'gossip', title: '企業家高調捐贈研究中心', body: '十年承諾二十億元，冠名條款與研究主題引討論。校方舉行簽約儀式時場外有人舉牌。',
      weight: 2, cooldown: 720, fx: { 'heat.ai': 2, 'heat.bio': 2 } },
    { id: 'xa_gos_021', cat: 'gossip', title: '募資簡報用圖造假遭起底', body: '展示照片實為他廠設備合成，創辦人稱僅為示意。比對貼文在工程師圈內廣泛轉傳。',
      weight: 2, cooldown: 720, fx: { liquidity: -2, 'heat.robot': -3 } },
    { id: 'xa_gos_022', cat: 'gossip', title: '知名創業導師收費課程遭檢舉', body: '學員指承諾引薦投資人未兌現，退費遭拒。主管機關已受理多件消費申訴。',
      weight: 2, cooldown: 720, fx: { liquidity: -1 } },
    { id: 'xa_gos_023', cat: 'gossip', title: '金融名人直播喊進特定個股遭調查', body: '檢調懷疑先行布局後鼓吹粉絲接手。其頻道在搜索當晚即停止更新。',
      weight: 2, cooldown: 720, fx: { stocks: -0.006, regulation: 2 } },
    { id: 'xa_gos_024', cat: 'gossip', title: '億元年薪挖角研究員，業界議論', body: '簽約包含股權與算力資源承諾，新創坦言留不住人。被挖角者尚未公開回應。',
      weight: 2, cooldown: 720, fx: { 'heat.ai': 3 } },
    { id: 'xa_gos_025', cat: 'gossip', title: '老字號家族爆爭產，公司股權凍結', body: '兄弟姊妹互告，法院假扣押持股，重大決議停擺。老員工自發聲明呼籲家族以公司為重。',
      weight: 2, cooldown: 720, fx: { stocks: -0.004, economy: -1 } },
    { id: 'xa_gos_026', cat: 'gossip', title: '共享辦公室品牌創辦人高價自租遭質疑', body: '公司向創辦人名下不動產承租，租金高於行情。獨立董事表示事前未獲完整資料。',
      weight: 2, cooldown: 720, fx: { 'heat.fintech': -2, liquidity: -1 } },
    { id: 'xa_gos_027', cat: 'gossip', title: '科技新貴婚宴冠蓋雲集，席間敲定合作', body: '賓客多為創辦人與基金經理人，傳出數件投資意向。賓客名單成為圈內熱門話題。',
      weight: 2, cooldown: 720, fx: { liquidity: 2 } },
    { id: 'xa_gos_028', cat: 'gossip', title: '前員工匿名論壇爆公司假裝有人工智慧', body: '指自動化服務實由海外人力手動處理，公司否認。貼文下方出現多名自稱員工的附和。',
      weight: 2, cooldown: 720, fx: { 'heat.ai': -4, liquidity: -2 } },
    { id: 'xa_gos_029', cat: 'gossip', title: '富豪太空旅行直播，星門訂單詢問激增', body: '數名企業家完成三天軌道飛行，網路觀看破千萬人次。返航畫面登上各大媒體頭版。',
      weight: 2, cooldown: 720, fx: { 'heat.space': 2, liquidity: 2 } },
    { id: 'xa_gos_030', cat: 'gossip', title: '知名藝人控告換臉廣告侵權', body: '肖像遭用於投資廣告，平台被列共同被告。藝人呼籲受害者主動向警方報案。',
      weight: 2, cooldown: 720, fx: { 'heat.security': 2, 'heat.ai': -1, regulation: 2 } },
    { id: 'xa_gos_031', cat: 'gossip', title: '新創辦公室養了七隻貓，房東要求解約', body: '公司稱有助留才，鄰戶投訴異味。員工在社群發起聲援引來關注。',
      weight: 2, cooldown: 720 },
    { id: 'xa_gos_032', cat: 'gossip', title: '天使投資圈掀起高爾夫社交風潮', body: '球場預約爆滿，有人坦言案源多在果嶺上談成。相關會籍價格近半年明顯上漲。',
      weight: 2, cooldown: 720, fx: { liquidity: 1 } },
    { id: 'xa_gos_033', cat: 'gossip', title: '創辦人在募資簡報會上與投資人爭執', body: '對估值質疑反應激烈，影片遭在場者流出。該片段兩天內累積數十萬次觀看。',
      weight: 2, cooldown: 720, fx: { liquidity: -1 } },
    { id: 'xa_gos_034', cat: 'gossip', title: '速達創辦人退休告別信洛陽紙貴', body: '信中反省早期擴張犯下的錯誤，接班人選受矚目。多名前員工留言回憶共事經歷。',
      weight: 2, cooldown: 720, fx: { 'heat.ecom': 2, stocks: -0.003 } },
    { id: 'xa_gos_035', cat: 'gossip', title: '矽灘傳出大型併購前高層頻繁出入同一飯店', body: '爆料平台拍到兩家公司主管先後進出，雙方不予置評。相關傳聞在投資論壇熱烈討論。',
      weight: 2, cooldown: 720, fx: { stocks: 0.004, liquidity: 1 } }
  );

  G.DETAIL = G.DETAIL || {};
  Object.assign(G.DETAIL, {
    'xa_fin_001': [
      '本幣兌美元匯價單週大幅升值，幅度為近五年最大。外資匯入與出口商拋匯同時發生，是主要推力。機械、工具機與紡織業者表示，手上訂單多以美元計價，換回本幣後毛利明顯縮水。部分接單較久的公司甚至可能出現做一單賠一單的情況。',
      '進口原料與海外採購成本下降，部分內需業者受惠，但出口佔比高的公司獲利面臨下修。分析師認為，央行是否出手調節、外資流入能否持續，是後續觀察重點。企業是否提高避險比例，也會影響下一季財報。'
    ],
    'xa_fin_002': [
      '本幣匯價持續走弱，跌至多年低點。進口穀物、食用油與部分電子零件的到岸價格明顯上升，食品與日用品業者指出，現有低價庫存大約只能支撐一到兩個月。央行表示將視情況進場調節，避免波動過度失序。',
      '出口業者帳面收益增加，內需與進口依賴度高的行業則承受壓力。民間團體呼籲政府暫時調降大宗物資關稅。後續應觀察通路調價時點，以及物價指數是否因此再度走高。長期依賴進口原料的新創宜重新試算毛利。'
    ],
    'xa_fin_003': [
      '多家銀行表示，近一個月個人換匯金額大幅增加，部分分行外幣現鈔一度告急。理專以高利外幣定存與海外債券為主打，吸引退休族與上班族把本幣存款轉出。監理單位提醒銀行不得以匯差獲利作為不實宣傳。',
      '資金流向外幣資產，國內可投入股市與創投的游資略為減少。分析師提醒，匯率波動可能吃掉全部利差，民眾應計算換匯成本與持有期間，不宜只比較牌告利率高低。若匯價反轉，追高換匯者恐承受明顯的帳面損失。'
    ],
    'xa_fin_004': [
      '禽流感疫情導致蛋雞撲殺，加上進口飼料價格走高，雞蛋批發價兩個月內上漲約四成。早餐店、烘焙業者陸續調整售價，部分連鎖通路實施每人限購措施。批發商坦言短期內價格很難回到先前水準。',
      '外食與加工食品成本上升，家庭可支配所得受擠壓。具備自有養殖場或長約採購的食品公司受衝擊較小。農政單位表示將擴大進口因應，補欄雞隻約需半年才能恢復供應。團膳與學校午餐供應商因合約固定價格，壓力尤其沉重。'
    ],
    'xa_fin_005': [
      '消費者保護團體公布抽查結果，三十項熱銷零食與日用品中，多數在兩年內悄悄減量，平均幅度約一成二，包裝尺寸與售價則維持不變。業者回應係反映原料與人力成本。部分品項連單價都算下來漲了近兩成，消費者多未察覺。',
      '消費者觀感轉差，相關品牌短期銷量可能下滑，主打明確標示與大包裝的通路受到注意。主管機關表示將研議要求減量時於包裝正面標示，業者須留意法規變動。已有通路表示將在貨架旁加註每百公克單價。'
    ],
    'xa_fin_006': [
      '多家保險公司公告新年度費率，住宅火險、車險與實支實付醫療險同步調漲，部分地區住宅險漲幅超過兩成。業者表示，天災理賠與醫療費用上升使原費率不敷成本。部分高風險地區的住戶甚至面臨保險公司拒絕承保。',
      '家庭固定支出增加，非必要消費受到壓縮。線上比價與保單健檢服務詢問度上升，保險科技新創受惠。監理單位表示將審查費率精算依據，後續應留意是否要求業者緩漲。民眾宜檢視重複投保項目，避免多繳不必要的費用。'
    ],
    'xa_fin_007': [
      '人力銀行調查顯示，應屆畢業生平均投遞履歷數較前一年增加一倍，起薪中位數幾乎持平。多家大型企業暫緩儲備幹部招募，入門文書與客服職缺因自動化導入明顯減少。許多學生轉向兼職、自由接案或延後畢業以爭取實習。',
      '青年消費能力受限，租屋與分期需求轉弱。另一方面，新創公司較容易招到高學歷新人。教育與勞動單位研議擴大實習補助，後續觀察畢業季後的就業率與轉職比例。若情況持續一年以上，薪資起點偏低的影響可能延續多年。'
    ],
    'xa_fin_008': [
      '連鎖餐飲與旅宿業者反映，即使開出高於法定最低標準三成的時薪，仍難以補足人力。部分門市改為平日公休或提早打烊，飯店則限量接受訂房以免服務品質下滑。有業者嘗試以分紅與彈性工時留人，成效仍然有限。',
      '人事成本上升壓縮服務業毛利，點餐、清潔與送餐自動化設備詢價明顯增加，機器人業者受惠。分析師認為薪資上漲有利消費，但若轉嫁到售價，物價壓力也可能升高。無法轉嫁成本的小型店家可能在年底前收攤。'
    ],
    'xa_fin_009': [
      '人力銀行公布調查，本年度企業年終獎金平均約兩點三個月，為近年高點。晶片與電子代工業者發放金額最為突出，旅行社與精品通路回報農曆年前訂單明顯增加。部分公司另發放股票獎酬，資深員工實收金額更高。',
      '高所得族群消費力提升，電商、旅遊與汽車銷售受惠。不過產業間差距擴大，傳統製造與內需服務業多僅維持一個月。分析師建議關注第一季零售數據能否延續熱度。房仲也回報豪宅看屋詢問在發放後明顯增加。'
    ],
    'xa_fin_010': [
      '基本工資審議會決定調升百分之六，高於資方原先主張的兩倍以上。工商團體批評小型店家人事成本驟增，可能縮減工時或減聘；勞工團體則認為漲幅仍追不上房租與外食支出。決議前勞資代表在會場內外僵持超過八小時。',
      '低薪族群可支配所得增加，有利日常消費，但餐飲、零售毛利承壓，自助點餐與排班系統需求上升。後續應觀察實施後的部分工時職缺數量與商品售價變化。學者建議政府同步提供微型企業過渡期的社會保險補助。'
    ],
    'xa_fin_011': [
      '經濟單位公布數據，外銷訂單已連續五個月年減，工具機、塑化與紡織最為嚴重。中部工業區通報減班休息的員工人數在一季內倍增，部分代工廠暫停招募移工。許多工廠改採週休三日，員工實領薪資減少約兩成。',
      '製造業景氣轉弱拖累股市與地方消費，供應鏈中小廠現金流壓力升高。主管機關啟動薪資補貼與低利周轉方案。後續觀察主要市場庫存去化速度及新訂單是否回流。若訂單到下半年仍未回升，裁員公告可能接連出現。'
    ],
    'xa_fin_012': [
      '海關統計顯示，本期出口金額創歷年同期新高，電子零組件與伺服器整機貢獻最多。主要港口貨櫃吞吐量同步增加，航商加開往北美航班，營業稅與營所稅收入優於預算。財政部官員表示順差擴大主要來自少數高單價產品。',
      '景氣與股市獲得支撐，航運與倉儲業受惠。分析師提醒出口集中於少數電子品項，若大客戶調整庫存，波動會相當劇烈。龍盟與鷹聯邦的貿易政策仍是最大變數。貿易夥伴是否因順差過大而提出關稅要求，也需留意。'
    ],
    'xa_fin_013': [
      '一檔主打按月配息的高股息基金募集金額突破千億元，刷新紀錄。券商指出不少申購者是退休族與首次開戶者，部分人以房屋增貸或信用貸款籌措資金。部分銀行行員表示，不少客戶並不清楚基金持有哪些股票。',
      '資金大量湧入成分股，股價短線走高。分析師提醒配息可能來自本金，借錢投資在市場反轉時虧損將放大。金融監理署要求銷售機構加強風險揭露，後續留意是否限制宣傳方式。投資人應確認配息來源比例，再決定是否持續扣款。'
    ],
    'xa_fin_014': [
      '國民退休基金公布年度決算，投資虧損逾百分之七，多個委外代操帳戶績效落後大盤。立法委員要求公開持股明細與管理費支出，基金管理會表示短期波動不代表長期能力。數名委員質疑代操機構連年落後卻仍獲得續約。',
      '基金可能降低風險性資產部位，股市與另類投資的資金來源受影響，創投募資也更保守。後續應觀察資產配置調整方案、代操機構是否汰換，以及提撥費率是否重新討論。退休團體擔心長期給付能力，要求公開精算報告。'
    ],
    'xa_fin_015': [
      '國際金價在避險買盤推動下創歷史高位。國內銀樓回報，民眾拿舊金飾與彌月金牌回賣的數量激增，同時也有投資人搶購金條，部分規格一度缺貨、需預約取貨。不少回賣者是因為家庭周轉需要，而非單純獲利了結。',
      '資金停泊於避險資產，反映市場對景氣與地緣情勢的不安，風險性投資意願略降。分析師指出黃金本身不生息，追高風險不小；後續觀察各國央行購金動向與美元走勢。金價若急速回落，高價進場的散戶恐長期套牢。'
    ],
    'xa_fin_016': [
      '受主要產區豐收與庫存回補影響，小麥、玉米及銅、鋁價格自高點回檔逾兩成。下游食品加工與金屬製品業者表示，新簽採購合約成本明顯下降，預計下一季反映在財報。航運費率同步走低，讓到岸價格的降幅更為明顯。',
      '企業毛利改善，物價上漲壓力緩和，有利消費與股市。原物料供應商獲利則可能收縮。分析師認為跌勢是否延續取決於天候與主要經濟體需求，業者不宜過度延後採購。食品廠是否跟著調降售價，消費者團體正在密切觀察。'
    ],
    'xa_fin_017': [
      '租屋平台統計顯示，都會區套房租金一年上漲約一成一，換約時調漲的案件明顯增加。受訪上班族平均將三成以上薪資用於房租，部分人退往通勤時間更長的郊區。部分房東以修繕成本與稅負增加作為調漲理由。',
      '可支配所得受壓縮，非必要消費減少。租金收益上升帶動部分投資型買盤，房價獲得支撐。住房團體要求建立租金漲幅參考指標，政府表示將擴大租金補貼但尚未公布額度。若租金持續跑贏薪資，人才外流到其他城市的情況恐加劇。'
    ],
    'xa_fin_018': [
      '新制空屋稅正式開徵，持有多戶且水電使用量偏低的房屋適用較高稅率。房仲表示，委託出售件數在開徵前後明顯增加，部分屋主則改以低於行情的租金招租。部分地區同一社區一週內就出現十多件委售。',
      '中古屋供給上升，房價面臨修正壓力，租屋市場可選擇物件增加。建商與仲介對推案轉趨保守。後續應觀察認定標準的爭議、申復件數，以及是否出現虛設戶籍規避的情形。稅收用途與後續是否調整稅率，將是下一輪爭論焦點。'
    ],
    'xa_fin_019': [
      '政府公布老屋重建加碼方案，屋齡四十年以上且耐震不足的建物可獲額外容積獎勵，審查期限也設定上限。建商與整合公司密集拜訪社區，管委會諮詢量大增。部分屋齡老舊的公寓住戶多年整合未果，這次重新啟動。',
      '營建投資與建材需求可望成長，帶動就業與景氣，蛋黃區老宅價格率先反映。實務上住戶整合常耗時數年，分析師認為效益不會立刻顯現，須留意同意比例與糾紛案件。銀行也表示將增加重建專案融資額度。'
    ],
    'xa_fin_020': [
      '商用不動產顧問公司指出，企業採行混合辦公後普遍縮減租用坪數，新完工商辦出租率不足五成。業主以半年以上免租期、代付裝潢費等條件爭取大型租戶。部分屋主開始考慮把低樓層改作餐飲或共享空間。',
      '商辦租金與估值下修，持有大量不動產的壽險公司與銀行放款風險上升。對新創公司而言，承租成本下降是少見的議價機會。後續觀察空置面積去化與不良放款比率。若空置率連續數季偏高，新開發案恐延後動工。'
    ],
    'xa_fin_021': [
      '銀行統計顯示，先前搶搭寬限期優惠的大批房貸戶陸續開始攤還本金，許多家庭每月還款金額增加超過萬元。房仲接獲的急售委託增加，部分屋主坦言無力負擔。許多借款人當初以投資心態進場，如今賣屋也難以獲利。',
      '家庭消費緊縮，部分區域中古屋供給增加、價格鬆動。銀行提供延長年限的協商方案以避免逾放上升。分析師建議購屋前以本息攤還金額試算，不要只看寬限期內的利息負擔。主管機關要求銀行不得以寬限期作為招攬重點。'
    ],
    'xa_fin_022': [
      '速達與一家地產集團宣布合資開發複合式商場與物流園區，預計創造約八千個工作機會。消息公布後周邊地主惜售，房仲開價明顯拉高，在地商家則憂心人潮被吸走。地方政府期待此案能讓青年留鄉就業，已承諾加速審查。',
      '區域就業與房市受惠，工程招標帶動營建活動。開發時程長達數年，期間可能遇到環評與交通衝擊爭議。投資人應區分實際進度與炒作題材，避免只憑規畫圖追價。周邊道路與停車容量若未同步擴充，居民反彈恐升高。'
    ],
    'xa_fin_023': [
      '立法院通過所得稅法修正，標準扣除額、薪資扣除額與育兒扣除額同步調高，估計約四百萬戶受惠。財政單位試算每年稅收將減少數百億元，由超徵款項支應。育有兩名以上子女的家庭減稅幅度最為明顯。',
      '中低所得家庭可支配所得增加，有利日常消費與小額投資。批評者認為高所得者適用稅率高、減稅金額反而較多。後續觀察消費數據與財政缺口，是否引發其他稅目檢討。支付與理財服務業者已準備推出對應的試算工具。'
    ],
    'xa_fin_024': [
      '施行多年的當沖證券交易稅減半措施到期恢復原稅率，上市櫃當日沖銷金額一週內減少約四成。券商公會呼籲重新檢討，財政部表示優惠屬階段性政策，暫無延長規畫。部分熱門中小型股成交量縮水超過一半，價差明顯拉大。',
      '成交量下滑使券商手續費收入減少，中小型股流動性轉差，股價波動加大。支持者認為可抑制短線投機。後續觀察量能能否回升，以及立法院是否提案恢復優惠。券商營收下修後，系統投資與徵才可能同步放緩。'
    ],
    'xa_fin_025': [
      '財政單位公布修正辦法，個人投資成立未滿五年的高風險新創，投資金額可有限度扣抵當年度所得，持股年限要求由三年縮短為兩年，單一公司投資門檻也同步下修。天使投資協會認為這是多年爭取的重要突破。',
      '天使投資人稅後風險降低，早期募資資金可望增加。申請須取得主管機關認定並保存匯款與股東名冊資料。分析師提醒稅負優惠無法彌補投資虧損，仍應以公司體質為判斷依據。主管機關表示將防堵以親屬持股方式規避限制。'
    ],
    'xa_fin_026': [
      '政府宣布對全球營收達一定規模的數位平台，就境內廣告與抽成收入課徵百分之三服務稅。多家海外業者表示將調整費率，由廣告主與上架賣家分攤。廣告代理商已通知客戶下半年預算需要重新估算。',
      '本地電商與媒體平台的價格競爭力相對提升，但中小賣家的行銷成本可能增加。鷹聯邦貿易代表表達關切，不排除採取反制。後續應留意實施細則與雙邊協商結果。其他國家是否跟進類似稅制，也受跨境業者關注。'
    ],
    'xa_fin_027': [
      '銀行公會資料顯示，信用卡循環信用餘額年增約兩成，三十歲以下持卡人逾期比例明顯上升。多家銀行提高核卡收入門檻、調降部分客戶額度，金融監理署發函要求注意風險。金融教育團體指出，最低應繳金額常讓人誤判負擔。',
      '家庭償債壓力增加將壓抑消費，先買後付與小額信貸業者的呆帳風險同步受到檢視。分析師認為目前規模尚未威脅銀行體系，但若就業轉弱，逾期率可能快速攀升。銀行可能進一步提高呆帳提存，影響當期獲利。'
    ],
    'xa_fin_028': [
      '國際信評機構將鷹聯邦主權評等展望由穩定調為負向，指出政府債務占經濟規模比重持續攀升，兩黨短期內缺乏削減赤字的共識。財政部發表聲明批評該評估忽略經濟實力。該機構另指出利息支出占歲入比重已逼近警戒水準。',
      '公債殖利率走高，股市回檔，資金轉向保守部位。展望調降不等於降評，但若一到兩年內財政未改善，仍可能實際下調。後續觀察預算協商與利息支出占歲出比例。企業在海外發債的成本也可能隨主權利差上升。'
    ],
    'xa_fin_029': [
      '一週內逾八十家上市櫃公司公告實施庫藏股，理由多為維護股東權益與員工持股計畫，數家大型企業並同步宣布提高現金股利。市場解讀經營層認為股價偏低。過去幾次市場重挫時，類似公告也曾密集出現。',
      '股市情緒回穩，成交量回升。不過公告額度未必全數執行，部分公司執行率過去偏低。投資人應比對實際買回張數與公司現金部位，避免把宣示性動作當成基本面改善。若現金部位不足卻舉債買回，反而可能削弱財務體質。'
    ],
    'xa_fin_030': [
      '法院統計顯示，半年內企業聲請破產與重整件數較去年同期增加約三成五，餐飲、零售及尚未獲利的科技公司占多數。律師表示許多案件在申請時現金已所剩無幾。不少公司長期靠展延票期撐住營運，一遇收緊便斷鏈。',
      '銀行放款與供應商授信轉趨嚴格，新創取得過橋資金更加困難。投資人宜盤點被投公司剩餘現金月數，及早討論減支或募資。後續觀察倒閉潮是否擴及中大型企業。員工欠薪與供應商貨款能否受償，將是後續爭議重點。'
    ],
    'xa_fin_031': [
      '跨行清算平台因系統升級出現異常，中斷約六小時。適逢發薪日，許多民眾薪資未能入帳，行動支付與超商代收也受影響，多家商家臨時改收現金。銀行公會表示手續費與延遲扣款損失將個案處理。',
      '金融業備援能力受到質疑，系統監控與災害復原方案需求增加。監理單位要求限期提交檢討報告，可能開罰。企業應保留至少一種替代收付管道，避免單一系統故障造成停業。業界也重新討論跨行清算是否需要第二套獨立系統。'
    ],
    'xa_fin_032': [
      '一家大型券商的下單系統在開盤時段當機，許多委託無法送出，另有部分訂單重複成交。券商坦承改版前的壓力測試未涵蓋尖峰流量，承諾受理損失申訴。社群上陸續有投資人曬出錯誤成交紀錄要求賠償。',
      '投資人對網路券商的信任受影響，部分資金轉往傳統通路。系統整合與測試服務需求上升。爭議焦點在損失如何舉證與計算，後續觀察和解金額及監理單位是否限制其新業務。同業紛紛表示將提前進行尖峰流量演練。'
    ],
    'xa_fin_033': [
      '多家壽險公司公布單月自結數字，匯兌損失與避險成本使虧損創下紀錄。監理單位要求資本適足率偏低者限期提出增資或發債計畫，部分公司暫緩發放股利。部分公司考慮出售海外不動產與持股以補充資本。',
      '金融股走弱，壽險業投資部位趨於保守，對不動產與私募基金的出資同步放緩。保單持有人權益暫不受影響。後續觀察增資認購情形與匯率走勢能否舒緩帳面壓力。若匯率波動持續，下一次結算仍可能出現虧損。'
    ],
    'xa_fin_034': [
      '各大金控陸續公布股利政策，多家現金配息高於市場預期。銀行手續費、財富管理與放款利差收入同步成長，壽險子公司的投資部位亦出現回升利益。法人指出配息率提高也反映主管機關放寬發放限制。',
      '金融類股帶動大盤上漲，股利回流可能再投入市場。分析師指出部分收益來自一次性資本利得，不宜推估每年維持相同水準。後續觀察呆帳提列與資本適足率變化。存股族資金流入，可能使估值偏離獲利成長速度。'
    ],
    'xa_fin_035': [
      '債券市場統計顯示，大型企業單季公司債發行金額創同期新高，投資人超額認購情況普遍。募得資金主要用於擴建廠房、併購與償還到期債務。部分企業趁機以新債償還高成本的舊借款，利息支出下降。',
      '企業資金充裕，有利投資與供應鏈訂單。信用利差收窄反映市場風險偏好提高，但次級評等公司仍須付出較高代價。後續應觀察擴產是否過度，以及未來到期還款是否過度集中。承銷商預期下一季仍有多家公司排隊發行。'
    ],
    'xa_fin_036': [
      '銀行限縮無擔保放款後，部分小型企業轉向民間借貸與票貼管道，年化成本高得驚人。票據交換所統計顯示，跳票張數連續數月增加，以營造與批發業最多。有老闆坦承明知利息過高，仍為了發薪水而簽下借據。',
      '供應鏈上下游可能出現連鎖倒帳，投資人應留意被投公司應收帳款集中度。政府研議擴大信用保證基金額度。企業應避免以短期高利借款支應長期投資，以免陷入惡性循環。警方同步清查暴力討債與偽造票據案件。'
    ],
    'xa_fin_037': [
      '政府宣布普發每人五千元電子消費券，限半年內使用。百貨、夜市、餐飲與電商平台紛紛推出滿額加碼，支付業者則爭取綁定帳戶帶來的新用戶。部分商家配合調高售價，引發消費者團體批評。',
      '零售與餐飲短期營收增加，支付與電商業者受惠。經濟學者認為部分消費只是提前發生或取代原本支出，實際乘數有限。後續觀察發放期結束後銷售是否明顯回落。財政單位表示經費來自超徵稅收，不另舉債。'
    ],
    'xa_fin_038': [
      '行政部門公布新年度預算案，為控制債務比率，整體歲出較前年度刪減約百分之五。多項軌道延伸線、文化場館與道路拓寬工程暫緩發包，部分補助款也縮減。行政部門表示社會福利與國防經費不在刪減之列。',
      '營建與建材業訂單能見度下降，地方政府表達不滿。支持者認為財政紀律有助長期穩定。預算仍須經立院審議，後續觀察哪些項目被恢復，以及對就業的實際影響。承包政府研究案與資訊標案的新創也可能受影響。'
    ],
    'xa_fin_039': [
      '國際清算組織推動的新版跨境支付標準正式上線，參與銀行間匯款可附帶完整交易資訊，許多路徑的到帳時間由兩三天縮短到數分鐘，中間行扣費也更透明。小額跨境匯款原本手續費偏高，降幅對中小賣家最明顯。',
      '進出口商與跨境電商的資金周轉改善，金融科技公司可切入對帳與合規服務。傳統銀行匯費收入可能減少。各國接軌進度不一，部分幣別仍須透過舊系統處理。反洗錢審查如何配合即時到帳，仍是技術難題。'
    ],
    'xa_fin_040': [
      '財政單位同意修法，員工取得未上市公司認股權的課稅時點，由行使時改為實際出售時。過去不少員工行使後帳面有利得、手中沒有現金卻須繳稅，因而放棄認股。人資主管認為這能讓薪資預算有限的公司更有競爭力。',
      '新創以股權吸引人才的效果提高，科技公司招募較有利。修法設有持股期間與申報要求，公司須更新認股辦法並向員工說明。投資人在協議中應同步檢視員工股權池比例。若公司最終未能上市，員工持股的變現問題仍待解決。'
    ],
    'xa_fin_041': [
      '統計單位資料顯示，家庭儲蓄率升至多年高點，活期存款餘額持續累積。調查中近半受訪家庭表示延後換車、裝潢與長途旅遊，主因是擔心工作與醫療支出。理財顧問觀察到客戶詢問保本商品的比例明顯增加。',
      '零售與耐久財銷售疲弱，銀行資金充沛卻放款不易。分析師指出儲蓄一旦轉為消費或投資，市場可能快速回溫，關鍵在於就業信心與社會安全制度是否讓人放心。政府是否以補助刺激消費，預料將成為討論焦點。'
    ],
    'xa_fin_042': [
      '全球主要指數編製公司公布季度調整，調升本地市場在新興市場指數中的權重，晶片與伺服器相關公司受惠最多。券商估算被動基金將被動買入數千億元。部分中型公司首次納入成分股，獲得外資研究覆蓋。',
      '大型權值股獲得資金支撐，市場流動性提升。被動資金進出依規則進行，生效日尾盤常出現劇烈波動。分析師提醒權重集中於少數公司，指數表現不代表整體企業獲利。企業能否藉此機會以較佳價格增資，值得追蹤。'
    ],
    'xa_fin_043': [
      '證交所統計顯示，外資單月在本地股市賣超並匯出金額創三年高點。同期其他亞洲市場也出現資金流出，機構投資人指出係全球部位再平衡與避險需求所致。晶片與金融權值股是主要提款對象，成交值明顯放大。',
      '大型權值股下跌拖累指數，匯率同步走貶。內資與政府基金進場承接但力道有限。後續觀察外資期貨淨空單變化，以及主要市場公債殖利率是否回落。依賴外資認購的現金增資案可能被迫下修價格。'
    ],
    'xa_fin_044': [
      '大型連鎖通路公布營運資料，自有品牌商品營收占比首次突破兩成，衛生紙、乳品與冷凍食品成長最快。多家知名品牌被迫加大促銷幅度，以保住貨架位置。通路業者表示毛利較高的自有商品還會持續擴充。',
      '通路業者毛利改善，食品品牌商利潤受壓。為通路代工的中小食品廠訂單增加，但議價能力偏低。分析師認為消費降級反映實質所得壓力，景氣回升後未必全部回流原品牌。食品新創若只靠單一通路代工，議價風險需要留意。'
    ],
    'xa_fin_045': [
      '航空公司與旅行社表示，連假期間機票開賣後短時間售罄，熱門觀光地區飯店平均房價較去年上漲約兩成仍接近客滿。出境人次同步刷新紀錄。部分熱門航線票價較平日高出一倍仍然搶手。',
      '觀光、餐飲與交通業營收成長，服務業景氣回溫。價格上漲與人力不足造成服務品質爭議。部分支出流向海外，對內需挹注有限。後續觀察旺季過後訂房率能否維持。油價與匯率若走高，下一波票價恐怕再調漲。'
    ],
    'xa_pol_001': [
      '鷹聯邦與北歐聯代表簽署數位貿易協定，同意在符合雙方隱私標準下互認資料跨境傳輸機制，並取消電子傳輸關稅。雙方表示協定須經議會批准後生效。協定也納入原始碼保護與電子簽章互認等條款。',
      '軟體、雲端與電商業者進入對方市場的法遵成本下降。隱私團體質疑保護標準可能被稀釋，不排除提起訴訟。後續觀察議會審議進度與互認清單涵蓋範圍。本地業者是否能藉此爭取政府採購標案，值得留意。'
    ],
    'xa_pol_002': [
      '歷時三年的區域自由貿易談判在最後一輪破局，爭議集中在農產品開放與國營企業補貼。十二國代表未簽署任何文件，僅發表聲明表示願意繼續對話。主辦國坦言政治氛圍不利於任何一方做出讓步。',
      '原本期待關稅下降的出口商必須重新評估布局，航運業的區域貨量成長預期下修。部分國家轉向雙邊洽簽，規則更趨零碎。企業應留意原產地規定是否出現多套標準。先前依協定預期投資設廠的公司可能被迫調整時程。'
    ],
    'xa_pol_003': [
      '政府宣布與三個南方新興國家簽署投資保障與避免雙重課稅協定，納入徵收補償與國際仲裁條款。工商團體組團考察當地工業區，部分代工廠表示考慮分散產線。其中兩國另承諾設立專責窗口協助解決通關問題。',
      '製造業布局多元化有利降低單一市場風險，物流與顧問服務需求增加。當地基礎建設與勞動法規仍是實務挑戰。後續觀察實際投資金額與協定是否順利完成批准。中小企業若缺乏當地合作夥伴，落地難度仍然偏高。'
    ],
    'xa_pol_004': [
      '龍盟海關以檢出有害生物及藥物殘留為由，暫停多項水果與養殖魚類進口。產地價格在一週內明顯下跌，出口業者表示已上路的貨櫃面臨退運。部分養殖戶因收成期集中，冷藏空間早已爆滿。',
      '農漁民收入受衝擊，政府啟動收購與冷藏補助，並協助開拓其他市場。官方質疑檢疫理由帶有政治考量。食品加工業者可取得較低價原料，但整體內需仍受影響。此事也讓出口過度集中單一市場的風險再受檢討。'
    ],
    'xa_pol_005': [
      '貿易救濟主管機關完成調查，認定特定來源鋼材以低於成本價格傾銷，決定對熱軋與冷軋產品課徵反傾銷稅，稅率最高三成，期間五年。調查期間進口量曾因搶運而大增，庫存仍需時間消化。',
      '本地鋼廠訂單與報價回升，下游扣件、機械與營建業者成本增加。建案總價可能小幅上調。出口國表示將向國際仲裁機構申訴，後續應留意是否採取對等措施。扣件出口商擔心成本上升後在海外失去價格優勢。'
    ],
    'xa_pol_006': [
      '國會三讀通過供應鏈韌性法案，要求藥品、晶片、電池等關鍵物資業者申報供應來源與安全庫存，並對在地設廠提供投資抵減。違反申報義務者可處罰鍰。主管機關可在緊急狀況下要求業者調配庫存。',
      '本地製造與倉儲投資可望增加，企業合規工作也隨之加重。部分業者憂心申報內容涉及商業機密。施行細則將決定適用範圍，後續觀察中小供應商是否被納入。供應鏈盤點與風險管理軟體業者可能迎來新客戶。'
    ],
    'xa_pol_007': [
      '地方首長與議員選舉開票完成，執政黨失去三個主要城市，在野陣營以居住負擔與交通建設為主要訴求。執政黨主席表示承擔敗選責任並啟動檢討。開票當晚多位現任市長承認敗選並呼籲團結。',
      '中央與地方預算協調難度上升，部分重大建設可能重新評估。股市短線觀望。分析師認為選舉結果將影響下次國會改選布局，住房與補貼政策加碼的可能性提高。新任首長上任後的第一批預算，是政策轉向的觀察點。'
    ],
    'xa_pol_008': [
      '全國性公投通過要求政府重新評估核電廠除役時程，投票率超過五成，同意票逾六成。電力公司表示須先完成設備老化檢測與用過燃料存放規畫，最快兩年後才能續轉。支持方主張穩定供電與減碳需求不能兩頭落空。',
      '電力供應疑慮緩和，對用電大戶有利，再生能源擴建的急迫性下降。反對團體將持續就地震風險提出訴訟。後續觀察主管機關審查標準與地方政府態度。燃料採購與電價估算也需依新時程重新調整。'
    ],
    'xa_pol_009': [
      '修憲案經公民複決通過，投票年齡由二十歲下修至十八歲。估計新增逾四十萬名首投族，各政黨陸續成立青年部門，提出租屋補貼與學貸減免等主張。推動多年的公民團體稱這是世代參政的重要一步。',
      '短期對經濟影響有限，但未來選舉的政策重心可能更重視居住與就業。社群平台政治廣告需求增加，相關查核與透明度規範也受到討論。後續觀察首次適用選舉的投票率。校園內的公民教育與政黨宣傳界線，預料引發討論。'
    ],
    'xa_pol_010': [
      '多家民調機構公布結果，政府施政滿意度跌破三成，受訪者最不滿的項目是物價、房價與薪資停滯。執政黨內部分議員公開要求撤換經濟團隊。支持度下滑幅度在三十歲以下族群尤其顯著。',
      '政府可能加速推出補貼與管制措施，政策方向的可預測性下降。企業對重大投資決定傾向觀望。民調受抽樣與問法影響，趨勢比單一數字更值得參考。若下一季數據未改善，內閣人事異動的壓力將升高。'
    ],
    'xa_pol_011': [
      '行政部門宣布內閣改組，經濟部長由曾任大型科技公司營運長的人士出任。新部長上任記者會表示，將在半年內檢討投資與用地審查流程，縮短核准天數。另有兩名次長同樣來自民間企業，被視為風格轉變。',
      '企業界多表歡迎，市場小幅上漲。批評者關注利益迴避問題，要求揭露持股。實際改革需跨部會配合與修法，後續觀察第一波鬆綁清單能否如期公布。公務體系能否配合新節奏，是改革成敗的關鍵。'
    ],
    'xa_pol_012': [
      '政府重啟數位身分證計畫，規畫整合健保、稅務與線上申辦功能。多個公民團體指出，一旦資料庫串接，外洩或濫用的影響範圍極大，要求先立專法。支持者認為可減少冒名開戶與重複審核的成本。',
      '資安與身分驗證廠商可望取得標案，金融業的線上開戶流程有機會簡化。政治阻力使時程不確定。後續觀察專法是否送審、採購規格，以及是否提供不申辦的替代選項。首批試辦縣市的使用率與事故紀錄將影響後續推廣。'
    ],
    'xa_pol_013': [
      '國會表決通過勞動法規修正案，經工會或勞資會議同意的特定產業，可將加班時數以三個月為單位彈性調配，連續出勤天數限制亦放寬。勞團在場外徹夜抗議。修正案另要求保存出勤紀錄五年以供主管機關查核。',
      '軟體、遊戲與季節性製造業排班彈性增加，人力調度成本下降。勞團警告過勞風險升高，將推動釋憲。主管機關須訂定同意程序與查核辦法，執行落差是觀察重點。企業若未取得同意就自行調整班表，仍會受到處罰。'
    ],
    'xa_pol_014': [
      '立法院通過平台工作者保障專法，要求外送與叫車平台為接單達一定時數者投保職災與勞保，並公開派單與計酬規則。業者表示營運成本將明顯上升。法案也規定惡劣天候停單期間不得扣減評分。',
      '消費者運費與餐廳抽成可能調高，訂單量恐受影響。外送員保障提升，但部分兼職者擔心接單限制增加。後續觀察平台是否調整身分認定方式以規避適用。其他零工型態是否比照納保，勞動部表示將再研議。'
    ],
    'xa_pol_015': [
      '政府與兩個新的來源國簽署勞務合作備忘錄，增加家庭看護、營造與農業名額，並約定仲介費用上限。長照家庭團體表示歡迎，認為等待時間可望縮短。仲介超收費用者將列入黑名單並停止引進資格。',
      '營造與照護人力短缺緩解，相關工程進度改善。勞團要求同步提高薪資與居住條件，避免壓低整體工資。首批人員預計數月後抵達，訓練與語言配套仍待落實。來源國政局與匯率變動，都可能影響實際來台人數。'
    ],
    'xa_pol_016': [
      '移民主管機關公布新制，外籍專業人才申請永久居留的年薪門檻下修、居住年限縮短，配偶取得工作許可也不再另行審查。科技公會認為有助補足研發人力。過去取得居留常需多年累積，許多工程師因此轉往他國。',
      '新創招募外籍工程師的條件改善，高階租屋與國際學校需求增加。反對意見擔心本地人才薪資受影響。實際吸引力仍取決於稅負、薪資與生活環境，需數年才能評估。公司若同步提供安家協助，招募成效可望更明顯。'
    ],
    'xa_pol_017': [
      '環境部公告碳費費率，每噸價格高於產業公會原先建議的兩倍，鋼鐵、水泥、石化等排放大戶首批適用。提出減量計畫並達標者可申請優惠費率。收入將專款用於減量補助與受影響勞工轉型。',
      '高耗能企業獲利受壓，節能設備、綠電與碳盤查服務需求增加。業者主張競爭力受損，要求進口商品同步課徵。後續觀察首年徵收金額與減量計畫審查寬嚴。供應鏈客戶也開始要求小廠提供排放數據。'
    ],
    'xa_pol_018': [
      '聯合氣候大會閉幕，近兩百個國家同意提前燃煤淘汰時程，富裕國家承諾增加調適基金出資。部分產油國保留意見，文件措辭經多次修改才通過。開發中國家代表仍批評資金承諾遠低於實際需求。',
      '再生能源、儲能與電網投資長期受惠，傳統能源資產面臨折價風險。協議缺乏強制罰則，落實程度取決於各國國內立法。後續留意各國下一輪減量承諾。金融機構可能據此提高高排放產業的授信門檻。'
    ],
    'xa_pol_019': [
      '政府公布通訊韌性計畫，三年投入約兩百億元，新增海纜登陸站、強化巡護，並採購低軌衛星服務作為備援。此舉回應近期多起海纜受損事件。政府也要求關鍵機關至少具備兩條獨立通訊路徑。',
      '衛星通訊、地面設備與資安監控廠商可望受惠。民間業者質疑招標規格偏向特定供應商。建置期間風險仍在，企業宜檢視自身對單一網路路由的依賴程度。衛星終端設備能否在地生產，是業者爭取的重點。'
    ],
    'xa_pol_020': [
      '國會通過國防特別預算，重點為無人機、防空飛彈與指管系統，並要求一定比例由本地廠商承製。在野黨對總額與交期提出質疑，但未能阻擋表決。預算分六年編列，另設置獨立單位稽核採購進度。',
      '精密機械、通訊與無人載具業者訂單增加，相關新創獲得展示機會。龍盟外交部批評此舉升高緊張。軍方採購驗證期長，營收認列需數年，投資人不宜過度樂觀。具備軍民兩用技術的新創，可能成為併購目標。'
    ],
    'xa_pol_021': [
      '鷹聯邦與兩個資源出口國領袖舉行會談，簽署為期十五年的天然氣供應框架與聯合儲備機制。各方表示將共同投資液化設施與運輸船隊。會後聲明強調合作不針對任何第三方國家。',
      '能源供應來源分散，電價波動風險降低，有利製造業與股市。環團批評長約將延後能源轉型。合約價格公式未公開，後續觀察實際交付量與民營業者能否參與。接收站與儲槽擴建工程預計帶動相關營造訂單。'
    ],
    'xa_pol_022': [
      '南方兩個鄰國因山區邊界爭議發生對峙，造成人員傷亡，雙方召回大使並限制貿易往來。多家航空公司避開該空域，國際油價與航運保費短線上揚。邊境多處村落居民撤離，人道組織呼籲開放通道。',
      '地緣風險升高，股市承壓。在當地設有代工廠的企業需評估停工與撤僑方案。聯合國呼籲停火。分析師認為衝突擴大可能性有限，但談判恐拖延數月。跨國企業已啟動備援供應商，避免出貨中斷。'
    ],
    'xa_pol_023': [
      '在國際人道組織斡旋下，長期對立的兩方完成換俘，各釋放數十名人員。雙方代表發表簡短聲明，表示願意就停火範圍與人道走廊繼續磋商。部分獲釋者已被關押超過五年，健康狀況令人關切。',
      '區域風險預期下降，航運與能源市場反應偏正面。換俘不代表政治分歧已解決，過去類似進展曾數度中斷。企業恢復當地業務前，應等待保險費率與航線實際調整。國際社會期待下一步能就停火監督機制達成共識。'
    ],
    'xa_pol_024': [
      '霍爾簽署行政命令，要求鷹聯邦個人與基金投資龍盟的人工智慧、量子與先進晶片公司前須申報，涉及軍事用途者一律禁止。財政部將訂定細則並追查既有部位。命令同時授權財政部對違規者處以高額罰款。',
      '跨境創投活動明顯降溫，部分基金暫停相關案件。有限合夥人要求普通合夥人說明持股清單。合規與盡職調查費用增加。後續觀察細則是否溯及既往，以及龍盟的回應。部分基金已著手出售持股，接手買家出價明顯偏低。'
    ],
    'xa_pol_025': [
      '龍盟商務部公布新版外商投資清單，取消金融、汽車與部分服務業的持股上限，並承諾外資在政府採購中享有同等待遇。外國商會表示歡迎但要看實際執行。官方同時宣示加強智慧財產保護與爭端處理。',
      '跨國企業加碼意願回升，市場對兩強經貿緊張的憂慮減輕。資料出境與審查規定仍相當嚴格。分析師指出政策目的在留住資金，後續觀察實際外資流入數字。鷹聯邦企業是否受同等待遇，仍取決於雙邊關係。'
    ],
    'xa_pol_026': [
      '北歐聯議會通過擴大碳邊境調整機制，新增扣件、家電零組件與多項化學品。出口商須提供經查證的產品碳排資料，否則按較高的預設值計算費用。未能提出實測數據的產品，成本劣勢可能非常明顯。',
      '本地中小出口廠面臨盤查與減碳投資壓力，碳管理軟體與顧問服務需求上升。政府提供輔導補助。過渡期結束後開始實際收費，未及時建置資料系統的業者可能流失訂單。越早完成盤查的供應商，越有機會取得新訂單。'
    ],
    'xa_pol_027': [
      '政府宣示加速社會住宅興建，四年內動工十萬戶，優先利用閒置公有地與舊營區改建，青年與育兒家庭享有保留名額，租金按所得分級。青年團體表示歡迎，但質疑地點是否過於偏遠。',
      '營建投資增加，長期可舒緩租屋壓力，房價預期降溫。過去用地取得與流標問題常使進度落後。建商關注是否排擠民間推案，後續觀察每年實際完工戶數。營造缺工與建材價格，仍可能拖慢工程進度。'
    ],
    'xa_pol_028': [
      '打擊詐欺專法上路，社群平台與電商須驗證廣告主身分，接獲通報後限時下架，未盡義務造成損害者負連帶賠償責任。金融機構可暫緩可疑大額匯款。檢警另取得快速調閱帳戶資料的法律依據。',
      '身分驗證與風險偵測服務需求大增，平台與支付業者合規成本上升。部分用戶抱怨匯款被攔查不便。業者主張認定標準模糊，首批裁罰案例將成為重要指標。小型社群與二手交易網站能否負擔查核成本，令人憂心。'
    ],
    'xa_pol_029': [
      '鷹聯邦與龍盟宣布恢復氣象觀測與傳染病監測資料交換，並重開雙方研究人員互訪管道。兩方發言人均表示合作限於民生領域，不代表其他爭議讓步。傳染病樣本共享曾是先前爭執最久的項目之一。',
      '災害預警與疫苗研發效率可望提升，生技研究單位受惠。市場視為緊張降溫的小訊號。分析師提醒低政治敏感度的合作容易重啟，也容易在下一次摩擦時中止。藥廠的跨境臨床研究規畫也可能因此重新啟動。'
    ],
    'xa_pol_030': [
      '行政部門公告一批營業許可改為登記備查，涵蓋餐飲、零售、文創與部分網路服務，申辦時間由數週縮短至三天。主管機關改以抽查與重罰方式管理。工商團體稱過去等待許可期間的房租是沉重負擔。',
      '創業與展店成本下降，小型業者與新創受惠。消費者團體擔心事後查核人力不足。企業仍須自行確認符合消防、衛生等規定，違規被查獲的罰則明顯加重。各地方政府承辦標準是否一致，仍待實際運作檢驗。'
    ],
    'xa_pol_031': [
      '數位監理機關公告新規，月活躍用戶達一定規模的平台每年須就推薦演算法對未成年人與資訊安全的影響提出評估，並接受獨立稽核，違者最高罰營收百分之四。稽核報告的摘要必須公開，供研究者與民眾查閱。',
      '大型平台合規支出上升，演算法稽核與信任安全服務興起。業者擔心商業機密外流。小型新創暫不適用，相對取得彈性。首次報告期限與稽核標準仍待公布。其他市場的監理機關已表示將參考此一做法。'
    ],
    'xa_pol_032': [
      '數位發展部門宣布開放交通流量、氣象、不動產成交與商業登記等資料，提供標準程式介面，多數免費使用。敏感欄位經去識別處理後釋出。發展部同時舉辦應用競賽鼓勵民間提出服務構想。',
      '地圖、估價、信用分析與物流排程類新創取得新的原料。民團要求定期檢驗去識別效果，避免被交叉比對還原。資料更新頻率與格式穩定度，將決定實際商用價值。過去靠取得資料建立門檻的業者，優勢可能被削弱。'
    ],
    'xa_pol_033': [
      '國會通過對交通部長的彈劾案，理由是大型數位採購案涉及圍標與不當接觸。部長停職接受調查，部會暫停多項相關標案撥款，等待稽核完成。檢調已約談多名承包商與部內採購人員。',
      '承包政府案件的系統整合商與新創收款可能延後，現金部位薄弱者風險較高。行政效率短期下降。司法程序耗時，後續觀察起訴內容與是否擴及其他部會。未完成驗收的專案可能重新招標，時程再往後延。'
    ],
    'xa_pol_034': [
      '在野與執政兩黨達成協議，通過科研預算增加兩成，重點包括基礎研究、研究設施更新與博士後聘期延長。學界團體稱這是多年來最明顯的支持。協議也納入大型研究設施與高效能運算資源。',
      '生技、太空與人工智慧的技術來源更充沛，數年後可望衍生新創。經費分配方式引發校際角力。研究成果商業化仍需技轉規定配合，短期對產業營收沒有直接影響。預算仍須分年審查，政局變動可能影響後續撥款。'
    ],
    'xa_pol_035': [
      '北歐聯通過規定，十六歲以下使用者註冊社群與遊戲社交服務須經家長同意，平台夜間不得推播通知，並禁止針對未成年人投放個人化廣告。違反規定的平台可能面臨按營收比例計算的罰鍰。',
      '平台須建置年齡驗證機制，青少年族群的廣告與內購收入下降。其他國家表示考慮跟進。技術上如何驗證年齡又不蒐集過多資料仍有爭議，執行成效待觀察。依賴青少年流量的遊戲公司，需調整營收預測。'
    ],
    'xa_pol_036': [
      '經濟部門推出中小企業數位升級方案，採購通過資安認證的本地雲端與軟體服務，可獲最高五成補助，首年預算三十億元，以申請先後核定。每家企業補助上限五十萬元，需附導入成效報告。',
      '本地軟體與資安新創獲得客戶開發機會，營收短期成長。過往補助曾出現虛報導入、人頭公司等弊端。投資人應區分補助帶來的訂單與客戶自費續約的需求。補助結束後的續約率，才能反映產品的真實價值。'
    ],
    'xa_pol_037': [
      '鷹聯邦與龍盟的艦艇在爭議海域發生擦撞，船體受損但無人傷亡。雙方各自公布影像指責對方危險操作，並召見使節抗議。事發海域近月軍事活動頻繁，已有多次近距離接近。',
      '市場避險情緒升高，航經該海域的船舶保費調漲，國防相關題材受到關注。兩國軍事熱線據稱已啟動。分析師認為雙方無意擴大事端，但意外風險隨活動頻率增加。航商若被迫繞道，運期與燃料成本都將增加。'
    ],
    'xa_pol_038': [
      '行政部門宣布電價與天然氣費率凍漲半年，以穩定物價與民生。公營電力公司累積虧損已相當可觀，財政部門表示將視情況撥補資本。官員表示國際燃料價格若續漲，不排除動用預算補貼。',
      '製造業與家庭支出壓力減輕，通膨預期降溫。民營能源與售電業者的價格空間受限。凍漲只是延後反映成本，期滿後調幅可能更大，企業編列預算應預留空間。節能設備的投資回收期也因此相對拉長。'
    ],
    'xa_pol_039': [
      '電價費率審議會決定調整電價，工業大用戶平均漲幅約一成二，住宅用戶僅小幅調整。電力公司表示燃料成本與電網投資需求使調價無法再延。審議委員指出此前數次緩漲已使虧損難以承受。',
      '晶片、鋼鐵與資料中心營運成本上升，節能改善與儲能方案詢問增加。電力公司財務好轉，電網升級工程加速。產業界要求分階段實施，後續觀察是否提供減免。自建太陽能與儲能的工廠，投資效益將相對提高。'
    ],
    'xa_soc_001': [
      '深夜發生規模六點八地震，東部多棟建物受損、聯外道路中斷，約三十萬戶停電。西部科學園區震度較小，但部分晶片廠疏散人員並停機檢查晶圓。部分偏鄉聯外橋梁損毀，救援物資須以直升機運送。',
      '救災與重建使建材與工程需求增加，短期觀光與物流受阻。保險理賠金額仍在估算。耐震補強與老屋重建議題再度升高，企業應檢討異地備份與停電應變計畫。中央政府已動支預備金協助地方進行危樓鑑定。'
    ],
    'xa_soc_002': [
      '強烈颱風登陸，全台停班停課，南部多處淹水，農業損失初估超過三十億元。葉菜類批發價三天內翻倍，超商泡麵與瓶裝水一度缺貨。山區多處道路坍方，數個部落一度與外界失聯。',
      '生鮮與餐飲成本短期上升，物流配送延誤，電商訂單積壓。冷鏈與室內栽培業者受到注意。農政單位啟動天然災害救助，菜價通常需三到四週才能回穩。餐廳業者表示短期內將以根莖類取代葉菜供應。'
    ],
    'xa_soc_003': [
      '滯留鋒面帶來連續強降雨，南部工業區水位一度及膝，數十家中小工廠模具與機台泡水停工。下游客戶被迫尋找替代供應來源，交期普遍延後兩週以上。有業者指出淹水高度超過歷年紀錄，防水閘門完全失效。',
      '受災廠商現金流受衝擊，產險理賠與設備汰換需求增加。低窪地區房產受到重新檢視。地方政府承諾加高堤防與增設抽水站，工程完成前風險仍在。產險公司可能重新評估該區域的承保條件與費率。'
    ],
    'xa_soc_004': [
      '春雨不如預期，主要水庫蓄水率跌破兩成，多個縣市實施分區限水，工業大戶須減量一成五。晶片廠啟動水車運水，部分農田停灌改領補償。夜間減壓供水使高樓住戶與餐飲業者明顯受影響。',
      '製造成本上升，農產供應減少。再生水與節水設備廠商詢問增加。農民團體批評水源優先供應工業。若梅雨季降雨仍偏少，限水措施可能升級並影響產能。人工增雨效果有限，各界只能寄望下一波鋒面。'
    ],
    'xa_soc_005': [
      '多地連續十二天氣溫超過三十八度，刷新紀錄，中暑就醫人次倍增。勞動部門要求戶外作業於正午停工，冷氣安裝師傅預約排到一個月後。部分學校縮短戶外課程，社福單位加強探訪獨居長者。',
      '尖峰用電逼近供電上限，電力與散熱相關需求增加。營建與外送工作效率下降，冷飲與室內娛樂業受惠。企業宜檢視機房冷卻備援，避免高溫導致服務中斷。氣象單位預估下週熱浪仍不會明顯減弱。'
    ],
    'xa_soc_006': [
      '強烈寒流使沿海魚塭水溫驟降，虱目魚與石斑大量凍死，初估損失超過十億元。漁民表示保溫設施不足，且保險投保率偏低，今年收入幾乎歸零。死魚清運與消毒工作若延誤，可能引發水質問題。',
      '水產供應減少、價格上揚，加工業者改用進口原料。智慧養殖監測與氣象參數保險受到討論。政府研議擴大保險補助，但漁民擔心保費負擔與理賠認定。明年魚苗供應不足，價格偏高的情況恐延續。'
    ],
    'xa_soc_007': [
      '高鐵供電系統異常導致中南部路段停駛整日，數萬旅客滯留車站。國內航線與長途客運臨時加開班次仍供不應求，公司承諾全額退費並檢討設備汰換時程。事故發生於清晨尖峰時段，通勤族與觀光客同受影響。',
      '商務行程與活動大量取消，單日經濟損失難以估算。遠距會議工具使用量上升。老舊軌道設備的維護預算受到檢視，後續觀察事故調查報告與賠償方案。工程顧問指出部分供電組件已接近設計使用年限。'
    ],
    'xa_soc_008': [
      '歷經多年施工的捷運新線正式通車，串連科學園區與舊市區，通勤時間縮短約一半。通車首週運量超出預估，沿線站點周邊商家營業額明顯增加。沿線原有公車路線同步調整為接駁服務。',
      '沿線房價與租金上升，部分老店因房租調漲考慮遷出。園區企業招募範圍擴大。營運初期票箱收入能否支應維運成本，是地方政府下一步必須面對的問題。房仲提醒部分預售案價格早已提前反映通車利多。'
    ],
    'xa_soc_009': [
      '市政府公布草案，尖峰時段駕車進入中心區按次收費，電動車首年減半。市府表示收入全數投入公車增班與行人空間改善，通勤族與商家則質疑配套不足。國外多座城市的經驗顯示，車流可減少約一到兩成。',
      '若實施，共乘、大眾運輸與最後一哩接駁服務需求可望增加，市中心零售業擔心客流下降。公聽會爭論激烈，議會審議結果仍未定，其他城市正觀望成效。夜間工作者與身心障礙者是否豁免，仍在討論中。'
    ],
    'xa_soc_010': [
      '連假期間國道服務區充電站出現長龍，部分車主等待超過兩小時，插隊與占位引發爭執。營運商表示尖峰需求遠超設計容量，部分充電樁又因故障停用。部分服務區臨時派員指揮並限制每輛車充電時間。',
      '電動車使用體驗受質疑，潛在買家觀望。快充設備、電網擴容與預約管理系統需求增加。主管機關研議提高服務區建置標準，並要求業者公開故障率與修復時間。燃油車銷售業務也以此作為話術吸引猶豫的買家。'
    ],
    'xa_soc_011': [
      '主要機場地勤工會在旺季發動罷工，要求調薪並補足人力，數百航班延誤或取消，行李堆積如山。公司批評工會傷害旅客權益，工會指資方長期忽視超時問題。外國旅客被迫自行安排住宿，求償問題陸續浮現。',
      '旅遊與空運貨物受影響，高價值電子零件出貨延後。自動化行李處理設備受到討論。雙方在勞動部門調解下重返談判桌，結果可能影響其他運輸業的薪資行情。法界認為這次事件可能推動罷工預告期的立法討論。'
    ],
    'xa_soc_012': [
      '新生人數持續下滑，多所私立大專院校招生缺額超過一半，數校宣布停招或合併，偏鄉小學併班情形增加。教職員資遣與學生轉學安置引發爭議。部分教師已任職二十年以上，轉任其他學校機會有限。',
      '大學周邊租屋與商圈生意衰退，部分校地未來用途成為焦點。線上教學與跨校選課平台需求上升。長期勞動力供給減少，企業招募與自動化投資壓力隨之增加。地方政府盼將閒置校舍改作長照或創業基地。'
    ],
    'xa_soc_013': [
      '大學分發結果顯示，資訊、電機與半導體相關系所分數持續攀升，部分人文與社會學科招生人數腰斬。高中端程式與數理衝刺班報名爆滿，家長看重起薪。部分頂尖高中超過六成學生選擇相同的三個科系。',
      '科技人才供給數年後增加，有利晶片與軟體產業。教育學者擔心學用落差與人才單一化，人工智慧普及也可能改變入門工程職缺需求。企業與學校合作開課的案例增多。企業用人若只看熱門科系，可能錯過跨領域人才。'
    ],
    'xa_soc_014': [
      '裝修、空調與機電維修人力短缺，熟手師傅月收入超過多數白領。職訓中心實作班報名額滿，部分辦公室上班族辭職轉行，認為手藝較不易被人工智慧取代。部分師傅收徒意願低，學員常得自行尋找實習機會。',
      '服務價格上漲、等工時間拉長，媒合與工班管理平台出現商機。受訓到獨立接案通常需要兩三年，職業傷害風險也高。政府研議提高技能檢定津貼。裝修報價透明度不足，消費糾紛也隨案量上升。'
    ],
    'xa_soc_015': [
      '民間團體公布調查，背負就學貸款者逾八十萬人，畢業五年後仍有約三成償還不到一半。受訪者表示因此延後購屋、結婚與創業，要求擴大緩繳與利息補貼。部分畢業生每月還款金額已占實領薪資近兩成。',
      '年輕族群消費與創業意願受壓抑。財政單位擔心大規模減免不公平並增加支出。可能的折衷是依所得調整還款額度，後續觀察立院是否排審相關法案。銀行端的逾期比率目前仍低，但呈緩步上升。'
    ],
    'xa_soc_016': [
      '戶政統計顯示，全年出生人數首次跌破十萬，死亡人數接近其兩倍，總人口連續多年減少。婦幼用品、幼教與相關通路業者陸續縮減據點。多個鄉鎮全年出生人數僅個位數，國小面臨廢校。',
      '長期內需市場與勞動力同步萎縮，郊區住宅需求下降。政府加碼育兒津貼與托育補助，成效有限。高齡照護、自動化與健康管理相關產業的需求結構性增加。移民政策放寬的討論預料將再度升溫。'
    ],
    'xa_soc_017': [
      '官方統計宣告進入超高齡社會，六十五歲以上人口占比突破百分之二十一。照服員缺口持續擴大，安養機構排隊時間拉長，不少子女辭職返家照顧。都會區床位費用連年上漲，中產家庭負擔吃力。',
      '醫療、輔具、照護機器人與遠距健康監測需求成長。家庭照顧負擔使部分勞動力退出職場，壓抑經濟成長。長照保險財源如何籌措，將是下一波政策爭論焦點。結合感測器與照護人力的混合服務模式受到期待。'
    ],
    'xa_soc_018': [
      '普查資料顯示單人家戶突破三百萬。建商推出大量小坪數產品，超商與超市擴大一人份生鮮與微波餐食，寵物照護、健身與陪伴型服務營收快速成長。三十到四十歲族群成為新增單人家戶的主要來源。',
      '消費結構改變有利食品電商與訂閱服務。獨居高齡者的緊急通報與安全監測成為另一需求。小宅單價偏高、轉售性有限，購屋者應留意長期使用需求。社區互助與共居住宅的實驗案例也逐漸增加。'
    ],
    'xa_soc_019': [
      '遠距與混合辦公普及後，部分上班族遷回中南部小城，看重生活成本與居住空間。地方閒置老屋改裝成共享辦公室與民宿，外縣市買家詢問明顯增加。部分移居者創辦小型工作室，帶入新的消費與服務。',
      '地方消費與房價上揚，在地居民抱怨租金跟漲。寬頻與交通品質成為選址關鍵。若企業要求回辦公室，移居潮可能逆轉，投資地方房產應評估實際自住與出租需求。醫療與子女教育資源不足，仍是留下來的最大考驗。'
    ],
    'xa_soc_020': [
      '一名年輕工程師在住處猝死，家屬公開通訊紀錄，顯示連續數月深夜仍在處理工作。勞動部門啟動專案勞檢，清查數十家科技公司出勤與加班費給付。部分受檢公司被查出打卡紀錄與門禁資料明顯不符。',
      '受檢企業面臨罰鍰與招募形象受損，工時管理系統需求上升。新創公司常忽略出勤紀錄，投資人宜將勞動法遵納入盡職調查。勞團要求擴大工作相關疾病認定範圍。投資人若發現長期超時，應視為經營風險追問。'
    ],
    'xa_soc_021': [
      '多個科技與服務業工會發起連署，要求立法推動每週四天工作並維持原薪。工商團體表示服務業與製造現場無法一體適用，貿然實施將推高成本。部分會員指出試辦公司離職率下降、徵才更容易。',
      '短期立法可能性不高，但部分企業以彈性週休作為招募條件。自動化與協作工具業者受惠於效率需求。後續觀察試辦企業的生產力與離職率數據是否具說服力。政府表示將蒐集各國試行資料後再行評估。'
    ],
    'xa_soc_022': [
      '人力調查顯示，四十五歲以上被資遣者平均求職時間超過九個月，許多人接受減薪三成以上的職缺。公立再培訓課程名額開放數分鐘即額滿。不少人過去擔任中階主管，轉職時常被認為資歷過高。',
      '家庭消費與房貸償還能力受影響。部分資深人士轉為顧問或自行創業，投資人可接觸到經驗豐富的創辦人。政府研議雇用中高齡薪資補貼，成效仍待評估。家中子女仍在就學者，經濟壓力尤其沉重。'
    ],
    'xa_soc_023': [
      '二手交易平台公布數據，舊衣、手機與家電的成交件數較前一年倍增。平台推出驗機、清潔與短期保固服務以降低糾紛，品牌商也開始經營官方回收再售。高單價手機與筆電是糾紛最多也最熱門的品項。',
      '新品銷售受到排擠，維修與逆物流服務成長。假貨與贓物流通是主要風險，主管機關要求平台保留交易資料。景氣轉好後二手熱度是否延續，仍待觀察。部分品牌開始在新品設計階段考量維修便利性。'
    ],
    'xa_soc_024': [
      '消費調查指出，受訪者平均持有七項付費訂閱服務，半數表示過去一年刪減至少兩項。影音、雲端空間與生產力軟體退訂最多，許多人改為有需要時單月購買。不少人是在信用卡帳單上才發現仍在扣款。',
      '依賴經常性收入估值的公司受到重新檢視，流失率成為募資關鍵指標。整合帳單與退訂管理工具出現需求。投資人應追蹤月流失率與獲客成本回收期間。主管機關研議要求業者提供一鍵取消功能。'
    ],
    'xa_soc_025': [
      '前幾年爆發的露營熱潮降溫，戶外用品店陸續結束營業，網路上出現大量近全新裝備轉售。部分合法營地空位率超過六成，業者降價促銷。部分違法營地遭拆除後，業者轉賣土地求現。',
      '過度擴張的裝備代理商庫存壓力沉重，相關新創營收下滑。這是消費熱潮退去的典型案例：需求高峰時的成長率不可直接外推，投資前應區分長期習慣與短期流行。仍有忠實客群支撐高階裝備與導覽服務。'
    ],
    'xa_soc_026': [
      '健身房會員數與路跑賽事報名人數創新高，心率帶、智慧手錶與訓練分析軟體出貨成長約三成。保險公司推出運動達標減免保費方案。企業福利預算開始把健身與健檢列入補助項目。',
      '健康管理與運動科技公司受惠，蛋白食品需求增加。健身業者預收款風險仍在，過去曾有倒閉拒退費案例。穿戴裝置健康資料如何使用，隱私規範尚待明確。過度訓練造成的運動傷害就診人次同步增加。'
    ],
    'xa_soc_027': [
      '登記犬貓數量首次超過十五歲以下人口。寵物鮮食、保險、醫療與殯葬服務營收年增兩位數，大型通路闢出專區，多家食品廠跨足寵物食品生產線。許多飼主將寵物視為家人，願意支付高額治療費。',
      '食品與生技業者找到新市場，客單價高且回購穩定。寵物食品與醫療糾紛增加，法規相對寬鬆，品質事件可能重創品牌。後續觀察主管機關是否提高標示與檢驗要求。寵物保險理賠爭議多，條款透明度受到檢視。'
    ],
    'xa_soc_028': [
      '連鎖超商持續增加包裹寄取、洗衣代收、票券與政府規費代繳等服務。總部指來客數與附加消費成長，加盟主與店員則反映工作繁雜、招工愈來愈難。偏鄉門市兼具領藥與長者關懷功能，重要性提高。',
      '物流與支付業者受惠於密集據點。人力壓力促使自助結帳與智慧取貨櫃投資增加。若店員流動率持續偏高，服務品質下降可能使部分業務轉回專門業者。系統整合不良時，店員常需同時操作多套機台。'
    ],
    'xa_soc_029': [
      '消費爭議申訴資料顯示，直播購物相關案件年增約六成，主要是商品與展示不符、拒絕退貨與賣家失聯。部分主播以限量倒數手法誘使觀眾快速下單。部分受害者在社群組成自救會蒐集交易證據。',
      '平台面臨加強賣家審核與代管款項的壓力，毛利可能下降。主管機關研議明定直播交易適用七日解約。守法的大型業者長期可能受惠於劣質賣家退場。支付業者考慮延後撥款，以保障買方權益。'
    ],
    'xa_soc_030': [
      '一家全國連鎖健身房無預警停業，數萬名會員預付的課程費用無法使用。公司稱擴點過快、現金周轉不及，履約保證額度遠低於實際預收金額。公司停業前一週仍在大力推銷多年期優惠方案。',
      '預收型商業模式的監理受到檢討，分期付款業者承擔部分爭議款項。投資人檢視服務業新創時，應分清楚預收款與實際營收，避免把負債當成成長。主管機關研議提高預收款信託比例與查核頻率。'
    ],
    'xa_soc_031': [
      '媒體揭露一家連鎖餐飲集團中央廚房疑似更改原料效期標籤，提供檢舉的員工附上照片與出貨單。衛生單位稽查後要求多家分店停業清查，公司道歉。涉案中央廚房供應超過八十家門市與多家學校團膳。',
      '消費者對外食信心下降，供應鏈溯源與溫控紀錄系統需求上升。集團面臨罰鍰、團體訴訟與加盟主求償。食品類投資的盡職調查應納入庫存與效期管理流程。同業紛紛主動公開檢驗紀錄，希望與事件切割。'
    ],
    'xa_soc_032': [
      '社群貼文宣稱紙漿即將斷貨、衛生紙價格翻倍，民眾湧入賣場搶購，多家通路貨架清空並實施限購。供應商澄清庫存充足，缺貨純粹是短時間需求暴增。部分長者排隊兩小時仍買不到，現場一度出現爭執。',
      '電商與物流短期承壓，事後銷量可能明顯下滑。事件凸顯假訊息傳播速度，事實查核與通路即時公告的重要性提高。檢警表示將追查最初發布來源。事件後多家通路推出庫存即時查詢功能。'
    ],
    'xa_soc_033': [
      '多個社區居民包圍儲能案場預定地，擔心火災、噪音與房價下跌。數個縣市政府暫停受理新申請，要求開發商舉辦說明會並提高與住宅的安全距離。抗爭居民自組監督會，要求公開消防設計圖說。',
      '能源轉型工程延宕，儲能業者資金積壓。消防標準與回饋機制成為談判重點。投資能源專案時，土地取得與地方溝通的時間成本常被低估。電力公司的儲能併網目標可能因此落後一到兩年。'
    ],
    'xa_soc_034': [
      '創業競賽報名件數較前一年倍增，多所大學設立種子基金並提供工作空間。評審指出大量團隊以既有人工智慧模型包裝應用，缺乏明確付費客戶。部分團隊靠競賽獎金維持開發，尚未成立公司。',
      '早期案源增加，天使投資人可提早接觸人才，但成功率仍低。學校持股比例與智慧財產歸屬常成為後續募資障礙，投資前應確認授權文件與團隊成員是否全職投入。真正進入量產或收費階段的比例，是育成成效指標。'
    ],
    'xa_soc_035': [
      '接連天災後，民間捐款累計超過百億元，志工報名人數創紀錄。同時多家僱用弱勢或解決社會問題的社會企業獲得企業採購，媒體曝光大增。企業也把社會回饋納入供應商評選的加分項目。',
      '影響力投資受到討論，部分基金設立專案。善款使用透明度成為焦點，監督團體要求定期公開支出。社會企業仍須具備可持續營收，不能只依賴一時的關注。災情淡出新聞版面後，長期重建經費常出現缺口。'
    ],
    'xa_soc_036': [
      '移民顧問公司表示，企業主與高所得專業人士詢問第二國籍與海外稅務居民身分的件數明顯增加，主要考量稅負、子女教育與地緣風險。部分申請者僅保留公司營運，家人先行移居海外。',
      '部分資金與消費外流，高價住宅買氣受影響。稅務機關加強查核境外所得與資產申報。跨國安排涉及多地法規，申請者若僅為避稅而未實際居住，可能面臨補稅與裁罰。人才與資本外流若持續，政府可能檢討稅制競爭力。'
    ],
    'xa_soc_037': [
      '證券交易所統計顯示，二十至二十五歲新開戶人數較前一年倍增，社群上投資群組與影音頻道爆紅，不少人直接跟隨版主進出，甚至以借款加碼。多數受訪者表示資訊主要來自短影音，而非公開資訊。',
      '市場成交活絡，小型熱門股波動加大。監理單位警告代客操作與收費薦股違法。大量新手在多頭時期進場，若行情反轉，虧損與糾紛可能集中爆發。券商推出零股定期定額，門檻低到每月幾百元。'
    ],
    'xa_soc_038': [
      '年度科技展盛大舉行，參觀人次突破三十萬，國外買主明顯增加。新創館攤位一位難求，多家機器人與晶片團隊表示現場接獲試用與投資洽詢。海外買主代表團規模為近五年最大，停留天數也拉長。',
      '展覽帶動住宿、餐飲與交通消費，新創取得曝光與客戶名單。展場詢問不等於訂單，投資人可在展後三到六個月追蹤實際轉換情形，再判斷產品是否有市場。場外的投資媒合活動同樣場場額滿。'
    ],
    'xa_soc_039': [
      '環境部門公告網購包裝限制，禁止使用特定塑膠緩衝材，規定紙箱回收紙比例與空隙率上限，違者按次處罰。大型電商有半年緩衝期調整倉儲流程。環境部統計網購包材垃圾量五年內成長超過一倍。',
      '包材成本上升，循環包裝與回收服務業者受惠。小型賣家反映規定複雜、執行困難。實施後的破損率與退貨量是業者最關注的指標，主管機關表示將滾動檢討。循環箱的回收率若偏低，減量效果將大打折扣。'
    ],
    'xa_soc_040': [
      '健保主管機關調整部分負擔，未經轉診直接前往大型醫院者自付金額明顯提高。政策目的為紓解急診壅塞與醫護過勞，病友團體擔心經濟弱勢延誤就醫。院方也增設轉診專責窗口協助病人安排後送。',
      '基層診所與遠距醫療使用量可望增加，健康管理新創迎來機會。實施初期爭議多，是否排除重症與偏鄉患者將影響社會接受度。後續觀察急診人次變化。基層診所能否延長看診時段，是分流成敗關鍵。'
    ],
    'xa_soc_041': [
      '護理師團體公布調查，近三成受訪者考慮一年內離開臨床。多家醫院因人力不足關閉部分病床，急診病患等待住院超過兩天的情形增加。部分資深護理師轉往醫美與保險業，經驗難以補回。',
      '醫療服務量能下降，新藥臨床試驗收案進度也受影響。護理紀錄自動化與搬運機器人需求上升。主管機關宣布提高夜班津貼，能否留住人力仍有待觀察。招募海外護理人力的提案也引發同業激烈辯論。'
    ],
    'xa_soc_042': [
      '報稅季期間大量簡訊冒充稅務機關通知退款，引導受害人輸入銀行帳號與驗證碼。警政單位統計單月通報損失超過兩億元，受害者以高齡者為多。假網站版面與官方幾乎相同，網址僅差一個字母。',
      '電信業者被要求加強短網址過濾，資安與身分保護服務受注意。銀行須檢討異常登入偵測。官方提醒退稅不會要求點擊連結輸入密碼，家人應協助長輩確認。部分銀行已暫停在簡訊中附上任何連結。'
    ],
    'xa_soc_043': [
      '一場水災期間，大量偽造的災情影像在社群流傳，造成救災單位接到錯誤通報。多家媒體成立查核小組，立法委員提案要求生成內容須加上標示與浮水印。有圖片在被澄清前已獲得超過百萬次瀏覽。',
      '內容驗證與浮水印技術公司受惠，模型業者面臨新的合規要求。技術上標示容易被移除，法律效果有限。投資判斷上，未經查證的影像與傳聞不宜作為決策依據。媒體引用網路素材的查證流程也受到外界檢視。'
    ],
    'xa_soc_044': [
      '多個社區由居民募資，在公寓與學校屋頂裝設太陽能板，上千戶認股參與，售電收入依持股分配，部分撥入社區修繕基金。地方政府簡化屋頂租用程序。居民認為收益雖不高，卻讓閒置屋頂有了用途。',
      '分散式電力與能源管理服務有新市場，模組安裝工班需求增加。回收年限約八到十年，受躉購費率與天候影響。參與者應留意維護責任與屋頂漏水爭議。地方金融機構也推出社區專案貸款協助籌資。'
    ],
    'xa_soc_045': [
      '農政統計顯示糧食自給率降至約三成，農業勞動人口平均年齡超過六十五歲。連鎖超市與餐飲業與室內農場簽訂長期採購約，以避免天候造成斷貨。連續天災使露天栽培供貨不穩，餐飲業叫苦。',
      '精準農業、植物工廠與農業機器人獲得關注。室內栽培電費占成本比重高，過去不少業者因此虧損收場。投資人應檢視單位生產成本與客戶合約期限。糧食安全議題可能推動休耕地重新利用政策。'
    ],
    'xa_soc_046': [
      '反職場霸凌規定上路後，申訴案件大幅增加。法規要求雇主受理後限期完成調查並採取保護措施，多家知名企業因處理不當遭員工公開紀錄。部分案件涉及高階主管，內部調查公正性受質疑。',
      '人資系統、匿名通報平台與外部調查顧問需求上升。制度初期認定標準不一。新創公司組織小、主管兼任多職，容易忽略程序，投資人宜確認已建立書面申訴管道。處理不當的公司在徵才平台上的評價明顯下滑。'
    ],
    'xa_gos_001': [
      '一位知名歌手宣布入股本土咖啡連鎖並擔任創意總監，聯名杯款開賣當天多家門市排隊超過三小時。公司隨即啟動新一輪募資，估值較半年前翻倍。歌手經紀公司表示持股比例與分潤條件不便公開。',
      '名人效應短期推升來客數與品牌聲量，食品餐飲題材受注意。熱潮退去後能否靠產品留客是關鍵。投資人應檢視排除聯名活動後的同店營收與加盟主實際獲利。加盟申請湧入後，總部能否維持品質是另一考驗。'
    ],
    'xa_gos_002': [
      '數名職棒球員合資成立的投資團隊宣布解散，帳面虧損過半。球員指顧問推薦的案件缺乏查核，顧問則稱所有投資均經出資人簽字同意。其中一名球員受訪時表示，多年積蓄幾乎賠光。',
      '高資產人士對代為選案的信任受影響，部分人改為自行審查。事件顯示出資前應確認顧問的收費來源與利益衝突。雙方可能進入訴訟，細節尚未公開。球員工會考慮為會員開設基礎財務課程。'
    ],
    'xa_gos_003': [
      '一名百萬訂閱網紅推出的保養品牌遭另一名創作者拆解，指其與市售平價商品出自同一代工廠，成分表高度相似、售價卻高出三倍。品牌方表示配方有差異。網紅隨後下架部分商品頁面，並表示將開直播說明。',
      '自有品牌熱潮受到質疑，消費者更重視檢驗報告。依賴單一名人流量的電商公司估值風險升高。後續觀察退貨量、合作通路態度以及品牌是否公開檢測資料。通路商已要求供應商補交成分與檢驗文件。'
    ],
    'xa_gos_004': [
      '一個由知名主持人代言的理財平台出現大量用戶無法提領款項，受害者指廣告中宣稱穩定高收益。主持人聲明僅受邀拍攝，對實際營運並不知情。初步統計受影響金額超過十億元，多數是小額投資人。',
      '金融科技整體信任度受拖累，監理單位研議代言人查證義務。平台負責人目前失聯，檢調已介入。保證收益本身即為重大警訊，投資前應查詢業者是否持有合法執照。廣告刊登平台是否需負連帶責任，也引發法界討論。'
    ],
    'xa_gos_005': [
      '一家中型創投的兩名管理合夥人公開拆夥，爭議焦點是績效分潤與後續基金主導權。多家已簽投資意向書的新創表示撥款日期一再延後。知情人士稱兩人早在半年前就已分開開會。',
      '被投公司現金安排受影響，有限合夥人要求召開臨時會議。事件提醒創業者意向書不等於資金到位。後續觀察關鍵人條款是否啟動，以及新基金募集能否繼續。部分創業者已轉向其他基金尋求補位資金。'
    ],
    'xa_gos_006': [
      '一家晶片公司的技術長離職兩週後出現在競爭對手的發表會上。原公司以違反競業禁止與營業秘密為由提告，索賠上億元，對方主張未攜出任何資料。據了解該技術長原本負責下一代產品的架構設計。',
      '法院是否核發假處分將影響對手產品時程。高階人才流動引發同業檢視離職程序與保密協議。投資晶片新創時，創辦團隊與前雇主的法律關係應先確認清楚。原公司同步宣布提高研發團隊的留任獎金。'
    ],
    'xa_gos_007': [
      '《新創內幕》取得一封據稱由某成長期公司前財務長撰寫的信件，質疑營收認列時點過早。公司回應財務長因個人規畫離職，帳務經會計師查核無虞。信中另提到部分合約附有可無條件退貨的條款。',
      '正在洽談中的募資可能延後，投資人要求補充佐證文件。信件真偽與內容尚未證實。高階財務人員非預期離任屬常見警訊，盡職調查時值得追問原因。若後續查證屬實，先前各輪估值都可能重新檢討。'
    ],
    'xa_gos_008': [
      '一家中型上市公司董事改選前，公司派與市場派互控對方掏空與惡意併購，雙方以紀念品與電話徵求委託書。股價在消息影響下大幅震盪。監理單位提醒雙方遵守資訊揭露規定，不得散布不實消息。',
      '經營權爭奪期間重大投資多半停擺，員工與客戶觀望。股價上漲多來自籌碼競逐而非基本面，改選結束後容易回落。投資人宜檢視雙方提出的經營計畫。無論哪方勝出，修補員工士氣都需要相當時間。'
    ],
    'xa_gos_009': [
      '一家傳產集團接班人上任首年關閉兩個虧損事業部，並引進科技背景的外部經理人。多名資深主管聯名辭職，接受訪問時批評決策過於倉促。接班人表示寧可現在承受陣痛，也不願拖到公司虧損。',
      '轉型能否成功影響數千名員工與供應商。市場對改革方向看法兩極。家族企業常是新創的重要客戶與投資人，接班後的採購與投資偏好可能大幅改變。部分老臣可能另組公司爭取原有客戶。'
    ],
    'xa_gos_010': [
      '一位連續創業者的自傳登上暢銷榜首，內容描述三次公司幾乎發不出薪水的經歷。數名前員工在社群撰文指出書中省略了資遣爭議與欠款。部分讀者認為書中對融資談判的描寫很有參考價值。',
      '創業敘事吸引更多人投入，但倖存者故事容易讓人低估失敗率。作者表示寫作本就有取捨。投資人評估創辦人時，仍應透過前同事與前投資人做背景查證。影視改編權據傳已有多家公司洽詢。'
    ],
    'xa_gos_011': [
      '一位知名天使投資人發表長文，坦承自己大力推薦的公司已進入清算，檢討當時只相信創辦人簡報、未訪談任何客戶。文章在圈內廣泛轉傳。對方坦言當時害怕錯過熱門案件，三天就決定匯款。',
      '部分投資人開始要求客戶訪談與銀行流水作為標準程序，審查時間拉長。坦承失誤在業界少見，跟投風氣受到反省。跟單名人不能取代自己的查核工作。部分天使投資社團開始建立共享的查核清單。'
    ],
    'xa_gos_012': [
      '兩家做協作工具的新創在社群上互控抄襲，網友製作的比對圖顯示介面與文案高度相似。雙方各自出示時間更早的設計稿，並委請律師發函。其中一家表示早在前年的募資簡報就已出現類似畫面。',
      '軟體介面的法律保護有限，勝負難料，但雙方募資都受到影響。企業客戶暫緩採購決定。創辦團隊把時間花在筆戰上，往往比抄襲本身更傷害公司。律師認為除非牽涉原始碼，否則很難主張侵權。'
    ],
    'xa_gos_013': [
      '一場私人募款晚宴的座位名單外流，出席者包括數名現任官員與正在申請政府標案的企業主。主辦人稱僅為公益募款，在野黨要求公布捐款明細。主辦場地的管理單位表示對活動性質並不知情。',
      '相關企業面臨形象風險，政府採購審查可能趨嚴。名單真實性部分獲當事人證實。政商往來是否構成利益衝突，仍待監察單位調查後認定。相關官員服務機關表示將清查是否違反倫理規範。'
    ],
    'xa_gos_014': [
      '一家硬體新創創辦人在全員會議上宣布停領薪水半年，以保住研發團隊，消息經員工轉述後引起討論。有人讚許承諾，也有人認為顯示現金即將見底。據了解公司帳上現金約可支撐七個月，新一輪募資仍在洽談。',
      '投資人宜直接詢問現金跑道與下一輪募資計畫。創辦人減薪能展現決心，但節省金額通常有限，若沒有同步調整成本結構與營收策略，僅能延後問題。若核心工程師仍陸續離職，減薪的象徵意義也有限。'
    ],
    'xa_gos_015': [
      '一家軟體公司業務副總在限定好友的貼文中嘲諷客戶，截圖外流後引起公憤。公司當晚道歉並將其停職，至少三家企業客戶表示暫停續約評估。該名主管事後發聲明稱當時情緒失控，深感抱歉。',
      '營收短期受影響，公司治理與社群使用規範受檢視。企業服務型新創的客戶集中度高，單一事件即可能造成明顯衝擊。後續觀察客戶流失比例與人事處置結果。同業趁機接觸流失客戶，市占版圖可能出現變動。'
    ],
    'xa_gos_016': [
      '一位在多個科技案中出資的龍盟富豪已兩週未公開露面，旗下基金通知被投公司暫緩撥款。《聯邦財經日報》引述知情人士稱其正配合調查。他近兩年參與多家晶片與能源公司的募資。',
      '依賴該資金的新創面臨缺口，須緊急尋找替代投資人。消息尚未獲官方證實。事件顯示資金來源集中的風險，募資時應評估投資方所在地的政策不確定性。部分新創已暫停依該基金撥款時程安排支出。'
    ],
    'xa_gos_017': [
      '一位電視名廚掛名的餐廳集團爆出欠薪兩個月，員工在旗艦店前抗議，多家供應商表示貨款逾期。名廚稱僅負責菜單，財務由投資方管理。知情人士指出集團去年展店過快，租金壓力沉重。',
      '掛名合作模式的權責受質疑，餐飲投資人轉趨謹慎。勞動部門介入調查。評估名人餐飲案時，應確認實際經營者、持股結構與現金流，而非只看知名度。加盟主擔心品牌形象受損，正討論集體求償。'
    ],
    'xa_gos_018': [
      '一支由新創圈人士出資的電競戰隊以破紀錄簽約金挖角明星選手，賽季結束即宣布解散。選手指薪資遲發，老闆表示主要贊助商臨時撤出。部分選手的住宿與交通費用甚至是自行墊付。',
      '遊戲娛樂投資情緒受影響，聯盟研議要求戰隊提存薪資保證。靠贊助支撐的營運模式波動極大。事件凸顯收入來源單一的公司，一旦大客戶離開即陷入危機。其他戰隊老闆受訪時坦言多數仍在虧損經營。'
    ],
    'xa_gos_019': [
      '一家生技新創的創辦教授遭博士生指控，將其研究成果技轉至自家公司卻未列名、未分配股權。校方啟動倫理調查，公司稱授權程序合法。教授回應學生貢獻屬於受指導研究，不構成共同發明。',
      '正在進行的募資暫停，投資人要求釐清專利歸屬。學研衍生公司的智財權常有模糊地帶。投資前應取得發明人讓與書與校方授權文件，避免日後爭訟。校方表示調查期間暫停該技轉案的後續撥款。'
    ],
    'xa_gos_020': [
      '一位科技業企業家宣布十年內捐贈二十億元，於母校成立人工智慧與健康研究中心。部分師生質疑冠名與成果優先授權條款可能影響學術自主。企業家受訪時表示希望回饋當年獎學金的幫助。',
      '基礎研究資源增加，相關領域人才與衍生公司可望受惠。捐款分年撥付，實際金額受捐贈者事業表現影響。校方表示合約將經校務會議審查後公開主要內容。其他企業是否跟進捐贈，受到各大學高度關注。'
    ],
    'xa_gos_021': [
      '一家機器人新創的募資簡報被網友比對發現，工廠導入照片是以他廠公開圖片合成。創辦人解釋僅為概念示意，但原簡報並未標註。公司官網隨後悄悄撤下多張產品現場照片。',
      '已表達興趣的投資人撤回意向，市場對硬體展示的查證要求提高。實地參訪、訪談客戶與要求現場操作是基本程序。事件是否涉及詐欺，仍視募得款項與陳述內容而定。已投資的股東要求召開臨時會說明募資款去向。'
    ],
    'xa_gos_022': [
      '一位經常受訪的創業導師遭多名學員檢舉，指其高價課程承諾引薦投資人卻從未安排。主辦方稱合約僅保證授課內容，不含募資結果。部分學員表示為了上課還辦理分期付款。',
      '創業服務業的信譽受影響，主管機關提醒注意不實廣告。真正的投資引薦通常不以高額學費為前提。學員考慮提起團體訴訟，後續觀察契約條款認定。合法的育成機構擔心整個產業被貼上標籤。'
    ],
    'xa_gos_023': [
      '一名追蹤者眾多的投資型直播主遭檢調搜索，懷疑其事先買進小型股，再於直播中鼓吹觀眾追價後出脫。多檔其推薦過的個股連日重挫。檢方查扣多個帳戶並約談協助操盤的相關人士。',
      '跟單投資人虧損嚴重，監理單位宣示加強社群薦股查緝。案件仍在偵辦，當事人否認犯行。投資人遇到保證獲利或限時進場的說法，應提高警覺。受害粉絲能否求償，需先證明損失與推薦的因果關係。'
    ],
    'xa_gos_024': [
      '《新創內幕》報導，一家大型模型公司以上億元年薪總包延攬年輕研究員，條件包括股權與專屬運算資源。多家新創表示核心成員接連接到類似邀約。消息曝光後，原任職單位緊急提出加薪與升遷方案。',
      '人工智慧熱度高漲，人事成本墊高壓縮小公司跑道。留才手段從薪資轉向股權與研究自由度。金額中多數為分期歸屬的股票，實際價值仍取決於公司估值走勢。天價薪酬也讓學界留住博士生更加困難。'
    ],
    'xa_gos_025': [
      '一家老字號食品企業創辦人過世後，子女對遺囑效力提出爭執，法院核准假扣押部分持股。公司多項擴廠與合作案無法經董事會通過。爭議遺囑據稱簽署於創辦人住院期間。',
      '供應商與通路商關注供貨穩定，股權爭訟可能延續數年。事件提醒股權傳承與股東協議須及早安排。新創公司若有家族成員持股，也應明訂轉讓限制。若股權長期分散凍結，外部併購者可能趁機接觸。'
    ],
    'xa_gos_026': [
      '一家快速擴張的共享辦公室公司被揭露，多處據點向創辦人個人持有的不動產承租，租金高於周邊行情。公司稱經董事會通過，屬正常交易。相關租約簽期長達十年，提前解約須支付高額違約金。',
      '上市規畫可能受影響，投資人要求獨立董事重新審查關係人交易。此類安排可能使公司利益流向個人。投資協議宜要求關係人交易事先揭露並取得股東同意。其他快速擴張的公司，也可能被要求揭露類似交易。'
    ],
    'xa_gos_027': [
      '一場科技業者的婚宴成為非正式交流場合，受邀者包括多位上市公司負責人與基金經理人。《新創內幕》稱席間至少談出兩件投資意向，當事方均未回應。新人雙方皆在科技業任職，長輩人脈同樣廣闊。',
      '圈內人脈仍是案源的重要管道，市場資金氣氛偏熱。傳聞內容尚未證實。社交場合的口頭承諾沒有法律效力，是否成案須待簽約與匯款。基金經理人受訪僅表示純粹出席道賀。'
    ],
    'xa_gos_028': [
      '匿名論壇出現長文，指一家主打全自動客服的公司，多數對話實由海外外包人員手動回覆。公司否認，稱僅在模型信心不足時由人工接手。發文者附上排班表截圖，顯示夜間人力異常龐大。',
      '投資人與客戶要求提供自動化比例數據，相關類股與新創估值受檢視。爆料真實性尚待查證。技術盡職調查應實際測試產品，並核對人事與外包費用。正在洽談的下一輪募資據傳已暫時喊停。'
    ],
    'xa_gos_029': [
      '三名企業家搭乘星門航太載具完成三天軌道飛行並全程直播，累積觀看超過千萬人次。公司表示返航後收到大量私人與研究任務詢問。乘員在軌道上進行多項微重力實驗並與學生連線。',
      '太空產業能見度提高，相關新創募資受惠。票價仍僅極少數人負擔得起，營收主力依舊是衛星發射與政府合約。任何一次飛行事故都可能使市場情緒急轉。監理單位正研議商業載人飛行的安全標準。'
    ],
    'xa_gos_030': [
      '一位知名藝人提告，指肖像與聲音遭人工智慧合成後用於投資廣告，多名粉絲受騙。被告除廣告主外，還包括刊登的社群平台。原告要求平台公開廣告主身分並永久下架相關素材。',
      '平台審核責任成為訴訟焦點，身分與內容驗證服務受注意。判決結果可能影響整個廣告產業的作業流程。民眾看到名人推薦投資，應先向本人官方管道查證。演藝公會表示將推動肖像與聲音授權的專法。'
    ],
    'xa_gos_031': [
      '一家遊戲新創在辦公室收容七隻流浪貓，員工稱有助紓壓與招募。房東以違反租約及鄰戶投訴異味為由要求限期改善，否則解約。創辦人表示貓咪晚上由同仁輪流照顧，從未發生事故。',
      '公司表示將安排認養並加強清潔。事件本身影響有限，但反映小公司常忽略租約條款。辦公室搬遷會打亂開發時程，簽約時應確認使用限制。部分求職者反而因此主動投遞履歷。'
    ],
    'xa_gos_032': [
      '投資圈近來流行以高爾夫球聚交流，多個球場平日時段一位難求。幾位投資人表示不少案源與共同投資邀約都在球場上談成，也有人批評圈子封閉。也有人改以讀書會與小型晚餐聚會取代球敘。',
      '人脈活動熱絡反映資金仍願意尋找標的。新進投資人可透過公開社群與展會建立關係，不必依賴高成本的社交場合。共同投資仍應各自完成盡職調查。高額入場費可能讓年輕投資人更難打進圈子。'
    ],
    'xa_gos_033': [
      '一場公開募資簡報會上，創辦人被問及營收成長停滯時情緒失控，指責提問者不懂產業。在場者拍下的片段在社群流傳，公司事後道歉。創辦人稱當時連續熬夜準備，承認態度有失妥當。',
      '數名原本有意參與的投資人表示暫緩。創辦人面對質疑的方式，往往預示日後與董事會的相處模式。公司稱產品進展如常，將另行提供完整數據。公司董事建議日後簡報改由兩人共同應答。'
    ],
    'xa_gos_034': [
      '速達創辦人發表退休公開信，回顧草創時期在倉庫打地鋪的日子，也反省過度擴張造成的裁員。董事會表示接班人將在半年內公布。信中提到最後悔的是當年沒能保住第一批倉儲夥伴。',
      '領導交替期間策略方向受市場檢視，供應商關注抽成政策是否調整。創辦人仍保有相當持股與表決權，實質影響力未必隨退休消失。後續觀察新執行長人選。接班熱門人選包括現任營運長與一位外部人士。'
    ],
    'xa_gos_035': [
      '「島民爆料」刊出照片，顯示一家雲端服務商與一家資安公司的高層一週內三度出入同一家商務飯店。兩公司均以不評論市場傳聞回應。知情人士稱飯店近期也舉辦多場產業研討活動。',
      '資安公司股價與同類新創估值受想像空間帶動。照片僅能證明人出現在飯店，併購是否洽談並無證據。憑傳聞追價風險很高，應等待正式公告。監理單位提醒內線交易的認定包含傳聞階段。'
    ]
  });

  G.NEWS_VARIANTS = G.NEWS_VARIANTS || {};
  Object.assign(G.NEWS_VARIANTS, {
    'fin_rate_cut_1': [
      { title: '聯儲會調降利率一碼',
        body: '鮑思遠指企業投資放緩，有必要預先減輕借款負擔。債券與股票買盤同步回籠。聲明也提到將密切留意物價走勢。',
        detail: [
          '聯儲會決議降息一碼。鮑思遠在記者會上指出，企業資本支出連續數月放緩，中小企業反映借款成本偏高，委員會認為適度調整有助避免景氣進一步降溫。委員會同時下修今年經濟成長預估，但維持失業率預測不變。',
          '浮動利率貸款戶的月付金隨之減輕，成長型公司的估值壓力緩解。部分委員據稱主張按兵不動，顯示內部看法並不一致。下次會議前的就業與訂單數據，將影響是否繼續調整。企業財務主管多表示會趁成本下降時重新安排借款期限。'
        ] },
      { title: '聯儲會降息一碼，稱就業市場需支撐',
        body: '招募放緩跡象浮現，委員會以九比三通過調降。資金成本下修帶動市場回穩。反對者主張應再多觀察一季數據。',
        detail: [
          '聯儲會以九比三表決通過降息一碼。聲明指出職缺數與自願離職率同步下降，勞動市場降溫速度超過先前預期，反對的三名委員則認為物價風險尚未完全消除。部分市場人士原本期待更大幅度，對結果略感保守。',
          '股市與房市獲得支撐，創投與銀行的放款意願改善。鮑思遠強調此舉並非一系列行動的承諾。投資人可觀察募資案的條件與速度是否隨資金面寬鬆而好轉。銀行存款利率預料在數週內跟著下修，儲蓄族需重新配置。'
        ] },
      { title: '聯儲會決議降息一碼，貸款族鬆口氣',
        body: '物價漲勢趨緩讓政策有調整空間，多家銀行隨即公告調降放款利率。房仲表示詢問電話在當天明顯增加。',
        detail: [
          '聯儲會宣布降息一碼，鮑思遠表示近期物價漲勢趨緩，使委員會有空間降低政策的限制程度。消息公布數小時內，多家銀行公告同步調降房貸與企業放款利率。聲明中刪去了先前「通膨偏高」的用語，引起市場注意。',
          '家庭利息支出減少，購屋與消費意願回升；存款族利息收入則縮水，部分資金可能轉往股市與高股息商品。分析師提醒，若物價再度升溫，寬鬆步調隨時可能暫停。已經簽約但尚未撥款的購屋人，可向銀行詢問適用條件。'
        ] }
    ],
    'fin_rate_hike_1': [
      { title: '聯儲會調高利率一碼',
        body: '服務價格黏著不下，鮑思遠稱不能過早鬆懈。企業借款成本再度墊高。聲明暗示政策仍有調整空間。',
        detail: [
          '聯儲會決議升息一碼。鮑思遠指出房租、醫療與保險等服務價格居高不下，過早停手恐讓通膨預期失控，委員會寧可多走一步。市場事前定價已大致反映。點陣圖顯示多數委員認為利率需要在高檔停留一段時間。',
          '企業舉債與家庭房貸負擔加重，股市回檔、看屋人潮減少。現金消耗快的新創面臨更高的資金成本。後續應留意核心物價是否回落，以及銀行放款標準有無收緊。出口商另須留意匯率走勢，避免匯兌與利息雙重壓力。'
        ] },
      { title: '聯儲會升息一碼，理由是需求過熱',
        body: '零售與徵才數據超出預期，委員會一致通過調升。市場資金轉趨保守。聲明未對下次會議作任何承諾。',
        detail: [
          '聯儲會全票通過升息一碼。聲明提到消費支出與徵才需求仍明顯強於供給，若不加以降溫，薪資與物價可能相互推升。鮑思遠未排除後續再度行動。鮑思遠表示若過熱情況緩解，委員會將隨時重新評估。',
          '定存吸引力提高，部分資金撤出風險資產，股市與房市承壓。仰賴低成本融資的公司需重新估算利息支出。下一次決議前公布的物價與薪資數據，是市場關注重點。汽車與家電分期的成本同步提高，耐久財銷售可能放緩。'
        ] },
      { title: '聯儲會決議升息一碼，銀行跟進調價',
        body: '能源與食品價格帶動通膨預期升高，房貸族月付金再增加。部分建案已出現客戶退訂情形。',
        detail: [
          '聯儲會宣布升息一碼，以回應能源與食品價格上漲帶動的通膨預期。鮑思遠表示，維持物價穩定是長期就業的前提，短期的降溫代價無法完全避免。委員會強調升息並非針對供給面衝擊，而是防止預期擴散。',
          '多家銀行隔日即調高放款利率，浮動利率房貸戶月付金增加，建案成交放緩。高負債企業利息壓力上升。分析師建議投資人檢視持股公司的債務到期時間與現金水位。中小企業公會呼籲銀行提供展延，以免周轉出現斷點。'
        ] }
    ],
    'fin_housing_rush': [
      { title: '預售屋開賣秒殺，看屋人潮重現',
        body: '建商分批放量、每批調高開價，代銷中心假日排隊。房價與營建業景氣同步走升。銀行房貸部門加班趕辦對保。',
        detail: [
          '多個預售建案採分批銷售，每一批開價都高於前一批，仍在開賣當天完銷。代銷公司表示假日看屋組數是去年同期兩倍以上，部分買方未看格局圖就下訂。部分熱門建案甚至出現代客排隊與轉讓預約號碼的情形。',
          '建材、裝修與房貸業務跟著熱絡，房貸媒合平台案件量增加。主管機關關注紅單轉售與投機炒作。自住者簽約前應確認貸款成數，避免交屋時自備款不足。建築師與室內設計業者的接案排程也已排到半年以後。'
        ] },
      { title: '中古屋成交量創三年新高',
        body: '低利率加上換屋需求釋放，屋主惜售、議價空間縮小。房市回溫帶動周邊消費。房仲門市的委託件數供不應求。',
        detail: [
          '房仲業統計顯示，中古屋交易量創三年來新高。換屋族在低利環境下集中出手，不少屋主臨時調高售價或收回委託，平均議價空間明顯縮小。成交單價在蛋白區漲幅最大，顯示需求正向外圍移動。',
          '交易熱絡挹注經紀、搬遷與家具業營收，銀行房貸餘額增加。成交價上揚也讓首購族進場門檻提高。分析師提醒量價齊揚後常伴隨政策管制，應留意央行與財政部的動向。經濟單位認為裝修與家電消費將在交屋後接續成長。'
        ] },
      { title: '科學園區周邊建案帶頭漲，房市熱度擴散',
        body: '外圍鄉鎮地價同步調升，土地標售溢價創紀錄。建商加速推案。地方政府的土地稅收同步增加。',
        detail: [
          '房市熱度從科學園區周邊向外擴散，原本交易清淡的鄉鎮也出現搶購，近期公有土地標售的溢價幅度刷新紀錄。多家建商宣布把推案時程提前。有地主臨時取消原本談妥的出售協議，改為自行合建。',
          '土地與營建投資增加，帶動整體景氣，金融科技的貸款試算與媒合服務使用量上升。若就業與薪資未能跟上，高房價可能壓抑其他消費。後續觀察新建案餘屋與撤單比例。缺工使工期拉長，交屋延宕的爭議可能在兩三年後浮現。'
        ] }
    ],
    'fin_mortgage_pain': [
      { title: '房貸負擔壓垮買氣，建案紛紛延推',
        body: '代銷中心門可羅雀，部分建商取消廣告預算。成交量腰斬、開價鬆動。建商資金調度壓力明顯升高。',
        detail: [
          '利息負擔居高不下，多個原定本季公開的建案宣布延後推出。代銷人員表示假日來客寥寥無幾，部分建商暫停廣告投放，並以贈送裝潢、車位折抵等方式變相降價。部分土地開發案暫停招標，相關設計與顧問合約也延後。',
          '營建、建材與仲介業收入下滑，拖累整體景氣。已購預售屋者面臨貸款成數縮水、自備款增加的壓力。分析師認為價格通常落後成交量反應，修正可能持續數季。銀行公會表示將協助有困難的自住戶調整還款方式。'
        ] },
      { title: '法拍案件增加，房貸族喊吃不消',
        body: '月付金占所得比重創高，銀行協商展延件數翻倍。房價面臨下修。拍賣場上出價人數卻明顯減少。',
        detail: [
          '法院公告的不動產拍賣件數較前一年明顯增加，銀行受理的房貸協商與展延申請翻倍。受訪屋主表示利率調升後，月付金已超過家庭收入的一半。法拍標的中不乏屋齡五年內的新成屋，引起市場注意。',
          '賣壓增加使周邊行情下修，家庭縮減其他開支，經濟表現受拖累。銀行提高呆帳準備，授信轉趨保守。自有房貸者應預先試算利率再升時的承受能力，並保留數個月預備金。社福團體提醒家庭財務危機可能伴隨照顧與就學問題。'
        ] },
      { title: '首購族退場，房市成交量跌至低檔',
        body: '貸款條件趨嚴加上利息攀升，年輕人轉為續租。賣方開始讓價。房仲分店陸續縮編人力因應。',
        detail: [
          '房仲業者指出，首購族看屋比例大幅下降，許多人試算利息後決定續租。成交週期拉長，部分急需資金的屋主讓價逾一成才售出。看屋客出價普遍低於開價兩成，雙方認知落差擴大。',
          '建商完工交屋的資金回收放緩，下游包商請款延遲。房價下修壓力與消費降溫同時出現。租屋需求增加可能推升租金。後續觀察政府是否推出首購優惠或放寬成數。裝潢、家具與搬家業者也反映訂單較去年明顯縮水。'
        ] }
    ],
    'fin_jobs_strong': [
      { title: '失業率創多年新低，企業搶人',
        body: '新增就業遠超市場估計，多家公司祭出簽約獎金。景氣前景看好。企業招募預算普遍上修。',
        detail: [
          '統計單位公布當月新增就業人數遠超市場估計，失業率降至多年新低。製造、資訊與服務業同時擴編，不少企業以簽約獎金與遠距選項爭取人才。多家科技公司同時開出上百個職缺，面試流程縮短至一週。',
          '薪資成長支撐消費，電商與零售受惠，股市走揚。新創招募工程師的競爭更激烈，薪資預算需上修。分析師提醒就業過熱可能讓聯儲會偏向緊縮，後續應觀察時薪增幅。勞動部門指出長期失業人數同步下降，是健康的訊號。'
        ] },
      { title: '勞動市場熱度超預期，職缺對求職人數達一點八',
        body: '勞動參與率回升，仍無法滿足企業需求。市場上修成長預測。人力仲介業績同步創下新高。',
        detail: [
          '最新調查顯示每位求職者平均可選擇一點八個職缺，勞動參與率回升至近年高點，仍難以滿足企業需求。多家研究機構隨即上修全年經濟成長預測。許多原本退出職場的中高齡者也重新投入工作。',
          '家庭所得穩定使耐久財與線上消費增溫，企業獲利預期改善。人力成本上升對毛利偏低的行業是壓力。投資人可留意被投公司的離職率，避免關鍵人員在市場熱絡時流失。薪資上升是否轉嫁到服務價格，是下一波物價的觀察點。'
        ] },
      { title: '就業報告亮眼，應屆畢業生錄取率提高',
        body: '科技與服務業擴大招募，薪資中位數上調。股市以上漲回應。校園徵才博覽會攤位一位難求。',
        detail: [
          '人力銀行與官方數據同步顯示就業市場轉強，應屆畢業生在畢業前即取得工作的比例明顯提高，起薪中位數上調。科技與服務業是主要招募來源。部分熱門科系學生手上同時握有三份以上的錄取通知。',
          '年輕族群消費力增加，有利電商與娛樂支出，市場對景氣信心回升。企業擴編若快於營收成長，日後可能面臨人事成本壓力。下一季的企業財報與裁員公告值得留意。勞動市場熱絡也讓在職者轉職意願升高，留才成本增加。'
        ] }
    ],
    'pol_reg_sunset': [
      { title: '百餘項陳年行政命令屆期廢止',
        body: '紙本蓋章與臨櫃申報等要求取消，企業行政流程可大幅簡化。企業法務部門正逐條清查影響。',
        detail: [
          '日落條款生效，百餘項多年未檢討的行政命令屆期廢止，包括特定文件須加蓋公司大小章、部分申報僅能臨櫃辦理等規定。主管機關表示不再另行展延。部分公文格式與憑證保存年限也一併放寬，降低倉儲成本。',
          '企業節省文書與往返成本，監管壓力下降，市場反應正面。部分公會提醒仍有配套子法未同步修正，實務上可能出現適用空窗。公司應請法務盤點哪些內部流程可以停用。電子簽章與文件管理服務業者預期詢問量將增加。'
        ] },
      { title: '舊制許可規定失效，多個行業鬆綁',
        body: '網路業者不必再登記實體營業櫃台，合規成本下降。公會表示這是多年陳情的成果。',
        detail: [
          '多項制定於網路普及前的許可規定今日失效，例如線上服務業者須設置實體營業櫃台、交易紀錄須以紙本保存十年等。業界多年陳情終於落實。受影響業者過去常因不合時宜的條文而遭裁罰。',
          '新創進入受管制行業的門檻降低，行政支出減少，股市小幅走高。消費者團體要求保留爭議處理管道。分析師認為實質效益因行業而異，仍須觀察主管機關是否另發函釋。原本專做代辦申報的顧問公司，業務量可能減少。'
        ] },
      { title: '法規大掃除完成，過時條文一次退場',
        body: '立法院未續審展延案，數十項管制自然失效。企業負擔減輕。部分學者提醒仍需盤點漏洞。',
        detail: [
          '立法院本會期未排審展延案，數十項附有期限的管制措施自然失效，其中有不少針對早已消失的技術與商品。行政部門表示尊重，將另行盤點必要項目。失效清單涵蓋傳真回報、實體公告欄張貼等多項要求。',
          '合規項目減少，企業可把人力移回產品與業務。股市將此視為友善訊號。若日後出現爭議事件，主管機關可能重新訂定規範，業者不宜完全撤除原有的內控與紀錄保存。行政部門承諾建立定期檢討機制，避免再度累積。'
        ] }
    ],
    'fin_powell_dove': [
      { title: '鮑思遠：政策已足夠緊，需留意就業',
        body: '聽證會上首度提及過度緊縮風險，市場解讀為轉向訊號。在場議員對此反應兩極。',
        detail: [
          '鮑思遠出席國會聽證時表示，目前政策水準已對需求形成明顯限制，委員會需同時留意就業轉弱的風險。這是他近期首次把過度緊縮與通膨風險並列。他並提到信用卡逾期率上升，是需要正視的警訊。',
          '公債殖利率下滑，股市走揚，募資市場情緒回溫。鮑思遠未給出降息時間表，部分委員的公開發言仍偏謹慎。投資人可在下次決議前觀察官方措辭是否一致。期貨市場對年內降息的押注比率隨即明顯升高。'
        ] },
      { title: '鮑思遠年會演說淡化通膨疑慮',
        body: '稱近期物價數字令人鼓舞，資金提前布局寬鬆預期。與會學者認為措辭變化相當明顯。',
        detail: [
          '在年度經濟研討會上，鮑思遠表示近幾個月的物價數字令人鼓舞，通膨預期保持穩定，政策調整的時機將取決於資料。全文未再使用先前的強硬措辭。演說中也肯定供應鏈修復對物價回落的貢獻。',
          '市場提前反映寬鬆預期，成長型股票與風險資產受買盤青睞。若下一份通膨數據反彈，預期可能迅速逆轉。新創公司可把握氣氛較佳的時段推進募資，但不宜假設利率很快下降。外資買超金融與科技股，匯市同步出現升值壓力。'
        ] },
      { title: '鮑思遠受訪稱「不急於收緊」',
        body: '專訪中強調金融穩定同樣重要，股市午盤翻紅。訪談內容隔日成為市場焦點。',
        detail: [
          '鮑思遠接受《聯邦財經日報》專訪時表示，聯儲會不急於進一步收緊，也會留意金融體系的脆弱環節。專訪刊出後股市午盤翻紅，銀行股領漲。他同時重申通膨目標不變，避免外界過度解讀。',
          '流動性預期改善，仰賴外部資金的公司估值壓力減輕。分析師指出受訪發言不代表委員會決議，市場反應可能過度。後續以會議紀要與利率聲明內容為準。部分分析師認為這是刻意釋出的安撫訊號。'
        ] }
    ],
    'fin_cpi_cool': [
      { title: '物價年增率降至兩年低點',
        body: '能源與二手車價格回落帶動指數下修，市場期待政策鬆手。聯儲會官員稱結果令人鼓舞。',
        detail: [
          '最新物價指數年增率降至兩年來低點，能源、家電與二手車價格回落貢獻最大，食品漲幅亦收斂。房租仍是主要支撐項目，但增速已放緩。扣除波動較大的食品與能源後，數字同樣呈現下降趨勢。',
          '實質薪資回升，家庭消費意願改善，電商訂單增加。股市與債市同步走高，市場預期聯儲會下一步可能轉向寬鬆。分析師提醒單月波動大，仍應看三個月趨勢。企業若原本預期成本持續上漲，可重新議定採購價格。'
        ] },
      { title: '通膨低於預期，股債齊漲',
        body: '生產端價格先行走弱，零售業者擴大降價促銷。分析師紛紛下修全年通膨預估。',
        detail: [
          '本月通膨數據低於市場預期，生產者價格指數先前已連續走弱，通路庫存偏高使零售業者擴大折扣。服務類價格漲幅也出現近年首見的明顯收斂。部分品項甚至出現年減，顯示供需失衡已大致修正。',
          '資金面壓力減輕，股債同步上漲。消費者購買力回升有利網購與非必需品銷售。企業降價換量可能壓縮毛利，後續應觀察財報。投資人亦可留意募資估值是否回升。高成長但尚未獲利的公司，融資條件可能率先好轉。'
        ] },
      { title: '核心通膨放緩，實質薪資轉正',
        body: '薪資增幅首次超過物價，消費信心隨之回穩。民間調查的通膨預期同步下降。',
        detail: [
          '統計顯示核心通膨持續放緩，平均薪資增幅超過物價上漲幅度，實質薪資轉為正成長。供應鏈運費與倉儲成本下降，是商品價格鬆動的重要原因。製造端庫存回到正常水位，業者調價頻率明顯降低。',
          '家庭支出能力改善，電商與服務消費回溫，市場對利率下調的期待升高。聯儲會官員仍表示需要更多證據。後續關注油價與天候，任何供給衝擊都可能讓漲勢再起。勞資雙方的調薪談判預料也會趨於緩和。'
        ] }
    ],
    'fin_cpi_hot': [
      { title: '物價年增率意外走高，市場措手不及',
        body: '房租、外食與車險漲幅擴大，緊縮預期急升。多家投行當天即修改利率預測。',
        detail: [
          '本月物價年增率高於所有受訪機構的預估上緣，房租、外食與汽車保險漲幅擴大，先前回落的趨勢中斷。市場隨即修正對聯儲會降息的押注。扣除能源後的核心指數同樣偏高，顯示壓力並非單一因素。',
          '公債殖利率跳升、股市下挫，家庭實質所得縮水，網購等非必要支出首先受影響。食品業者有調價空間但銷量承壓。企業應重新檢視採購合約與售價調整條款。預期心理一旦形成，物價回落所需時間可能更長。'
        ] },
      { title: '運費與能源推升通膨超標',
        body: '油價與航運費用傳導至終端售價，民生用品全面調漲。民生團體要求政府凍漲公用費率。',
        detail: [
          '國際油價與航運費用上漲逐步傳導到終端，通膨數據明顯超出預期，超市多數民生用品調價。薪資成長追不上物價，民間團體要求政府介入。燃料附加費調升後，宅配與外送業者也跟著漲價。',
          '聯儲會維持緊縮的可能性提高，資金成本預期上升，股市回檔。電商因物流成本與消費縮手雙重受壓，食品生產端相對有議價力。後續觀察運價是否回落。庫存水位低的零售商，受進貨成本上漲的衝擊最直接。'
        ] },
      { title: '通膨黏著不退，核心指數再創波段高',
        body: '薪資與服務價格相互推升，市場擔憂緊縮期拉長。聯儲會委員公開表達高度關切。',
        detail: [
          '核心物價指數再創波段高點，人力密集的醫療、教育與餐旅服務漲幅明顯。經濟學者指出薪資與售價出現互相推升跡象，短期難以靠供給改善解決。房屋保險與管理費的漲幅同樣引起民眾抱怨。',
          '市場預期高利率維持更久，流動性收緊、股市走弱。可支配所得減少使消費者改買平價商品，電商客單價下滑。投資人宜提高對被投公司毛利率與定價能力的檢視標準。企業可能以縮小包裝或減少服務內容的方式消化成本。'
        ] }
    ],
    'fin_jobs_weak': [
      { title: '前季新增就業大幅調降',
        body: '年度基準修正發現職缺高估，經濟動能遠低於先前認知。過去的樂觀解讀因此全盤改寫。',
        detail: [
          '統計單位進行基準修正後，先前數季的新增就業遭大幅調降，原本看似穩健的勞動市場實際幾乎停滯。官員解釋新設企業數的估算模型出現偏差。下修幅度為十多年來最大，部分產業實際上已在減員。',
          '市場重新評估景氣，股市下跌，消費類股首當其衝。聯儲會決策依據受到質疑，降息討論升溫。企業宜下修營收預估，並檢視招募計畫是否需要延後。外界也要求統計單位檢討調查方法與回覆率偏低問題。'
        ] },
      { title: '裁員公告激增，招募凍結擴散',
        body: '多家大型企業宣布精簡人力，失業金請領人數連週上升。求職網站的職缺數量同步下滑。',
        detail: [
          '一週內多家大型企業宣布裁員或凍結招募，失業救濟初次請領人數連續數週上升。受影響職務以行政、行銷與中階管理為主。部分公司以視訊會議通知資遣，引發勞資爭議。',
          '家庭對工作前景轉趨悲觀，非必要消費縮減，電商訂單放緩，股市承壓。人才供給增加使新創招募較容易，但客戶預算也在緊縮。投資人宜提醒被投公司保留現金。失業保險基金支出增加，政府可能研議延長給付。'
        ] },
      { title: '就業報告遠遜預期，失業率跳升',
        body: '單月新增職缺不及估值三成，景氣放緩憂慮升高。公債殖利率在公布後急速下滑。',
        detail: [
          '最新就業報告顯示新增職缺不到市場估值的三成，失業率明顯跳升，平均工時同步縮短。製造業與零售業是減少最多的部門。勞動參與率同時下降，顯示部分人已放棄找工作。',
          '股市走低，公債買盤湧入，市場押注聯儲會轉向。消費支出下修將影響電商與服務業營收。分析師認為單月數字可能受天候等因素干擾，需再觀察兩個月確認趨勢。若下月數字再度疲弱，市場對衰退的討論勢必升高。'
        ] }
    ],
    'gos_cofounder_war': [
      { title: '新創兩名創辦人互相解除對方職務',
        body: '雙方各召開董事會、各自宣稱合法，員工不知該向誰回報。公司官網一度出現兩份公告。',
        detail: [
          '一家成長中的新創出現雙頭馬車，兩名共同創辦人分別召開董事會決議解除對方職務，公司帳戶印鑑與系統管理權限各執一方。員工收到內容相反的兩封通知。據了解衝突起因是對是否接受併購邀約的看法完全相反。',
          '客戶暫緩續約，原定募資中止，市場對早期公司治理的疑慮升高。分析師指出股權各半且缺乏僵局條款是常見病根。後續觀察法院假處分裁定與主要股東表態。既有股東正嘗試召開臨時股東會改選董事以打破僵局。'
        ] },
      { title: '共同創辦人控告夥伴私設公司搬走業務',
        body: '訴狀附上轉單紀錄與通訊截圖，被告否認掏空。案件已由民事法院受理審查。',
        detail: [
          '一家新創的共同創辦人提起訴訟，指另一名創辦人私下設立公司，把客戶訂單與技術人員轉移過去。訴狀附有轉單紀錄，被告則稱對方長期缺席營運。原告同時聲請假扣押，要求凍結新公司的銀行帳戶。',
          '公司估值與募資前景受重創，投資人考慮追究忠實義務。事件使天使投資圈更重視競業限制與智慧財產歸屬條款。後續觀察證據保全結果及核心工程團隊去向。受影響客戶多採觀望態度，部分轉向同業詢價。'
        ] },
      { title: '創辦人股權之爭鬧上法院',
        body: '一方主張口頭約定持股五成，另一方只認登記比例。圈內人稱類似糾紛時有所聞。',
        detail: [
          '一家知名度上升的新創爆發股權爭議，早期加入的創辦人主張雙方曾口頭約定各持五成，登記上卻僅有兩成。對方稱其投入時間不足，雙方在社群互相指控。主張口頭約定的一方提出通訊軟體對話作為佐證。',
          '訴訟使下一輪募資的盡職調查卡關，市場資金轉趨保守。股權分配未簽書面、未設歸屬期，是此類爭端的根源。投資人出資前應要求完整股東名冊與創辦人協議。法律界建議創業初期就簽署股東協議並定期更新。'
        ] }
    ],
    'fin_ipo_window_open': [
      { title: '掛牌首日大漲，承銷商排程爆滿',
        body: '近期新股平均首日漲幅逾三成，觀望公司紛紛送件。出場管道重新打開。券商營業廳再度湧現抽籤人潮。',
        detail: [
          '連續數檔新股掛牌首日大漲，帶動原本擱置上市計畫的公司重新送件。承銷商表示下半年時程已排滿，部分案件的認購倍數超過百倍。部分公司甚至調高原訂的承銷價區間，投資人仍踴躍認購。',
          '早期投資人可望透過上市回收資金，再投入新案件，市場流動性與股市受支撐。金融科技與券商相關業務成長。追價申購的散戶須留意閉鎖期屆滿後的賣壓。晚期私募輪的估值隨之上修，早期持股帳面價值提高。'
        ] },
      { title: '交易所放寬上市條件，新創排隊掛牌',
        body: '創新板允許尚未獲利公司申請，券商輔導案件倍增。交易所表示首批名單下季公布。',
        detail: [
          '交易所修訂創新板規定，研發型公司即使尚未獲利，只要市值與營收成長達標即可申請。新制公布後券商受理的輔導案件倍增。新制另允許特別股架構，讓創辦團隊保有較高表決權。',
          '創投出場選擇變多，資金回收周期縮短，有利新一波募資。監理單位同時提高資訊揭露要求。未獲利公司股價波動大，投資人應閱讀公開說明書中的資金用途與虧損原因。會計師與律師事務所的上市輔導業務量同步成長。'
        ] },
      { title: '大型基金回頭認購新股，承銷市場轉熱',
        body: '法人搶配額帶動定價上移，延宕多時的案件重啟。市場形容冰封已久的窗口打開。',
        detail: [
          '退休基金與保險公司重新參與新股認購，詢價圈購超額情況普遍，多檔案件把承銷價定在區間上緣。停滯一年以上的幾件大型上市案宣布重啟。承銷團透露詢價階段的訂單多來自長期持有型機構。',
          '出場環境改善使晚期募資估值回升，股市與流動性走揚。分析師指出窗口往往來得快、去得也快，有意上市的公司應備妥財報與內控文件，避免錯過時機。若首批大型案掛牌表現不佳，後續公司可能再度延期。'
        ] }
    ],
    'gos_founder_yacht': [
      { title: '新創募資後租私人包機出遊遭質疑',
        body: '公司解釋為客戶拓展行程，乘客名單卻多為親友。投資人代表已要求召開臨時會。',
        detail: [
          '一家剛完成募資的新創被爆料租用私人包機前往度假島嶼。公司聲明是拜訪潛在客戶的商務行程，流出的乘客名單與照片卻顯示同行多為創辦人親友。飛航紀錄網站的公開資料也顯示目的地以觀光聞名。',
          '投資人對募得資金的流向提高警覺，市場撥款速度放慢。董事會若未訂定支出核准權限，事後追究相當困難。後續觀察是否委請會計師查帳，以及款項是否歸還公司。部分股東考慮在下一輪協議中加入支出上限與審計條款。'
        ] },
      { title: '募款到手即換超跑，創辦人受矚目',
        body: '財報顯示公司名下新增高價車輛，稱為業務接待用途。公司帳務細節目前尚未公開。',
        detail: [
          '爆料指一名創辦人在募資款入帳一個月後，以公司名義購置兩輛高價跑車。公司回應是接待重要客戶所需，但多名員工表示車輛主要停在創辦人住處。另有知情人士指出公司研發人員的薪資曾兩度遲發。',
          '事件引發資金用途疑慮，市場對早期案件的條件轉趨嚴格。此類支出可能構成公私不分。投資協議宜要求月報與重大資產購置事先同意，股東已要求召開會議說明。若被認定挪用公款，創辦人恐面臨民事與刑事責任。'
        ] },
      { title: '新創豪華辦公室裝潢費占募資三成',
        body: '訪客公開照片引爆討論，創辦人稱形象有助招募。部分員工私下對支出表示不滿。',
        detail: [
          '一家僅二十人的新創搬進頂級商辦，內設酒吧與按摩室。知情人士指出裝潢與押金支出約占最近一輪募資的三成，創辦人強調良好環境有助吸引人才。照片顯示辦公室一角還設有高價音響與收藏酒櫃。',
          '現金跑道明顯縮短，投資人開始追問營運預算，整體募資氣氛受影響。固定成本一旦墊高便難以縮減。後續觀察營收是否跟上，以及公司何時需要再度募資。同業指出募資後的前半年最容易出現支出失控。'
        ] }
    ],
    'fin_powell_hawk': [
      { title: '鮑思遠：通膨戰役尚未結束',
        body: '研討會演說直言經濟須承受一段低成長，降息預期急速降溫。與會者形容語氣相當堅定。',
        detail: [
          '鮑思遠在年度研討會上直言，要讓物價回到目標，經濟可能須經歷一段低於趨勢的成長，過早放鬆只會讓代價更高。演說僅十分鐘，措辭少見地直接。他並警告若通膨預期脫鉤，日後的代價將遠高於現在。',
          '市場大幅下修降息次數預期，股市走低，金融科技等利率敏感類股領跌。新創募資條件可能再度收緊。建議持股公司把現金跑道規畫拉長至十八個月以上。期貨市場預期利率高點上移，長天期債券價格下挫。'
        ] },
      { title: '聯儲會紀要顯示多數委員傾向更緊',
        body: '鮑思遠於會後座談加碼表態，稱必要時不排除行動。紀要公布後公債殖利率急升。',
        detail: [
          '公布的會議紀要顯示多數委員認為通膨風險偏向上行。鮑思遠隨後在座談中表示，若數據顯示需求未降溫，委員會不排除進一步行動。部分委員甚至認為現行水準可能尚未達到足夠限制性。',
          '債券殖利率上升，股市回跌，資金撤出高風險部位。銀行與支付新創的資金成本預期提高。分析師認為官方有意用言詞壓抑市場過度樂觀，實際行動仍看數據。匯市出現美元買盤，新興市場資產同步承受壓力。'
        ] },
      { title: '鮑思遠國會作證拒絕給出降息時程',
        body: '強調寧可多等，議員批評忽視就業。股市收黑。聽證會氣氛一度相當緊張。',
        detail: [
          '鮑思遠在國會聽證時拒絕暗示任何降息時程，表示過去過早寬鬆導致通膨復燃的教訓仍在。多名議員批評聯儲會低估就業風險，他未改變說法。他表示委員會的職責是依據數據決策，不受政治時程影響。',
          '寬鬆期待落空，股市收黑，市場流動性預期下修。依賴借款擴張的公司壓力加重。後續觀察下一次物價數據，若高於預期，緊縮立場恐更鞏固。白廳發言人事後表達不同看法，獨立性議題再受關注。'
        ] }
    ],
    'fin_liquidity_drain': [
      { title: '大學校務基金暫停新增創投承諾',
        body: '帳面估值多年未兌現，出資方要求先看到現金分配。多家創投坦言募資難度大增。',
        detail: [
          '多所大學校務基金與家族辦公室表示，本年度不再承諾新的創投基金。理由是過去投資的帳面估值高，實際分配回來的現金卻極少，資產配置中私募比重已超標。部分基金會另要求普通合夥人提供更頻繁的現金流預估。',
          '新基金募集困難，既有基金放慢出手，早期公司後續輪次首當其衝，股市情緒同受影響。天使投資人可能被要求加碼過橋。宜先評估各公司是否值得續投。新手基金經理人受衝擊最大，有人已暫停募集計畫。'
        ] },
      { title: '保險業者收緊私募出資上限',
        body: '監理資本要求提高，數家大型出資人延後撥款。壽險公會表示將向主管機關反映。',
        detail: [
          '主管機關提高保險業投資私募基金的資本計提要求，數家大型壽險公司隨即宣布暫緩新增出資，部分已承諾款項也協商延後撥付。承諾金額較原訂計畫減少約四成，影響多檔募集中的基金。',
          '創投可用資金明顯減少，募資談判時間拉長，估值下修，股市跟著走弱。過去仰賴機構資金的基金壓力最大。新創宜提早半年啟動募資，並準備縮減支出的備案。沒有其他大型出資人的基金，可能被迫縮小目標規模。'
        ] },
      { title: '有限合夥人二手市場折價拋售部位',
        body: '急需現金的出資人打七折出脫，新基金募資乏人問津。市場形容這是罕見的拋售潮。',
        detail: [
          '次級市場資料顯示，多家機構出資人以帳面價值七折以下出售創投基金部位以換取現金。普通合夥人反映新一期基金的募集進度遠落後目標。部分出資人連兩年內剛投入的部位也一併出售。',
          '資金供給緊縮使投資節奏放慢，部分基金要求被投公司裁減支出，市場流動性與股市同步承壓。折價行情也提供逆勢投資者機會，但需有長期持有的準備。基金條款中的資本催繳違約風險，再度受到檢視。'
        ] }
    ],
    'fin_dollar_slump': [
      { title: '美元指數跌至一年低點',
        body: '市場預期政策分歧收斂，熱錢流向新興市場與股市。外匯交易量明顯放大。',
        detail: [
          '美元指數跌至一年低點，主因是市場認為其他主要經濟體利率下降速度較慢，利差優勢縮小。資金轉向新興市場股票、商品與成長型資產。部分分析師認為鷹聯邦貿易政策的不確定性也是原因之一。',
          '整體流動性寬鬆，股市上漲，以美元計價借款的企業還款壓力減輕。本地貨幣升值使出口報價競爭力下降。企業可檢視外匯避險比例，避免匯損吃掉營業利益。持有美元資產的壽險與出口業者，須認列匯兌損失。'
        ] },
      { title: '各國央行分散外匯儲備，美元走軟',
        body: '美元資產占比下降，資金轉往股市與黃金。黃金與其他避險資產同步走高。',
        detail: [
          '多國央行公布的儲備資料顯示美元占比持續下降，市場賣壓使美元走弱。部分資金轉入本地股市與其他幣別資產，券商回報外資買超擴大。部分能源貿易開始改以非美元計價，象徵意義大於實質。',
          '風險資產獲得資金挹注，經濟活動受益於較寬鬆的金融環境。進口能源與原料價格的變化，取決於各國匯率表現。分析師認為趨勢轉變緩慢，短期波動仍可能劇烈。跨境募資的新創應留意簽約幣別與撥款時的匯率落差。'
        ] },
      { title: '鷹聯邦赤字擴大，美元承壓',
        body: '投資人調整部位，海外資產吸金，市場資金面改善。財政部稱強勢貨幣政策立場未變。',
        detail: [
          '鷹聯邦公布的預算赤字高於預期，外匯市場出現美元賣壓。機構投資人增加非美元部位，亞洲股市吸引資金流入，債券發行也較前熱絡。信用違約交換價格小幅走高，反映市場對財政紀律的疑慮。',
          '流動性改善帶動股市走高，企業取得資金較容易。若美元跌勢過快，進口價格與通膨可能反彈，聯儲會態度將隨之調整。後續觀察公債標售需求與匯市波動。海外賣家收款換回本幣後金額縮水，定價需要調整。'
        ] }
    ],
    'fin_rate_hold': [
      { title: '聯儲會按兵不動，利率維持原水準',
        body: '委員會稱需要更多數據確認趨勢，市場波瀾不興。聲明措辭與上次大致相同。',
        detail: [
          '聯儲會決議利率維持不變。鮑思遠表示過去政策的效果仍在傳導，委員會希望再取得幾個月的物價與就業資料，再判斷是否需要調整。鮑思遠在記者會上多次強調「耐心」與「依賴數據」兩項原則。',
          '結果與市場預期一致，股市小幅收高。聲明文字僅有少量修改。企業短期借款成本不變，可照原定計畫安排資金。下次會議前的數據仍可能改變市場預期。浮動利率借款人短期內無須調整還款規畫。'
        ] },
      { title: '聯儲會決議利率不變，委員意見分歧',
        body: '兩名委員投下反對票，多數認為現行水準適當。這是近兩年少見的分裂表決。',
        detail: [
          '聯儲會宣布利率不變，但有兩名委員持不同意見，一人主張調升、一人主張調降。鮑思遠稱分歧反映經濟訊號混雜，現行水準仍屬適當。多數委員則認為經濟尚能承受目前水準，不必急於行動。',
          '市場解讀方向尚未確定，反應溫和。分歧擴大通常意味接近轉折點。投資人不必急於調整部位，可留意委員們接下來的公開談話，判斷哪一方的看法逐漸占上風。利率期貨波動加大，反映交易員對後續走向看法不一。'
        ] },
      { title: '聯儲會暫停調整利率，稱觀望外部風險',
        body: '聲明提及貿易與能源不確定性，資金面維持穩定。鮑思遠未排除臨時會議的可能。',
        detail: [
          '聯儲會本次會議未調整利率。聲明首次特別提及貿易摩擦與能源供應的不確定性，鮑思遠表示在風險明朗前，維持現狀是較審慎的做法。委員會另表示將持續縮減資產負債表的既定步調。',
          '資金成本維持穩定，股市與流動性小幅改善。企業財務規畫的可預測性提高。分析師指出若外部衝擊惡化，聯儲會可能在兩次會議之間行動，仍應保留彈性。進出口企業宜同步檢視匯率與原料避險部位。'
        ] }
    ],
    'fin_stocks_record': [
      { title: '大盤突破歷史高點，成交值爆量',
        body: '權值股領軍上攻，開戶人數激增。部分經理人轉趨謹慎。電視財經節目整天聚焦盤勢。',
        detail: [
          '股市在晶片與金融權值股帶動下突破歷史高點，單日成交值創紀錄，券商開戶人數明顯增加。數名基金經理人受訪表示已開始分批調節。盤面上漲家數多於下跌家數，但漲幅明顯集中在前二十大公司。',
          '帳面財富增加支撐消費，籌資環境有利，景氣數據受提振。漲勢集中於少數大型股，多數個股未同步創高。投資人應檢視部位集中度，避免追高後資金全數套牢。部分公司大股東趁高點申報轉讓持股，值得留意。'
        ] },
      { title: '指數收上整數關卡，市值改寫紀錄',
        body: '熱錢與企業買回推升股價，本益比來到偏高區間。券商紛紛上修年底目標點位。',
        detail: [
          '指數首次收在新的整數關卡之上，總市值改寫紀錄。企業庫藏股、定期定額與外資買盤同時推升股價，整體本益比升至歷史偏高區間。成交值中當沖占比偏高，顯示短線資金相當活躍。',
          '企業增資與上市案趁勢推出，市場流動性充沛。估值偏高代表利空時修正幅度可能較大。長期投資人可考慮保留現金部位，創業公司則可利用市場熱度完成募資。市值膨脹後，退休基金可能依規定調降股票配置比例。'
        ] },
      { title: '股市連漲十週寫下新高',
        body: '散戶融資升溫，媒體封面掀起投資熱。街頭巷尾都在談論持股。',
        detail: [
          '股市連續十週收紅並創新高，融資餘額同步攀升，投資理財節目收視率上揚，不少上班族熱議持股。部分分析師以過往經驗提醒過熱風險。開戶數的新增主力是二十到三十歲的首次投資者。',
          '資產增值帶動汽車、旅遊等支出，經濟活動熱絡。融資比重上升會放大下跌時的波動。建議檢視槓桿水位，短期需要動用的資金不宜投入股市。監理單位提醒投資人勿以生活費或借款追逐熱門股。'
        ] }
    ],
    'fin_ipo_mega_filing': [
      { title: '蜂鳥雲旗下資料中心事業遞件上市',
        body: '招股書揭露客戶高度集中，募資金額可望刷新紀錄。承銷團成員名單同步曝光。',
        detail: [
          '蜂鳥雲宣布旗下資料中心事業分拆並遞交上市申請。招股書顯示前三大客戶貢獻逾六成營收，募資規模上看新台幣三千億元，可能成為歷年最大案。公司表示募得資金將用於擴建機房與簽訂長期購電合約。',
          '大型案件吸納市場資金，其他新股認購可能受排擠，AI 基礎設施題材升溫。客戶集中與電力成本是主要風險。投資人應比較分拆前後的關係人交易與獲利能力。同業的資料中心公司估值，可能以此案作為比較基準。'
        ] },
      { title: '蜂鳥雲推動晶片設計子公司掛牌',
        body: '母公司保留多數股權，市場熱議估值是否合理。母公司股價當天小幅收高。',
        detail: [
          '蜂鳥雲提出自研晶片子公司的上市申請，母公司掛牌後仍持有多數股權。承銷團初估募資金額龐大，部分機構質疑營收多半來自母公司採購。該子公司產品目前主要用於蜂鳥雲自家的雲端服務。',
          'AI 相關類股受話題帶動，但大型募資抽走部分流動性。估值能否成立取決於外部客戶拓展。招股價區間公布後，市場熱度與同業股價反應值得追蹤。若外部客戶占比拉高，掛牌後的評價空間才會打開。'
        ] },
      { title: '蜂鳥雲分拆企業軟體部門申請上市',
        body: '擬募資金償債並投資算力，風險章節長達四十頁。公司稱分拆有助專注經營。',
        detail: [
          '蜂鳥雲遞交文件，將企業軟體部門分拆上市，募得資金部分償還母公司債務、部分投入算力建置。公開說明書風險章節長達四十頁，涵蓋資安、訴訟與監管。分拆部門的員工將獲配新公司股票作為留任誘因。',
          '承銷案規模龐大，資金排擠效應使其他標的流動性略降，AI 應用題材受注目。分析師建議詳讀毛利率與續約率，分辨成長是來自新客戶還是漲價。市場也關注母公司是否藉此降低反壟斷調查的壓力。'
        ] }
    ],
    'fin_siliqiao_loss_rumor': [
      { title: '匿名帳戶指矽橋銀行持債浮虧逼近資本額',
        body: '附上推算表格引發轉傳，部分創投私下建議分散存款。該行股價在午後急速下挫。',
        detail: [
          '一個匿名帳戶貼出推算表格，指矽橋銀行持有的長天期債券未實現虧損已接近其股東權益。「島民爆料」轉載後，數家創投私下建議被投公司分散存款。貼文者未具名，帳戶也是近期才註冊，動機受到質疑。',
          '金融科技類股下挫，市場資金轉趨保守。推算依據的是公開財報與假設利率，是否正確尚待銀行說明。公司宜在兩家以上銀行開戶，確保薪資發放不受單一機構影響。部分新創財務長正在比較其他銀行的開戶時程與條件。'
        ] },
      { title: '矽橋銀行臨時尋求增資傳聞流出',
        body: '知情人士稱投行正在接洽買家，以填補債券虧損缺口。傳聞在新創圈通訊群組快速擴散。',
        detail: [
          '「島民爆料」引述知情人士指出，矽橋銀行正委託投資銀行緊急募集資本，以彌補出售長天期債券可能產生的虧損。該行發言人僅表示不評論市場傳聞。知情人士稱募資條件可能包含大幅折價發行新股。',
          '消息使部分新創先行轉出大額存款，金融科技類股走弱。若傳聞屬實且募資不順，擠提風險將升高。目前尚無文件佐證，投資人應留意該行正式公告。客戶若同時擠向櫃台，即使帳面健全的銀行也難以招架。'
        ] },
      { title: '爆料：矽橋銀行內部壓力測試亮紅燈',
        body: '流出簡報顯示升息情境下流動性不足，真實性未獲證實。該行尚未就簡報真偽作出回應。',
        detail: [
          '網路流出一份疑似矽橋銀行的內部簡報，顯示在持續高利率情境下，債券部位帳面虧損擴大且可動用現金不足。爆料平台稱來自離職員工。簡報中另提到存款高度集中於少數大型新創客戶。',
          '市場對區域銀行的信心受影響，部分存款外移，金融科技股回落。簡報日期與版本無法確認。新創財務長正盤點存款保險額度以外的部位，並預備備用的薪資帳戶。存款超過保險上限的企業，是最急於行動的一群。'
        ] }
    ],
    'pol_reg_lobby': [
      { title: '科技公會遊說成功，管制草案撤回',
        body: '多名委員聯署要求重擬，政治獻金紀錄隨後曝光。監督團體要求公開會議紀錄。',
        detail: [
          '一項原本要對演算法與線上金融設下嚴格限制的草案，在多名委員聯署下撤回重擬。監督團體比對發現，聯署者多數在近期收到科技公會成員的政治獻金。公會理事長受訪時表示只是向委員說明產業實際運作情形。',
          'AI 與金融科技公司合規壓力大幅減輕，產品上線時程提前。輿論反彈可能使下一版草案更嚴。企業不宜把寬鬆視為常態，仍應保留基本的風險控管。撤回後的重擬版本，預料最快也要下個會期才會送出。'
        ] },
      { title: '退休官員轉任說客，主管機關放寬尺度',
        body: '新函釋大幅縮小管制範圍，利益迴避爭議升溫。相關官員否認與業者私下接觸。',
        detail: [
          '主管機關發布新函釋，將多項 AI 與金融服務排除於許可範圍之外。媒體指出業者聘請的顧問中有數名剛離任的官員，引發利益迴避疑慮。新函釋未經公開預告即生效，程序正當性受到質疑。',
          '受惠類股走揚，新創可直接推出原本需申請的功能。在野黨要求調閱會議紀錄。若監察單位介入，函釋可能撤銷，業者在投入大量資源前應評估政策反覆的風險。原本為合規投入成本的業者，反而認為有失公平。'
        ] },
      { title: '跨產業聯盟施壓，監管時程大幅延後',
        body: '聯盟以就業與競爭力為訴求，行政部門同意暫緩新制。反對團體宣布將發起公投連署。',
        detail: [
          '科技與金融業者組成聯盟，投放大量廣告並拜會議員，主張嚴格管制將使工作機會外移。行政部門隨後宣布新制暫緩兩年並重新諮詢。廣告以失業勞工為主角，在社群平台引發熱烈爭論。',
          'AI 與金融科技的發展空間擴大，投資意願回升。消費者團體批評保護措施遭架空。兩年後政策仍可能轉向，被投公司宜趁空窗期建立自律機制，降低日後調整成本。海外業者也可能趁寬鬆期加速進入本地市場。'
        ] }
    ],
    'gos_rival_jia': [
      { title: '賈浩南一週投出八件案子',
        body: '全數集中在當紅領域，部分公司僅有簡報階段。圈內人士形容速度前所未見。',
        detail: [
          '投資人賈浩南一週內宣布投資八家公司，清一色是當下最熱門的領域，其中數家仍停留在簡報階段。他表示機會稍縱即逝，寧可先卡位再說。有創業者透露從第一次見面到收到條件書只花了兩天。',
          '市場熱錢增加，AI 類公司估值與開價水漲船高。同業認為盡職調查時間過短。跟投前應自行訪談客戶與查核帳目，不宜因知名人士進場就降低標準。部分既有投資人擔心估值墊高後，下一輪很難找到接手者。'
        ] },
      { title: '賈浩南募設專案基金追逐熱門賽道',
        body: '募集書標榜快速決策，出資人蜂擁認購。部分條款寬鬆到令同業側目。',
        detail: [
          '賈浩南成立專案基金，主打兩週內完成投資決策，鎖定市場最受追捧的公司。據了解認購額度數日內即告額滿，不少出資人首次接觸早期投資。基金未要求董事席次，僅保留基本的資訊取得權。',
          '資金湧入推高熱門 AI 案件估值，其他投資人被迫提高出價。快速決策在多頭時期看似有效，景氣反轉時虧損也集中。後續觀察其持股公司下一輪能否以更高價募資。若決策速度建立在省略查核上，踩雷風險不容忽視。'
        ] },
      { title: '賈浩南高調宣告：不投熱門產業就是落後',
        body: '專訪言論引發圈內爭論，有人憂心泡沫。發言在社群引來大量轉發。',
        detail: [
          '賈浩南接受《新創內幕》專訪時表示，錯過熱門產業的代價遠大於投錯幾家公司，並透露將持續加碼。數位資深投資人不具名批評此說法鼓勵盲目追價。他舉過去錯過的幾家公司為例，稱猶豫才是最大成本。',
          '言論帶動跟風資金，AI 題材熱度上升。創業者開價轉趨強勢。投資組合過度集中單一主題，一旦風向改變，後續募資斷鏈風險高，應控制單一領域的投資比重。沈穩派投資人則提醒，倖存的成功案例本來就容易被放大。'
        ] }
    ],
    'ind_sec_deepfake': [
      { title: '偽造執行長語音電話騙走貨款',
        body: '會計人員依指示緊急匯款，事後才知聲音由模型合成。警方提醒來電顯示號碼也可偽造。',
        detail: [
          '一家貿易公司會計接到聲音與執行長一模一樣的電話，要求在下班前匯出兩千萬元支付併購保證金。事後查明語音由人工智慧合成，款項已分批轉往境外。歹徒事先研究公司併購傳聞，使說詞聽起來相當合理。',
          '身分驗證與反詐方案詢問大增，資安類股走揚；AI 濫用疑慮使相關與支付類股回落。企業應規定大額匯款必須以既有號碼回撥並經兩人覆核。後續觀察資金凍結成效。電信業者研議在可疑來電加註警示，成效仍待驗證。'
        ] },
      { title: '假視訊董事會通過匯款，公司損失兩千萬',
        body: '多名與會者影像全為合成，僅受害員工是真人。公司事後全面暫停遠端付款核准。',
        detail: [
          '一名財務專員受邀參加線上會議，畫面中數位主管討論後指示他付款。調查發現除他之外所有與會者影像皆為偽造，素材疑似取自公開演講影片。會議僅持續十分鐘，對方以網路不穩為由避免深入對話。',
          '事件震撼企業界，多因子驗證與深偽偵測工具需求上升，金融科技服務面臨信任考驗。高階主管公開影音愈多，遭仿冒風險愈高。保險理賠是否涵蓋此類損失亦受關注。會計師建議把大額付款改為實體簽核或硬體金鑰驗證。'
        ] },
      { title: '犯嫌以合成身分冒充供應商詐款',
        body: '通訊軟體視訊確認仍遭矇騙，企業重新訂定付款流程。對方事前已掌握雙方往來信件。',
        detail: [
          '一家製造商接到長期供應商要求變更收款帳戶，採購人員還透過視訊向對方窗口確認，畫面與聲音皆屬合成。兩千萬元匯出後，真正供應商催款才曝光。警方研判供應商或採購方的電子郵件早已遭到入侵。',
          '資安與身分查核服務受惠，AI 工具的防濫用責任再受討論，支付業者面臨更嚴格要求。變更收款資料應以書面與原有電話雙重確認。警方正追查境外帳戶流向。部分銀行推出收款帳戶變更的冷靜期機制。'
        ] }
    ],
    'fin_recession_false_alarm': [
      { title: '經濟成長意外轉強，衰退預測紛紛撤回',
        body: '上季成長率遠高於估值，多家投行公開修正看法。市場氣氛在一天內明顯翻轉。',
        detail: [
          '上季經濟成長率公布值遠高於市場估計，消費與企業設備投資同步擴張。先前預測衰退的多家投行發布報告修正看法，承認低估了家庭儲蓄的緩衝力量。官員表示出口與服務業同時成長，是這次超出預期的關鍵。',
          '股市與房市回升，資金重新流入風險資產，延後的徵才與擴廠計畫重啟。若需求過熱，聯儲會可能推遲寬鬆。企業可恢復成長投資，但保留部分現金以防反覆。先前囤積現金的公司，可能重新啟動併購與投資。'
        ] },
      { title: '企業財報普遍優於悲觀預期',
        body: '訂單未如預期下滑，庫存調整提前結束。分析師承認先前過度悲觀。',
        detail: [
          '財報季多數公司營收與獲利優於分析師先前下修後的估值，製造業庫存調整提前結束，訂單能見度回升。管理階層的展望用語明顯轉趨正面。多家零售與運輸公司甚至上調全年財測。',
          '衰退疑慮消退，股市走高，市場資金面與房市信心改善。募資環境有望回溫。分析師提醒部分獲利來自削減成本，營收能否持續成長仍需兩三季驗證。裁撤的部門若要重建，招募成本恐比當初更高。'
        ] },
      { title: '消費與就業雙撐，景氣硬著陸未現',
        body: '假期銷售亮眼、失業金請領偏低，悲觀部位回補。避險基金空單回補推升股價。',
        detail: [
          '假期零售銷售優於預期，失業救濟請領維持低檔，先前押注衰退的避險部位大量回補。研究機構指出服務業薪資成長是支撐需求的主因。薪資增幅高於物價，讓家庭仍有餘裕支應旅遊與耐久財。',
          '市場風險偏好回升，股市、房市與整體經濟預期改善。延後決策的企業客戶開始恢復採購，有利新創營收。後續觀察信用卡逾期率，確認消費並非靠舉債撐起。決策者可能因此認為沒有急著寬鬆的必要。'
        ] }
    ],
    'fin_stocks_relief_rally': [
      { title: '大盤單日暴漲，寫下多年最大漲點',
        body: '政策利多與空單回補齊發，跌深股領漲。券商營業員形容電話接到手軟。',
        detail: [
          '在政府宣示穩定措施與空方回補推動下，股市單日寫下多年最大漲點。先前跌幅最深的科技股多檔漲停，成交值較前一日放大逾五成。行政部門同時宣布暫緩一項引發市場疑慮的稅務措施。',
          '投資信心與流動性回升，經濟預期小幅改善，AI 類股熱度重返。空頭回補造成的急漲往往難以持續。建議觀察後續數日量能與低點是否守穩，再決定是否加碼。政策效果能否持續，要看後續是否有具體法規配套。'
        ] },
      { title: '長線資金進場，股市止跌大反彈',
        body: '退休基金與企業庫藏股同步買進，恐慌指標回落。外資當天也轉為小幅買超。',
        detail: [
          '連日重挫後，退休基金、政府基金與多家企業庫藏股同步進場，主要指數收復三分之一失土。市場波動指標自高點明顯回落。多家公司董事長個人進場買股，向市場表達信心。',
          '股價回穩使融資追繳壓力減輕，資金面改善，AI 與權值股受青睞。反彈能否轉為回升，取決於引發下跌的問題是否解決。新創募資市場通常要到下一季才感受到回暖。先前被迫停損的融資戶，未必能趕上這波回升。'
        ] },
      { title: '超跌反彈行情啟動，散戶重返市場',
        body: '利空鈍化後買氣回籠，券商下單量激增。社群投資群組重新活躍起來。',
        detail: [
          '市場對壞消息反應逐漸鈍化，低接買盤湧現，指數連續三天大漲。券商下單系統流量激增，先前停損出場的投資人部分重新買回。漲幅最大的多是先前跌幅超過四成的中小型成長股。',
          '帳面虧損收斂帶動消費與投資情緒，流動性好轉。分析師認為估值修正後部分公司具吸引力，但應分批布局，避免把一次反彈當成多頭確立。成交量若無法維持，指數可能回測前波低點。'
        ] }
    ],
    'fin_market_tantrum': [
      { title: '股市恐慌性殺盤，千檔個股下跌',
        body: '程式交易賣單集中湧出，指數盤中多次破底。投資群組充斥停損與求助訊息。',
        detail: [
          '股市開盤後賣壓迅速擴大，逾千檔個股收黑，數十檔跌停。市場認為量化基金同時觸發停損機制是跌勢加劇的原因之一，監理單位表示密切注意。期貨市場出現大幅逆價差，反映避險需求急升。',
          '市值大幅蒸發，資金緊縮，企業與家庭信心受打擊，估值高的 AI 股跌幅最深。融資戶面臨追繳。手上有現金者不必急著承接，先確認是否有未揭露的利空。交易所表示若跌勢持續，將考慮限制借券放空。'
        ] },
      { title: '海外股災蔓延，本地指數重摔',
        body: '避險情緒一夜升高，外資大舉提款。政府基金尾盤進場力道有限。',
        detail: [
          '前一晚海外主要市場重挫，本地股市開低走低，外資賣超金額居歷年前列。分析師各自歸因於估值、債市與地緣消息，沒有單一明確原因。匯市同步重貶，加重市場對資金外逃的疑慮。',
          '流動性收縮、經濟預期下修，AI 與電子權值股首當其衝。新股上市與募資案可能暫緩。投資人宜盤點未來一年的資金需求，避免在低點被迫出售資產。出口權值股雖受匯率支撐，仍難抵擋整體賣壓。'
        ] },
      { title: '黑色交易日：指數跌點創紀錄',
        body: '利空消息接連，投資人爭相出場，避險資產上漲。全天成交值創下歷史次高。',
        detail: [
          '企業財測下修、地緣消息與信用疑慮在同一天出現，指數跌點創下紀錄。公債與黃金上漲，幾乎所有類股收黑，科技股領跌。下跌家數超過九成，連傳統防禦型類股也未能倖免。',
          '財富縮水將壓抑消費與投資，流動性急速下降。創投可能要求被投公司保守經營。歷史上急跌後常有反彈，也有延續下跌的例子，部位控管比預測方向更重要。財政部表示密切掌握情勢，必要時將動用穩定機制。'
        ] }
    ],
    'pol_geo_backchannel': [
      { title: '兩強軍方低調恢復聯繫傳聞',
        body: '據稱防務官員於第三地會面數日，雙方皆未對外說明。外界對此解讀相當分歧。',
        detail: [
          '《聯邦財經日報》引述外交圈人士指出，鷹聯邦與龍盟的防務官員在第三地舉行數日閉門會談，討論避免海空意外的機制。兩國國防部均拒絕評論。報導稱雙方討論了熱線電話的啟用時機與通報程序。',
          '地緣風險預期降低，股市走升。軍方管道若恢復，擦槍走火的機率下降，但不代表經貿分歧解決。後續觀察雙方軍演頻率與艦機接近事件是否減少。國防相關類股短線回檔，反映衝突溢價下降。'
        ] },
      { title: '退休政要穿梭兩地，緩和氣氛浮現',
        body: '鷹聯邦前國務卿密訪龍盟，市場解讀為白廳授意試探。府方表示樂見任何對話。',
        detail: [
          '一名鷹聯邦前國務卿低調訪問龍盟並獲高層接見。知情人士稱此行帶有白廳口信，內容涉及關稅與科技管制的交換條件，官方僅稱為私人行程。此行停留四天，除官方拜會外也會見了當地企業界。',
          '市場期待雙方找到下台階，風險溢價下降，股市上揚。非官方管道承諾有限，談判仍可能因國內政治壓力生變。供應鏈布局不宜依此消息調整。在野黨質疑私人管道不受國會監督，要求說明。'
        ] },
      { title: '兩強技術代表北歐聯閉門對話',
        body: '議題據傳涵蓋人工智慧安全與晶片管制，外交部不予證實。北歐聯官員僅表示歡迎對話。',
        detail: [
          '多家媒體報導，鷹聯邦與龍盟派出技術層級代表在北歐聯進行閉門對話，討論人工智慧軍事應用紅線與部分出口管制。外交部表示沒有可提供的資訊。據稱代表團中包含數名學者與企業研究人員。',
          '關係緩和的想像推升股市，地緣緊張預期降低。技術對話通常是高層會面的前置作業，也可能無疾而終。後續留意雙方官員是否放出正面措辭。晶片與人工智慧公司正評估管制鬆動的可能性。'
        ] }
    ],
    'gos_rival_shen': [
      { title: '沈萬鈞稱「都在觀望」，卻現身多家公司股東名冊',
        body: '低調入股手法再度曝光，圈內爭相打聽名單。登記資料隨後在圈內流傳。',
        detail: [
          '沈萬鈞在論壇上表示目前都在觀望、不急著出手，《新創內幕》比對登記資料後發現，他透過不同投資公司持有數家新創股份，多為當季取得。部分公司創辦人受訪時證實沈萬鈞是透過友人介紹接觸。',
          '資深投資人實際出手，被視為市場仍有機會的訊號，資安與食品類公司詢問度升高。其持股比例與條件未公開，跟進者應自行查核，不要只依名冊推論他的看法。他過去幾次低調布局都在兩三年後獲利，因此受到矚目。'
        ] },
      { title: '沈萬鈞悄悄加碼資安與食品公司',
        body: '受訪時隻字未提，增資公告揭露其身影。認購價格與比例均未公開。',
        detail: [
          '幾家資安與食品科技公司陸續公告增資，認購名單中出現沈萬鈞名下投資公司。他日前受訪僅表示身體健康、最近多在休息，未提任何投資。其中一家食品公司的增資金額是原訂目標的兩倍。',
          '相關領域獲得資金與關注，市場流動性略增。他向來偏好有穩定營收的公司，入股不代表短期會快速成長。後續觀察他是否取得董事席次及參與經營的程度。同輪其他投資人多為地方企業主，組合相當務實。'
        ] },
      { title: '傳沈萬鈞以人頭公司布局冷門標的',
        body: '表面宣稱收手，實際連續出資，手法引發透明度討論。爆料內容目前尚無法完整查證。',
        detail: [
          '爆料指沈萬鈞宣稱減少投資後，仍透過多家名稱陌生的公司出資，標的集中在市場較少關注的資安與食品產業。其辦公室回應一切依法登記。比對發現多家公司登記地址位於同一棟辦公大樓。',
          '資金進入冷門領域，有助相關公司取得成長資源。層層持股雖不違法，卻使其他股東難以掌握實際受益人。共同投資前應要求揭露出資來源與最終持有人。主管機關近年推動實質受益人申報，執行面仍有缺口。'
        ] }
    ],
    'gos_cofounder_settle': [
      { title: '股權官司撤告，創辦團隊切割分家',
        body: '雙方以產品線拆分，各帶一批員工另立公司。雙方發表簡短的聯合聲明。',
        detail: [
          '纏訟的兩名創辦人達成協議撤回訴訟，原公司保留企業客戶業務，另一方取得消費端產品與部分團隊另行設立公司。雙方約定兩年內不互相挖角。協議並約定原品牌名稱由留下的一方繼續使用。',
          '不確定性解除，投資人可分別評估兩家公司，市場資金稍獲提振。拆分後各自規模變小，能否獨立存活仍是問號。原股東在兩邊的持股比例是協議關鍵。客戶需重新簽約，部分大客戶可能藉機要求折扣。'
        ] },
      { title: '法院調解成立，創辦人買回對方持股',
        body: '分三年付款，另一方退出董事會。公司恢復募資。和解金額雙方均未對外透露。',
        detail: [
          '經法院調解，留任的創辦人以分三年付款方式買回對方持股，離開者辭去董事並簽署保密條款。公司表示原先中止的募資洽談重新啟動。法官多次勸諭後，雙方在第三次調解庭達成共識。',
          '訴訟陰影散去，潛在投資人回到談判桌。分期買股加重個人財務壓力，若無法如期支付可能再起爭議。新投資人應確認和解條件中是否有股權設質。公司估值因訴訟期間停滯，下一輪募資條件恐打折。'
        ] },
      { title: '投資人居中協調，新創內鬥落幕',
        body: '主要股東出資承接爭議股份，引進專業執行長。公司稱營運已逐步回到正軌。',
        detail: [
          '在主要投資人協調下，爭執雙方同意停止訴訟，由股東承接其中一方部分持股，並聘任外部專業經理人擔任執行長，兩名創辦人轉任顧問。協調過程歷時兩個月，期間一度幾乎破局。',
          '治理結構重整讓公司得以繼續營運，市場對類似案件的處理信心增加。創辦人退居二線後，產品方向能否延續值得觀察。員工認股與客戶合約亦需重新確認。爭議期間離職的核心員工能否回任，仍是未知數。'
        ] }
    ],
    'ind_sec_ransom': [
      { title: '勒索攻擊癱瘓區域醫院聯盟',
        body: '手術延期、急診轉院，駭客威脅公開病歷。衛生單位派員協助調度病患。',
        detail: [
          '一個區域醫院聯盟遭勒索軟體入侵，掛號與醫囑系統停擺，非緊急手術全面延期，部分救護車改送他院。駭客要求五千萬元並威脅公開病患病歷。駭客在暗網貼出部分資料樣本作為威脅手段。',
          '醫療資安受到檢視，防護與備份方案需求上升，生技醫療類股略受影響。調查初步指向未更新的遠端連線設備。主管機關要求各院盤點，並研議強制通報時限。保險公司表示資安險理賠須先確認院方防護是否到位。'
        ] },
      { title: '醫院資料庫遭加密，病歷系統停擺三天',
        body: '備份同時被鎖，院方緊急尋求資安公司協助。院方向病患公開道歉並設置專線。',
        detail: [
          '一家連鎖醫院的病歷資料庫遭惡意加密，因備份主機位於同一網段也一併受害，醫護人員改以手寫紀錄。院方聘請外部資安公司鑑識並向警方報案。部分檢驗報告必須重新抽血，病患抱怨連連。',
          '事件凸顯離線備份的重要性，資安類股受青睞，健康資訊相關公司面臨更嚴格的客戶稽核。是否支付贖金引發倫理爭論。復原作業估計需數週，個資外洩通知亦須進行。鑑識初步發現入侵點是一封夾帶惡意程式的電子郵件。'
        ] },
      { title: '供應商遠端帳號外洩，醫院遭勒索',
        body: '攻擊者經維護廠商帳號進入系統，索討五千萬元。警方研判是跨境犯罪組織所為。',
        detail: [
          '調查顯示駭客利用醫療設備維護廠商的遠端帳號潛入連鎖醫院網路，潛伏數週後啟動加密。多院區檢驗與影像系統中斷，院方拒絕評論是否付款。攻擊者選在連假前夕動手，值班資訊人力明顯不足。',
          '第三方存取管理成為焦點，零信任與特權帳號控管產品需求增加；生技醫療業者也須盤點委外廠商權限。合約中的資安責任條款將受重新檢視，保險費率可能調升。多家醫院緊急停用廠商的常駐遠端連線功能。'
        ] }
    ],
    'ind_fin_scam': [
      { title: '假投資應用程式上架商店，受害者破萬',
        body: '介面與知名金融服務幾乎一致，入金後無法提領。商店業者下架後仍有變種出現。',
        detail: [
          '詐騙集團製作與知名金融服務幾乎相同的應用程式並通過商店審核，受害者入金後帳面顯示獲利，申請提領時被要求先繳稅金。通報人數超過一萬。歹徒透過社群廣告引流，再由假客服一對一指導操作。',
          '正牌金融科技業者信任度受波及，新用戶開戶放緩。應用程式簽章驗證、品牌仿冒監測服務需求上升。商店平台審核責任受質疑，主管機關考慮要求金融類應用事先登錄。部分受害者甚至借款加碼，損失遠超過原有存款。'
        ] },
      { title: '冒名客服群組誘騙解除分期',
        body: '歹徒掌握訂單資料，引導受害人操作網銀轉帳。警政單位單日受理案件激增。',
        detail: [
          '多名消費者接到自稱支付公司客服的電話，對方能正確說出交易內容，誘導受害人以解除重複扣款為由轉帳。警方懷疑有商家資料庫外洩。歹徒要求受害者開啟螢幕分享，藉機取得驗證碼。',
          '支付類公司面臨形象與合規壓力，資安防護與資料加密投資增加。業者宣布不會透過電話要求操作轉帳。個資外洩源頭若確認，相關公司可能面臨求償與裁罰。銀行開始在大額轉帳畫面加入詐騙情境提醒。'
        ] },
      { title: '假冒理財平台群組吸金逾十億元',
        body: '以高額回饋招攬下線，主嫌已潛逃出境。受害者多透過親友介紹加入。',
        detail: [
          '一個冒用金融應用程式名義的通訊群組，以存款回饋與推薦獎金招募會員，吸金規模逾十億元。款項經多層虛擬帳戶轉出，主嫌在案發前離境。初期確實有回饋入帳，讓許多人放心追加金額。',
          '金融科技整體形象受傷，監理單位宣示清查類似招募行為；資安與詐騙偵測公司受惠。承諾固定高報酬且鼓勵拉人加入，是典型吸金特徵，投資前應查證登記資料。檢方同步追查協助收購人頭帳戶的仲介集團。'
        ] }
    ],
    'ind_food_poison_rumor': [
      { title: '熱銷代餐疑含塑膠碎片，影片瘋傳',
        body: '開箱影片拍到硬質異物，品牌暫停部分批號出貨。相關影片的真實性仍受質疑。',
        detail: [
          '一段開箱影片顯示某熱銷代餐包中倒出硬質塑膠碎片，觀看次數一天破百萬。品牌方宣布暫停相同批號出貨，並請消費者寄回樣品檢驗。拍攝者表示已向衛生單位提出檢舉並保留剩餘商品。',
          '食品類股回落，通路暫時下架觀望。影片拍攝過程是否完整、異物是否來自生產線均未證實。具備全程追溯紀錄的廠商較能快速澄清。後續等待第三方檢驗結果。競爭品牌也主動公開自家產線的檢測設備畫面。'
        ] },
      { title: '網傳代餐食用後不適，衛生單位關注',
        body: '多則貼文稱腸胃不適，業者表示尚無客訴紀錄。部分通路開放消費者無條件退貨。',
        detail: [
          '社群上出現多則貼文，稱食用某熱銷代餐後腸胃不適，部分附上包裝中疑似金屬屑的照片。業者表示客服系統未接獲相應通報，仍已啟動自主檢驗。有就醫者出示診斷證明，但醫師表示無法確認與產品相關。',
          '消費者觀望使代餐與健康食品銷量下滑，食品類股走弱。貼文帳號多為新註冊，真實性有待查證。衛生單位可能抽驗同批產品，結果公布前風險難以評估。業者若處理遲緩，即使最後證實清白也難以挽回客源。'
        ] },
      { title: '傳代工廠篩檢設備故障，代餐品牌受牽連',
        body: '匿名員工指金屬檢測機停用數日，公司否認。匿名貼文目前無法查證身分。',
        detail: [
          '一名自稱代工廠員工者匿名貼文，指生產線金屬檢測機曾故障數日仍照常出貨，受影響產品包含一款熱銷代餐。工廠與品牌均否認，稱檢測紀錄完整。貼文附上一張維修單照片，日期與批號卻對不上。',
          '食品類股受壓，其他委託同廠的品牌也被消費者詢問。代工模式下責任劃分常生爭議。投資食品新創時應了解代工廠稽核頻率與召回保險，避免單一供應商事件重創營收。公司表示歡迎稽查並將對散布不實消息者提告。'
        ] }
    ],
    'gos_coffee_index': [
      { title: '園區餐廳訂位滿檔，投資人約談排到下月',
        body: '創業社群活動場場爆滿，資金熱度回升。店家甚至開始限制用餐時間。',
        detail: [
          '矽灘多家商業午餐餐廳訂位排到兩週後，投資人行事曆排到下個月，創業社群活動臨時加開場次仍額滿。餐飲業者表示外燴訂單也明顯增加。有創業者表示一天之內安排四場會面已是常態。',
          '交易熱絡挹注在地餐飲消費，市場資金情緒偏多。熱度高時創業者議價力上升、條件清單效期縮短。投資人宜維持既定查核流程，避免因怕錯過而倉促匯款。人脈活動增加也讓詐騙與不實募資有可乘之機。'
        ] },
      { title: '共享工作空間一位難求',
        body: '新團隊湧入園區，律師事務所募資文件業務暴增。房東紛紛調高新租約的價格。',
        detail: [
          '矽灘主要共享工作空間出租率接近百分之百，出現候補名單。承辦募資的律師事務所反映投資條件書與股東協議案件量倍增。移入的團隊多以人工智慧與晶片相關題材為主。',
          '創業與投資活動同步升溫，周邊租金與餐飲營收上揚。新案數量多不代表品質提高，同一題材往往有十幾家相似公司。可觀察半年後的存活率，作為景氣真實度的指標。律師提醒倉促簽署的文件常遺漏清算優先權等條款。'
        ] },
      { title: '咖啡店裡談估值的聲音又回來了',
        body: '連鎖店在園區加開門市，隔桌就能聽到募資話題。店員笑稱聽到的估值越喊越高。',
        detail: [
          '矽灘園區咖啡連鎖新增兩家門市仍座無虛席，店員表示常見客人攤開筆電做簡報。幾位資深投資人形容氣氛回到上一波熱潮初期。鄰近的影印店也反映列印募資簡報的生意回來了。',
          '市場活水增加，經濟與食品消費小幅受惠。社交熱度是落後指標，出現時估值多半已不便宜。建議依自身資金上限分散出手，並保留後續輪次跟投的預算。若下半年成交件數沒有跟上，熱度可能只是表象。'
        ] }
    ],
    'fin_credit_loosen': [
      { title: '鐵山銀行推無擔保新創貸款',
        body: '以訂閱收入與募資紀錄授信，審核時間縮短至兩週。首波核貸名單已陸續通知。',
        detail: [
          '鐵山銀行推出新創專案貸款，不要求不動產擔保，改以經常性收入、募資紀錄與投資人背景評分，審核時間由兩個月縮短至兩週。單一公司最高可貸到年度經常性收入的四成。',
          '新創取得股權以外的資金管道，稀釋壓力減輕，金融科技與授信數據服務受惠。貸款合約常附財務承諾條款，違反時銀行可要求提前清償，簽約前應逐條確認。其他銀行預料跟進，新創比較條件的空間增加。'
        ] },
      { title: '政府信保加碼，銀行搶做新創放款',
        body: '保證成數提高至九成，多家銀行設立專責團隊。申請件數在一週內暴增。',
        detail: [
          '政府提高新創貸款信用保證成數至九成，銀行承擔風險大幅降低，多家銀行隨即設立新創金融專責團隊並主動拜訪園區公司。新制同時簡化文件要求，最快十天即可撥款。',
          '信用供給擴張帶動投資與就業，金融科技服務需求增加。批評者認為風險轉嫁給納稅人，可能養出體質不佳的公司。投資人應分辨營運資金是來自客戶還是借款。主管機關表示會按季檢視代償率，必要時調回成數。'
        ] },
      { title: '多家銀行降低授信門檻爭取科技客戶',
        body: '存款競爭延伸至放款，利率與額度條件放寬。有銀行打出首年優惠利率搶客。',
        detail: [
          '為爭取新創存款與薪資帳戶，多家銀行放寬授信條件，提供較高額度與優惠利率，有的僅要求創辦人簡要財務資料即可核貸。部分方案還附贈薪資轉帳與跨境收款的手續費減免。',
          '市場資金增加，經濟活動升溫。競爭下審查趨於寬鬆，景氣轉弱時呆帳可能集中浮現。公司借款應配合可預期的現金流，避免以貸款填補長期虧損。一旦存款競爭降溫，銀行可能在續約時收緊條件。'
        ] }
    ],
    'fin_developer_rumor': [
      { title: '傳建商跳票，下游包商停工討款',
        body: '工地機具撤場，公司僅稱正在協調付款時程。承購戶急著向銀行打聽狀況。',
        detail: [
          '市場傳出一家知名建商支票跳票，多家營造與水電包商停止施工並前往公司討款。建商發布簡短聲明稱正與銀行及廠商協調，未回應跳票傳聞。有包商表示已三個月未收到工程款，金額達數億元。',
          '房市與股市信心受影響，同區建案買氣下滑。若確為資金缺口，承購戶交屋恐延宕。消息尚未獲證實。預售屋買方應查詢信託專戶餘額與續建機制。同業建商也被往來銀行要求補提擔保品。'
        ] },
      { title: '大型建商土地拋售潮引發周轉疑雲',
        body: '一個月內出售多筆精華地，市場揣測現金吃緊。公司股價單日重挫逾八個百分點。',
        detail: [
          '某大型建商一個月內掛售多筆精華土地與商辦，價格低於取得成本。《聯邦財經日報》引述銀行人士稱其短期債務集中到期，公司稱僅為資產活化。出售標的中包括原訂作為總部的商辦大樓。',
          '投資人賣出建材與營建股，房價預期下修。主動處分資產不必然代表危機，仍需看到期債務與現金部位。承購戶與債權人正等待公司提出完整財務說明。買方出價明顯偏低，反映市場認定賣方急於變現。'
        ] },
      { title: '爆料指建商挪用預售款',
        body: '網傳帳戶資金流向關係企業，公司駁斥不實。相關工地仍維持部分人力進場。',
        detail: [
          '「島民爆料」指一家建商將預售屋款項挪至關係企業投資海外項目，導致多處工地進度落後。公司駁斥為不實指控並表示將提告。爆料附有數張匯款單照片，但帳號與金額均遭遮蔽。',
          '房市觀望氣氛轉濃，股市相關類股走弱。指控尚無文件佐證，若查證屬實將涉及刑責。購屋人可確認價金信託方式，銀行對同集團授信也可能暫時收緊。檢調表示尚未立案，將先了解檢舉內容是否具體。'
        ] }
    ],
    'fin_yield_inversion': [
      { title: '兩年期與十年期公債利差翻負',
        body: '債市發出景氣警訊，多家機構調高衰退機率。利差幅度為近年最大。',
        detail: [
          '兩年期公債殖利率高於十年期，利差翻負。多家研究機構隨即調高未來一年衰退機率，銀行股因存放利差受壓而走弱。期貨市場同步反映一年後利率將明顯低於目前水準。',
          '資金面與經濟預期轉弱，股市回落。此指標領先時間長短不一，期間股市仍可能上漲。企業宜趁仍能借款時備妥資金，投資人可提高現金比重、放慢出手節奏。銀行獲利模式受壓，放款審查可能進一步嚴格。'
        ] },
      { title: '短期利率長期高於長期利率',
        body: '倒掛持續數週，企業財務長開始備戰。各界對衰退時點看法不一。',
        detail: [
          '公債殖利率倒掛持續數週未解除，調查顯示多數企業財務長已把衰退列入明年預算情境，部分公司暫緩大型資本支出。部分公司改以分期採購設備，保留手上現金。',
          '投資減少使經濟動能受影響，銀行放款趨保守，股市震盪偏弱。分析師提醒倒掛解除時反而常是景氣實際轉差的時點。新創公司應確認現金足以支應至少一年。供應商接獲延後交貨要求的情形也開始增加。'
        ] },
      { title: '公債市場倒掛加深，避險買盤湧入長債',
        body: '投資人押注未來降息，股市資金撤出。債券基金單週吸金創紀錄。',
        detail: [
          '長天期公債遭搶購使殖利率快速下滑，與短天期的負利差擴大。市場認為投資人預期景氣轉壞、央行日後被迫降息。保險公司與退休基金提前鎖定收益，推升搶購力道。',
          '股市資金流向債券，流動性與經濟信心下降。部分經濟學者認為央行大量持債扭曲了訊號，可靠度不如以往。仍應搭配失業率、訂單等實體數據一併判斷。若數據持續轉弱，市場可能提前押注大幅降息。'
        ] }
    ],
    'fin_consumer_slump': [
      { title: '零售銷售連三月衰退',
        body: '百貨來客數下滑，家庭延後大型採購。業者紛紛提前啟動折扣檔期。',
        detail: [
          '零售銷售額連續三個月衰退，百貨與家電通路來客數明顯減少，汽車訂單取消增加。調查顯示受訪家庭普遍擔心未來一年收入。高單價服飾與精品櫃位的跌幅尤其明顯。',
          '消費轉弱拖累經濟與股市，電商客單價下降，食品業只剩平價品項撐盤。企業應控管庫存與行銷支出。新創若主打非必需消費，募資時須提出更保守的成長假設。房東面臨商家要求降租，商圈空置率可能上升。'
        ] },
      { title: '消費信心指數創調查以來最低',
        body: '物價與就業雙重焦慮，外食與娛樂支出大砍。民眾囤積現金的傾向升高。',
        detail: [
          '消費者信心指數跌至調查開辦以來最低，受訪者同時擔心物價與失業，外食、旅遊與娛樂是最先削減的項目。二手與折扣通路逆勢成長。調查中逾六成受訪者表示已取消至少一項原定支出。',
          '內需景氣下修，股市走弱，網購與餐飲營收承壓。信心指數有時比實際消費悲觀，仍需看信用卡刷卡金額。必需品與低價定位的公司相對抗跌。政府是否發放消費補助的討論再度浮上檯面。'
        ] },
      { title: '家庭勒緊褲帶，電商大促成績慘淡',
        body: '購物節成交額首次負成長，退貨率同步上升。物流業者包裹量同步下滑。',
        detail: [
          '年度大型購物節成交金額首次較前一年減少，平均客單價下滑，退貨率上升。業者指出消費者比價時間拉長，非促銷期幾乎不下單。部分賣家為出清庫存，以低於成本價格促銷。',
          '零售與食品業庫存增加，整體經濟與股市受拖累。依賴大檔期衝營收的品牌現金壓力加大。投資人宜關注回購率與毛利，不宜只看折扣期的成交數字。平台若下修全年目標，廣告與徵才支出恐跟著刪減。'
        ] }
    ],
    'fin_recession_warning': [
      { title: '投行聯手下修明年成長預測',
        body: '報告指信用緊縮風險升高，建議增持現金。客戶會議上的提問多集中在避險。',
        detail: [
          '數家大型投資銀行同週發布報告，下修明年經濟成長預測，理由是信用條件收緊與企業獲利下滑。策略師建議客戶增持現金與短天期公債。報告認為獲利下修尚未完全反映在股價之中。',
          '股市下跌、資金收緊，企業開始凍結預算，消費類公司首當其衝。投行預測失準的例子不少，但市場情緒本身就會影響投資決策。新創宜提早完成募資。企業併購與募資案可能延後，律師業務量同步下滑。'
        ] },
      { title: '知名經濟學者警告衰退已在路上',
        body: '領先指標連續走弱，企業延後擴編。該文一天內被大量轉載引用。',
        detail: [
          '一位曾準確預測前次危機的經濟學者發表長文，指領先指標連續半年下滑，衰退可能在一年內發生。多家投行隨後附和，部分企業宣布暫緩擴廠。他指出信用卡逾期與庫存上升是最值得擔心的兩項訊號。',
          '市場風險偏好下降，股市與流動性轉弱，電商等消費產業壓力升高。預測時點常有誤差，不宜據此清空部位。可先做壓力測試，確認營收下滑三成時現金能撐多久。政府經濟單位回應基本面仍穩健，不必過度恐慌。'
        ] },
      { title: '信用市場示警，投行建議降風險',
        body: '高收益債利差擴大，放款標準收緊。企業發債利率明顯走高。',
        detail: [
          '高收益公司債利差快速擴大，銀行調查顯示放款標準明顯收緊。多家投行指出這些訊號過去常出現在衰退前夕，建議客戶降低風險部位。部分發行案臨時撤回，改向銀行尋求過渡性融資。',
          '借款成本與難度上升，企業削減支出，經濟與股市承壓。體質弱、近期有債務到期的公司風險最高。投資人可盤點持股公司的還款時程，及早協助安排資金。現金充裕的公司反而可能趁機低價併購同業。'
        ] }
    ],
    'pol_chip_ban_relax': [
      { title: '巨核獲准出貨降規版晶片',
        body: '白廳以個案許可放行，龍盟訂單可望回流。巨核股價在消息公布後大漲。',
        detail: [
          '鷹聯邦商務部核發數張出口許可，允許巨核向龍盟客戶出貨降規版晶片。羅震宇稱歡迎此決定。白廳強調最先進產品仍在管制之列。羅震宇表示公司仍會遵守所有管制規定並定期申報。',
          '晶片與伺服器供應鏈訂單回升，股市上揚，兩強緊張略緩。國會部分議員批評讓步過多，可能立法收緊。營收回補幅度取決於龍盟客戶是否已轉用自研方案。龍盟官方態度冷淡，稱將鼓勵企業採用自主晶片。'
        ] },
      { title: '出口管制清單調整，部分晶片解禁',
        body: '以營收分潤換取許可，業界稱史無前例。數家晶片同業也表達申請意願。',
        detail: [
          '白廳公布修訂清單，部分晶片可在繳交一定比例營收的條件下出口。據了解羅震宇多次拜會後促成此安排，法律界質疑其依據。分潤比例與款項用途尚未公布細節。',
          '晶片與 AI 類股走高，市場解讀雙方仍有交易空間。分潤條件壓縮毛利，且政策可能因訴訟或政局改變。相關供應商不宜僅依此擴增產能。盟友國家抱怨政策反覆，可能影響聯合管制的合作。'
        ] },
      { title: '霍爾鬆口放寬晶片輸出',
        body: '峰會前釋出善意，羅震宇陪同出訪受矚目。晶片股當天成交值大幅放大。',
        detail: [
          '霍爾表示將放寬部分晶片出口限制，作為與龍盟談判的籌碼之一，巨核執行長羅震宇同行。主管部門隨後公告適用型號與審查程序。隨行企業代表另就市場准入與智慧財產向對方表達訴求。',
          '訂單能見度提高，晶片類股領漲，地緣風險降溫。放寬屬談判工具，若會談不順可能撤回。投資晶片新創時，應把出口政策反覆列為主要風險。國安幕僚內部據傳有不同意見，執行細節仍可能收緊。'
        ] }
    ],
    'pol_fintech_crackdown': [
      { title: '金融監理署約談多家支付業者',
        body: '質疑以回饋金名義變相吸收存款，類股重挫。部分用戶趕著把餘額轉出。',
        detail: [
          '金融監理署約談數家支付新創，調查其儲值餘額支付回饋金是否等同未經許可收受存款。部分業者已暫停相關方案。監理署指出廣告中的保本字眼可能誤導消費者。',
          '金融科技類股下跌，監管密度提高。依靠利差獲利的商業模式受衝擊，用戶可能提領餘額。業者若須取得銀行執照，資本門檻甚高，部分公司或尋求併購。大型銀行趁勢推出高利活存，爭取移出的資金。'
        ] },
      { title: '支付新創客戶資金流向遭清查',
        body: '監理署要求提交信託帳戶明細，業者承諾配合。公會呼籲儘速訂定明確規範。',
        detail: [
          '監理單位接獲檢舉，指有支付新創把客戶儲值款投入高風險商品，要求受查業者限期提交信託帳戶明細與會計師簽證。業者聲明資金安全。受查公司部分投資案已暫緩撥款，等待調查結果。',
          '市場對金融科技信任下降，募資條件轉嚴。合規的資金保管與對帳服務需求增加。若查出短缺，可能勒令停業並移送檢調。投資人應主動索取信託證明。客戶資金未交付信託的業者，整改成本尤其沉重。'
        ] },
      { title: '監理署突擊檢查借貸型應用程式',
        body: '發現部分業者無照經營類銀行業務。被檢查業者表示尊重並配合。',
        detail: [
          '金融監理署對多家提供儲蓄與借貸功能的應用程式進行實地檢查，初步發現部分業者未取得執照即從事類似銀行的業務，下令停止新增用戶。監理人員當場調閱用戶協議與資金流向紀錄。',
          '受影響公司成長停滯，金融科技類股走弱，監管壓力上升。持照銀行與合作模式相對受惠。新創規畫金融功能前應先取得法律意見，避免事後整改耗盡資金。持照合作夥伴也可能被要求重新審視委外關係。'
        ] }
    ]
  });
})(typeof window !== 'undefined' ? (window.G = window.G || {}) : (globalThis.G = globalThis.G || {}));
