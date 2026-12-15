// 產品資料（AI 模型與應用、晶片半導體）
(function (G) {
  var P = (G.PRODUCTS = G.PRODUCTS || {});

  // ===== AI 模型與應用 =====
  P['ai_01'] = {
    name: '合約風險審閱系統',
    use: '替中小企業法務部標出合約風險條款並附原文出處，按審閱件數收費',
    makes: ['rag'],
    needs: [
      { cap: 'llm_core', why: '目前仰賴外部模型，成本與資料留存受制於人' },
      { cap: 'data_label', why: '缺少大量經律師標註的條款樣本，漏判率下不來' }
    ]
  };
  P['ai_02'] = {
    name: '客訴情緒預警平台',
    use: '分析來電語調與停頓，替客服主管標出高風險通話並排定處理順序',
    makes: ['speech'],
    needs: [
      { cap: 'data_label', why: '不同腔調的標註樣本不足，準確度不穩定' },
      { cap: 'regtech', why: '通話錄音的合規使用缺乏自動化稽核機制' }
    ]
  };
  P['ai_03'] = {
    name: '多代理人專案調度台',
    use: '替行銷與營運團隊拆解專案任務，分派給多個 AI 代理人並保留人工覆核',
    makes: ['agent'],
    needs: [
      { cap: 'ai_infer', why: '長流程反覆呼叫模型，運算成本難以壓低' },
      { cap: 'ai_safety', why: '多步驟錯誤會累積，缺少系統性的稽核與攔截' }
    ]
  };
  P['ai_04'] = {
    name: '輕量模型加速套件',
    use: '以蒸餾與快取技術，讓企業在既有伺服器上跑得動中小型語言模型',
    makes: ['ai_infer'],
    needs: [
      { cap: 'llm_core', why: '自身沒有基礎模型，需取得可授權的底層模型' },
      { cap: 'ai_chip', why: '客戶硬體老舊，缺少可搭配的低成本加速模組' }
    ]
  };
  P['ai_05'] = {
    name: '腳本成片廣告工坊',
    use: '讓在地餐飲與美妝品牌輸入文字腳本，直接產出可投放的廣告影片',
    makes: ['vision'],
    needs: [
      { cap: 'content_ip', why: '肖像與素材授權不明，需合法的角色與素材庫' },
      { cap: 'ai_infer', why: '影片生成運算量大，每支成本壓縮空間有限' }
    ]
  };
  P['ai_06'] = {
    name: '師傅經驗知識庫',
    use: '把工廠資深技師的經驗整理成可問答查詢的專屬知識庫，供現場人員使用',
    makes: ['rag'],
    needs: [
      { cap: 'speech', why: '大量訪談與現場錄音需轉寫，人工整理成本高' },
      { cap: 'ai_safety', why: '回答內容查證不易，缺少事實核對與稽核機制' }
    ]
  };
  P['ai_07'] = {
    name: '敏感情境寫作助手',
    use: '協助使用者撰寫職場、租賃與人際等敏感情境的溝通訊息',
    makes: ['llm_core'],
    needs: [
      { cap: 'cloud_sec', why: '使用者輸入極為私密，資料保護能力不足' },
      { cap: 'marketing', why: '使用頻率有季節波動，缺少穩定的獲客與留存方式' }
    ]
  };
  P['ai_08'] = {
    name: '生成內容查核閘道',
    use: '在企業 AI 系統與對外發送之間查核事實，替每則輸出給予風險評分',
    makes: ['ai_safety'],
    needs: [
      { cap: 'rag', why: '查核需要可靠的事實來源，目前缺少企業知識庫' },
      { cap: 'ai_infer', why: '多一層查核造成延遲，需要更快的推論' }
    ]
  };
  P['ai_09'] = {
    name: '本土語音語料引擎',
    use: '提供地方腔調與低資源語言的語料與辨識模型，供政府與醫院使用',
    makes: ['speech', 'data_label'],
    needs: [
      { cap: 'regtech', why: '大量受訪者同意書的管理與授權追蹤全靠人工' },
      { cap: 'llm_core', why: '缺少可微調的基礎模型來提升低資源語言轉寫' }
    ]
  };
  P['ai_10'] = {
    name: '智慧排班排課雲',
    use: '替診所、美髮沙龍與補習班依員工偏好與勞動法規自動排班排課',
    makes: ['agent'],
    needs: [
      { cap: 'llm_core', why: '排班結果難以用自然語言解釋，客戶不易信任' },
      { cap: 'crm', why: '預約與客戶資料分散，缺少可串接的會員系統' }
    ]
  };
  P['ai_11'] = {
    name: '隨身記憶錄',
    use: '以穿戴式麥克風記錄日常對話，整理重點供使用者日後檢索回顧',
    makes: ['rag'],
    needs: [
      { cap: 'battery', why: '全天候錄音耗電，小體積電池的續航不足' },
      { cap: 'cloud_sec', why: '錄音內容極為敏感，資料加密與保管能力不足' }
    ]
  };
  P['ai_12'] = {
    name: '數值推理模型服務',
    use: '替會計與工程估價提供附完整計算過程的推理模型，以 API 供企業覆核',
    makes: ['llm_core'],
    needs: [
      { cap: 'data_label', why: '缺少大量專家驗算過的財務與工程推理資料' },
      { cap: 'ai_safety', why: '版本間結果不穩定，需要獨立的驗證與稽核' }
    ]
  };
  P['ai_13'] = {
    name: '初篩面試與回饋系統',
    use: '替人力仲介與企業大量進行初步面試，並給求職者具體回饋',
    makes: ['recsys'],
    needs: [
      { cap: 'speech', why: '面試以口說為主，語音轉寫的品質影響評分' },
      { cap: 'ai_safety', why: '評分公平性缺少第三方偏誤檢測以符合法規' }
    ]
  };
  P['ai_201'] = {
    name: '會議決議待辦整理員',
    use: '串接視訊與通訊軟體，自動整理決議、負責人與期限並追蹤待辦',
    makes: ['agent'],
    needs: [
      { cap: 'speech', why: '多人交談與重疊發言的轉寫準確度不足' },
      { cap: 'cloud_sec', why: '會議內容屬企業機密，客戶要求更嚴格的資料保護' }
    ]
  };
  P['ai_202'] = {
    name: '光網路負載調度軟體',
    use: '依訓練工作負載即時重組光交換拓撲，提高 AI 機房的 GPU 利用率',
    makes: ['ai_infer'],
    needs: [
      { cap: 'photonics', why: '只在八台交換器環境驗證，缺少大規模光交換硬體' },
      { cap: 'ai_chip', why: '需與各家加速器的通訊介面深度整合才能放大規模' }
    ]
  };
  P['ai_203'] = {
    name: '診間對話病歷助理',
    use: '將診間醫病對話自動整理成結構化病歷，替診所減少文書負擔',
    makes: ['speech'],
    needs: [
      { cap: 'telehealth', why: '需串接各家診所病歷系統，缺少標準化的醫療平台' },
      { cap: 'ai_safety', why: '口語內容的取捨可能影響病歷正確性，需要稽核' }
    ]
  };
  P['ai_204'] = {
    name: '危機聲明草擬台',
    use: '依事件嚴重程度替企業公關草擬不同語氣的對外聲明，供人工審核',
    makes: ['llm_core'],
    needs: [
      { cap: 'regtech', why: '聲明中的法律用語風險，缺少自動化的法遵檢查' },
      { cap: 'rag', why: '缺少歷史危機案例與輿情資料可供檢索參考' }
    ]
  };
  P['ai_205'] = {
    name: '商務同步口譯艙',
    use: '替跨國採購與談判會議即時口譯，並提示語意與文化脈絡',
    makes: ['speech'],
    needs: [
      { cap: 'llm_core', why: '語用註解需要更強的語言模型，目前表現不穩' },
      { cap: 'ai_infer', why: '同步口譯對延遲要求極高，現有推論速度不足' }
    ]
  };
  P['ai_206'] = {
    name: '機房故障預警盒',
    use: '蒐集機櫃的聲音、溫度與電流訊號，提前數日預警伺服器故障',
    makes: ['sensor'],
    needs: [
      { cap: 'data_label', why: '故障樣本稀少且缺乏標註，誤報率難以下降' },
      { cap: 'ai_infer', why: '訊號需在機櫃端即時判讀，缺少低功耗的邊緣推論' }
    ]
  };
  P['ai_207'] = {
    name: '名師分身 AI 助教',
    use: '把補教名師的教學內容製成 AI 助教，替學生依進度推薦解題與複習',
    makes: ['recsys'],
    needs: [
      { cap: 'llm_core', why: '解題正確性不足，需要更可靠的推理模型' },
      { cap: 'content_ip', why: '教材與講義的授權範圍不清，需取得合法內容' }
    ]
  };
  P['ai_208'] = {
    name: '合成訓練資料工場',
    use: '替車廠與醫療機構生成帶標註的合成訓練資料，並附資料品質報告',
    makes: ['data_label'],
    needs: [
      { cap: 'game_engine', why: '擬真場景需要三維渲染與物理模擬引擎支援' },
      { cap: 'ai_safety', why: '合成資料對模型實效的驗證，缺少獨立的稽核方法' }
    ]
  };
  P['ai_209'] = {
    name: '標案解析與投標助手',
    use: '替中小型工程行分析招標文件、比對規格條件並協助撰寫投標書',
    makes: ['rag'],
    needs: [
      { cap: 'llm_core', why: '公部門文件格式多變，現有模型理解與生成不夠穩' },
      { cap: 'ai_safety', why: '投標內容的正確性責任重大，缺少查核機制' }
    ]
  };
  P['ai_210'] = {
    name: '企業內網模型部署包',
    use: '派工程師進駐，替企業在內網部署專屬小型模型，資料不離開客戶端',
    makes: ['llm_core'],
    needs: [
      { cap: 'ai_chip', why: '客戶內網機房缺少合適的加速硬體，部署成本高' },
      { cap: 'ai_safety', why: '驗收標準難界定，需要第三方評測與稽核' }
    ]
  };
  P['ai_211'] = {
    name: '團隊流動風險儀表板',
    use: '分析匿名彙整的工作訊息，替人資部門預警團隊流動風險',
    makes: ['recsys'],
    needs: [
      { cap: 'regtech', why: '員工隱私法規嚴格，缺少自動化的合規審查' },
      { cap: 'identity', why: '資料需嚴格分權限存取，避免被回推個人身分' }
    ]
  };
  P['ai_212'] = {
    name: '正反方裁判決策台',
    use: '讓多個模型分任正方、反方與裁判，替企業決策提供互相質疑的建議',
    makes: ['agent'],
    needs: [
      { cap: 'ai_infer', why: '多模型反覆辯論的運算成本高，收斂前花費驚人' },
      { cap: 'ai_safety', why: '缺少衡量決策品質是否真的提升的評測方法' }
    ]
  };
  P['ai_213'] = {
    name: '草圖轉加工圖軟體',
    use: '把鈑金與家具工廠的手繪草圖轉成可加工的設計檔',
    makes: ['vision'],
    needs: [
      { cap: 'data_label', why: '尺寸公差與註記的標註樣本不足，仍需人工複核' },
      { cap: 'integration', why: '設計檔要銜接工廠既有加工流程，缺少導入能力' }
    ]
  };
  P['ai_214'] = {
    name: '長者生命故事館',
    use: '以語音訪談替家屬製作長者的生命故事紀念內容與對話模型',
    makes: ['content_ip'],
    needs: [
      { cap: 'speech', why: '需還原長者聲音與腔調，語音合成品質不足' },
      { cap: 'ai_safety', why: '敏感與私密內容的處理缺少把關機制' }
    ]
  };
  P['ai_215'] = {
    name: '閒置算力撮合平台',
    use: '把閒置 GPU 時段拆分轉租給小型團隊，由排程軟體撮合供需',
    makes: ['ai_infer'],
    needs: [
      { cap: 'cloud_sec', why: '分散機器上的工作需互相隔離，資安防護不足' },
      { cap: 'ai_chip', why: '供應端的算力品質參差，缺少穩定的加速器來源' }
    ]
  };

  // ===== 晶片半導體 =====
  P['chip_01'] = {
    name: '矽光互連引擎',
    use: '以矽光子元件取代銅線，替伺服器與網通晶片提供高頻寬低發熱的互連',
    makes: ['photonics'],
    needs: [
      { cap: 'packaging', why: '量產用的光電整合封裝能力不足' },
      { cap: 'test_equip', why: '缺少自動對準與量測設備，樣品無法放量' }
    ]
  };
  P['chip_02'] = {
    name: '鈕扣電池邊緣 AI 晶片',
    use: '替感測器與農業監測節點提供可用鈕扣電池長期運作的低功耗 AI 晶片',
    makes: ['ai_chip'],
    needs: [
      { cap: 'eda', why: '首批樣品腳位錯誤，缺少更完整的設計驗證工具' },
      { cap: 'test_equip', why: '流片後的量測與量產測試設備取得不易' }
    ]
  };
  P['chip_03'] = {
    name: '小晶片組合設計平台',
    use: '協助中型客戶以現成晶粒組合出專用晶片，提供介面與整合設計服務',
    makes: ['chip_design'],
    needs: [
      { cap: 'packaging', why: '先進封裝產能取得困難，影響量產時程' },
      { cap: 'eda', why: '介面標準未定，需要能做多晶粒驗證的設計工具' }
    ]
  };
  P['chip_04'] = {
    name: '鑽石薄膜導熱基板',
    use: '以人造鑽石薄膜替高功耗伺服器晶片降溫，以基板材料形式供貨',
    makes: ['wafer_mat'],
    needs: [
      { cap: 'packaging', why: '鑽石與晶片的接合製程可靠度仍需改善' },
      { cap: 'test_equip', why: '缺少長時間熱循環與可靠度的量測設備' }
    ]
  };
  P['chip_05'] = {
    name: '低成本推論加速卡',
    use: '替雲端與企業自建機房提供降低每次推論成本的專用加速晶片',
    makes: ['ai_chip'],
    needs: [
      { cap: 'ai_infer', why: '軟體工具鏈不夠成熟，客戶遷移模型門檻高' },
      { cap: 'memory', why: '推論頻寬受限於記憶體，需要穩定的高速記憶體來源' }
    ]
  };
  P['chip_06'] = {
    name: '晶圓瑕疵判讀軟體',
    use: '部署在既有檢測機台，用影像 AI 判讀晶圓瑕疵並按片數計費',
    makes: ['machine_vision'],
    needs: [
      { cap: 'data_label', why: '各產線瑕疵樣本標註不足，誤判排除耗時' },
      { cap: 'test_equip', why: '跨機台移植需與檢測設備廠深度整合' }
    ]
  };
  P['chip_07'] = {
    name: 'AI 布局繞線工具',
    use: '替小型 IC 設計公司以 AI 自動完成複雜晶片的布局與繞線',
    makes: ['eda'],
    needs: [
      { cap: 'chip_design', why: '缺少先進製程的實際設計案例與資料來訓練工具' },
      { cap: 'ai_infer', why: '布局最佳化的模型運算耗時，需要更快的推論' }
    ]
  };
  P['chip_08'] = {
    name: '寬能隙功率元件',
    use: '替充電器與車用電控廠提供碳化矽與氮化鎵的快充與電動車功率元件',
    makes: ['analog'],
    needs: [
      { cap: 'wafer_mat', why: '碳化矽基板供應吃緊，委外代工產能缺乏長約保障' },
      { cap: 'packaging', why: '功率模組的高散熱封裝能力不足' }
    ]
  };
  P['chip_09'] = {
    name: '快速打樣光罩服務',
    use: '替 IC 設計公司與研究單位縮短光罩交期，提供小量打樣光罩',
    makes: ['wafer_mat'],
    needs: [
      { cap: 'test_equip', why: '光罩缺陷檢測設備昂貴，產能受限於機台' },
      { cap: 'machine_vision', why: '缺陷判讀仰賴人工，需要自動化的視覺檢測' }
    ]
  };
  P['chip_10'] = {
    name: '脈衝式類腦晶片',
    use: '以脈衝神經網路架構降低能耗，提供超低功耗的類腦運算晶片',
    makes: ['ai_chip'],
    needs: [
      { cap: 'ai_infer', why: '缺少把一般模型轉為脈衝網路的部署工具鏈' },
      { cap: 'sensor', why: '應用場景未定，需要事件式感測器來展示優勢' }
    ]
  };
  P['chip_11'] = {
    name: '報廢晶圓再生服務',
    use: '向晶圓廠收購報廢片並再生回售，同時回收廢料中的貴金屬',
    makes: ['wafer_mat'],
    needs: [
      { cap: 'sourcing', why: '料源合約不穩定，需要與多家晶圓廠建立採購網絡' },
      { cap: 'test_equip', why: '再生片的平坦度與潔淨度，缺少快速量測設備' }
    ]
  };
  P['chip_12'] = {
    name: '後量子安全晶片',
    use: '替金融與國防客戶提供內建後量子密碼演算法的硬體安全晶片',
    makes: ['pqc'],
    needs: [
      { cap: 'pentest', why: '認證前需要旁通道與實體攻擊的獨立檢測' },
      { cap: 'packaging', why: '防拆解的安全封裝能力不足' }
    ]
  };
  P['chip_13'] = {
    name: '浸沒式機房改裝方案',
    use: '替資料中心以絕緣液冷卻伺服器，提供設備與機房改裝工程',
    makes: ['integration'],
    needs: [
      { cap: 'wafer_mat', why: '絕緣冷卻液成本高，穩定的特殊化學品來源不足' },
      { cap: 'sensor', why: '浸沒後需要液位與溫度感測，才能確保硬體保固' }
    ]
  };
  P['chip_201'] = {
    name: '玻璃封裝載板',
    use: '以玻璃穿孔與金屬填充製程，替大尺寸晶片提供不易翹曲的封裝載板',
    makes: ['packaging'],
    needs: [
      { cap: 'wafer_mat', why: '玻璃原料與金屬漿料的規格需客製，供應來源不足' },
      { cap: 'test_equip', why: '穿孔填充良率與翹曲量測缺少高精度設備' }
    ]
  };
  P['chip_202'] = {
    name: '玻璃雷射鑽孔機',
    use: '替玻璃基板工廠提供雷射改質鑽孔設備與製程服務',
    makes: ['packaging'],
    needs: [
      { cap: 'motion_ctrl', why: '孔徑與孔位一致性受限於精密平台的定位控制' },
      { cap: 'machine_vision', why: '量產需要即時檢測孔徑，缺少線上視覺檢測' }
    ]
  };
  P['chip_203'] = {
    name: '共封裝光學模組',
    use: '把光收發引擎與交換晶片共同封裝，替資料中心降低網路功耗',
    makes: ['photonics'],
    needs: [
      { cap: 'packaging', why: '光電共封裝對先進封裝的對位與良率要求高' },
      { cap: 'chip_design', why: '需要交換晶片廠提供介面設計，標準未定' }
    ]
  };
  P['chip_204'] = {
    name: '光纖自動耦合機台',
    use: '替光通訊封裝廠把矽光晶片的光纖對準時間由數分鐘縮至數秒',
    makes: ['test_equip'],
    needs: [
      { cap: 'actuator', why: '重複精度需要高解析的壓電與精密傳動元件' },
      { cap: 'machine_vision', why: '自動對準需要高速影像回饋，缺少視覺模組' }
    ]
  };
  P['chip_205'] = {
    name: '微型 LED 巨量轉移機',
    use: '替穿戴與車用顯示器製造商將微型發光二極體大量轉移到面板',
    makes: ['gripper'],
    needs: [
      { cap: 'machine_vision', why: '壞點偵測與轉移對位需要高解析度視覺檢測' },
      { cap: 'wafer_mat', why: '發光晶粒與黏著材料的品質影響轉移良率' }
    ]
  };
  P['chip_206'] = {
    name: '面板級扇出封裝代工',
    use: '利用舊面板產線以方形基板替晶片設計公司提供扇出型封裝代工',
    makes: ['packaging'],
    needs: [
      { cap: 'wafer_mat', why: '大尺寸基板與封膠材料的翹曲特性需專用材料' },
      { cap: 'test_equip', why: '大面積翹曲與缺陷量測，缺少合適的檢測設備' }
    ]
  };
  P['chip_207'] = {
    name: '超薄均溫板',
    use: '替伺服器與遊戲主機客戶代工客製化的超薄晶片散熱元件',
    makes: ['packaging'],
    needs: [
      { cap: 'wafer_mat', why: '薄型化後的毛細結構與銅材需要更穩定的特殊材料' },
      { cap: 'test_equip', why: '薄型元件的耐壓與長期可靠度缺少量測設備' }
    ]
  };
  P['chip_208'] = {
    name: '直冷冷板與漏液偵測',
    use: '替 AI 伺服器提供貼合晶片的液冷冷板及漏液監控模組',
    makes: ['sensor'],
    needs: [
      { cap: 'integration', why: '要通過系統廠認證，需協助接頭規格與機櫃整合' },
      { cap: 'test_equip', why: '漏液與耐壓可靠度測試設備不足，影響認證時程' }
    ]
  };
  P['chip_209'] = {
    name: '微機電探針卡',
    use: '替晶圓測試廠提供以微機電製程製作的高密度晶片測試探針卡',
    makes: ['test_equip'],
    needs: [
      { cap: 'integration', why: '組裝仰賴熟練人員，需要自動化組裝與導入能力' },
      { cap: 'wafer_mat', why: '探針合金與壽命相關，缺少穩定的特殊金屬材料' }
    ]
  };
  P['chip_210'] = {
    name: '稀有氣體回收純化廠',
    use: '替晶圓廠回收製程尾氣並精煉純化，提供在地穩定供應的稀有氣體',
    makes: ['wafer_mat'],
    needs: [
      { cap: 'test_equip', why: '純度認證需要高精度的氣體分析與量測設備' },
      { cap: 'logistics', why: '高壓氣瓶的回收與配送，需要具危險品資格的物流' }
    ]
  };
  P['chip_211'] = {
    name: '高堆疊記憶體接合方案',
    use: '替記憶體與封裝廠提供提升堆疊層數的接合材料與熱模擬軟體',
    makes: ['memory', 'eda'],
    needs: [
      { cap: 'packaging', why: '材料需在實際堆疊封裝線驗證，缺少試產管道' },
      { cap: 'test_equip', why: '層間缺陷與熱阻的檢測設備不足，導入週期拉長' }
    ]
  };
  P['chip_212'] = {
    name: '量子位元低溫控制晶片',
    use: '將量子電腦的大型控制儀器整合為低溫運作的少量控制晶片',
    makes: ['chip_design'],
    needs: [
      { cap: 'test_equip', why: '極低溫環境下的量測設備稀少，晶片測試受限' },
      { cap: 'eda', why: '缺少適用極低溫的元件模型與設計驗證工具' }
    ]
  };
  P['chip_213'] = {
    name: '類比電源前端設計服務',
    use: '承接電源管理與感測前端的客製類比電路設計，並銷售自有晶片',
    makes: ['analog'],
    needs: [
      { cap: 'eda', why: '類比設計與驗證工具授權昂貴，限制接案規模' },
      { cap: 'brand', why: '由接案轉向自有產品，缺少品牌與銷售通路' }
    ]
  };
  P['chip_214'] = {
    name: '桌上型電子束檢測機',
    use: '替研發單位與二線晶圓廠定位製程深層缺陷，價格低於大廠機種',
    makes: ['test_equip'],
    needs: [
      { cap: 'machine_vision', why: '缺陷分析需要影像演算法，才能縮短人工判讀時間' },
      { cap: 'motion_ctrl', why: '檢測速度受限於樣品平台，需要更快的精密定位' }
    ]
  };
  P['chip_215'] = {
    name: '液態金屬導熱介面材料',
    use: '替封裝與系統組裝廠提供可點膠的高功耗晶片液態金屬散熱材料',
    makes: ['wafer_mat'],
    needs: [
      { cap: 'packaging', why: '需要防止導電外溢的封裝結構設計與點膠製程' },
      { cap: 'test_equip', why: '長期可靠度與外溢風險缺少加速老化測試設備' }
    ]
  };
  P['chip_216'] = {
    name: '矽基微顯示光機',
    use: '替擴增實境眼鏡品牌供應矽基微顯示與光波導模組',
    makes: ['xr'],
    needs: [
      { cap: 'packaging', why: '微顯示與光波導的精密貼合封裝能力不足' },
      { cap: 'machine_vision', why: '光學模組良率低，需要自動化的光學檢測' }
    ]
  };
  P['chip_217'] = {
    name: '開放指令集客製處理器',
    use: '替家電與工控廠提供基於開放指令集的客製處理器設計與驗證服務',
    makes: ['chip_design'],
    needs: [
      { cap: 'eda', why: '驗證工具鏈授權成本高，限制專案承接能力' },
      { cap: 'robot_os', why: '軟體生態不完整，缺少工控端可用的底層作業系統' }
    ]
  };
})(typeof window !== 'undefined' ? (window.G = window.G || {}) : (globalThis.G = globalThis.G || {}));
