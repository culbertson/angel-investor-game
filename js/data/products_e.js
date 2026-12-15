// 產品資料（遊戲娛樂、食品農業）
(function (G) {
  var P = (G.PRODUCTS = G.PRODUCTS || {});
  // ===== 遊戲娛樂 =====
  P['game_01'] = {
    name: '微步放置', use: '讓玩家每天只花數分鐘照顧角色與城鎮的放置類手機遊戲',
    makes: ['live_ops'],
    needs: [
      { cap: 'marketing', why: '試玩留存佳，但缺乏穩定的買量與投放能力' },
      { cap: 'publishing', why: '單一產品依賴上架通路，缺少發行夥伴分散風險' }
    ]
  };
  P['game_02'] = {
    name: '憶境對話引擎', use: '讓遊戲角色依玩家過往選擇調整對白與態度的敘事系統',
    makes: ['agent'],
    needs: [
      { cap: 'llm_core', why: '依賴外部模型，對話一致性與推論成本難以掌控' },
      { cap: 'ai_safety', why: '生成內容的審查與偏誤稽核仍需外部機制' }
    ]
  };
  P['game_03'] = {
    name: '虛擬藝人經紀方案', use: '為虛擬歌手規劃出道、演出與周邊授權的整合經紀服務',
    makes: ['content_ip'],
    needs: [
      { cap: 'speech', why: '歌聲與對話的合成品質不足，製作成本居高不下' },
      { cap: 'marketing', why: '人氣集中單一角色，需要外部操作新角色曝光' }
    ]
  };
  P['game_04'] = {
    name: 'AI 裁判桌遊套組', use: '提供實體桌遊與手機裁判程式，替玩家解說規則並判定勝負',
    makes: ['content_ip'],
    needs: [
      { cap: 'llm_core', why: '規則判定的正確性取決於模型理解複雜條文的能力' },
      { cap: 'logistics', why: '實體套組與擴充包庫存壓力大，缺少倉儲支援' }
    ]
  };
  P['game_05'] = {
    name: '直幕短劇App', use: '提供直向短集數劇情付費解鎖的影音平台與自製內容',
    makes: ['content_ip', 'publishing'],
    needs: [
      { cap: 'marketing', why: '觀眾取得成本高，買量效率直接影響單集收益' },
      { cap: 'payments_ecom', why: '單集小額解鎖需要低手續費、順暢的支付串接' }
    ]
  };
  P['game_06'] = {
    name: '動樂居家健身', use: '用手機鏡頭辨識深蹲等動作，帶領使用者進行遊戲化居家訓練',
    makes: ['vision'],
    needs: [
      { cap: 'ai_infer', why: '動作辨識需在手機端即時運算，耗電與延遲待壓低' },
      { cap: 'crm', why: '訂閱續訂率偏低，缺少會員分群與召回系統' }
    ]
  };
  P['game_07'] = {
    name: '經典復刻發行線', use: '洽談授權並重製經典遊戲，向懷舊玩家銷售的發行服務',
    makes: ['publishing'],
    needs: [
      { cap: 'content_ip', why: '可重製的作品取決於能談到授權的原版權人與IP' },
      { cap: 'live_ops', why: '重製版上市後缺少社群經營與客服人力' }
    ]
  };
  P['game_08'] = {
    name: '口述造遊戲工坊', use: '讓兒童用口述描述玩法即可組出簡單遊戲的校園創作工具',
    makes: ['game_engine'],
    needs: [
      { cap: 'speech', why: '兒童口音與口語不標準，語音辨識錯誤率偏高' },
      { cap: 'ai_safety', why: '未成年人創作內容需要穩定的安全過濾與審核' }
    ]
  };
  P['game_09'] = {
    name: '街區解謎場次', use: '與商圈合作，讓玩家戴著AR眼鏡在街區完成解謎任務',
    makes: ['live_ops'],
    needs: [
      { cap: 'xr', why: '眼鏡設備取得不易，場域複製受限於頭戴裝置數量' },
      { cap: 'brand', why: '需要地方商圈與品牌通路協助擴點與導流' }
    ]
  };
  P['game_10'] = {
    name: '戰績教練分析', use: '分析競技遊戲對戰紀錄，替玩家與戰隊產出訓練建議報告',
    makes: ['esports'],
    needs: [
      { cap: 'data_label', why: '遊戲改版後需重新標註對戰事件，模型維護費時' },
      { cap: 'publishing', why: '對戰資料取得受原廠政策限制，需與發行商合作' }
    ]
  };
  P['game_11'] = {
    name: '親聲床邊故事', use: '以家長授權的聲音朗讀生成的兒童故事，供家庭每晚使用',
    makes: ['speech'],
    needs: [
      { cap: 'ai_safety', why: '聲紋資料保護與兒童內容審核是家長主要疑慮' },
      { cap: 'content_ip', why: '缺少優質、可授權的兒童故事素材與角色' }
    ]
  };
  P['game_12'] = {
    name: '票選互動劇場', use: '演員直播演出，觀眾付費投票決定劇情走向的互動戲劇平台',
    makes: ['live_ops'],
    needs: [
      { cap: 'payments_ecom', why: '即時付費票選需要穩定的小額支付與贊助串接' },
      { cap: 'crm', why: '觀眾回訪率不穩，缺少會員與忠誠度管理' }
    ]
  };
  P['game_13'] = {
    name: '貓嶼物語', use: '玩家經營貓咪城市的買斷制模擬遊戲，並規劃周邊授權',
    makes: ['content_ip'],
    needs: [
      { cap: 'publishing', why: '預約人數可觀，但缺少發行通路把預約轉為購買' },
      { cap: 'brand', why: '周邊授權需要成熟的品牌與實體通路合作' }
    ]
  };
  P['game_201'] = {
    name: '裸視光場顯示器', use: '提供免戴眼鏡的桌上型立體顯示器，並附開發套件與內容商店',
    makes: ['xr'],
    needs: [
      { cap: 'sensor', why: '視角追蹤需要高精度的眼動與距離感測元件' },
      { cap: 'content_ip', why: '可用內容數量少，需引進遊戲與影音內容' }
    ]
  };
  P['game_202'] = {
    name: '角憶記憶引擎', use: '授權給遊戲開發商，讓角色長期記住玩家互動的對話中介軟體',
    makes: ['rag'],
    needs: [
      { cap: 'ai_infer', why: '長期記憶使每次推論變長，客戶疑慮運算成本' },
      { cap: 'ai_safety', why: '角色行為可控性不足，需要模型稽核與內容護欄' }
    ]
  };
  P['game_203'] = {
    name: '環幕沉浸包廂', use: '以多面螢幕與動態追蹤打造的主題包廂，按場次向顧客收費',
    makes: ['xr'],
    needs: [
      { cap: 'vision', why: '多人動態追蹤的準確度依賴外部視覺演算法' },
      { cap: 'publishing', why: '內容更新成本高，需要穩定的內容授權供應來源' }
    ]
  };
  P['game_204'] = {
    name: '觸感回饋手套', use: '以微型致動器陣列模擬虛擬物件觸感，供訓練與遊戲使用',
    makes: ['gripper', 'xr'],
    needs: [
      { cap: 'battery', why: '致動器耗電高，小型電池的續航與重量難以兼顧' },
      { cap: 'antenna', why: '無線低延遲傳輸不穩，影響觸覺與畫面同步' }
    ]
  };
  P['game_205'] = {
    name: '銀髮電競聯賽', use: '為五十歲以上玩家規劃賽制、轉播與贊助的聯賽營運服務',
    makes: ['esports'],
    needs: [
      { cap: 'marketing', why: '受眾規模有限，贊助商需要更精準的觸及管道' },
      { cap: 'telehealth', why: '高齡參賽者的賽前健康評估缺乏專業醫療支援' }
    ]
  };
  P['game_206'] = {
    name: '劇情即時配樂器', use: '依遊戲劇情與玩家狀態即時生成背景音樂的授權中介軟體',
    makes: ['game_engine'],
    needs: [
      { cap: 'data_label', why: '缺少授權清楚且標註風格的音樂訓練資料' },
      { cap: 'content_ip', why: '生成音樂著作權歸屬不明，需要授權素材做支撐' }
    ]
  };
  P['game_207'] = {
    name: 'AI主持推理桌', use: '由AI擔任主持並生成劇本，授權實體店家按場次使用的推理遊戲',
    makes: ['agent'],
    needs: [
      { cap: 'ai_safety', why: '劇情邏輯漏洞與不當內容需要持續稽核與審查' },
      { cap: 'speech', why: '主持人需自然的語音互動，目前合成語音生硬' }
    ]
  };
  P['game_208'] = {
    name: '換芯掌機', use: '可更換機芯、可自行維修的復古風掌上遊戲機與獨立遊戲商店',
    makes: ['publishing'],
    needs: [
      { cap: 'battery', why: '電芯品質與供貨不穩，影響掌機續航與安全' },
      { cap: 'sourcing', why: '小量生產的零組件議價弱，製造品質不易穩定' }
    ]
  };
  P['game_209'] = {
    name: '團戰健身遊戲', use: '以鏡頭偵測體能動作，讓多人組隊對戰的訂閱制健身遊戲',
    makes: ['live_ops'],
    needs: [
      { cap: 'telehealth', why: '運動傷害風險需要專業的遠距評估與諮詢' },
      { cap: 'data_label', why: '動作辨識缺少大量標註的多人體態資料' }
    ]
  };
  P['game_210'] = {
    name: '授權聲音庫', use: '讓遊戲與影音業者使用已簽約配音員聲音，按次分潤的平台',
    makes: ['content_ip', 'speech'],
    needs: [
      { cap: 'kyc', why: '需確認聲音所有人身分，避免冒名上傳或授權糾紛' },
      { cap: 'ai_safety', why: '聲音遭濫用或偽造時，缺少偵測與稽核機制' }
    ]
  };
  P['game_211'] = {
    name: '即開即玩雲端遊戲', use: '以邊緣機房運算，讓玩家免下載、按時數付費玩遊戲的串流服務',
    makes: ['game_engine'],
    needs: [
      { cap: 'ai_chip', why: '大量並行畫面運算需要高效能的圖形與加速晶片' },
      { cap: 'publishing', why: '遊戲授權取得困難，需要發行商提供內容' }
    ]
  };
  P['game_212'] = {
    name: '偶語互動公仔', use: '內建語音模型、可與孩子聊天的角色桌上公仔與對話訂閱',
    makes: ['brand'],
    needs: [
      { cap: 'ai_infer', why: '雲端對話成本高，需要降低每次回應的運算費用' },
      { cap: 'content_ip', why: '角色授權有期限，熱度難以持續需要更多IP來源' }
    ]
  };
  P['game_213'] = {
    name: '外掛行為偵測服務', use: '以行為模型找出作弊帳號，供遊戲營運商年費訂閱使用',
    makes: ['threat_intel'],
    needs: [
      { cap: 'data_label', why: '外掛手法更新快，需持續取得標註過的作弊樣本' },
      { cap: 'live_ops', why: '誤判申訴量大，缺少客服與社群處理量能' }
    ]
  };
  P['game_214'] = {
    name: '文字成片創作站', use: '輸入文字描述即可生成動畫短片，並與創作者分潤的平台',
    makes: ['llm_core'],
    needs: [
      { cap: 'ai_chip', why: '影片生成運算量大，算力成本壓縮毛利' },
      { cap: 'ai_safety', why: '生成內容的著作權與侵權風險需要稽核機制' }
    ]
  };
  // ===== 食品農業 =====
  P['food_01'] = {
    name: '菌絲雞肉塊', use: '以菇類菌絲製成具纖維口感的替代雞肉，供素食與輕食餐廳',
    makes: ['alt_protein'],
    needs: [
      { cap: 'food_proc', why: '纖維成形與量產需要專用加工設備，產能受限' },
      { cap: 'cold_chain', why: '鮮品保存期短，配送餐廳需要穩定的冷藏運輸' }
    ]
  };
  P['food_02'] = {
    name: '貨櫃菜園租賃', use: '出租貨櫃型植物工廠並收購蔬菜香草，供餐廳與通路穩定採購',
    makes: ['ag_tech'],
    needs: [
      { cap: 'energy_soft', why: '電費是最大成本，需要用電預測與離峰調度' },
      { cap: 'solar', why: '以綠電降低電力成本與碳排，現無自有發電來源' }
    ]
  };
  P['food_03'] = {
    name: '黑水虻廚餘轉化廠', use: '用黑水虻處理餐廳廚餘，產出可供養殖場使用的蟲蛋白飼料',
    makes: ['ag_tech'],
    needs: [
      { cap: 'food_safety', why: '飼料法規要求檢驗重金屬與病原，缺少快速檢驗' },
      { cap: 'logistics', why: '廚餘需每日收運，缺少穩定的回收車隊與倉儲' }
    ]
  };
  P['food_04'] = {
    name: '耐泡珍珠配方', use: '供應連鎖飲料店口感保持更久的改良澱粉珍珠與配方',
    makes: ['food_proc'],
    needs: [
      { cap: 'food_safety', why: '添加物法規與殘留標準需要持續檢驗與合規' },
      { cap: 'sourcing', why: '澱粉原料價格波動，需要多元穩定的採購來源' }
    ]
  };
  P['food_05'] = {
    name: '葉片病害辨識App', use: '農民拍攝葉片即可判斷病害並獲得用藥建議的免費應用程式',
    makes: ['vision'],
    needs: [
      { cap: 'data_label', why: '病害影像需農業專家標註，準確度受標註量限制' },
      { cap: 'sourcing', why: '資材抽成收入需要農用資材供應商的採購網絡' }
    ]
  };
  P['food_06'] = {
    name: '培養牛排', use: '在生物反應槽中培養帶油花結構的牛肉，供高端餐飲與授權',
    makes: ['alt_protein', 'cell_gene'],
    needs: [
      { cap: 'lab_auto', why: '細胞培養流程仰賴人工，自動化可降低成本' },
      { cap: 'food_safety', why: '上市許可需完整的安全檢驗與可追溯資料' }
    ]
  };
  P['food_07'] = {
    name: '打烊折扣媒合平台', use: '把打烊前剩餘餐點以折扣價媒合給附近消費者的訂餐平台',
    makes: ['restaurant_soft'],
    needs: [
      { cap: 'last_mile', why: '低客單價難以負擔配送，需要城市內即時配送網路' },
      { cap: 'food_safety', why: '剩食的衛生責任需界定，缺少檢驗與保存標準' }
    ]
  };
  P['food_08'] = {
    name: '無牛牽絲起司', use: '以微生物發酵取得乳蛋白製成可融化牽絲的起司，供披薩餐飲',
    makes: ['alt_protein'],
    needs: [
      { cap: 'food_proc', why: '乳蛋白凝結與成形需要專用加工設備' },
      { cap: 'food_safety', why: '新式食品法規要求完整的安全驗證與檢驗' }
    ]
  };
  P['food_09'] = {
    name: '牛隻個體健康監測', use: '以項圈與影像辨識牛隻個體，異常時即時通知牧場主',
    makes: ['ag_tech'],
    needs: [
      { cap: 'battery', why: '項圈需數月續航，目前電池壽命與體積不易兼顧' },
      { cap: 'antenna', why: '牧場範圍大、訊號弱，需要穩定的長距離通訊模組' }
    ]
  };
  P['food_10'] = {
    name: '耐鹽稻種與契作', use: '提供可在鹽化土地栽培的稻種授權，並與農民契作收購',
    makes: ['ag_tech'],
    needs: [
      { cap: 'bio_data', why: '耐鹽性狀需基因與表現資料分析來加速育種' },
      { cap: 'brand', why: '米質風味需靠品牌與通路建立市場接受度' }
    ]
  };
  P['food_11'] = {
    name: '家常菜調理包', use: '把長輩提供的地方家常菜標準化為冷凍調理包，電商與通路銷售',
    makes: ['brand'],
    needs: [
      { cap: 'cold_chain', why: '冷凍配送成本高，影響毛利與偏遠地區供貨' },
      { cap: 'food_proc', why: '手作配方標準化需要量產用的調理與包裝設備' }
    ]
  };
  P['food_12'] = {
    name: '果園無人機授粉', use: '授粉昆蟲不足時，以無人機依果園面積提供精準授粉作業',
    makes: ['motion_ctrl'],
    needs: [
      { cap: 'battery', why: '無人機單次飛行時間短，作業效率受電池限制' },
      { cap: 'vision', why: '需辨識花期與花朵位置，才能驗證授粉成效' }
    ]
  };
  P['food_13'] = {
    name: '酒後代謝酵素飲', use: '以酵素配方協助酒後代謝，透過餐飲與超商通路銷售的機能飲料',
    makes: ['brand'],
    needs: [
      { cap: 'clinical_trial', why: '健康宣稱需要臨床試驗數據支持，現有研究不足' },
      { cap: 'food_safety', why: '配方成分與標示需合規檢驗，法規限制嚴格' }
    ]
  };
  P['food_201'] = {
    name: '手持甜度量測儀', use: '以近紅外線非破壞性量測水果甜度，供盤商與超市驗收分級',
    makes: ['sensor'],
    needs: [
      { cap: 'photonics', why: '近紅外光源與光譜元件的穩定度影響量測誤差' },
      { cap: 'data_label', why: '各品種需大量實測甜度樣本，才能建立校正模型' }
    ]
  };
  P['food_202'] = {
    name: '退冰變色標籤', use: '貼在貨品上，運送中若退冰即永久變色，並可掃碼追蹤的智慧標籤',
    makes: ['cold_chain'],
    needs: [
      { cap: 'logistics', why: '需物流業者願意導入並揭露紀錄，才能擴大使用' },
      { cap: 'vision', why: '掃碼時判讀標籤顏色的精度，受光線與角度影響' }
    ]
  };
  P['food_203'] = {
    name: '魚塭溶氧智控系統', use: '監測養殖池溶氧並自動控制水車，向養殖戶收取訂閱費',
    makes: ['ag_tech'],
    needs: [
      { cap: 'sensor', why: '海水環境腐蝕強，現有溶氧感測探頭壽命偏短' },
      { cap: 'antenna', why: '魚塭常斷訊，需穩定的無線通訊與備援模組' }
    ]
  };
  P['food_204'] = {
    name: '精準發酵乳清蛋白', use: '授權菌株並委託代工，供食品業者使用的發酵乳清蛋白原料',
    makes: ['alt_protein'],
    needs: [
      { cap: 'lab_auto', why: '菌株篩選與放大試驗仰賴人工，效率偏低' },
      { cap: 'food_proc', why: '發酵放大後的分離純化設備不足，單位成本偏高' }
    ]
  };
  P['food_205'] = {
    name: '餐點營養估算服務', use: '拍照辨識餐點並估算熱量營養，供企業健康方案按人數採用',
    makes: ['recsys'],
    needs: [
      { cap: 'data_label', why: '混合菜色需要大量標註影像，辨識誤差才能下降' },
      { cap: 'crm', why: '使用者持續記錄意願低，需要會員互動與提醒機制' }
    ]
  };
  P['food_206'] = {
    name: '屋頂蜂箱認養', use: '企業與家庭認養城市屋頂蜂箱，定期收到蜂蜜與養蜂報告',
    makes: ['ag_tech'],
    needs: [
      { cap: 'food_safety', why: '蜜源與成品需檢驗農藥與重金屬，確保可食用' },
      { cap: 'last_mile', why: '蜂蜜需分送大量家庭與企業，缺少配送網路' }
    ]
  };
  P['food_207'] = {
    name: '小田自走除草機', use: '以影像辨識作物與雜草，替小面積農地自動除草的服務機器人',
    makes: ['machine_vision'],
    needs: [
      { cap: 'actuator', why: '田間崎嶇地形需要耐用的馬達與傳動模組' },
      { cap: 'battery', why: '整天作業需要耐用且可快速更換的電池組' }
    ]
  };
  P['food_208'] = {
    name: '格外品蔬果麵', use: '收購形狀不合規格的蔬果，製成麵條與米餅並以自有品牌販售',
    makes: ['sourcing'],
    needs: [
      { cap: 'food_proc', why: '代工廠設備不一，原料季節性使品質難以穩定' },
      { cap: 'brand', why: '通路毛利被壓縮，缺少成熟品牌與通路能力' }
    ]
  };
  P['food_209'] = {
    name: '中央廚房投料系統', use: '依配方自動計量調味與投料，讓連鎖餐飲各店口味一致的設備',
    makes: ['food_proc', 'integration'],
    needs: [
      { cap: 'sensor', why: '黏稠醬料的流量與重量感測精度不足' },
      { cap: 'restaurant_soft', why: '需與配方與訂單系統串接，才能依門市需求投料' }
    ]
  };
  P['food_210'] = {
    name: '土壤微生物檢測', use: '農戶寄送土樣檢測微生物組成，並依結果推薦微生物肥料',
    makes: ['bio_data'],
    needs: [
      { cap: 'ag_tech', why: '增產效益需要更多田間試驗與感測資料佐證' },
      { cap: 'lab_auto', why: '土樣量增加，樣本前處理與定序仰賴人工' }
    ]
  };
  P['food_211'] = {
    name: '酵素法稀有糖', use: '以酵素轉化製程量產低熱量稀有糖，供飲料與食品廠作代糖',
    makes: ['food_proc'],
    needs: [
      { cap: 'lab_auto', why: '轉化酵素的篩選與製程優化需要高通量實驗' },
      { cap: 'food_safety', why: '食品原料核准需要完整的安全與純度檢驗資料' }
    ]
  };
  P['food_212'] = {
    name: '現採貨櫃農場機', use: '二手貨櫃改裝的植物工廠，附種植配方訂閱，供餐廳現採使用',
    makes: ['ag_tech'],
    needs: [
      { cap: 'sensor', why: '設備故障預警需要穩定的溫濕度與養液感測' },
      { cap: 'energy_soft', why: '電費影響餐廳使用意願，需要用電最佳化' }
    ]
  };
  P['food_213'] = {
    name: '水下蝦隻計數系統', use: '以水下影像清點蝦隻數量並估算體重，免去撈捕抽樣',
    makes: ['vision'],
    needs: [
      { cap: 'sensor', why: '混濁水質影響拍攝，需要更適合水下的成像元件' },
      { cap: 'data_label', why: '不同水質下的蝦隻影像缺乏標註，準確度難提升' }
    ]
  };
  P['food_214'] = {
    name: '熟齡易嚼軟食', use: '保留菜餚外形、可用舌頭壓碎的冷凍軟食，供安養機構使用',
    makes: ['food_proc'],
    needs: [
      { cap: 'cold_chain', why: '成形後的冷凍產品需穩定冷鏈送達安養機構' },
      { cap: 'food_safety', why: '外形近似原食材易誤認，標示與品質需外部驗證' }
    ]
  };
})(typeof window !== 'undefined' ? (window.G = window.G || {}) : (globalThis.G = globalThis.G || {}));
