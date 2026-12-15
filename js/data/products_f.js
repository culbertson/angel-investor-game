// 產品資料（資安、交通移動）
(function (G) {
  var P = (G.PRODUCTS = G.PRODUCTS || {});

  // ===== 資安 =====
  P['security_01'] = {
    name: '會議深偽即時預警',
    use: '替企業財務部門在視訊會議中即時辨識換臉與變聲，攔截假冒主管的轉帳指令',
    makes: ['vision'],
    needs: [
      { cap: 'threat_intel', why: '新型生成技術更新快，缺乏持續的攻擊樣態情報' },
      { cap: 'data_label', why: '缺少大量標註過的深偽與真實影片樣本，偵測率難提升' }
    ]
  };
  P['security_02'] = {
    name: '自動紅隊測試平台',
    use: '以 AI 持續對企業對外資產模擬攻擊，在事故發生前列出可被利用的弱點',
    makes: ['pentest', 'agent'],
    needs: [
      { cap: 'threat_intel', why: '攻擊腳本要跟上最新手法，缺少穩定的情報來源' },
      { cap: 'llm_core', why: '誤報判讀仰賴外部模型，成本與可控性受限' }
    ]
  };
  P['security_03'] = {
    name: '節奏認證登入套件',
    use: '讓企業員工免密碼登入，以打字節奏持續確認使用者身分',
    makes: ['identity'],
    needs: [
      { cap: 'kyc', why: '誤拒時需要證件或臉部驗證作為備援，自行建置成本高' },
      { cap: 'ai_safety', why: '缺少對誤拒率與群體偏誤的獨立稽核與驗證' }
    ]
  };
  P['security_04'] = {
    name: '勒索復原守衛',
    use: '替中小企業偵測勒索軟體加密行為，並自動還原被加密的檔案',
    makes: ['edr'],
    needs: [
      { cap: 'threat_intel', why: '新型勒索手法出現後，偵測規則更新總是慢一步' },
      { cap: 'memory', why: '備份快照的儲存與讀寫成本偏高，壓縮了毛利' }
    ]
  };
  P['security_05'] = {
    name: '擬真誘捕沙盒',
    use: '替大型企業佈建擬真的假主機與假帳號，拖延入侵者並蒐集其行為紀錄',
    makes: ['threat_intel'],
    needs: [
      { cap: 'llm_core', why: '要大量生成像真的檔案與郵件，缺少可控的生成模型' },
      { cap: 'cloud_sec', why: '誘捕環境多部署於雲端，缺乏雲端環境的隔離與設定管理' }
    ]
  };
  P['security_06'] = {
    name: '代理人權限管控台',
    use: '替資安單位管控企業內 AI 代理人可存取的資料範圍，並保留完整稽核紀錄',
    makes: ['ai_safety', 'identity'],
    needs: [
      { cap: 'agent', why: '各家代理人框架介面不一，缺少統一的整合層' },
      { cap: 'regtech', why: '稽核紀錄要對應各產業監理要求，缺少合規報表能力' }
    ]
  };
  P['security_07'] = {
    name: '長輩安心連結盾',
    use: '安裝在長者手機上，遇到可疑連結或詐騙訊息時即時提醒並通知家屬',
    makes: ['edr'],
    needs: [
      { cap: 'threat_intel', why: '詐騙網址與話術變化快，缺少即時更新的黑名單來源' },
      { cap: 'brand', why: '觸及長者與家屬的通路取得成本高，缺少現成的通路' }
    ]
  };
  P['security_08'] = {
    name: '海纜光纖擾動監測',
    use: '以海底電纜光纖本身偵測並定位異常擾動，供電信業者與政府即時示警',
    makes: ['sensor', 'photonics'],
    needs: [
      { cap: 'data_label', why: '缺少已標註的錨擊與蓄意破壞訊號，事件辨識率受限' },
      { cap: 'ai_infer', why: '連續大量訊號需在站端即時分析，運算成本偏高' }
    ]
  };
  P['security_09'] = {
    name: '晶片溯源指紋平台',
    use: '替電子製造業登錄晶片硬體指紋並追蹤流向，供下游查驗是否為仿冒品',
    makes: ['sourcing'],
    needs: [
      { cap: 'test_equip', why: '產線上讀取指紋需要快速量測設備，目前整合成本偏高' },
      { cap: 'integration', why: '要嵌入各廠既有產線流程，缺少自動化整合能力' }
    ]
  };
  P['security_10'] = {
    name: '釣魚演練教室',
    use: '替企業寄發模擬釣魚郵件並依結果安排員工課程，產出演練報告',
    makes: ['pentest'],
    needs: [
      { cap: 'llm_core', why: '要生成貼近各產業情境的郵件，缺少穩定的語言模型' },
      { cap: 'crm', why: '續約與追加銷售仰賴客戶管理，目前缺少完整的客戶系統' }
    ]
  };
  P['security_11'] = {
    name: '個資清除代辦',
    use: '替個人與企業向資料仲介提出刪除個資請求，並追蹤各家回覆結果',
    makes: ['regtech'],
    needs: [
      { cap: 'kyc', why: '代為提出請求須先驗證委託人身分，缺少可靠的驗證流程' },
      { cap: 'agent', why: '請求寄送與追蹤仍多靠人工，自動化程度決定毛利' }
    ]
  };
  P['security_12'] = {
    name: '老機台外掛盾',
    use: '替工廠老舊工業控制設備加裝外掛式防護裝置，不改動既有系統即可隔離威脅',
    makes: ['ot_security'],
    needs: [
      { cap: 'integration', why: '各廠機台通訊協定不同，現場導入需要系統整合人力' },
      { cap: 'test_equip', why: '設備認證與相容性測試缺少自有的量測與測試環境' }
    ]
  };
  P['security_13'] = {
    name: '漏洞眾測交易所',
    use: '媒合資安研究者與企業，企業在漏洞確認後才付費，平台抽取服務費',
    makes: ['pentest', 'threat_intel'],
    needs: [
      { cap: 'kyc', why: '研究者身分審查耗人力，缺少遠端身分驗證能力' },
      { cap: 'payments', why: '獎金需跨國快速發放，缺少穩定的支付與清算通道' }
    ]
  };
  P['security_201'] = {
    name: '通話合成語音偵測',
    use: '嵌入電信與企業總機，在通話中即時辨識合成語音並對客服人員示警',
    makes: ['speech'],
    needs: [
      { cap: 'data_label', why: '缺少足量標註的合成與真人語音樣本，真人誤判率偏高' },
      { cap: 'ai_safety', why: '缺少對誤判真人比例的獨立稽核與評測機制' }
    ]
  };
  P['security_202'] = {
    name: '提示詞防火牆',
    use: '部署在模型前端過濾惡意指令，防止企業 AI 應用被誘導洩漏資料',
    makes: ['ai_safety'],
    needs: [
      { cap: 'threat_intel', why: '攻擊手法變化快，缺少持續更新的惡意提示詞情報' },
      { cap: 'ai_infer', why: '過濾須壓在極低延遲內，推論成本影響按量收費的毛利' }
    ]
  };
  P['security_203'] = {
    name: '韌體後門鑑析服務',
    use: '替工業設備業者逆向分析老舊韌體，產出元件清單與後門風險報告',
    makes: ['ot_security'],
    needs: [
      { cap: 'agent', why: '高度仰賴資深人力，缺少能自動化逆向分析的軟體框架' },
      { cap: 'threat_intel', why: '比對已知後門特徵缺少系統性的情報資料' }
    ]
  };
  P['security_204'] = {
    name: '空域無人機偵防系統',
    use: '替機場與廠區偵測並反制未經許可的無人機，以射頻偵測與干擾處置',
    makes: ['antenna', 'sensor'],
    needs: [
      { cap: 'vision', why: '射頻訊號之外缺少影像確認，易誤攔合法飛行器' },
      { cap: 'power_elec', why: '干擾發射需高功率放大與電源模組，現多仰賴外購' }
    ]
  };
  P['security_205'] = {
    name: '加密現代化顧問系統',
    use: '替企業盤點現有加密使用處，規劃並執行遷移至抗量子演算法',
    makes: ['pqc'],
    needs: [
      { cap: 'cloud_sec', why: '雲端服務內的加密設定難以完整盤點，缺少雲端視角' },
      { cap: 'core_banking', why: '主要客戶為金融機構，核心系統介面缺少深度串接能力' }
    ]
  };
  P['security_206'] = {
    name: '離職權限一鍵收束',
    use: '員工離職時自動撤銷其在各雲端服務的帳號與權限，並列出殘留項目',
    makes: ['identity'],
    needs: [
      { cap: 'cloud_sec', why: '雲端服務種類多，串接覆蓋率不足是客戶流失主因' },
      { cap: 'agent', why: '跨系統撤權流程多為人工確認，缺少自動化執行能力' }
    ]
  };
  P['security_207'] = {
    name: '衛通鏈路加密模組',
    use: '替政府與國防客戶提供衛星通訊鏈路加密、抗干擾與金鑰管理的地面站模組',
    makes: ['ground_station', 'pqc'],
    needs: [
      { cap: 'antenna', why: '抗干擾需要自適應天線與射頻前端，目前仰賴外部供應' },
      { cap: 'sat_bus', why: '星載端整合測試缺少衛星平台夥伴，影響實際驗證' }
    ]
  };
  P['security_208'] = {
    name: '掌上偵察無人機',
    use: '提供國防與公安單位的手掌大小偵察無人機，關鍵零件不依賴龍盟',
    makes: ['motion_ctrl'],
    needs: [
      { cap: 'battery', why: '高能量密度電芯來源有限，續航時間仍不足' },
      { cap: 'antenna', why: '通訊穩定性受限，缺少抗干擾的射頻模組' }
    ]
  };
  P['security_209'] = {
    name: '假訊息溯源報告',
    use: '替企業監測社群平台上的不實訊息，追查擴散源頭並產出溯源報告',
    makes: ['threat_intel'],
    needs: [
      { cap: 'llm_core', why: '大量文本的關聯與語意比對缺少自有的語言模型' },
      { cap: 'marketing', why: '社群平台資料取得受限，缺少與平台及廣告端的合作管道' }
    ]
  };
  P['security_210'] = {
    name: '事件觸發影像分析盒',
    use: '在現場以邊緣運算分析監視影像，僅在異常事件發生時通知保全，影像不上雲',
    makes: ['vision'],
    needs: [
      { cap: 'ai_chip', why: '邊緣設備算力與功耗受限，缺少專用加速晶片' },
      { cap: 'data_label', why: '缺少動物與光影干擾的標註樣本，誤報率降不下來' }
    ]
  };
  P['security_211'] = {
    name: '防拆金鑰保管機',
    use: '替企業保管加密金鑰的硬體安全模組，具防拆自毀設計',
    makes: ['chip_design', 'custody'],
    needs: [
      { cap: 'test_equip', why: '防拆與誤觸清除測試缺少自有量測設備，認證時程拉長' },
      { cap: 'pqc', why: '產品要支援抗量子演算法，缺少成熟的演算法實作' }
    ]
  };
  P['security_212'] = {
    name: '零件鑑偽 X 光站',
    use: '以 X 光與 AI 比對電子零件內部結構，替國防與車用供應鏈抽驗仿冒與掉包件',
    makes: ['test_equip', 'vision'],
    needs: [
      { cap: 'data_label', why: '缺少經標註的正品與仿冒件影像，比對模型準確度受限' },
      { cap: 'sourcing', why: '正品比對資料庫須原廠與通路配合提供，取得不易' }
    ]
  };
  P['security_213'] = {
    name: '社交工程演練年約',
    use: '替企業定期舉辦社交工程演練並訓練員工，依受測人數收取年費',
    makes: ['pentest'],
    needs: [
      { cap: 'llm_core', why: '情境劇本多靠人工撰寫，缺少能降低人力的生成模型' },
      { cap: 'crm', why: '年約續簽與客戶經營缺少完整的客戶管理系統' }
    ]
  };
  P['security_214'] = {
    name: '防護分數保單',
    use: '依企業資安防護分數定價資安保險，並在事故時派員到場應變',
    makes: ['insurtech'],
    needs: [
      { cap: 'pentest', why: '防護分數須外部掃描與驗證，自建檢測能力成本高' },
      { cap: 'threat_intel', why: '巨災型事件的風險累積評估缺少攻擊情報資料' }
    ]
  };

  // ===== 交通移動 =====
  P['mobility_01'] = {
    name: '巷弄換電櫃網',
    use: '在小吃店等巷弄店家設置電動機車換電櫃，騎士按次或月費換電',
    makes: ['battery_swap', 'battery'],
    needs: [
      { cap: 'sourcing', why: '電芯與電池殼規格要統一，缺少大量採購的議價能力' },
      { cap: 'power_elec', why: '換電櫃內的充電模組成本高，缺少穩定的電源供應商' }
    ]
  };
  P['mobility_02'] = {
    name: '城際短程電動飛行器',
    use: '提供跨城市短程載客的電動垂直起降飛行器，規劃載客營運或機體銷售',
    makes: ['ev_platform', 'motion_ctrl'],
    needs: [
      { cap: 'battery', why: '電池能量密度不足以兼顧航程與載重，限制商業可行性' },
      { cap: 'space_mat', why: '機體需要輕量高強度的航太級複合材料，供應有限' }
    ]
  };
  P['mobility_03'] = {
    name: '貨車自駕改裝包',
    use: '以改裝套件讓既有貨車在高速公路路段自動駕駛，與車隊按節省成本分潤',
    makes: ['autonomy'],
    needs: [
      { cap: 'lidar', why: '惡劣天候與坡道下的感測表現不穩，需更可靠的感測器' },
      { cap: 'insurtech', why: '事故責任歸屬不明，缺少適用於自駕貨運的保險方案' }
    ]
  };
  P['mobility_04'] = {
    name: '預約車位通',
    use: '讓駕駛預約私人與店家空車位，目的地周邊車位可事先保留',
    makes: ['mobility_app'],
    needs: [
      { cap: 'sensor', why: '車位占用狀態需即時偵測，目前仰賴人工回報' },
      { cap: 'payments', why: '每筆預約抽成須即時結算，缺少穩定的支付串接' }
    ]
  };
  P['mobility_05'] = {
    name: '偏鄉預約小巴',
    use: '替地方政府營運偏鄉預約制小型巴士，依每日預約動態重排路線',
    makes: ['fleet_ops', 'mobility_app'],
    needs: [
      { cap: 'speech', why: '高齡乘客不熟悉操作手機，需要語音叫車的介面' },
      { cap: 'ev_platform', why: '山區路線需要低地板小型電動巴士，目前車源有限' }
    ]
  };
  P['mobility_06'] = {
    name: '摺合輕量電輔車',
    use: '提供可摺疊收納的輕量化電動自行車，供通勤族搭配大眾運輸使用',
    makes: ['micro_mobility'],
    needs: [
      { cap: 'battery', why: '輕量化需要小體積高能量電池，目前供應商選擇有限' },
      { cap: 'sourcing', why: '委託代工的量產品質難掌控，缺少採購與驗廠能力' }
    ]
  };
  P['mobility_07'] = {
    name: '漁船電動化套件',
    use: '替港口小型柴油漁船改裝電動動力系統，並在港口建置充電樁',
    makes: ['power_elec', 'ev_charge'],
    needs: [
      { cap: 'battery', why: '船用大容量電池需耐鹽霧與震動，續航里程受限' },
      { cap: 'grid', why: '港口電網容量不足，缺少儲能設備支援同時充電' }
    ]
  };
  P['mobility_08'] = {
    name: '校園配送機器車',
    use: '在校園與園區人行道行駛，替商家完成餐點與包裹配送，按趟收費',
    makes: ['last_mile', 'motion_ctrl'],
    needs: [
      { cap: 'lidar', why: '人流複雜的場域需要更可靠的障礙物感測' },
      { cap: 'vision', why: '異常情境與行人意圖的判斷缺少成熟的視覺演算法' }
    ]
  };
  P['mobility_09'] = {
    name: '壅塞預測資訊流',
    use: '以手機訊號與號誌資料預測道路壅塞，向物流車隊提供訂閱式路況資訊',
    makes: ['telematics'],
    needs: [
      { cap: 'data_label', why: '節慶與突發事件的歷史樣本缺乏標註，預測能力受限' },
      { cap: 'ai_infer', why: '全區即時預測運算量大，推論成本影響訂閱毛利' }
    ]
  };
  P['mobility_10'] = {
    name: '儲能緩衝快充站',
    use: '提供搭配儲能的高功率電動車快充站，降低對電網容量的要求',
    makes: ['ev_charge', 'grid'],
    needs: [
      { cap: 'battery', why: '儲能電池占設備成本最高，缺少穩定的低價電池來源' },
      { cap: 'power_elec', why: '高功率充電模組多仰賴外購，影響成本與交期' }
    ]
  };
  P['mobility_11'] = {
    name: '寵物專車接送',
    use: '以改裝車輛與受訓駕駛接送寵物，並在行程中回傳影像給飼主',
    makes: ['fleet_ops'],
    needs: [
      { cap: 'insurtech', why: '寵物運送缺少現成的保險商品，理賠風險難以控管' },
      { cap: 'telematics', why: '行程影像回傳與車輛監控需要車機與連網系統' }
    ]
  };
  P['mobility_12'] = {
    name: '低壓管道高速艙',
    use: '研發城際低壓管道高速運輸系統，目前於一公里測試管驗證',
    makes: ['ev_platform'],
    needs: [
      { cap: 'power_elec', why: '線性馬達與高功率驅動需要大型電力電子設備' },
      { cap: 'space_mat', why: '艙體需耐壓並兼顧輕量，缺少高強度特殊材料' }
    ]
  };
  P['mobility_13'] = {
    name: '車隊雲管家',
    use: '替貨運行整合油耗、保養與駕駛疲勞監控，以低價硬體搭配軟體月費服務',
    makes: ['fleet_ops', 'telematics'],
    needs: [
      { cap: 'vision', why: '疲勞偵測準確度不足，缺少成熟的駕駛臉部視覺演算法' },
      { cap: 'crm', why: '續約率偏低，缺少完整的客戶管理與服務系統' }
    ]
  };
  P['mobility_201'] = {
    name: '擋風玻璃導航顯示模組',
    use: '將導航與警示資訊投射於駕駛視野，供車廠整合於新車',
    makes: ['xr'],
    needs: [
      { cap: 'vision', why: '物件辨識仍有誤判，缺少可靠的視覺演算法' },
      { cap: 'sensor', why: '調整投影位置需要駕駛視線追蹤感測元件' }
    ]
  };
  P['mobility_202'] = {
    name: '機車貨車盲區雷達',
    use: '提供低成本車用毫米波雷達，替機車與大貨車偵測盲區並發出警示',
    makes: ['lidar', 'antenna'],
    needs: [
      { cap: 'chip_design', why: '射頻晶片多靠外購，成本與規格受限於供應商' },
      { cap: 'test_equip', why: '雨天與車規驗證需要專用量測設備，自建成本高' }
    ]
  };
  P['mobility_203'] = {
    name: '寬能隙電驅功率模組',
    use: '提供電動車用寬能隙功率控制模組，提升充電速度與續航',
    makes: ['power_elec', 'analog'],
    needs: [
      { cap: 'wafer_mat', why: '寬能隙基板供應有限且品質不一，影響良率' },
      { cap: 'packaging', why: '高溫高功率模組需要先進封裝，熱測試仍有缺口' }
    ]
  };
  P['mobility_204'] = {
    name: '偏鄉隨叫公車派遣',
    use: '替地方政府提供偏鄉公車隨叫隨到的派遣系統與營運服務',
    makes: ['mobility_app'],
    needs: [
      { cap: 'telematics', why: '需要車機掌握車輛即時位置，目前串接各車款成本高' },
      { cap: 'payments', why: '敬老卡與補助扣款整合複雜，缺少穩定的支付串接' }
    ]
  };
  P['mobility_205'] = {
    name: '二手電動車電池體檢',
    use: '快速量測二手電動車電池健康度並出具報告，搭配保固服務與車行分潤',
    makes: ['test_equip', 'insurtech'],
    needs: [
      { cap: 'telematics', why: '缺少車輛歷史充放電資料，難以交叉驗證量測結果' },
      { cap: 'sensor', why: '量測條件不一致，需要更穩定的電壓溫度感測元件' }
    ]
  };
  P['mobility_206'] = {
    name: '港區自駕貨櫃拖車',
    use: '在港區固定路線以自駕貨櫃拖車運送，按趟次向碼頭業者收費',
    makes: ['autonomy', 'fleet_mgmt'],
    needs: [
      { cap: 'ev_platform', why: '自駕需要線控底盤，現有拖車改裝難度與成本高' },
      { cap: 'antenna', why: '港區金屬堆疊遮蔽訊號，缺少穩定的車用通訊模組' }
    ]
  };
  P['mobility_207'] = {
    name: '垂直起降接駁航線',
    use: '經營電動垂直起降飛行器固定航線接駁，機體由合作機體廠提供',
    makes: ['fleet_ops', 'mobility_app'],
    needs: [
      { cap: 'ev_platform', why: '機體須由廠商提供並通過認證，缺少可靠的機體來源' },
      { cap: 'ev_charge', why: '起降場需大功率充電設施，取得與建置都不容易' }
    ]
  };
  P['mobility_208'] = {
    name: '舊車守護模組',
    use: '替舊機車加裝防盜、摔車偵測與求救裝置，銷售硬體並收取月費',
    makes: ['telematics'],
    needs: [
      { cap: 'sensor', why: '摔車判定誤報偏高，需要更準確的慣性感測元件' },
      { cap: 'antenna', why: '求救訊號需穩定連網，缺少低功耗的通訊與天線模組' }
    ]
  };
  P['mobility_209'] = {
    name: '氫能貨車改裝包',
    use: '替長途貨車改裝氫燃料電池動力，並與加氫站業者合作供應',
    makes: ['hydrogen', 'ev_platform'],
    needs: [
      { cap: 'battery', why: '燃料電池需搭配緩衝電池應付加速，電池選型受限' },
      { cap: 'logistics', why: '氫氣運送至加氫站缺少專用車隊，影響供氫穩定' }
    ]
  };
  P['mobility_210'] = {
    name: '電致變色隔熱膜',
    use: '提供通電變色的車窗隔熱薄膜，供改裝市場與車廠使用',
    makes: ['wafer_mat'],
    needs: [
      { cap: 'power_elec', why: '切換速度受驅動電路限制，缺少低壓控制模組' },
      { cap: 'brand', why: '改裝市場缺少施工通路與品牌，難以取得車廠定點' }
    ]
  };
  P['mobility_211'] = {
    name: '貨輪自動調整硬帆',
    use: '替大型貨輪安裝自動調整角度的硬式風帆，並分享節油效益',
    makes: ['actuator'],
    needs: [
      { cap: 'sensor', why: '帆面角度調整需要風向風速的精準感測' },
      { cap: 'energy_soft', why: '航線風況影響節油率，缺少氣象與節油預測軟體' }
    ]
  };
  P['mobility_212'] = {
    name: '住宅閒位日租鎖',
    use: '以感應地鎖管理住宅閒置車位，日間出租給附近上班族並抽成分潤',
    makes: ['mobility_app'],
    needs: [
      { cap: 'sensor', why: '車位占用與違停判斷需要可靠的感測元件' },
      { cap: 'kyc', why: '車主與住戶身分需驗證，才能減少占用糾紛' }
    ]
  };
  P['mobility_213'] = {
    name: '多音區座艙語音',
    use: '授權車廠與車機供應商，在車內分辨不同座位乘客的語音指令',
    makes: ['speech'],
    needs: [
      { cap: 'llm_core', why: '多輪對話與語意理解需要自有或可調校的語言模型' },
      { cap: 'ai_chip', why: '車機算力與功耗受限，缺少專用的車用加速晶片' }
    ]
  };
  P['mobility_214'] = {
    name: '社區末哩無人車',
    use: '與超商合作，以低速無人車完成社區最後五百公尺配送，按趟收費',
    makes: ['autonomy', 'last_mile'],
    needs: [
      { cap: 'identity', why: '社區門禁通行需要與住戶身分及權限系統串接' },
      { cap: 'fleet_mgmt', why: '多台車輛的遠端監控與接管缺少成熟的調度軟體' }
    ]
  };
})(typeof window !== 'undefined' ? (window.G = window.G || {}) : (globalThis.G = globalThis.G || {}));
