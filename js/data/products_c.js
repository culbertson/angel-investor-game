// 產品資料（金融科技、能源）
(function (G) {
  var P = (G.PRODUCTS = G.PRODUCTS || {});

  // ===== 金融科技 =====
  P['fintech_01'] = {
    name: '找零生息帳戶',
    use: '把日常消費找零自動投入基金帳戶的年輕族群理財應用',
    makes: ['wealth'],
    needs: [
      { cap: 'crm', why: '戶均資產小，缺乏留存與分群經營工具壓低獲客成本' },
      { cap: 'payments', why: '找零扣款要串接多家銀行與支付工具，通道尚未穩定' }
    ]
  };
  P['fintech_02'] = {
    name: '發票即時融資平台',
    use: '以電子發票與往來資料替中小企業評估並承作應收帳款融資',
    makes: ['lending'],
    needs: [
      { cap: 'core_banking', why: '撥款與帳務仰賴合作銀行系統，資金來源成本偏高' },
      { cap: 'kyc', why: '企業與負責人身分核驗流程仍靠人工，拖慢案件' }
    ]
  };
  P['fintech_03'] = {
    name: '一鍵分帳',
    use: '供朋友聚餐與合租族分攤費用並提醒催款的手機工具',
    makes: ['payments_ecom'],
    needs: [
      { cap: 'payments', why: '代收代付涉及支付法規，需有持照的收款清算夥伴' },
      { cap: 'kyc', why: '用戶間代收款項需要實名驗證，目前僅有基本註冊' }
    ]
  };
  P['fintech_04'] = {
    name: '越匯雜貨店匯款',
    use: '讓移工在社區據點低手續費匯款回家鄉的跨境匯款服務',
    makes: ['payments'],
    needs: [
      { cap: 'regtech', why: '洗錢防制監控與申報作業量大，人工難以應付' },
      { cap: 'custody', why: '穩定幣作為中間清算，缺乏可靠的資產保管機構' }
    ]
  };
  P['fintech_05'] = {
    name: '保單健檢比較站',
    use: '協助消費者解讀保單條款、找出保障缺口與重複投保',
    makes: ['insurtech'],
    needs: [
      { cap: 'rag', why: '各家條款格式不一，需把保單文件轉成可查詢的資料' },
      { cap: 'marketing', why: '佣金模式依賴流量，缺乏穩定的低成本獲客管道' }
    ]
  };
  P['fintech_06'] = {
    name: '租繳信用分數',
    use: '以租金與水電繳費紀錄替無聯徵客群產生信用評分',
    makes: ['lending'],
    needs: [
      { cap: 'data_label', why: '違約樣本不足，模型難以驗證在不同客群的表現' },
      { cap: 'ai_safety', why: '評分需通過公平性與偏誤審查才能被金融機構採用' }
    ]
  };
  P['fintech_07'] = {
    name: '分權認購平台',
    use: '將不動產與藝術品代幣化，供一般投資人小額認購與轉讓',
    makes: ['custody'],
    needs: [
      { cap: 'regtech', why: '商品屬性與監理定位未明，需持續的法遵檢核與申報' },
      { cap: 'kyc', why: '認購與轉讓都要核驗投資人身分與資格，作業負擔重' }
    ]
  };
  P['fintech_08'] = {
    name: '出勤即領薪資',
    use: '讓員工依已出勤天數提前領取部分薪資的企業福利服務',
    makes: ['lending'],
    needs: [
      { cap: 'payments', why: '代墊與即時撥款需要低成本、可即時入帳的付款通道' },
      { cap: 'regtech', why: '預支薪資的法律定性不明，需對應勞動與金融法規' }
    ]
  };
  P['fintech_09'] = {
    name: '轉帳前哨站',
    use: '在轉帳前即時辨識可疑交易並向用戶示警的銀行端介面',
    makes: ['regtech'],
    needs: [
      { cap: 'core_banking', why: '需深度嵌入銀行交易流程，但各行核心系統規格不一' },
      { cap: 'data_label', why: '詐騙樣本標註不足，誤攔比例居高不下' }
    ]
  };
  P['fintech_10'] = {
    name: '攤商感應收款',
    use: '讓攤商用手機即可感應收款並當日入帳的行動收單服務',
    makes: ['payments'],
    needs: [
      { cap: 'lending', why: '獲利仰賴後續小額貸款，但放款與風控能力尚未建立' },
      { cap: 'kyc', why: '攤商數量大、流動性高，開戶審核成本壓縮毛利' }
    ]
  };
  P['fintech_11'] = {
    name: '多行分散存款',
    use: '替新創公司把閒置資金分散存放多家銀行並自動調度',
    makes: ['wealth'],
    needs: [
      { cap: 'core_banking', why: '跨三地、多家銀行帳戶的對帳與串接介面各不相同' },
      { cap: 'regtech', why: '各地法遵要求不同，申報與檢核仍以人工處理' }
    ]
  };
  P['fintech_12'] = {
    name: '群智預測研究台',
    use: '匯集群體判斷，替企業做事件預測與內部研究的平台',
    makes: ['data_label'],
    needs: [
      { cap: 'regtech', why: '若導入真實金錢將涉及賭博與證券法規，需法遵支援' },
      { cap: 'payments', why: '付費方案與獎勵發放需要合規的收付款機制' }
    ]
  };
  P['fintech_13'] = {
    name: '數位遺產保管箱',
    use: '讓用戶線上完成遺囑與數位遺產安排並由信託保管',
    makes: ['custody'],
    needs: [
      { cap: 'kyc', why: '遺囑與繼承程序要確認本人意願與身分，需要可靠驗證' },
      { cap: 'identity', why: '長期保管的資料需嚴格的權限與繼承人存取管理' }
    ]
  };
  P['fintech_201'] = {
    name: '拍帳語音管家',
    use: '拍攝發票自動記帳並以語音提示超支的個人記帳應用',
    makes: ['vision'],
    needs: [
      { cap: 'speech', why: '語音提示與語音輸入仰賴外部服務，成本與準確度受限' },
      { cap: 'wealth', why: '免費版靠理財商品轉介，缺乏可靠的理財產品供應方' }
    ]
  };
  P['fintech_202'] = {
    name: '會單雲代收付',
    use: '民間互助會的線上簽約、紀錄與會款代收代付平台',
    makes: ['payments'],
    needs: [
      { cap: 'kyc', why: '會首與會員身分需實名驗證，目前以人工確認' },
      { cap: 'lending', why: '會首信用風險缺乏評估工具，倒會風險難以預先掌握' }
    ]
  };
  P['fintech_203'] = {
    name: '跨境稅務管家',
    use: '替跨境賣家試算各國稅額、完成申報並整合換匯',
    makes: ['regtech'],
    needs: [
      { cap: 'cross_border', why: '各國稅務代理與申報通道需在地夥伴，自建成本過高' },
      { cap: 'payments', why: '換匯與稅款繳納依賴多國付款通道，到帳時效不一' }
    ]
  };
  P['fintech_204'] = {
    name: '收成價格鎖',
    use: '把避險合約切成小單位，讓小農以手機鎖定收成價格',
    makes: ['insurtech'],
    needs: [
      { cap: 'ag_tech', why: '缺少產區與產量資料，合約定價與基差風險難以控制' },
      { cap: 'core_banking', why: '保證金管理與結算需要與銀行帳戶系統串接' }
    ]
  };
  P['fintech_205'] = {
    name: '遠端開戶驗證',
    use: '以活體偵測與證件辨識替金融機構完成遠端開戶審核',
    makes: ['kyc'],
    needs: [
      { cap: 'ai_safety', why: '需持續檢測深偽與翻拍等偽冒手法，抵禦能力待驗證' },
      { cap: 'data_label', why: '缺少足量的偽冒樣本與標註，模型在邊緣案例易誤判' }
    ]
  };
  P['fintech_206'] = {
    name: '安齡試算規劃',
    use: '依用戶資產與支出試算退休時程並提供規劃建議',
    makes: ['wealth'],
    needs: [
      { cap: 'recsys', why: '建議內容缺乏個人化引擎，付費轉換率偏低' },
      { cap: 'insurtech', why: '完整規劃需涵蓋保障與年金，缺少保險產品與核保整合' }
    ]
  };
  P['fintech_207'] = {
    name: '股權名冊雲',
    use: '管理新創公司股東名冊與員工認股權，並產出募資文件',
    makes: ['core_banking'],
    needs: [
      { cap: 'kyc', why: '股東與員工身分需可靠核驗，才能確保名冊正確' },
      { cap: 'llm_core', why: '募資與法律文件自動產生需要可調校的語言模型' }
    ]
  };
  P['fintech_208'] = {
    name: '請款核對引擎',
    use: '自動核對請款單、找出重複付款與異常並追回款項',
    makes: ['agent'],
    needs: [
      { cap: 'vision', why: '請款單格式雜亂，需穩定的文件影像辨識與欄位擷取' },
      { cap: 'core_banking', why: '需串接各企業會計與付款系統，介面規格不一致' }
    ]
  };
  P['fintech_209'] = {
    name: '節電分期媒合',
    use: '評估節電效益並媒合資金方，讓企業以省下的電費分期還款',
    makes: ['lending'],
    needs: [
      { cap: 'energy_soft', why: '節電量模型需修正使用行為影響，缺乏可靠的量測軟體' },
      { cap: 'sensor', why: '缺少現場電表與感測資料，難以認定實際節電成效' }
    ]
  };
  P['fintech_210'] = {
    name: '營收連動貸款',
    use: '依店家每月營收浮動還款的小額商業貸款',
    makes: ['lending'],
    needs: [
      { cap: 'payments', why: '授信要串接店家收款資料，需與收單機構合作取得' },
      { cap: 'core_banking', why: '浮動還款的帳務計算與撥款需有彈性的核心系統' }
    ]
  };
  P['fintech_211'] = {
    name: '量化訊號訂閱',
    use: '提供量化策略訊號與回測工具給散戶，按月訂閱',
    makes: ['wealth'],
    needs: [
      { cap: 'regtech', why: '訊號提供涉及投顧法規界線，需持續的合規檢核' },
      { cap: 'marketing', why: '散戶訂閱流失率高，缺乏有效的獲客與留存投放' }
    ]
  };
  P['fintech_212'] = {
    name: '尋回遺忘資產',
    use: '協助民眾查找遺忘的存款與保單並代辦領回',
    makes: ['rag'],
    needs: [
      { cap: 'kyc', why: '個資授權與身分確認程序繁瑣，需遠端驗證縮短流程' },
      { cap: 'core_banking', why: '查詢各金融機構帳戶需介接窗口，目前多為人工查詢' }
    ]
  };
  P['fintech_213'] = {
    name: '準備代幣清算網',
    use: '以全額準備代幣為企業完成跨國付款與數分鐘到帳清算',
    makes: ['custody', 'payments'],
    needs: [
      { cap: 'regtech', why: '多國穩定幣與支付監理不同，執照與申報要求複雜' },
      { cap: 'core_banking', why: '法幣出入金需銀行通道，缺乏穩定的合作銀行介接' }
    ]
  };
  P['fintech_214'] = {
    name: '延誤即賠保單',
    use: '班機延誤與停班時依資料自動給付的參數型保險',
    makes: ['insurtech'],
    needs: [
      { cap: 'earth_obs', why: '停班與天候認定需即時可靠的氣象資料，來源延遲' },
      { cap: 'payments', why: '自動理賠給付需要即時入帳的付款通道' }
    ]
  };

  // ===== 能源 =====
  P['energy_01'] = {
    name: '鈉電固定式儲能櫃',
    use: '以鈉離子電池組成、供電網與工廠備援的固定式儲能系統',
    makes: ['battery', 'grid'],
    needs: [
      { cap: 'power_elec', why: '儲能櫃需搭配雙向變流器，目前依賴外購' },
      { cap: 'sourcing', why: '鈉電材料與電芯量產供應鏈尚未建立，議價能力不足' }
    ]
  };
  P['energy_02'] = {
    name: '屋頂光電聚合平台',
    use: '聚合住戶屋頂太陽能與儲能參與電力交易的虛擬電廠系統',
    makes: ['energy_soft'],
    needs: [
      { cap: 'power_elec', why: '住戶端逆變器規格不一，併網調度需要統一的電力設備' },
      { cap: 'crm', why: '住戶招募與設備維運服務缺乏系統化的客戶管理工具' }
    ]
  };
  P['energy_03'] = {
    name: '貨櫃式聚變示範機',
    use: '貨櫃尺寸、以毫秒級電漿約束為目標的小型核融合發電裝置',
    makes: ['power_elec'],
    needs: [
      { cap: 'space_mat', why: '電漿面向材料需耐輻射與高熱，現有材料壽命不足' },
      { cap: 'sensor', why: '電漿診斷需高速且耐極端環境的感測元件' }
    ]
  };
  P['energy_04'] = {
    name: '深層地熱發電廠',
    use: '以深鑽與壓裂技術開發地熱並售電或承接地熱工程',
    makes: ['grid'],
    needs: [
      { cap: 'sensor', why: '井下高溫高壓環境缺乏可靠的耐熱監測感測器' },
      { cap: 'earth_obs', why: '地質風險大，需更精細的地下與遙測資料評估選址' }
    ]
  };
  P['energy_05'] = {
    name: '深水浮動風機基礎',
    use: '供深水海域離岸風場使用的浮動式風機浮台與繫泊結構',
    makes: ['wind'],
    needs: [
      { cap: 'sourcing', why: '大型鋼構需合格製造港口與廠商，供應來源有限' },
      { cap: 'sensor', why: '實海域結構與繫泊受力監測需要耐海況的感測器' }
    ]
  };
  P['energy_06'] = {
    name: '異常耗電追蹤系統',
    use: '以無線電表與分析軟體找出工廠異常耗電設備並量化節能',
    makes: ['energy_soft'],
    needs: [
      { cap: 'sensor', why: '電表與量測模組多為外購，精度與供貨影響節能認定' },
      { cap: 'antenna', why: '廠區金屬環境訊號干擾大，無線傳輸穩定度不足' }
    ]
  };
  P['energy_07'] = {
    name: '離峰綠氫供應站',
    use: '以離峰再生電力電解製氫，供鋼鐵與化肥廠使用',
    makes: ['hydrogen'],
    needs: [
      { cap: 'solar', why: '綠氫成本取決於再生電力價格，缺少穩定低價電源' },
      { cap: 'power_elec', why: '電解槽需大功率整流電源，轉換效率影響整體成本' }
    ]
  };
  P['energy_08'] = {
    name: '資料中心小型反應爐',
    use: '供雲端與資料中心長期供電的小型模組化核能機組',
    makes: ['grid'],
    needs: [
      { cap: 'ot_security', why: '核能設施的控制系統需高等級工控資安防護與稽核' },
      { cap: 'sourcing', why: '核級零組件供應商稀少，採購週期長且議價能力弱' }
    ]
  };
  P['energy_09'] = {
    name: '退役電池儲能站',
    use: '把退役電動車電池篩選重組成工商用戶的低成本儲能站',
    makes: ['battery', 'grid'],
    needs: [
      { cap: 'battery_swap', why: '退役電池來源不穩，缺少可長期供貨的電池回收網路' },
      { cap: 'insurtech', why: '梯次電池的消防與保固責任需有保險方案分攤風險' }
    ]
  };
  P['energy_10'] = {
    name: '固碳磚材',
    use: '以工業廢渣製成可固定二氧化碳的建築磚材並申請碳權',
    makes: ['energy_soft'],
    needs: [
      { cap: 'test_equip', why: '長期耐候與強度認證需要專業檢測設備與機構' },
      { cap: 'sourcing', why: '工業廢渣成分不一，需穩定的原料來源與供應契約' }
    ]
  };
  P['energy_11'] = {
    name: '砂塔蓄熱系統',
    use: '以砂為介質將剩餘電力轉為高溫熱能，供廠區製程蒸汽使用',
    makes: ['grid'],
    needs: [
      { cap: 'power_elec', why: '電轉熱需大功率電力設備，目前整合成本偏高' },
      { cap: 'energy_soft', why: '需依電價與製程用熱做充放熱調度，缺乏預測軟體' }
    ]
  };
  P['energy_12'] = {
    name: '微波無線送電系統',
    use: '以微波向偏遠地區傳輸電力的發射與接收系統',
    makes: ['antenna', 'power_elec'],
    needs: [
      { cap: 'sensor', why: '送電路徑需偵測人與動物闖入，確保傳輸安全' },
      { cap: 'analog', why: '高效率射頻整流與功率晶片是提升傳輸效率的關鍵' }
    ]
  };
  P['energy_13'] = {
    name: '港口潮流發電機組',
    use: '裝設於港口水下、利用潮流發電的機組與水下施工服務',
    makes: ['wind'],
    needs: [
      { cap: 'motion_ctrl', why: '水下維修與清除附著生物需要可定位作業的載具' },
      { cap: 'power_elec', why: '水下機組輸出需耐海水的變流與併網電力設備' }
    ]
  };
  P['energy_201'] = {
    name: '機房餘熱供熱管網',
    use: '回收資料中心廢熱並供養殖、乾燥與溫泉使用的熱能系統',
    makes: ['energy_soft'],
    needs: [
      { cap: 'ag_tech', why: '養殖用熱端需要溫控與水質管理技術，客戶端能力不足' },
      { cap: 'grid', why: '熱源隨運算負載波動，需要蓄熱緩衝與調度設備' }
    ]
  };
  P['energy_202'] = {
    name: '浸沒式液冷機櫃',
    use: '貨櫃型浸沒式液冷機房與冷卻液回收系統，降低機房冷卻用電',
    makes: ['ai_infer'],
    needs: [
      { cap: 'ai_chip', why: '伺服器與加速卡需與液冷相容，硬體保固受制於原廠' },
      { cap: 'wafer_mat', why: '特殊冷卻液與化學品成本高，缺乏穩定的材料來源' }
    ]
  };
  P['energy_203'] = {
    name: '變壓器預診監測',
    use: '以油中氣體與聲紋分析預測老舊變壓器故障的監測系統',
    makes: ['sensor'],
    needs: [
      { cap: 'data_label', why: '故障樣本稀少，預測準確度需要更多標註的歷史資料' },
      { cap: 'ot_security', why: '電力公司採購要求監測系統通過工控資安審查' }
    ]
  };
  P['energy_204'] = {
    name: '可撓鈣鈦礦薄膜',
    use: '可貼附曲面、供建材與攜帶電源使用的鈣鈦礦太陽能薄膜',
    makes: ['solar'],
    needs: [
      { cap: 'wafer_mat', why: '鈣鈦礦與阻隔封裝材料的純度與供貨穩定性影響良率' },
      { cap: 'test_equip', why: '耐濕熱壽命需加速老化與大面積均勻度量測設備' }
    ]
  };
  P['energy_205'] = {
    name: '家戶電池聚合調度',
    use: '聚合家戶電池於尖峰回售電力，並與住戶分潤的營運服務',
    makes: ['grid'],
    needs: [
      { cap: 'battery', why: '住戶端電池品牌與規格不一，耗損補償難以估算' },
      { cap: 'payments_ecom', why: '分潤與補償需要大量小額、自動化的結算與撥款' }
    ]
  };
  P['energy_206'] = {
    name: '固態電芯平台',
    use: '高安全性固態電池電芯，供穿戴裝置與電動載具使用',
    makes: ['battery'],
    needs: [
      { cap: 'wafer_mat', why: '固態電解質與特殊材料的放大製程與成本仍待突破' },
      { cap: 'analog', why: '電池管理需專用電源與監測晶片，目前採通用方案' }
    ]
  };
  P['energy_207'] = {
    name: '海上直供電解製氫',
    use: '在離岸風場旁以海水直接電解製氫的耐腐蝕電解系統',
    makes: ['hydrogen'],
    needs: [
      { cap: 'wind', why: '需與風場取得電力並解決海上施工與安裝能力' },
      { cap: 'space_mat', why: '電解槽與管線需耐海水腐蝕的特殊合金與塗層' }
    ]
  };
  P['energy_208'] = {
    name: '固態變壓器模組',
    use: '以寬能隙元件取代鐵芯、供資料中心使用的小型固態變壓器',
    makes: ['power_elec'],
    needs: [
      { cap: 'wafer_mat', why: '碳化矽與氮化鎵元件材料取得不易，影響可靠度與成本' },
      { cap: 'packaging', why: '高功率密度下散熱與封裝是長期可靠度的主要瓶頸' }
    ]
  };
  P['energy_209'] = {
    name: '農電共生光電場',
    use: '在農地架高光電板、下方維持耕作的開發與維運服務',
    makes: ['solar'],
    needs: [
      { cap: 'ag_tech', why: '架下作物適應性不明，缺少農業技術與栽培資料' },
      { cap: 'lending', why: '電站開發需長期低成本融資，農地案件放款條件嚴苛' }
    ]
  };
  P['energy_210'] = {
    name: '高速飛輪調頻機組',
    use: '提供秒級反應的飛輪儲能，供電網調頻與工廠瞬停保護',
    makes: ['grid'],
    needs: [
      { cap: 'actuator', why: '高速轉子的軸承與馬達損耗大，需高可靠度傳動零件' },
      { cap: 'power_elec', why: '充放電需大功率雙向變流器，反應速度要求嚴格' }
    ]
  };
  P['energy_211'] = {
    name: '社區節能統包',
    use: '集合社區採購高效空調並保證節電量的安裝與維運服務',
    makes: ['energy_soft'],
    needs: [
      { cap: 'sourcing', why: '集合採購高效空調需要設備商網絡與議價能力' },
      { cap: 'crm', why: '住戶決策冗長，缺少溝通與合約進度管理系統' }
    ]
  };
  P['energy_212'] = {
    name: '模組化直接空氣捕碳機',
    use: '直接由空氣捕捉二氧化碳並售予飲料廠的模組化設備',
    makes: ['wafer_mat'],
    needs: [
      { cap: 'solar', why: '捕碳能耗高，需要低成本再生電力降低單位成本' },
      { cap: 'regtech', why: '碳權制度與認證規範變動頻繁，需法遵與申報支援' }
    ]
  };
  P['energy_213'] = {
    name: '都會超導電纜系統',
    use: '整合超導帶材與冷卻系統的都市地下高溫超導輸電工程',
    makes: ['grid'],
    needs: [
      { cap: 'space_mat', why: '超導帶材與低溫絕緣材料供應有限，成本與良率不穩' },
      { cap: 'power_elec', why: '終端變流與保護設備需配合超導電纜特性設計' }
    ]
  };
  P['energy_214'] = {
    name: '圳道小水力機組',
    use: '標準化的灌溉渠道小型水力發電機組與併網設備',
    makes: ['power_elec'],
    needs: [
      { cap: 'earth_obs', why: '渠道流量隨季節與降雨變化，需要流量預測資料' },
      { cap: 'vision', why: '雜物堵塞需靠影像辨識及早偵測，目前仰賴人工巡檢' }
    ]
  };
})(typeof window !== 'undefined' ? (window.G = window.G || {}) : (globalThis.G = globalThis.G || {}));
