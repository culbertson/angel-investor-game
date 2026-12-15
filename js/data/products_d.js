// 產品資料（機器人、太空）
(function (G) {
  var P = (G.PRODUCTS = G.PRODUCTS || {});

  // ===== 機器人 =====
  P['robot_01'] = {
    name: '衣序家用整理機',
    use: '替家庭與小型洗衣店自動辨識布料、摺疊並分類衣物',
    makes: ['vision'],
    needs: [
      { cap: 'gripper', why: '柔軟布料容易打滑與糾結，現有夾持工具抓取成功率不穩' },
      { cap: 'data_label', why: '缺少涵蓋多種布料與皺褶狀態的標註影像，辨識率受限' }
    ]
  };
  P['robot_02'] = {
    name: '巧臂時租工作站',
    use: '提供中小型工廠按時數租用、可拖拉示教的機械手臂工作站',
    makes: ['integration'],
    needs: [
      { cap: 'actuator', why: '關節模組與減速器成本高，拉高單台折舊與出租價格' },
      { cap: 'logistics', why: '手臂在各廠間輪調的運送與重置成本偏高，缺少專業運輸' }
    ]
  };
  P['robot_03'] = {
    name: '頤伴雙足照護助理',
    use: '在照護機構與家中端送物品、提醒用藥的雙足行走機器人',
    makes: ['motion_ctrl'],
    needs: [
      { cap: 'lidar', why: '室內動態環境的導航判斷不夠穩，需要可靠的測距感測' },
      { cap: 'actuator', why: '雙足關節模組價格高，硬體成本難以降到機構可負擔' }
    ]
  };
  P['robot_04'] = {
    name: '攀壁外牆清潔機',
    use: '替商辦大樓清潔玻璃帷幕與外牆的吸附式爬壁機器人',
    makes: ['integration'],
    needs: [
      { cap: 'sensor', why: '不同立面材質的吸附力需即時感測，目前仰賴人工調整' },
      { cap: 'battery', why: '高空斷電或停機的處置缺乏備援電源，影響保險與安全評估' }
    ]
  };
  P['robot_05'] = {
    name: '熟果採收臂',
    use: '替溫室農場辨識番茄熟度並無損採收的軌道式採收機器人',
    makes: ['ag_tech'],
    needs: [
      { cap: 'motion_ctrl', why: '沿軌道定位與手臂協調動作不夠快，採收速度拉長回收期' },
      { cap: 'data_label', why: '其他作物的熟度樣本不足，跨作物辨識需要標註資料' }
    ]
  };
  P['robot_06'] = {
    name: '主廚軌跡自動炒鍋',
    use: '協助連鎖餐飲複製主廚翻炒手法與火候曲線的自動烹調設備',
    makes: ['food_proc'],
    needs: [
      { cap: 'sensor', why: '鍋溫與食材狀態的即時感測不夠精準，風味一致性受影響' },
      { cap: 'restaurant_soft', why: '設備尚未接上門市點餐與出餐流程，難以融入現場動線' }
    ]
  };
  P['robot_07'] = {
    name: '巡衛廠區巡檢平台',
    use: '替石化與重工廠區執行巡檢、抄表與氣體偵測的四足機器人與調度軟體',
    makes: ['fleet_mgmt'],
    needs: [
      { cap: 'battery', why: '防爆規格電池組取得困難，續航時間不足以支撐整班巡檢' },
      { cap: 'sensor', why: '符合防爆認證的氣體感測模組供應有限，是部署的前提' }
    ]
  };
  P['robot_08'] = {
    name: '觸覺感測薄膜模組',
    use: '供機器人整機廠裝在指尖，辨識物體材質與抓握力道的感測薄膜',
    makes: ['sensor'],
    needs: [
      { cap: 'analog', why: '微弱訊號的讀取與校正電路自行開發，雜訊與漂移難以控制' },
      { cap: 'gripper', why: '缺少與夾爪廠的合作，難以把薄膜嵌入末端工具取得導入機會' }
    ]
  };
  P['robot_09'] = {
    name: '群倉協同搬運系統',
    use: '讓倉儲業者以多台小型搬運車協同揀貨並可隨需求增減車輛',
    makes: ['fleet_mgmt'],
    needs: [
      { cap: 'motion_ctrl', why: '單車的定位與避障精度不足，多車交會時容易壅塞' },
      { cap: 'battery', why: '車輛充電與換電節奏影響稼動率，需穩定的電池與管理系統' }
    ]
  };
  P['robot_10'] = {
    name: '示教一次學會平台',
    use: '讓工廠與機器人廠以人員示範一次，就能訓練機器人學會新作業的軟體',
    makes: ['robot_os'],
    needs: [
      { cap: 'data_label', why: '示範資料量與標註品質不足，跨機型泛化難以驗證' },
      { cap: 'ai_infer', why: '模型需在機器人端即時運算，現有推論延遲偏高' }
    ]
  };
  P['robot_11'] = {
    name: '管探軟體爬行機',
    use: '進入地下小口徑管線偵測漏水的軟性本體機器人，供自來水事業檢測',
    makes: ['actuator'],
    needs: [
      { cap: 'sensor', why: '管內缺乏可靠的定位與漏水訊號感測，定位誤差偏大' },
      { cap: 'antenna', why: '地下管內無線通訊距離短，機器人失聯時回收風險高' }
    ]
  };
  P['robot_12'] = {
    name: '扶力腰部輔助外骨骼',
    use: '降低搬家與物流人員搬運時腰部負擔的穿戴式輔具',
    makes: ['med_device'],
    needs: [
      { cap: 'actuator', why: '電動版需要輕量且高扭力的關節馬達，目前選擇少價格高' },
      { cap: 'bio_data', why: '缺少減傷效益的量化分析，難以說服雇主與使用者' }
    ]
  };
  P['robot_13'] = {
    name: '伴寵巡家機器人',
    use: '替長時間外出的飼主在家自主移動並與寵物互動的家用機器人',
    makes: ['motion_ctrl'],
    needs: [
      { cap: 'recsys', why: '寵物反應差異大，互動內容缺少個人化調整機制' },
      { cap: 'live_ops', why: '訂閱功能需要持續更新活動與社群經營，才能維持使用率' }
    ]
  };

  P['robot_201'] = {
    name: '機房機械手維運系統',
    use: '替大型資料中心自動插拔光纖並更換伺服器模組的機械手系統',
    makes: ['integration'],
    needs: [
      { cap: 'photonics', why: '光纖介面規格繁多，缺少與光模組廠的規格與治具協作' },
      { cap: 'actuator', why: '精細插拔需要高重複精度的關節，現有零件速度與剛性不足' }
    ]
  };
  P['robot_202'] = {
    name: '晶板氣浮搬運手',
    use: '替面板與玻璃基板產線搬運超薄大片玻璃並降低破片率',
    makes: ['gripper'],
    needs: [
      { cap: 'sensor', why: '玻璃位置與翹曲需即時量測，現有感測無法涵蓋大面積' },
      { cap: 'integration', why: '導入無塵室產線需整合與認證經驗，自身缺乏現場實績' }
    ]
  };
  P['robot_203'] = {
    name: '移護軟臂輔助機',
    use: '協助照護人員為臥床病患翻身與移位的軟性手臂床邊輔具',
    makes: ['actuator'],
    needs: [
      { cap: 'sensor', why: '接觸病患時的力量需精準感測，安全性驗證缺少可靠元件' },
      { cap: 'insurtech', why: '機構採購依賴給付與保險機制，目前缺少對應的保險方案' }
    ]
  };
  P['robot_204'] = {
    name: '屋面攀爬清潔機',
    use: '替電廠與商辦清潔太陽能板及戶外招牌的攀爬式清潔機器人',
    makes: ['motion_ctrl'],
    needs: [
      { cap: 'lidar', why: '不規則屋面的邊界與障礙偵測不足，通行能力受限' },
      { cap: 'insurtech', why: '高處作業的意外責任難以投保，客戶簽約意願受影響' }
    ]
  };
  P['robot_205'] = {
    name: '精傳關節減速機',
    use: '供手臂與人形機器人廠使用的高精度低背隙關節減速機',
    makes: ['actuator'],
    needs: [
      { cap: 'machine_vision', why: '齒形與表面缺陷仰賴人工檢驗，一致性受限於創辦人經驗' },
      { cap: 'test_equip', why: '壽命與背隙測試設備不足，標準化驗證耗時過長' }
    ]
  };
  P['robot_206'] = {
    name: '靈指肌腱驅動手',
    use: '供研究單位與食品組裝產線使用、能執行細緻作業的五指機械手',
    makes: ['gripper'],
    needs: [
      { cap: 'sensor', why: '指尖缺少高解析觸覺回饋，細緻抓取仍靠視覺估計' },
      { cap: 'actuator', why: '微型高扭力馬達難取得且昂貴，是單價居高的主因' }
    ]
  };
  P['robot_207'] = {
    name: '營建履帶雙臂載台',
    use: '供營造廠按工班租用，協助工地搬運與鋼筋鋪設的履帶式雙臂機器人',
    makes: ['ev_platform'],
    needs: [
      { cap: 'lidar', why: '工地地形變動大，缺少穩定的環境測繪與避障感測' },
      { cap: 'battery', why: '整日作業耗電高，高容量耐震電池組不易取得' }
    ]
  };
  P['robot_208'] = {
    name: '地管探測影像車',
    use: '進入下水道與管線拍攝並判讀漏損位置，供市政單位檢測使用',
    makes: ['machine_vision'],
    needs: [
      { cap: 'vision', why: '影像判讀仰賴人工逐段檢視，缺少自動辨識裂縫與滲漏的演算法' },
      { cap: 'motion_ctrl', why: '管內淤積與坡度變化大，行進控制不穩，通過性受限' }
    ]
  };
  P['robot_209'] = {
    name: '家務動作資料集服務',
    use: '蒐集人員家務示範動作並授權給機器人研發團隊訓練模型',
    makes: ['data_label'],
    needs: [
      { cap: 'sensor', why: '感測手套的精度與耐用性不足，資料品質參差' },
      { cap: 'robot_os', why: '資料格式需對接各家機器人平台，目前缺少通用介面' }
    ]
  };
  P['robot_210'] = {
    name: '盤巡夜間盤點機',
    use: '替圖書館與倉庫於夜間掃描架位、找出錯置與缺漏物品的盤點機器人',
    makes: ['vision'],
    needs: [
      { cap: 'lidar', why: '狹窄通道中的定位與避障不夠穩，常需人工協助脫困' },
      { cap: 'battery', why: '整夜盤點的續航與自動回充不穩定，影響導入效益' }
    ]
  };
  P['robot_211'] = {
    name: '焊智焊道辨識機',
    use: '替船廠與重電設備廠辨識焊道並自動焊接的移動式焊接機器人',
    makes: ['machine_vision'],
    needs: [
      { cap: 'sensor', why: '高亮弧光下的焊縫追蹤需要專用雷射感測，自行整合不穩' },
      { cap: 'test_equip', why: '焊後品質與認證需非破壞檢測設備，目前仰賴外部送驗' }
    ]
  };
  P['robot_212'] = {
    name: '院內運送車隊系統',
    use: '替醫院自動運送藥品與檢體、可搭乘電梯並避讓病床的運送車與調度軟體',
    makes: ['fleet_mgmt'],
    needs: [
      { cap: 'integration', why: '電梯、門禁與院內系統介面不一，每家醫院都要重新整合' },
      { cap: 'identity', why: '藥品與檢體交接需權限驗證與紀錄，目前缺少完整機制' }
    ]
  };
  P['robot_213'] = {
    name: '柔握矽膠氣動夾爪',
    use: '供食品與電子組裝業抓取易碎與柔軟物品的可更換式氣動夾爪',
    makes: ['gripper'],
    needs: [
      { cap: 'actuator', why: '氣動閥與驅動元件反應慢，限制了抓取速度' },
      { cap: 'machine_vision', why: '軟質物品位置不固定，缺少引導抓取定位的視覺系統' }
    ]
  };
  P['robot_214'] = {
    name: '居事收拾家用機器人',
    use: '替家庭自動收拾地上玩具與衣物的家用機器人，附訂閱功能',
    makes: ['robot_os'],
    needs: [
      { cap: 'data_label', why: '居家場景雜亂多變，缺少大量標註的環境影像，辨識失敗率高' },
      { cap: 'sourcing', why: '零組件採購量小議價能力弱，影響售價與交期' }
    ]
  };

  // ===== 太空 =====
  P['space_01'] = {
    name: '微射小型運載火箭',
    use: '按任務為小型衛星業者提供彈性時程的小型運載火箭發射',
    makes: ['launch'],
    needs: [
      { cap: 'space_mat', why: '輕量化複合材料箭體供應有限，影響運載質量與成本' },
      { cap: 'ground_station', why: '飛行中的測控與遙測接收需要地面站，自建成本過高' }
    ]
  };
  P['space_02'] = {
    name: '清軌網捕離軌服務',
    use: '以網具捕捉並拖離失效衛星與碎片，供保險業者與政府採購',
    makes: ['motion_ctrl'],
    needs: [
      { cap: 'propulsion', why: '捕捉後需推進系統將目標拖入離軌軌道，目前缺少成熟推進' },
      { cap: 'sat_bus', why: '服務衛星本體尚未取得，在軌驗證需要現成平台' }
    ]
  };
  P['space_03'] = {
    name: '衛田作物診斷服務',
    use: '以衛星影像分析作物狀況，為農會與農企業提供施肥建議訂閱服務',
    makes: ['ag_tech'],
    needs: [
      { cap: 'earth_obs', why: '依賴採購商用影像，解析度與更新頻率受限於供應方' },
      { cap: 'data_label', why: '缺少各作物地面實測標註資料，地物誤判率下不來' }
    ]
  };
  P['space_04'] = {
    name: '月壤燒結營建系統',
    use: '以月球土壤燒結三維列印建造結構，供航太機構研究合約使用',
    makes: ['space_mat'],
    needs: [
      { cap: 'launch', why: '設備送往月面需要發射服務，運載成本主導商業可行性' },
      { cap: 'solar', why: '燒結需要大量穩定能源，月面缺少成熟的聚光與供電方案' }
    ]
  };
  P['space_05'] = {
    name: '天際聯通漁山終端',
    use: '讓遠洋漁船與山區以低價終端與資費方案連上衛星網路',
    makes: ['ground_station'],
    needs: [
      { cap: 'antenna', why: '低價終端的天線成本偏高，補貼壓力大' },
      { cap: 'sat_bus', why: '上游衛星容量由他人掌握，缺少自有衛星可穩定壓低價格' }
    ]
  };
  P['space_06'] = {
    name: '軌道藥晶實驗艙',
    use: '提供藥廠與研究單位在微重力下培養高品質藥物晶體的實驗酬載與返回艙',
    makes: ['lab_auto'],
    needs: [
      { cap: 'launch', why: '實驗酬載需要穩定的發射班次，目前時程依賴他人' },
      { cap: 'space_mat', why: '返回艙再入大氣需要耐熱材料，缺少合格供應來源' }
    ]
  };
  P['space_07'] = {
    name: '軌續衛星延壽服務船',
    use: '以機械臂對接燃料將盡的衛星並接手姿態與軌道維持，向營運商收費',
    makes: ['gripper'],
    needs: [
      { cap: 'propulsion', why: '服務船需自有推進系統完成交會與帶載機動，目前仰賴外購' },
      { cap: 'insurtech', why: '在軌對接的任務保險缺乏定價依據，客戶不敢簽約' }
    ]
  };
  P['space_08'] = {
    name: '高空載台觀測服務',
    use: '以平流層氣球為政府與電信單位提供長時間通訊與觀測任務',
    makes: ['earth_obs'],
    needs: [
      { cap: 'antenna', why: '通訊酬載需要輕量化天線，目前功耗與重量難兼顧' },
      { cap: 'battery', why: '夜間低溫滯空需要高能量密度電池，影響滯空天數' }
    ]
  };
  P['space_09'] = {
    name: '星願軌道紀念艙',
    use: '把家屬委託的紀念物搭載進軌道，並提供軌跡查詢應用的紀念服務',
    makes: ['brand'],
    needs: [
      { cap: 'launch', why: '完全依賴第三方火箭的剩餘酬載，發射時程無法自主掌握' },
      { cap: 'ground_station', why: '軌跡查詢需持續追蹤紀念艙位置，缺少穩定的追蹤資料' }
    ]
  };
  P['space_10'] = {
    name: '深空小行星探勘望遠鏡',
    use: '以自建望遠鏡篩選具金屬潛力的小行星，並授權探勘資料給後續任務方',
    makes: ['earth_obs'],
    needs: [
      { cap: 'propulsion', why: '後續探測任務需要深空推進，現階段無自有技術' },
      { cap: 'sat_bus', why: '探測器本體與電力、姿態控制需要現成衛星平台' }
    ]
  };
  P['space_11'] = {
    name: '通天分鐘計費地面站',
    use: '以軟體排程並按分鐘出租多地衛星地面天線給衛星業者',
    makes: ['ground_station'],
    needs: [
      { cap: 'antenna', why: '天線與射頻前端採購成本高，站點擴充速度受限' },
      { cap: 'solar', why: '偏遠站點電力不穩，需要離網供電以降低營運成本' }
    ]
  };
  P['space_12'] = {
    name: '軌食任務熱食包',
    use: '為太空任務研發並包裝可長期保存的熱食，同時銷售地面版產品',
    makes: ['food_proc'],
    needs: [
      { cap: 'food_safety', why: '太空任務對微生物與保存期限要求嚴格，缺少專用檢驗與溯源' },
      { cap: 'brand', why: '太空訂單有限，地面版需要品牌與通路才能撐起營收' }
    ]
  };
  P['space_13'] = {
    name: '耐輻容錯星載電腦',
    use: '以軟體容錯讓商用零件在太空穩定運作，供小衛星業者作為星載電腦',
    makes: ['sat_bus'],
    needs: [
      { cap: 'test_equip', why: '輻射與環境測試需大型設備，自行測試成本高且排程不易' },
      { cap: 'launch', why: '客戶要求在軌飛行紀錄，需要低價搭載的發射機會' }
    ]
  };

  P['space_201'] = {
    name: '平陣薄型追蹤天線',
    use: '供船舶與車輛接收衛星訊號的薄型相位陣列追蹤天線',
    makes: ['antenna'],
    needs: [
      { cap: 'analog', why: '波束控制的功率放大與電源晶片耗電高，功耗難以下降' },
      { cap: 'packaging', why: '高密度射頻模組的封裝與散熱不佳，限制量產成本' }
    ]
  };
  P['space_202'] = {
    name: '透波玻璃衛星天線',
    use: '把天線陣列整合於玻璃，供車頂與建物窗面接收衛星訊號',
    makes: ['antenna'],
    needs: [
      { cap: 'ev_platform', why: '車廠導入與車規認證需要合作整車平台，自身缺乏門路' },
      { cap: 'chip_design', why: '陣列控制與放大需要客製晶片，才能達到增益與功耗目標' }
    ]
  };
  P['space_203'] = {
    name: '星鏈雷射通訊終端',
    use: '供衛星製造商搭載、能在衛星之間以雷射傳輸資料的小型化通訊終端',
    makes: ['photonics'],
    needs: [
      { cap: 'motion_ctrl', why: '在軌高速相對運動下的精密追瞄控制仍待驗證' },
      { cap: 'sat_bus', why: '缺少可搭載的衛星平台取得飛行履歷，客戶不敢先採用' }
    ]
  };
  P['space_204'] = {
    name: '低噪射頻放大模組',
    use: '供天線廠用於衛星地面終端的低雜訊放大器射頻模組',
    makes: ['analog'],
    needs: [
      { cap: 'wafer_mat', why: '化合物半導體基板供應集中，價格與交期影響成本競爭力' },
      { cap: 'test_equip', why: '射頻特性量測設備昂貴，客戶導入認證所需測試耗時' }
    ]
  };
  P['space_205'] = {
    name: '星構標準衛星結構平台',
    use: '以十二週交貨承諾供應小衛星製造商結構件、散熱板與標準化平台',
    makes: ['sat_bus'],
    needs: [
      { cap: 'propulsion', why: '標準平台缺少整合推進模組，客戶需另行外購' },
      { cap: 'launch', why: '由代工升級為平台供應需要在軌飛行驗證，缺少發射機會' }
    ]
  };
  P['space_206'] = {
    name: '直連星訊手機衛星通訊',
    use: '讓一般手機不改硬體即可傳訊至衛星，授權給衛星與電信業者',
    makes: ['chip_design'],
    needs: [
      { cap: 'sat_bus', why: '衛星端基頻需搭載於可靠的衛星平台才能持續驗證' },
      { cap: 'antenna', why: '手機弱訊號直連需要大型相位陣列天線，目前缺乏合作對象' }
    ]
  };
  P['space_207'] = {
    name: '軌安碰撞預警平台',
    use: '整合雷達與望遠鏡觀測資料，為衛星業者提供碰撞預警與迴避建議',
    makes: ['fleet_mgmt'],
    needs: [
      { cap: 'ground_station', why: '軌道資料精度受限於觀測站數量，需要更多地面觀測與接收站點' },
      { cap: 'vision', why: '望遠鏡影像中的目標偵測誤警偏多，需要更好的影像演算法' }
    ]
  };
  P['space_208'] = {
    name: '電推小衛星霍爾推進器',
    use: '供小型衛星業者使用、以低成本推進劑運作的霍爾電力推進系統',
    makes: ['propulsion'],
    needs: [
      { cap: 'power_elec', why: '推進器需高效率電源處理單元，目前轉換效率與重量不理想' },
      { cap: 'space_mat', why: '放電室與電極的耐侵蝕材料影響壽命，缺少合格材料來源' }
    ]
  };
  P['space_209'] = {
    name: '共乘發射整合服務',
    use: '替多家小衛星客戶協調艙位、提供分離機構並整合共乘發射',
    makes: ['sourcing'],
    needs: [
      { cap: 'launch', why: '艙位完全取決於火箭業者的班次與價格，缺少穩定合作的發射來源' },
      { cap: 'insurtech', why: '多衛星同乘的發射保險缺乏通用方案，客戶需各自處理' }
    ]
  };
  P['space_210'] = {
    name: '海域移動發射平台',
    use: '以改裝駁船作為移動式海上發射場，供小型火箭業者租用',
    makes: ['launch'],
    needs: [
      { cap: 'ground_station', why: '海上發射需自備測控與遙測設備，缺少可靠的移動式站台' },
      { cap: 'sensor', why: '海況與氣象窗口需要即時監測，缺少船載環境感測系統' }
    ]
  };
  P['space_211'] = {
    name: '軌晶半導體晶體艙',
    use: '在軌道微重力環境生長半導體晶體，返回地面後供應元件廠',
    makes: ['wafer_mat'],
    needs: [
      { cap: 'sat_bus', why: '實驗艙需要電力與姿態穩定的衛星平台，自行開發成本過高' },
      { cap: 'test_equip', why: '晶體品質需精密量測才能向元件廠證明效益，缺少檢測能量' }
    ]
  };
  P['space_212'] = {
    name: '山域衛訊求救定位器',
    use: '供登山者按天租用的衛星求救與定位器，附救難通報服務',
    makes: ['ground_station'],
    needs: [
      { cap: 'battery', why: '低溫高山環境下電池續航縮短，影響求救可靠度' },
      { cap: 'insurtech', why: '救難責任與誤觸通報成本缺少保險方案，營運風險集中於公司' }
    ]
  };
  P['space_213'] = {
    name: '熱控展開式散熱翼',
    use: '供衛星製造商使用的超輕量迴路熱管與展開式散熱系統',
    makes: ['space_mat'],
    needs: [
      { cap: 'test_equip', why: '熱真空與振動測試設備稀缺，驗證排程常被延後' },
      { cap: 'sat_bus', why: '展開機構需搭載於衛星平台進行飛行驗證，缺少合作機會' }
    ]
  };
  P['space_214'] = {
    name: '星勘災損估價服務',
    use: '災後數小時內以衛星影像為保險公司產出災損範圍與估損報告',
    makes: ['insurtech'],
    needs: [
      { cap: 'earth_obs', why: '雲層遮蔽時光學影像不可用，需要雷達與高頻重訪的影像來源' },
      { cap: 'data_label', why: '缺少災害實況標註資料，地物誤判率偏高' }
    ]
  };
  P['space_215'] = {
    name: '海寬耐鹽蝕漁船天線',
    use: '供漁船使用的耐鹽蝕衛星寬頻天線，並提供安裝與維修',
    makes: ['antenna'],
    needs: [
      { cap: 'motion_ctrl', why: '船身搖晃下的追星穩定控制不足，訊號容易中斷' },
      { cap: 'lending', why: '漁民一次投入設備費用意願低，缺少分期或租賃融資管道' }
    ]
  };
})(typeof window !== 'undefined' ? (window.G = window.G || {}) : (globalThis.G = globalThis.G || {}));
