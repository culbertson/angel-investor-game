// 玩家創業的產品概念
(function (G) {
  G.CONCEPTS = [

    // ───────── AI 模型與應用 ─────────
    { id: 'k_ai_1', ind: 'ai', name: '契約速覽', pitch: '把中小企業的合約與內規變成可提問、附出處的內部知識庫服務', use: '給沒有專職法務的中小企業，查詢合約條款與內部規定', makes: ['rag'],
      needs: [{ cap: 'llm_core', why: '自己沒有模型，只能租用外部模型，成本與品質受制於人' }, { cap: 'data_label', why: '缺少標好風險條款的合約資料來調校檢索結果' }], start: 1, tip: '起步便宜、客戶好找，但客戶一旦嫌答錯就會立刻退訂。' },
    { id: 'k_ai_2', ind: 'ai', name: '鄉音聽寫', pitch: '專攻台語與客語腔調的語音轉文字服務，並同步累積本土語料庫', use: '給醫院、公所與媒體，把口語訪談快速轉成逐字稿', makes: ['speech', 'data_label'],
      needs: [{ cap: 'ai_infer', why: '模型要在現場低成本即時執行，缺少推論最佳化' }, { cap: 'llm_core', why: '逐字稿後續摘要與校稿需要語言模型支援' }], start: 2, tip: '語料是護城河，但收音與授權同意書的成本比想像中高。' },
    { id: 'k_ai_3', ind: 'ai', name: '巡檢眼', pitch: '以普通攝影機即時辨識工地與廠區的安全帽、跌倒與危險動線', use: '給營造與製造現場主管，自動標示安全違規畫面', makes: ['vision'],
      needs: [{ cap: 'sensor', why: '夜間與粉塵環境下，一般鏡頭畫質不足以穩定辨識' }, { cap: 'ai_infer', why: '現場運算資源有限，模型太大跑不動' }], start: 2, tip: '工安需求明確、客戶願意付錢，但每個場域都要重新調校。' },
    { id: 'k_ai_4', ind: 'ai', name: '守門代理', pitch: '替企業的 AI 代理人設定權限與審核關卡，避免它亂下單或外洩資料', use: '給正在導入自動化流程的企業資訊部門，管控代理人行為', makes: ['agent', 'ai_safety'],
      needs: [{ cap: 'llm_core', why: '要測試各種模型的行為，需要穩定取得模型能力' }, { cap: 'identity', why: '權限控管要與企業既有帳號與存取系統串接' }], start: 2, tip: '趕上企業對代理人的疑慮，但大廠隨時可能把功能做進平台。' },
    { id: 'k_ai_5', ind: 'ai', name: '小店推薦引擎', pitch: '以輕量模型在低價主機上運行的個人化商品推薦服務', use: '給沒有資料團隊的中小電商，提高回購與加購金額', makes: ['recsys', 'ai_infer'],
      needs: [{ cap: 'data_label', why: '中小店家資料稀少又雜亂，需要清理與標註才能訓練' }, { cap: 'marketing', why: '缺少觸及店家客戶的通路與行銷經驗' }], start: 1, tip: '門檻低、可快速上線，但客戶小、單價低，成長要靠數量。' },

    // ───────── 晶片半導體 ─────────
    { id: 'k_chip_1', ind: 'chip', name: '近記憶運算卡', pitch: '把運算單元放進記憶體旁，降低邊緣推論耗電的加速晶片', use: '給監控與工業現場設備商，在低功耗下跑影像模型', makes: ['ai_chip', 'memory'],
      needs: [{ cap: 'eda', why: '小團隊買不起整套設計與驗證工具，流片風險高' }, { cap: 'packaging', why: '記憶體與運算晶粒的整合封裝產能難以取得' }], start: 3, tip: '技術有想像空間，但流片一次就是幾千萬，錯不起。' },
    { id: 'k_chip_2', ind: 'chip', name: '老化測試平台', pitch: '為小量多樣的晶片與模組打造低成本高溫老化與可靠度測試機台', use: '給中小 IC 設計公司與模組廠，縮短驗證排隊時間', makes: ['test_equip'],
      needs: [{ cap: 'analog', why: '精準的電源與量測電路自己做不出來，仰賴外購' }, { cap: 'machine_vision', why: '自動判讀外觀與接點瑕疵需要工業視覺能力' }], start: 2, tip: '客戶穩定、毛利中等，但單價高、銷售週期很長。' },
    { id: 'k_chip_3', ind: 'chip', name: '微氣體感測晶片', pitch: '以微機電製程做出體積小、可量產的空氣品質與氣體感測晶片', use: '給家電、智慧建築與穿戴裝置廠商，嵌入式量測環境氣體', makes: ['sensor', 'analog'],
      needs: [{ cap: 'wafer_mat', why: '敏感層所需的特殊材料來源少，品質不穩' }, { cap: 'packaging', why: '氣體感測封裝需要開孔與防污設計，代工意願低' }], start: 2, tip: '應用面廣、客戶多，但每個客戶都要求自己的規格。' },
    { id: 'k_chip_4', ind: 'chip', name: '毫米波天線模組', pitch: '為無人機與工業設備設計小型化毫米波天線與射頻前端模組', use: '給設備製造商，取代昂貴的進口射頻模組', makes: ['antenna'],
      needs: [{ cap: 'chip_design', why: '射頻前端晶片自己不會設計，只能買現成方案' }, { cap: 'test_equip', why: '毫米波量測設備昂貴，打樣只能排隊外包' }], start: 2, tip: '趕得上高頻通訊需求，但量測與調校耗時，認證也慢。' },
    { id: 'k_chip_5', ind: 'chip', name: '輕光互連', pitch: '以矽光子技術縮短伺服器之間的資料傳輸距離與耗電', use: '給資料中心設備商，提供高頻寬低耗電的光收發模組', makes: ['photonics', 'packaging'],
      needs: [{ cap: 'chip_design', why: '驅動光元件的控制晶片缺少自有設計能力' }, { cap: 'test_equip', why: '光對準與高速量測設備昂貴，產線無法自建' }], start: 3, tip: '市場需求火熱、上限很高，但設備投資與量產良率極吃資金。' },

    // ───────── 生技醫療 ─────────
    { id: 'k_bio_1', ind: 'bio', name: '舊藥新用平台', pitch: '以計算方式在已上市藥物中篩選新適應症，再授權給藥廠開發', use: '給中小型藥廠與研究機構，縮短新用途的前期驗證', makes: ['drug_disc'],
      needs: [{ cap: 'bio_data', why: '缺少足夠的臨床與基因資料來支持篩選結果' }, { cap: 'clinical_trial', why: '要有人幫忙設計並執行早期人體試驗才能授權' }], start: 3, tip: '靠專利與授權賺錢，但離收入很遠，長期燒錢。' },
    { id: 'k_bio_2', ind: 'bio', name: '居家快篩套組', pitch: '提供在家即可採檢、十五分鐘出結果的慢性病與感染篩檢套組', use: '給藥局與診所通路，銷售讀取器與一次性試劑', makes: ['diagnostics', 'med_device'],
      needs: [{ cap: 'sensor', why: '讀取器的光學與電化學感測元件需要穩定供應' }, { cap: 'clinical_trial', why: '取得許可前要有足夠的臨床比對數據' }], start: 2, tip: '耗材可持續銷售，但法規審查與臨床驗證是第一道關卡。' },
    { id: 'k_bio_3', ind: 'bio', name: '居家試驗平台', pitch: '讓受試者在家完成問診、量測與回診的分散式臨床試驗服務', use: '給藥廠與受託研究機構，降低收案成本與受試者流失', makes: ['telehealth', 'clinical_trial'],
      needs: [{ cap: 'med_device', why: '居家量測需要經過許可的穿戴與量測設備' }, { cap: 'cloud_sec', why: '受試者資料屬高敏感資料，需要嚴謹的雲端保護' }], start: 2, tip: '客戶是藥廠，單案金額大，但驗證與稽核壓力也大。' },
    { id: 'k_bio_4', ind: 'bio', name: '超音波判讀輔助', pitch: '以影像演算法輔助基層醫師判讀甲狀腺與乳房超音波影像', use: '給地區醫院與診所，補足放射科人力不足的缺口', makes: ['med_imaging', 'bio_data'],
      needs: [{ cap: 'vision', why: '影像分析核心演算法自己的團隊經驗不足' }, { cap: 'data_label', why: '需要大量醫師標註的影像，標註成本高昂' }], start: 2, tip: '需求真實，但要拿到醫材軟體許可，醫院導入也很慢。' },
    { id: 'k_bio_5', ind: 'bio', name: '桌上型細胞工作站', pitch: '把細胞培養與換液流程自動化的小型封閉式實驗工作站', use: '給大學實驗室與細胞治療新創，節省人工操作與污染風險', makes: ['lab_auto', 'cell_gene'],
      needs: [{ cap: 'actuator', why: '精準移液與搬運需要穩定的小型傳動模組' }, { cap: 'machine_vision', why: '要自動判讀細胞生長狀態，缺乏影像檢測能力' }], start: 3, tip: '賣設備也賣耗材，但研發週期長，客戶採購預算有限。' },

    // ───────── 電商零售 ─────────
    { id: 'k_ecom_1', ind: 'ecom', name: '利基自有品牌', pitch: '鎖定寵物與戶外小眾族群，自行設計並販售自有品牌用品', use: '給特定興趣的網路族群，提供比大品牌更貼近需求的商品', makes: ['brand', 'sourcing'],
      needs: [{ cap: 'marketing', why: '預算有限，不懂如何有效投放廣告與經營社群' }, { cap: 'logistics', why: '訂單變多後，倉儲與出貨速度跟不上' }], start: 1, tip: '門檻低、現金週轉快，但容易被大賣家抄款跟價。' },
    { id: 'k_ecom_2', ind: 'ecom', name: '社區即時送', pitch: '以兼職騎手與社區據點，提供一小時內到貨的生鮮與日用品配送', use: '給都會區住戶與在地商家，補足大平台沒顧到的鄰里需求', makes: ['last_mile'],
      needs: [{ cap: 'micro_mobility', why: '要有足夠且低成本的電動機車與單車運力' }, { cap: 'fleet_mgmt', why: '派單與路線調度缺少成熟的軟體系統' }], start: 2, tip: '密度夠才賺錢，初期補貼與騎手流動率都是考驗。' },
    { id: 'k_ecom_3', ind: 'ecom', name: '智慧小倉', pitch: '以機器人與軟體讓中小賣家共用的小型智慧倉儲與代出貨服務', use: '給電商賣家，免自租倉庫就能快速出貨', makes: ['logistics'],
      needs: [{ cap: 'motion_ctrl', why: '倉內搬運機器人的導航與避障需要成熟的控制能力' }, { cap: 'fleet_mgmt', why: '多台機器人同時作業需要調度軟體' }], start: 3, tip: '規模起來後成本很有競爭力，但先要投入倉庫與設備。' },
    { id: 'k_ecom_4', ind: 'ecom', name: '跨境一站結帳', pitch: '幫小賣家同時支援多幣別結帳、關稅試算與海外退貨的整合服務', use: '給想賣到海外的中小品牌，省去各國金流與稅務設定', makes: ['cross_border', 'payments_ecom'],
      needs: [{ cap: 'payments', why: '跨境收款與清算要有金融機構的通道' }, { cap: 'regtech', why: '各國稅務與洗錢規範複雜，合規容易出紕漏' }], start: 2, tip: '痛點明確，但各國法規一變就得跟著改。' },
    { id: 'k_ecom_5', ind: 'ecom', name: '常客經營家', pitch: '協助實體店家把零散的消費紀錄整合成會員，並自動發送回購優惠', use: '給餐飲、美容與零售門市，提高老客戶回購率', makes: ['crm', 'marketing'],
      needs: [{ cap: 'recsys', why: '要針對不同客人推薦合適優惠，缺少推薦演算法' }, { cap: 'llm_core', why: '自動撰寫訊息與客服回覆需要語言模型' }], start: 1, tip: '訂閱收費穩定，但店家流失快，要持續找新客戶。' },

    // ───────── 金融科技 ─────────
    { id: 'k_fintech_1', ind: 'fintech', name: '遠端開戶驗證', pitch: '以人臉與證件比對，讓小型金融業者在手機上完成開戶與法遵檢查', use: '給小型券商、支付與借貸業者，降低臨櫃成本', makes: ['kyc', 'regtech'],
      needs: [{ cap: 'vision', why: '活體偵測與證件辨識需要準確的影像演算法' }, { cap: 'cloud_sec', why: '客戶身分資料外洩會直接斷送生意' }], start: 2, tip: '客戶有法遵壓力、需求穩定，但資安與誤判責任重。' },
    { id: 'k_fintech_2', ind: 'fintech', name: '小店週轉貸', pitch: '依店家的收款流水與進貨紀錄核貸，提供短期營運週轉資金', use: '給收款量穩定但缺乏抵押品的小店與攤商', makes: ['lending', 'payments'],
      needs: [{ cap: 'payments_ecom', why: '要取得店家交易流水當作授信依據，需串接收款服務' }, { cap: 'regtech', why: '放款業務的監理申報與反洗錢要求繁瑣' }], start: 3, tip: '資金成本與壞帳決定存亡，景氣轉差時風險放大。' },
    { id: 'k_fintech_3', ind: 'fintech', name: '退休規劃管家', pitch: '依年齡、收入與風險承受度，自動配置長期退休投資組合的理財服務', use: '給三十到四十五歲上班族，小額定期投資', makes: ['wealth'],
      needs: [{ cap: 'llm_core', why: '要用自然語言解釋建議並回答客戶問題' }, { cap: 'regtech', why: '投資顧問的廣告與適合度規範多，需要合規協助' }], start: 2, tip: '資產規模才是收入，前期獲客成本很高。' },
    { id: 'k_fintech_4', ind: 'fintech', name: '行車險按里程', pitch: '依實際行駛里程與駕駛行為計費的小型商用車保險', use: '給小物流公司與外送車隊，讓保費貼近真實風險', makes: ['insurtech'],
      needs: [{ cap: 'telematics', why: '取得行駛里程與駕駛行為需要車載資料' }, { cap: 'vision', why: '理賠時要自動判讀事故照片與影像' }], start: 2, tip: '核保資料是優勢，但要有持牌保險公司才能承保。' },
    { id: 'k_fintech_5', ind: 'fintech', name: '合作社雲端核心', pitch: '為信用合作社與小型金融機構提供按月計費的雲端核心帳務系統', use: '給無力自建系統的小型金融機構，取代老舊主機', makes: ['core_banking'],
      needs: [{ cap: 'cloud_sec', why: '金融業的雲端安全要求高，客戶會嚴格稽核' }, { cap: 'identity', why: '行員權限與交易授權需要完整的身分管理' }], start: 3, tip: '一旦導入客戶就不太換，但銷售期長、出錯代價極高。' },

    // ───────── 能源 ─────────
    { id: 'k_energy_1', ind: 'energy', name: '梯次電池儲能', pitch: '回收電動車退役電池重組為工廠用的小型儲能櫃', use: '給有尖離峰電價差的中小工廠，降低電費支出', makes: ['battery', 'grid'],
      needs: [{ cap: 'power_elec', why: '儲能櫃的逆變器與充放電模組要外購或另行開發' }, { cap: 'energy_soft', why: '需要電價預測與調度軟體才能算出節省的電費' }], start: 2, tip: '成本比新電池低，但電池來源與安全認證都不穩。' },
    { id: 'k_energy_2', ind: 'energy', name: '廠房屋頂光電包案', pitch: '免費為工廠架設屋頂太陽能，並以長期購電合約收取電費', use: '給有大面積屋頂的製造廠，降低用電成本', makes: ['solar'],
      needs: [{ cap: 'lending', why: '前期建置成本高，需要專案融資才能擴張案場' }, { cap: 'energy_soft', why: '要監控發電量與維運，才能向客戶證明效益' }], start: 2, tip: '現金流穩定、風險可預測，但資金需求大、成長受限於融資。' },
    { id: 'k_energy_3', ind: 'energy', name: '社區充電網', pitch: '協助老舊大樓安裝共用充電樁，並提供停車位分時計費', use: '給大樓管委會與住戶，解決電動車回家沒有充電位的問題', makes: ['ev_charge', 'power_elec'],
      needs: [{ cap: 'payments_ecom', why: '分時計費與電子支付需要串接成熟的金流服務' }, { cap: 'grid', why: '大樓契約容量有限，需要配合調度與儲能設備' }], start: 1, tip: '需求明確、單點投資小，但每棟大樓都要處理住戶協調。' },
    { id: 'k_energy_4', ind: 'energy', name: '工廠碳排儀表板', pitch: '自動蒐集電表與設備資料，替中小工廠計算產品碳足跡的軟體', use: '給被大客戶要求提供碳排資料的出口供應商', makes: ['energy_soft'],
      needs: [{ cap: 'sensor', why: '要在舊設備上裝量測元件才能取得即時用電資料' }, { cap: 'cloud_sec', why: '客戶生產資料屬機密，需要完整的資料保護' }], start: 1, tip: '客戶受法規與供應鏈壓力推動，但容易被大型軟體廠擠壓。' },
    { id: 'k_energy_5', ind: 'energy', name: '小型電解製氫機', pitch: '開發可放在工廠內的小型電解製氫設備，供應現場用氫', use: '給需要少量高純度氫氣的電子與金屬加工廠', makes: ['hydrogen'],
      needs: [{ cap: 'power_elec', why: '電解槽需要高效率的大電流整流與電源模組' }, { cap: 'test_equip', why: '耐久與安全測試設備昂貴，只能委外量測' }], start: 3, tip: '潛在市場大，但成本與安全認證門檻高，回收期很長。' },

    // ───────── 機器人 ─────────
    { id: 'k_robot_1', ind: 'robot', name: '精巧關節模組', pitch: '把馬達、減速器與驅動器整合成小型模組的機器人關節', use: '給服務與輔助機器人製造商，取代昂貴的進口關節', makes: ['actuator'],
      needs: [{ cap: 'sensor', why: '關節內的角度與扭矩感測元件需要高精度供應' }, { cap: 'power_elec', why: '驅動器的功率電路與控制晶片仰賴外部供應' }], start: 2, tip: '各家機器人都需要，但精度與壽命的驗證要花很長時間。' },
    { id: 'k_robot_2', ind: 'robot', name: '觸覺夾爪', pitch: '能感受力道並抓取不規則形狀與柔軟物品的多指機械夾爪', use: '給電子組裝與食品包裝產線，處理柔軟易碎的物品', makes: ['gripper'],
      needs: [{ cap: 'sensor', why: '指尖的力與滑動感測元件需要高靈敏度的材料' }, { cap: 'actuator', why: '小型多指結構需要微型且耐用的傳動零件' }], start: 2, tip: '解決實際痛點，但客戶產線各異，客製化量很大。' },
    { id: 'k_robot_3', ind: 'robot', name: '外觀瑕疵檢測', pitch: '以多角度光源與影像模型，替小型零件產線自動檢出表面瑕疵', use: '給精密機械與五金加工廠，取代人工目檢', makes: ['machine_vision'],
      needs: [{ cap: 'vision', why: '瑕疵種類繁多，需要成熟的影像辨識演算法' }, { cap: 'data_label', why: '瑕疵樣本稀少，要大量標註才能訓練出可用模型' }], start: 1, tip: '導入快、投資報酬易算，但每家工廠要重新蒐集樣本。' },
    { id: 'k_robot_4', ind: 'robot', name: '搬運車隊大腦', pitch: '讓不同廠牌的搬運機器人在同一個廠區統一接單與避讓的調度系統', use: '給同時使用多品牌機器人的倉儲與工廠', makes: ['robot_os', 'fleet_mgmt'],
      needs: [{ cap: 'antenna', why: '廠區訊號死角多，機器人連線不穩需要更好的射頻模組' }, { cap: 'motion_ctrl', why: '各廠牌車輛的底層導航與避障要依賴外部技術' }], start: 2, tip: '軟體毛利高，但需要各家機器人廠願意開放介面。' },
    { id: 'k_robot_5', ind: 'robot', name: '產線自動化改造', pitch: '替中小工廠規劃並安裝低成本的機械手臂與輸送單元', use: '給缺工的中小製造廠，一條線一條線逐步自動化', makes: ['integration', 'motion_ctrl'],
      needs: [{ cap: 'gripper', why: '每個工件都需要合適的夾具，自製成本高' }, { cap: 'machine_vision', why: '定位與檢測需要現成可靠的視覺系統' }], start: 1, tip: '靠專案收入起步快，但很吃人力，擴張速度有限。' },

    // ───────── 太空 ─────────
    { id: 'k_space_1', ind: 'space', name: '立方衛星平台', pitch: '標準化小衛星本體與電力、姿態控制模組，縮短衛星開發時程', use: '給大學與新創的衛星任務，提供可直接搭載的載具', makes: ['sat_bus'],
      needs: [{ cap: 'propulsion', why: '軌道維持與離軌需要推進系統，自己做不出來' }, { cap: 'battery', why: '太空級電池的供應有限，認證與運送都很困難' }], start: 2, tip: '客戶多為研究與新創，單價不高但可累積飛行履歷。' },
    { id: 'k_space_2', ind: 'space', name: '農地遙測服務', pitch: '以小衛星影像與模型，估算作物生長與病蟲害風險的訂閱服務', use: '給大型農場、保險業與糧商，掌握產量與損失', makes: ['earth_obs'],
      needs: [{ cap: 'sat_bus', why: '自己沒有衛星，必須向外採購衛星平台或影像' }, { cap: 'vision', why: '影像要判讀作物狀態，需要專門的影像演算法' }], start: 2, tip: '資料可長期賣給多種客戶，但前期要大量投資取得影像來源。' },
    { id: 'k_space_3', ind: 'space', name: '共用地面站', pitch: '把閒置的地面天線串成網路，向小衛星業者按次出租通訊時段', use: '給沒有自建地面站的小衛星營運商', makes: ['ground_station'],
      needs: [{ cap: 'antenna', why: '要追蹤低軌衛星，需要高增益且可轉向的天線模組' }, { cap: 'cloud_sec', why: '衛星指令與資料傳輸若遭入侵，客戶會直接解約' }], start: 1, tip: '輕資產、客戶增長有限，但現金流可預期。' },
    { id: 'k_space_4', ind: 'space', name: '小衛星電推進器', pitch: '體積小、耗電低的電推進器，讓小衛星可長期維持軌道', use: '給低軌通訊與遙測衛星業者，延長衛星壽命', makes: ['propulsion', 'space_mat'],
      needs: [{ cap: 'power_elec', why: '推進器需要穩定的高壓電源模組才能點火' }, { cap: 'test_equip', why: '真空與長時間燃燒測試需要昂貴的專用設備' }], start: 3, tip: '技術門檻高、客戶少，一旦獲得飛行驗證就很有優勢。' },
    { id: 'k_space_5', ind: 'space', name: '微型運載火箭', pitch: '專門發射一百公斤以下衛星的小型火箭與發射服務', use: '給小衛星業者，提供不需與大火箭拼裝的專屬發射', makes: ['launch'],
      needs: [{ cap: 'propulsion', why: '發動機是火箭核心，自行研發花費驚人' }, { cap: 'space_mat', why: '輕量化箭體需要碳纖維複材與耐高溫材料' }], start: 3, tip: '上限極高但失敗成本也高，一次發射失利可能就此終結。' },

    // ───────── 遊戲娛樂 ─────────
    { id: 'k_game_1', ind: 'game', name: '輕量網頁引擎', pitch: '專為手機瀏覽器設計的輕量 3D 遊戲引擎與素材工具', use: '給獨立遊戲團隊，免下載即可上線的小品遊戲', makes: ['game_engine'],
      needs: [{ cap: 'llm_core', why: '要加入 AI 輔助生成素材與程式碼的功能' }, { cap: 'publishing', why: '缺少讓開發者作品被看見的發行與推廣管道' }], start: 1, tip: '開發者要用才有價值，競爭者有大廠與開源專案。' },
    { id: 'k_game_2', ind: 'game', name: '本土神話角色', pitch: '以台灣民間傳說為本，打造可授權的角色與世界觀 IP', use: '給遊戲、動畫與周邊廠商，提供有辨識度的原創角色', makes: ['content_ip'],
      needs: [{ cap: 'publishing', why: '缺少把作品推向市場的發行夥伴與通路' }, { cap: 'marketing', why: '新 IP 沒有知名度，要有人幫忙累積曝光' }], start: 1, tip: '起步便宜，但要花很久才可能走紅，授權收入不穩。' },
    { id: 'k_game_3', ind: 'game', name: '獨立遊戲代理發行', pitch: '替小型團隊代理亞洲地區的上架、本地化與廣告投放', use: '給缺乏發行經驗的獨立開發者，分潤合作', makes: ['publishing'],
      needs: [{ cap: 'payments_ecom', why: '各地儲值與支付方式不一，串接成本高' }, { cap: 'cross_border', why: '多國上架涉及稅務與語言在地化' }], start: 2, tip: '看選品眼光，爆款能賺很多，但多數作品賺不回成本。' },
    { id: 'k_game_4', ind: 'game', name: '景點擴增導覽', pitch: '用手機鏡頭疊加歷史場景與角色的景點與博物館導覽', use: '給觀光與文化單位，提升遊客停留時間與消費', makes: ['xr'],
      needs: [{ cap: 'sensor', why: '精準定位與空間掃描依賴手機與裝置的感測元件' }, { cap: 'content_ip', why: '導覽內容需要有趣的角色與故事腳本' }], start: 2, tip: '客戶多為政府標案，預算穩定但週期長。' },
    { id: 'k_game_5', ind: 'game', name: '校園電競聯賽', pitch: '籌辦高中與大專校際電競賽事，並經營選手與直播社群', use: '給學校與贊助商，提供賽事、轉播與選手培訓', makes: ['esports', 'live_ops'],
      needs: [{ cap: 'marketing', why: '要吸引贊助商與觀眾，需要行銷與品牌經營' }, { cap: 'speech', why: '直播的即時字幕與多語轉播需要語音技術' }], start: 1, tip: '社群黏著度高，但收入多靠贊助，易受景氣影響。' },

    // ───────── 食品農業 ─────────
    { id: 'k_food_1', ind: 'food', name: '溫室環控系統', pitch: '以感測器與雲端控制，替小型溫室自動調節溫濕度與灌溉', use: '給中小農場與設施栽培者，穩定產量並節省人力', makes: ['ag_tech'],
      needs: [{ cap: 'sensor', why: '土壤與環境感測元件在潮濕環境下容易故障' }, { cap: 'solar', why: '偏遠農地電力不穩，需要離網的太陽能供電' }], start: 1, tip: '農民接受度是關鍵，示範成功後口碑傳得快。' },
    { id: 'k_food_2', ind: 'food', name: '小量冷鏈共配', pitch: '整合多家小型食品業者的冷藏貨量，共同配送以降低單價', use: '給小型食品廠與農產品牌，不必自養冷藏車隊', makes: ['cold_chain'],
      needs: [{ cap: 'battery', why: '冷藏車與保冷箱需要穩定耐用的電池供電' }, { cap: 'fleet_ops', why: '多點配送的車隊調度與維修缺少經驗' }], start: 2, tip: '密度越高越賺，但冷藏設備與斷鏈損失是隱藏成本。' },
    { id: 'k_food_3', ind: 'food', name: '發酵蛋白原料', pitch: '以精準發酵生產乳蛋白與蛋白質粉，供食品廠作為原料', use: '給烘焙、乳品與營養補充品牌，取代動物來源原料', makes: ['alt_protein'],
      needs: [{ cap: 'lab_auto', why: '菌株篩選與培養條件需要大量自動化實驗' }, { cap: 'food_safety', why: '新原料要通過食品安全查驗才能上市' }], start: 3, tip: '放大量產的成本是最大關卡，需要長期資金支撐。' },
    { id: 'k_food_4', ind: 'food', name: '食安快篩線', pitch: '為食品廠提供農藥殘留與過敏原快篩設備，並同步整合包裝檢查', use: '給中小食品加工廠，在出貨前自我檢驗', makes: ['food_safety', 'food_proc'],
      needs: [{ cap: 'diagnostics', why: '快篩試劑的敏感度與穩定度需要專業開發' }, { cap: 'machine_vision', why: '包裝封口與標示檢查需要視覺檢測能力' }], start: 2, tip: '食安事件後需求暴增，平時則要靠法規與客戶內控推動。' },
    { id: 'k_food_5', ind: 'food', name: '連鎖餐飲後台', pitch: '整合點餐、庫存與食材叫貨的小型連鎖餐飲營運系統', use: '給三到二十家分店的餐飲老闆，降低食材浪費', makes: ['restaurant_soft'],
      needs: [{ cap: 'payments_ecom', why: '點餐系統需要穩定串接各種支付與外送平台' }, { cap: 'recsys', why: '要預測客流與備料量，需要推薦與預測演算法' }], start: 1, tip: '月租穩定，但餐飲業倒閉率高，客戶流失快。' },

    // ───────── 資安 ─────────
    { id: 'k_security_1', ind: 'security', name: '輕量端點防護', pitch: '針對中小企業電腦的勒索軟體偵測與一鍵隔離服務', use: '給沒有資安人員的中小企業，由我們代為監控處置', makes: ['edr'],
      needs: [{ cap: 'threat_intel', why: '缺少最新攻擊樣態資料，防護規則容易落後' }, { cap: 'ai_infer', why: '端點上要輕量運行偵測模型，不能拖慢電腦' }], start: 1, tip: '客戶需求大但單價低，要靠經銷夥伴衝量。' },
    { id: 'k_security_2', ind: 'security', name: '無密碼登入', pitch: '以通行密鑰與裝置驗證取代密碼的企業登入服務', use: '給員工常被釣魚攻擊的中型企業，減少帳號盜用', makes: ['identity'],
      needs: [{ cap: 'kyc', why: '新進員工與外包人員的身分驗證需要可靠比對' }, { cap: 'cloud_sec', why: '登入服務本身是攻擊目標，需要雲端防護配套' }], start: 2, tip: '與大型身分平台競爭，需要靠整合彈性取勝。' },
    { id: 'k_security_3', ind: 'security', name: '加密遷移顧問', pitch: '盤點企業雲端環境的設定缺失，並規劃升級為抗量子加密', use: '給金融與醫療業者，提前因應加密標準更新', makes: ['cloud_sec', 'pqc'],
      needs: [{ cap: 'llm_core', why: '自動讀懂複雜的雲端設定與設計文件需要語言模型' }, { cap: 'identity', why: '金鑰與存取權限管理必須與企業身分系統整合' }], start: 2, tip: '趕在標準與法規之前先卡位，但客戶預算要等時程逼近才釋出。' },
    { id: 'k_security_4', ind: 'security', name: '紅隊與情資', pitch: '提供模擬攻擊服務，並把測試中發現的攻擊手法整理成預警情資', use: '給金融與電商客戶，找出弱點並提早預警攻擊', makes: ['pentest', 'threat_intel'],
      needs: [{ cap: 'agent', why: '要把重複的測試流程自動化，才能降低人力成本' }, { cap: 'data_label', why: '要整理與分類大量攻擊資料，才能提供情資' }], start: 2, tip: '靠專業人才吃飯，口碑好就能接案，但人才難擴張。' },
    { id: 'k_security_5', ind: 'security', name: '工廠網路護城河', pitch: '替老舊工廠設備建立網路隔離與異常行為監測的工控資安方案', use: '給無法隨便更新系統的製造廠與水電設施', makes: ['ot_security'],
      needs: [{ cap: 'edr', why: '工控電腦同樣需要端點偵測，但缺少適用工具' }, { cap: 'integration', why: '要實際進廠施工與設備配合，需要自動化整合經驗' }], start: 2, tip: '合規與供應鏈要求會推動需求，現場導入則十分繁瑣。' },

    // ───────── 交通移動 ─────────
    { id: 'k_mobility_1', ind: 'mobility', name: '電動貨運三輪', pitch: '專為城市小件貨運與最後一段配送設計的電動三輪貨車', use: '給外送與社區商家，降低燃料與停車成本', makes: ['micro_mobility'],
      needs: [{ cap: 'battery', why: '續航與壽命取決於電池，自己無法穩定取得電芯' }, { cap: 'power_elec', why: '馬達控制器與充電模組需要可靠的電力電子零件' }], start: 1, tip: '成本低、容易起步，但銷量受都市路權與補貼政策影響。' },
    { id: 'k_mobility_2', ind: 'mobility', name: '外送換電站', pitch: '為外送騎手提供電池租賃與自助換電的服務網路', use: '給大量外送騎手，節省充電等待時間', makes: ['battery_swap'],
      needs: [{ cap: 'battery', why: '換電網路需要大量標準化電池，採購成本高' }, { cap: 'grid', why: '站點用電尖峰高，需要配套的儲能與電網調度' }], start: 2, tip: '站點密度決定成敗，早期要先投入大量設備。' },
    { id: 'k_mobility_3', ind: 'mobility', name: '低成本車用光達', pitch: '以固態光學結構降低成本、適合低速車輛的短距離車用光達', use: '給商用車與低速載具廠商，補足相機偵測死角', makes: ['lidar'],
      needs: [{ cap: 'photonics', why: '雷射與接收光學元件需要先進光電技術' }, { cap: 'packaging', why: '光學模組的對準與封裝良率直接影響成本' }], start: 3, tip: '市場競爭者多，必須靠價格與車規認證才能突圍。' },
    { id: 'k_mobility_4', ind: 'mobility', name: '車隊健診盒', pitch: '安裝在車上的診斷盒，回報故障碼、駕駛行為並預測維修時機', use: '給物流與租賃業者，降低車輛停駛與維修成本', makes: ['telematics', 'fleet_ops'],
      needs: [{ cap: 'sensor', why: '要讀取振動與溫度等資料，需要額外感測元件' }, { cap: 'antenna', why: '車輛行經山區與地下室時，需要穩定的通訊模組' }], start: 1, tip: '硬體加訂閱模式，客戶好懂，但需要長期的售後支援。' },
    { id: 'k_mobility_5', ind: 'mobility', name: '園區自駕接駁', pitch: '在封閉園區與機場提供低速無人接駁車的營運服務', use: '給科學園區、機場與大型社區，補足人力與路線', makes: ['autonomy'],
      needs: [{ cap: 'lidar', why: '感知系統需要穩定且負擔得起的光達' }, { cap: 'vision', why: '辨識行人與號誌需要精準的影像演算法' }], start: 3, tip: '封閉場域較容易落地，但安全責任與營運成本不輕。' }
  ];
})(typeof window !== 'undefined' ? (window.G = window.G || {}) : (globalThis.G = globalThis.G || {}));
