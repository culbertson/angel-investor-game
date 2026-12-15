// 產品資料（生技醫療、電商零售）
(function (G) {
  var P = (G.PRODUCTS = G.PRODUCTS || {});

  // ===== 生技醫療 =====
  P['bio_01'] = {
    name: '老藥新用篩選平台',
    use: '替藥廠從已上市藥物中篩出新適應症候選，縮短研發時程',
    makes: ['drug_disc'],
    needs: [
      { cap: 'bio_data', why: '缺少足量的臨床與基因資料驗證新適應症假說' },
      { cap: 'clinical_trial', why: '動物實驗之後的人體試驗收案與送件能力不足' }
    ]
  };
  P['bio_02'] = {
    name: '微滴慢病快檢儀',
    use: '讓診所與藥局以指尖血十五分鐘內篩檢多項慢性病指標',
    makes: ['diagnostics'],
    needs: [
      { cap: 'sensor', why: '讀取器的光學感測元件穩定度不足，影響準確度' },
      { cap: 'clinical_trial', why: '臨床數據仍在累積，缺少認證所需的多中心驗證' }
    ]
  };
  P['bio_03'] = {
    name: '額貼式居家睡眠檢測儀',
    use: '讓病人在家貼附額頭完成睡眠檢查，供醫療院所按次使用',
    makes: ['med_device'],
    needs: [
      { cap: 'clinical_trial', why: '需與標準睡眠檢查做一致性驗證並支援健保申請' },
      { cap: 'telehealth', why: '缺少遠端醫師判讀與回傳報告的服務平台' }
    ]
  };
  P['bio_04'] = {
    name: '封閉式細胞製造系統',
    use: '提供醫療機構與委託製造廠自動化生產個人化細胞治療產品',
    makes: ['lab_auto'],
    needs: [
      { cap: 'sensor', why: '製程需要線上即時監測，目前感測元件精度不足' },
      { cap: 'cell_gene', why: '缺少成熟的細胞製程配方，難以證明各批次一致' }
    ]
  };
  P['bio_05'] = {
    name: '老化細胞清除候選藥',
    use: '開發清除老化細胞的藥物，先以特定退化性疾病為適應症',
    makes: ['drug_disc'],
    needs: [
      { cap: 'bio_data', why: '缺少人體老化生物標記資料，難以選定首個適應症' },
      { cap: 'clinical_trial', why: '從小鼠走向人體試驗，缺少臨床執行與法規經驗' }
    ]
  };
  P['bio_06'] = {
    name: '腸道菌相個人化訂閱盒',
    use: '依消費者腸道菌相分析結果，每季寄送調整配方的益生菌',
    makes: ['bio_data'],
    needs: [
      { cap: 'clinical_trial', why: '缺少足以支持功效宣稱的人體臨床證據' },
      { cap: 'cold_chain', why: '採檢樣本與活菌產品的保存與寄送溫控不穩定' }
    ]
  };
  P['bio_07'] = {
    name: '平價微創手術輔助臂',
    use: '供地區醫院以較低成本進行微創手術，並銷售配套器械耗材',
    makes: ['med_device'],
    needs: [
      { cap: 'actuator', why: '關節與減速器仰賴進口，成本壓不到地區醫院可負擔' },
      { cap: 'med_imaging', why: '缺少術中影像導引整合，無法確認器械位置' }
    ]
  };
  P['bio_08'] = {
    name: '蛋白質設計授權平台',
    use: '以 AI 設計新型蛋白質，授權藥廠與化工廠用於分解與清除',
    makes: ['drug_disc'],
    needs: [
      { cap: 'lab_auto', why: '電腦設計需大量實驗驗證，自有高通量設備不足' },
      { cap: 'llm_core', why: '蛋白質序列生成模型需更大規模的基礎模型能力' }
    ]
  };
  P['bio_09'] = {
    name: '毫米波跌倒偵測系統',
    use: '以雷達在不拍影像下偵測長者跌倒，通報長照機構與家屬',
    makes: ['sensor'],
    needs: [
      { cap: 'antenna', why: '毫米波天線與射頻模組仰賴外購，影響偵測範圍與誤報' },
      { cap: 'telehealth', why: '通報後缺少遠端照護人員接手評估的應變服務' }
    ]
  };
  P['bio_10'] = {
    name: '鹼基編輯罕病療法',
    use: '以鹼基編輯修正單一位點突變，治療遺傳性罕見疾病',
    makes: ['cell_gene'],
    needs: [
      { cap: 'drug_disc', why: '缺少可安全送入目標組織的遞送載體篩選能力' },
      { cap: 'clinical_trial', why: '罕病收案困難，法規路徑與試驗設計缺乏經驗' }
    ]
  };
  P['bio_11'] = {
    name: '手機外接心音貼片',
    use: '讓居家使用者與基層診所以心音判讀提醒心臟異常風險',
    makes: ['med_device'],
    needs: [
      { cap: 'sensor', why: '微型收音元件的雜訊抑制不足，造成誤報偏高' },
      { cap: 'data_label', why: '缺少大量經心臟科醫師標註的心音樣本' }
    ]
  };
  P['bio_12'] = {
    name: '快速響應核酸疫苗平台',
    use: '新病毒出現後快速更換序列，產出候選疫苗並提供委託製造',
    makes: ['drug_disc'],
    needs: [
      { cap: 'clinical_trial', why: '非疫情時期難以取得臨床試驗資源與收案管道' },
      { cap: 'cold_chain', why: '核酸疫苗需超低溫儲運，缺少穩定的冷鏈網路' }
    ]
  };
  P['bio_13'] = {
    name: '當日數位假牙服務',
    use: '診所口腔掃描後由雲端設計並列印，當日交付假牙',
    makes: ['med_device'],
    needs: [
      { cap: 'med_imaging', why: '口掃影像精度影響咬合，需更高解析度的影像技術' },
      { cap: 'last_mile', why: '當日交付需要診所與製作中心之間的即時配送' }
    ]
  };
  P['bio_201'] = {
    name: '呼氣胃病篩檢儀',
    use: '讓健檢中心以呼氣成分分析篩檢早期胃部疾病',
    makes: ['diagnostics'],
    needs: [
      { cap: 'sensor', why: '氣體感測陣列的選擇性不足，易受飲食干擾' },
      { cap: 'clinical_trial', why: '臨床收案規模不足，敏感度數據難以取信' }
    ]
  };
  P['bio_202'] = {
    name: '家屬連線智慧藥盒',
    use: '提醒長者按時用藥，並在漏服時通知家屬與照護機構',
    makes: ['telehealth'],
    needs: [
      { cap: 'brand', why: '缺少長照機構與藥局的銷售通路，難以規模鋪貨' },
      { cap: 'speech', why: '長者視力與操作能力有限，需要語音提醒與互動' }
    ]
  };
  P['bio_203'] = {
    name: '患者類器官藥敏檢測',
    use: '以患者細胞培養類器官，協助醫院評估抗癌藥物用藥選擇',
    makes: ['cell_gene', 'diagnostics'],
    needs: [
      { cap: 'lab_auto', why: '手工培養成功率與時程不穩，需自動化培養流程' },
      { cap: 'bio_data', why: '缺少大量病例資料驗證檢測結果的臨床預測力' }
    ]
  };
  P['bio_204'] = {
    name: '可吸收陶瓷骨植入物',
    use: '提供骨科醫院三維列印的可吸收植入物，由新生骨逐步取代',
    makes: ['med_device'],
    needs: [
      { cap: 'sourcing', why: '醫用級陶瓷粉體供應來源少，品質與價格不穩定' },
      { cap: 'clinical_trial', why: '高風險醫材需要臨床試驗支援承重與降解驗證' }
    ]
  };
  P['bio_205'] = {
    name: '植入式人工視網膜晶片',
    use: '協助感光細胞退化患者以植入晶片重建基本視覺',
    makes: ['med_device', 'sensor'],
    needs: [
      { cap: 'analog', why: '植入體需極低功耗的電源與刺激電路，目前功耗偏高' },
      { cap: 'clinical_trial', why: '長期臨床試驗的收案與追蹤能力不足' }
    ]
  };
  P['bio_206'] = {
    name: '寵物健檢影像判讀助手',
    use: '替動物醫院判讀貓狗健檢影像，按件提供輔助報告',
    makes: ['vision', 'med_imaging'],
    needs: [
      { cap: 'data_label', why: '品種分布不均，缺少涵蓋各品種的標註影像' },
      { cap: 'brand', why: '缺少動物醫院連鎖通路，難以快速擴大使用' }
    ]
  };
  P['bio_207'] = {
    name: '免冷藏製劑穩定化技術',
    use: '讓疫苗與蛋白質藥物以糖玻璃固化而免冷藏保存，授權藥廠',
    makes: ['cold_chain'],
    needs: [
      { cap: 'lab_auto', why: '每項藥品都要長期安定性測試，自動化測試量能不足' },
      { cap: 'clinical_trial', why: '穩定化後的製劑須證明療效與安全性不變' }
    ]
  };
  P['bio_208'] = {
    name: '個案配對噬菌體療法',
    use: '依感染菌株配對噬菌體，為醫院提供抗藥性細菌感染治療',
    makes: ['drug_disc'],
    needs: [
      { cap: 'bio_data', why: '菌株與噬菌體的基因定序資料不足，配對仰賴人工' },
      { cap: 'clinical_trial', why: '法規定位不明，缺少能設計試驗路徑的臨床夥伴' }
    ]
  };
  P['bio_209'] = {
    name: '耳機式腦波監測裝置',
    use: '讓使用者與患者以耳機監測專注狀態並預警癲癇前兆',
    makes: ['sensor'],
    needs: [
      { cap: 'analog', why: '腦電訊號微弱，需低雜訊且省電的類比前端晶片' },
      { cap: 'data_label', why: '缺少經神經科醫師標註的癲癇前兆腦波資料' }
    ]
  };
  P['bio_210'] = {
    name: '遠端下單自動化實驗室',
    use: '讓藥廠與研究團隊遠端下單，由機器手臂代為執行實驗',
    makes: ['lab_auto'],
    needs: [
      { cap: 'gripper', why: '孔盤與各式耗材的抓取需更靈巧可靠的夾爪' },
      { cap: 'fleet_mgmt', why: '多台機械臂與儀器的排程調度，影響產能利用率' }
    ]
  };
  P['bio_211'] = {
    name: '重組人源膠原蛋白敷料',
    use: '以微生物發酵產出人源膠原蛋白，先製成傷口敷料供醫療使用',
    makes: ['alt_protein', 'med_device'],
    needs: [
      { cap: 'food_proc', why: '發酵後的純化與無菌設備缺乏，拉高生產成本' },
      { cap: 'clinical_trial', why: '敷料與注射級原料需安全性資料與分級取證支援' }
    ]
  };
  P['bio_212'] = {
    name: '非侵入式血糖腕錶',
    use: '讓糖尿病患者以光學感測在腕上連續監測血糖',
    makes: ['sensor'],
    needs: [
      { cap: 'data_label', why: '缺少大量與抽血對照的校正資料，量測誤差難收斂' },
      { cap: 'clinical_trial', why: '要達醫療級標準，須有正式臨床驗證資源' }
    ]
  };
  P['bio_213'] = {
    name: '罕病病友資料與招募平台',
    use: '串接病友資料，協助藥廠快速尋找符合條件的試驗受試者',
    makes: ['bio_data', 'clinical_trial'],
    needs: [
      { cap: 'identity', why: '需嚴格的身分驗證與權限控管，保護病友個資' },
      { cap: 'regtech', why: '跨機構資料使用的同意與合規申報仍靠人工' }
    ]
  };
  P['bio_214'] = {
    name: '擬真手術演練模型',
    use: '依患者影像列印擬真軟組織模型，供醫師術前演練與規劃',
    makes: ['med_device'],
    needs: [
      { cap: 'vision', why: '從影像分割器官與病灶仍靠人工，製作時間過長' },
      { cap: 'sourcing', why: '擬真軟組織材料來源有限，成本與品質難以穩定' }
    ]
  };

  // ===== 電商零售 =====
  P['ecom_01'] = {
    name: '十分鐘社區前置倉網',
    use: '把社區雜貨店變成前置倉，提供十分鐘內到貨的即時配送',
    makes: ['last_mile', 'logistics'],
    needs: [
      { cap: 'vision', why: '各門市庫存資料不正確，需影像辨識協助盤點' },
      { cap: 'fleet_ops', why: '騎手與車輛調度效率不佳，單位配送成本偏高' }
    ]
  };
  P['ecom_02'] = {
    name: '手機三維試穿系統',
    use: '讓服飾電商消費者以手機建立體型模型並虛擬試穿',
    makes: ['vision'],
    needs: [
      { cap: 'brand', why: '缺少品牌端的完整版型資料，試穿擬真度受限' },
      { cap: 'data_label', why: '缺少大量體型與合身度的標註資料以校準模型' }
    ]
  };
  P['ecom_03'] = {
    name: '精品鑑定分期交易平台',
    use: '讓買賣雙方交易附鑑定的二手精品，並可分期付款',
    makes: ['payments_ecom'],
    needs: [
      { cap: 'lending', why: '分期付款需要信用評分與放款風控能力' },
      { cap: 'insurtech', why: '鑑定責任與仿品爭議缺少保險機制承接風險' }
    ]
  };
  P['ecom_04'] = {
    name: '虛擬主播直播帶貨系統',
    use: '替中小商家以虛擬主播全時段直播銷售並按成交抽成',
    makes: ['marketing'],
    needs: [
      { cap: 'speech', why: '虛擬主播語音生硬，影響觀眾信任與互動' },
      { cap: 'game_engine', why: '即時渲染虛擬形象需要成熟的圖像引擎' }
    ]
  };
  P['ecom_05'] = {
    name: '社區團購管理系統',
    use: '讓團購主管理訂單、收款與取貨，供應商上架商品',
    makes: ['crm'],
    needs: [
      { cap: 'payments', why: '多筆收款與代收需合規的支付處理，法遵風險高' },
      { cap: 'regtech', why: '團購主收款的法遵與稅務申報缺少自動化工具' }
    ]
  };
  P['ecom_06'] = {
    name: '循環包裝租用服務',
    use: '提供電商品牌可回收重複使用的包裝，並回饋消費者點數',
    makes: ['logistics'],
    needs: [
      { cap: 'last_mile', why: '回收取件網路不足，回收率偏低' },
      { cap: 'crm', why: '點數回饋需會員系統串接，提升消費者歸還意願' }
    ]
  };
  P['ecom_07'] = {
    name: '智能禮品導購引擎',
    use: '依收禮者特徵為消費者推薦禮品，串接多家零售通路',
    makes: ['recsys'],
    needs: [
      { cap: 'data_label', why: '缺少收禮者偏好與場合的標註資料，推薦易集中' },
      { cap: 'brand', why: '合作通路與品牌數量有限，可推薦品項過於集中' }
    ]
  };
  P['ecom_08'] = {
    name: '職人跨境代營運服務',
    use: '替手工藝職人代辦翻譯、關稅與物流，銷售至海外市場',
    makes: ['cross_border'],
    needs: [
      { cap: 'llm_core', why: '商品描述與客服的多語翻譯仍靠人工，成本偏高' },
      { cap: 'payments', why: '多國收款與匯兌的支付處理能力不足' }
    ]
  };
  P['ecom_09'] = {
    name: '個人化選品訂閱盒',
    use: '依用戶偏好由演算法每月選品並配送給訂閱會員',
    makes: ['sourcing'],
    needs: [
      { cap: 'marketing', why: '獲客成本偏高，缺少有效率的廣告投放能力' },
      { cap: 'logistics', why: '每月出貨需穩定的倉儲與包裝揀貨能力' }
    ]
  };
  P['ecom_10'] = {
    name: '退貨商品檢整再銷系統',
    use: '替電商平台批量收購退貨品，檢測分級整新後再上架',
    makes: ['machine_vision'],
    needs: [
      { cap: 'integration', why: '整新與分級產線自動化程度低，人工成本偏高' },
      { cap: 'logistics', why: '退貨貨源的收取與倉儲不穩，影響品質與供應量' }
    ]
  };
  P['ecom_11'] = {
    name: '夜市攤商數位工具包',
    use: '替夜市攤商提供會員、電子點餐與宅配的一站式服務',
    makes: ['restaurant_soft', 'crm'],
    needs: [
      { cap: 'payments', why: '攤商交易零碎，需低成本的行動收款與清算' },
      { cap: 'last_mile', why: '宅配需要能對接小單量的配送網路' }
    ]
  };
  P['ecom_12'] = {
    name: '量身訂製服飾平台',
    use: '讓消費者一次量體後，依個人尺寸接單生產成衣',
    makes: ['sourcing'],
    needs: [
      { cap: 'vision', why: '量體仍需人工，缺少準確的手機三維量體技術' },
      { cap: 'integration', why: '接單後小批量生產缺少彈性製衣產線，交期偏長' }
    ]
  };
  P['ecom_13'] = {
    name: '貨架缺貨偵測系統',
    use: '以門市攝影機辨識貨架缺貨，並即時通知連鎖零售業補貨',
    makes: ['vision'],
    needs: [
      { cap: 'ai_infer', why: '邊緣裝置運算資源有限，需壓低推論成本與延遲' },
      { cap: 'data_label', why: '遮擋情境的貨架影像標註不足，辨識率難提升' }
    ]
  };
  P['ecom_201'] = {
    name: '冰箱食材補貨管家',
    use: '辨識冰箱食材效期，提醒補貨並推薦食譜與超市導購',
    makes: ['recsys'],
    needs: [
      { cap: 'vision', why: '食材辨識正確率不足，易誤判效期與數量' },
      { cap: 'last_mile', why: '補貨提醒需搭配超市即時配送才能完成購買' }
    ]
  };
  P['ecom_202'] = {
    name: '車用語音購物助理',
    use: '讓駕駛在車內以語音搜尋商品並下單，向商家抽成',
    makes: ['speech'],
    needs: [
      { cap: 'telematics', why: '需與車機系統整合才能在車內運作，缺少車廠管道' },
      { cap: 'payments', why: '誤下單防範需要安全的行車中支付驗證機制' }
    ]
  };
  P['ecom_203'] = {
    name: '店面日租媒合平台',
    use: '媒合房東與網路品牌，按日短租空置店面並附收款陳列設備',
    makes: ['brand'],
    needs: [
      { cap: 'payments_ecom', why: '租金與押金的線上收款及分帳串接不完整' },
      { cap: 'marketing', why: '品牌端獲客與淡季出租率仰賴行銷導流' }
    ]
  };
  P['ecom_204'] = {
    name: '評論真偽辨識服務',
    use: '替消費者與品牌辨識虛假好評與惡意負評並提供監測',
    makes: ['threat_intel'],
    needs: [
      { cap: 'llm_core', why: '評論語意判定需要更精準的語言模型降低誤標' },
      { cap: 'data_label', why: '缺少人工標註的真偽評論樣本，申訴爭議不易處理' }
    ]
  };
  P['ecom_205'] = {
    name: '跨品牌尺碼對照資料庫',
    use: '整合各品牌實測尺寸，供電商平台推薦尺寸以降低退貨',
    makes: ['recsys'],
    needs: [
      { cap: 'sourcing', why: '缺少與製造商直接取得最新版型資料的管道' },
      { cap: 'brand', why: '品牌端配合度不一，版型更新維護成本高' }
    ]
  };
  P['ecom_206'] = {
    name: '二手家具修復履歷品牌',
    use: '收購整修二手家具並附物件履歷，直接銷售給消費者',
    makes: ['brand'],
    needs: [
      { cap: 'sourcing', why: '貨源穩定度不足，缺少固定的家具收購網絡' },
      { cap: 'logistics', why: '大件家具倉儲空間與配送能力限制銷售規模' }
    ]
  };
  P['ecom_207'] = {
    name: '離島無人商店',
    use: '在偏鄉與離島設無人商店，以掃碼進出與自助結帳營運',
    makes: ['brand'],
    needs: [
      { cap: 'logistics', why: '離島補貨運費高、頻次低，缺少共用的物流網絡' },
      { cap: 'vision', why: '進出與取貨辨識仰賴掃碼，缺少防竊與計價的視覺技術' }
    ]
  };
  P['ecom_208'] = {
    name: '議價代理助手',
    use: '代消費者比價並與賣家客服議價，成交後取得導購分潤',
    makes: ['agent'],
    needs: [
      { cap: 'llm_core', why: '協商對話需更強的語言模型，目前議價成功率偏低' },
      { cap: 'payments_ecom', why: '需串接各平台結帳流程，才能在成交時完成付款' }
    ]
  };
  P['ecom_209'] = {
    name: '產地直送鮮花預購',
    use: '依訂單安排花農種植，向訂戶提供產地直送的鮮花訂閱',
    makes: ['sourcing'],
    needs: [
      { cap: 'cold_chain', why: '運送途中鮮花損耗高，缺少穩定的冷鏈保鮮' },
      { cap: 'last_mile', why: '節日尖峰的配送人力與時效難以掌握' }
    ]
  };
  P['ecom_210'] = {
    name: '共用倉儲代出貨服務',
    use: '讓小型賣家共用倉儲，由平台代撿貨並集單出貨',
    makes: ['logistics'],
    needs: [
      { cap: 'insurtech', why: '貨品混存的火災與貨損風險，缺少適合的保險方案' },
      { cap: 'integration', why: '揀貨與儲位管理自動化不足，影響倉庫利用率' }
    ]
  };
  P['ecom_211'] = {
    name: '寵物客製配方訂閱箱',
    use: '依寵物年齡與體重調整用品配方，按月配送給訂閱飼主',
    makes: ['crm'],
    needs: [
      { cap: 'logistics', why: '客製化揀貨耗時，單件處理成本壓低不易' },
      { cap: 'food_safety', why: '原料與零食的來源檢驗不足，影響飼主信任' }
    ]
  };
  P['ecom_212'] = {
    name: '商圈跨店點數聯盟',
    use: '讓商圈小店共用會員點數並跨店兌換，向店家收月費',
    makes: ['crm'],
    needs: [
      { cap: 'payments', why: '跨店點數的清算與結算需要合規的支付處理' },
      { cap: 'core_banking', why: '點數帳務的總帳與對帳缺少穩固的後台系統' }
    ]
  };
  P['ecom_213'] = {
    name: '包裹損壞影像定責系統',
    use: '以出貨與收貨影像判定包裹損壞責任並自動化理賠',
    makes: ['insurtech', 'vision'],
    needs: [
      { cap: 'last_mile', why: '需物流商配合在交接時拍攝完整影像，資料不完整' },
      { cap: 'kyc', why: '詐領防範需確認收件人與理賠申請人的身分' }
    ]
  };
  P['ecom_214'] = {
    name: '多人同步逛購工具',
    use: '讓親友遠端同步瀏覽商品並語音討論，成交後抽佣',
    makes: ['marketing'],
    needs: [
      { cap: 'speech', why: '多人即時語音的品質與降噪不足，影響討論體驗' },
      { cap: 'payments_ecom', why: '多人代付與分帳的結帳流程缺少串接支援' }
    ]
  };
})(typeof window !== 'undefined' ? (window.G = window.G || {}) : (globalThis.G = globalThis.G || {}));
