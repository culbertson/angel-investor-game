// 追加的人生與選擇事件（結構與 life.js 相同，id 以 lx_ 開頭）
(function (G) {
  G.LIFE = G.LIFE || [];
  G.LIFE.push(
    // ───── 健康 ─────
    { id: 'lx_health_implant', title: '臼齒裂到牙根', body: '牙醫指出右下臼齒已裂到牙根，建議拔除後植牙，自費約十二萬元，療程長達半年。', weight: 2, once: true,
      when: { minDay: 150 },
      choices: [
        { label: '拔牙並植牙', fx: { cash: -4000, energy: -3, health: 8 }, result: '療程橫跨半年，你調整了幾次董事會時間，咀嚼功能完全恢復。' },
        { label: '裝傳統牙橋', fx: { cash: -1500, energy: -1, health: 3 }, result: '兩週就完成，但前後兩顆好牙被磨小，醫師提醒需定期追蹤。' },
        { label: '先吃止痛藥撐著', fx: { health: -9 }, result: '一個月後牙齦化膿，你在一場簽約會議中腫著半邊臉出席。' }
      ] },
    { id: 'lx_health_retina', title: '眼前出現大量黑影', body: '右眼突然飄出成串黑點，角落不時閃光。眼科只剩明早的掛號，而你排了一整天的簡報審查。', weight: 2, cooldown: 1100,
      when: { minDay: 200 },
      choices: [
        { label: '當晚掛急診檢查', fx: { cash: -500, energy: -3, health: 7 }, result: '視網膜有一處裂孔，當場以雷射封住，醫師說再晚幾天可能剝離。' },
        { label: '照原行程，過幾天再看', p: 0.55, fx: { health: -2 }, result: '檢查顯示只是玻璃體退化，黑影漸漸習慣了。',
          fail: { fx: { cash: -5000, energy: -8, health: -15 }, result: '視網膜局部剝離，緊急開刀後你趴睡了兩週。' } },
        { label: '傳訊問當護理師的朋友', fx: { health: -4 }, result: '朋友堅持這不能等，你拖到隔週才掛號，右眼已留下一小塊視野缺損。' }
      ] },
    { id: 'lx_health_stomach', title: '胃痛持續一個月', body: '你靠胃乳撐過多場晚餐會議，最近清晨常被痛醒。家醫科建議做胃鏡。', weight: 2, cooldown: 900,
      choices: [
        { label: '安排無痛胃鏡', fx: { cash: -300, energy: -2, health: 8 }, result: '檢查出胃潰瘍與幽門桿菌，按療程服藥後痛感消失。' },
        { label: '減少應酬晚餐', fx: { network: -4, health: 5 }, result: '你改約早餐與下午茶，胃的狀況好轉，但少聽到不少酒過三巡的消息。' },
        { label: '換一種成藥繼續吃', fx: { health: -8 }, result: '症狀時好時壞，某天發現糞便顏色發黑，才被迫就醫。' }
      ] },
    { id: 'lx_health_watch', title: '手錶跳出心律警示', body: '智慧手錶一週內三次提示心律不整，時間都落在你看被投公司月報的深夜。', weight: 2, cooldown: 900,
      when: { minDay: 250 },
      choices: [
        { label: '心臟科完整檢查', fx: { cash: -1200, energy: -3, health: 9 }, result: '二十四小時心電圖找出早期心房顫動，藥物與作息調整後穩定下來。' },
        { label: '關掉通知，少喝點咖啡', fx: { health: -3 }, result: '手錶安靜了，你偶爾仍會感到心悸。' }
      ] },
    { id: 'lx_health_premium', title: '高階健檢方案', body: '醫院的兩天一夜高階健檢開放預約，含核磁共振與基因風險評估，費用四萬二千元。', weight: 2, cooldown: 730,
      when: { minCash: 20000 },
      choices: [
        { label: '預約高階方案', fx: { cash: -1400, energy: -3, health: 7 }, result: '發現甲狀腺有一顆需追蹤的結節，及早掌握讓你安心。' },
        { label: '做基本項目就好', fx: { cash: -300, energy: -1, health: 3 }, result: '血脂偏高，醫師叮嚀飲食，其餘大致正常。' },
        { label: '今年跳過', fx: { health: -2 }, result: '你把預約信封存，打算明年再說。' }
      ] },
    { id: 'lx_health_wrist', title: '右手麻到握不住杯子', body: '長期單手回訊息加上熬夜做模型，右手三指發麻。復健科懷疑是腕隧道症候群。', weight: 2, cooldown: 900,
      choices: [
        { label: '固定做復健', fx: { cash: -600, energy: -4, health: 8 }, result: '八週療程後麻感大減，你也改用語音輸入。' },
        { label: '戴護腕、少打字', fx: { network: -2, health: 2 }, result: '回覆變得簡短，部分聯絡人覺得你態度冷淡。' },
        { label: '照常使用', fx: { health: -7 }, result: '症狀惡化到半夜麻醒，簽文件時筆跡都變了。' }
      ] },
    { id: 'lx_health_apnea', title: '打鼾被錄下來', body: '同行出差的合夥人播放錄音給你聽：鼾聲中有多次十幾秒的停頓。', weight: 2, once: true,
      when: { minDay: 180 },
      choices: [
        { label: '睡眠檢查並配呼吸器', fx: { cash: -1500, energy: -2, health: 12 }, result: '確診中度睡眠呼吸中止，戴上呼吸器後白天的昏沉感明顯消失。' },
        { label: '側睡並減重試試', fx: { energy: -4, health: 5 }, result: '體重掉了四公斤，鼾聲變小，但停頓仍偶爾出現。' },
        { label: '當成笑話帶過', fx: { health: -7 }, result: '你仍常在下午的簡報中打瞌睡，一位創辦人注意到了。' }
      ] },
    { id: 'lx_health_gout', title: '腳趾半夜劇痛', body: '連續四晚的募資飯局後，你的大腳趾紅腫到無法穿鞋。抽血顯示尿酸嚴重超標。', weight: 2, cooldown: 800,
      when: { minDay: 100 },
      choices: [
        { label: '找營養師調整飲食', fx: { cash: -900, energy: -3, health: 8, network: -2 }, result: '你戒掉宵夜與啤酒，三個月後指數回到安全值。' },
        { label: '發作時吃藥就好', fx: { cash: -300, health: -4 }, result: '這次壓下去了，下次發作來得更快。' },
        { label: '忍著赴下一場飯局', fx: { network: 3, health: -10 }, result: '你一跛一跛地敬完酒，隔天完全下不了床。' }
      ] },
    { id: 'lx_health_vaccine', title: '流感季前的空檔', body: '新聞說今年病毒株特別凶。診所週三下午有自費疫苗名額，你那天原本要整理投資備忘錄。', weight: 1, cooldown: 700,
      choices: [
        { label: '去打疫苗', fx: { cash: -300, energy: -1, health: 4 }, result: '手臂痠了一天。這一季辦公室倒了一半，你沒事。' },
        { label: '沒空，靠體質撐', p: 0.6, fx: {}, result: '你平安度過流感季。',
          fail: { fx: { health: -9 }, result: '你高燒四天，錯過一場盡職調查訪談。' } }
      ] },
    { id: 'lx_health_drink', title: '連三晚的敬酒文化', body: '一家南部工業集團願意考慮採購被投公司產品，窗口邀你連三晚應酬，席間慣例是乾杯。', weight: 2, cooldown: 800,
      when: { minDay: 120 },
      choices: [
        { label: '全程奉陪', fx: { energy: -5, network: 7, health: -10 }, result: '採購案往前推進，你吐了兩個晚上。' },
        { label: '出席但以茶代酒', p: 0.6, fx: { energy: -3, network: 4, reputation: 2, health: -1 }, result: '對方欣賞你的坦白，改用產品數據說話。',
          fail: { fx: { energy: -3, network: -4 }, result: '窗口認為你不給面子，後續回覆變得很慢。' } },
        { label: '請創辦人自己去談', fx: { network: -2 }, result: '創辦人略顯失望，但你保住了作息。' }
      ] },
    { id: 'lx_health_gym', title: '健身房年約推銷', body: '住家旁新開的健身房推出年約含二十堂教練課，櫃檯說今天簽才有折扣。', weight: 2, cooldown: 700,
      choices: [
        { label: '簽年約並固定上課', p: 0.55, fx: { cash: -1500, energy: -4, health: 14 }, result: '你把訓練排進行事曆當成會議，體能明顯改善。',
          fail: { fx: { cash: -1500, energy: -1, health: 2 }, result: '你只去了六次，剩下的堂數在年底到期。' } },
        { label: '每天晚飯後快走', fx: { energy: -2, health: 5 }, result: '沒有花錢，三個月下來睡得比以前沉。' },
        { label: '不考慮', fx: {}, result: '你收下傳單，走回家。' }
      ] },

    // ───── 家庭 ─────
    { id: 'lx_family_will', title: '祖厝持分怎麼分', body: '祖父留下的老宅要處理，叔伯各有盤算。父親希望最懂數字的你出面主持。', weight: 2, once: true,
      when: { minDay: 300 },
      choices: [
        { label: '聘律師擬分割協議', fx: { cash: -3000, energy: -5, health: 2, reputation: 2 }, result: '每一房的持分與稅負寫得清清楚楚，爭吵在第三次會議後停了。' },
        { label: '自己居中協調', p: 0.45, fx: { energy: -7, health: 5 }, result: '你花了三個週末，讓各房接受了一個折衷方案。',
          fail: { fx: { energy: -7, health: -8 }, result: '有親戚指控你偏袒自家，家族群組從此分裂。' } },
        { label: '表明不介入', fx: { health: -3 }, result: '事情拖了下去，父親獨自面對叔伯的壓力。' }
      ] },
    { id: 'lx_family_mom_app', title: '母親加入投資群組', body: '母親興奮地說有「老師」每天帶單，已匯了一筆小錢，正準備把定存解約。', weight: 3, cooldown: 1200,
      when: { minDay: 90 },
      choices: [
        { label: '回家當面拆穿手法', fx: { energy: -5, health: 4, reputation: 1 }, result: '你一條條比對出假的對帳畫面，母親停止匯款並同意報案。' },
        { label: '請熟識的銀行行員勸阻', fx: { network: -2, health: -2 }, result: '行員臨櫃攔下定存解約，母親氣你讓外人看笑話，好幾週不太理你。' },
        { label: '電話裡唸幾句', p: 0.35, fx: {}, result: '母親自己起了疑心，沒再匯錢。',
          fail: { fx: { cash: -12000, health: -8 }, result: '定存全數匯出，群組隨即解散。你幫忙填補了生活費缺口。' } }
      ] },
    { id: 'lx_family_80th', title: '外婆的九十大壽', body: '舅舅提議大辦三十桌，問你能分擔多少。外婆私下說只想一家人安靜吃頓飯。', weight: 2, once: true,
      choices: [
        { label: '贊助大宴', fx: { cash: -7000, energy: -3, reputation: 2, health: 2 }, result: '場面熱鬧，舅舅很有面子，外婆中途就累了。' },
        { label: '另外安排家常小聚', fx: { cash: -1200, energy: -4, health: 8 }, result: '外婆講起年輕時做小生意的故事，你聽到很晚。' },
        { label: '寄禮金、人不到', fx: { health: -5 }, result: '照片裡少了你一個，母親傳訊時語氣很淡。' }
      ] },
    { id: 'lx_family_tuition', title: '外甥的海外學費', body: '姊姊的孩子錄取北歐聯的機械系，獎學金只涵蓋一半。姊姊沒開口，是母親轉述的。', weight: 2, once: true,
      when: { minDay: 400, minCash: 80000 },
      choices: [
        { label: '資助第一年差額', fx: { cash: -16000, health: 6 }, result: '姊姊堅持寫了借據，你收進抽屜，沒打算催。' },
        { label: '協助找獎助與就學貸款', fx: { energy: -5, health: 3 }, result: '你幫忙整理三份申請文件，其中一份獎助通過了。' },
        { label: '裝作不知道', fx: { health: -4 }, result: '外甥最後延後一年入學。' }
      ] },
    { id: 'lx_family_leak', title: '老家屋頂在颱風夜漏水', body: '颱風警報中，父親獨自爬上屋頂蓋帆布。母親打來時聲音發抖。', weight: 2, cooldown: 1100,
      choices: [
        { label: '連夜開車回去', fx: { cash: -500, energy: -7, health: 3 }, result: '你換父親下來，兩人接了一整晚的水桶。' },
        { label: '付費請急修工班', fx: { cash: -2500, energy: -1 }, result: '工班清晨趕到，補好破口，父親嫌貴但沒再上屋頂。' },
        { label: '叫他們等風雨停', fx: { health: -5 }, result: '臥室天花板塌了一角，母親幾天沒跟你說話。' }
      ] },
    { id: 'lx_family_momshop', title: '母親想開早餐店', body: '退休兩年的母親看中巷口店面，預計投入一百二十萬元，其中一半希望由你出。', weight: 2, once: true,
      when: { minDay: 200, minCash: 60000 },
      choices: [
        { label: '出資六十萬並幫忙試算', p: 0.45, fx: { cash: -8000, energy: -4, health: 9 }, result: '生意穩定，母親分次還了大半本金，整個人有了精神。',
          fail: { fx: { cash: -20000, energy: -4, health: -3 }, result: '房租與食材成本壓垮現金流，撐了十個月收攤。' } },
        { label: '勸她先去別家店打工半年', fx: { energy: -3, health: 1 }, result: '母親做了三個月就說腰受不了，主動打消念頭。' },
        { label: '直接反對', fx: { health: -5 }, result: '母親說你投資陌生人眼睛都不眨，對自家人倒很精明。' }
      ] },
    { id: 'lx_family_newyear', title: '除夕夜的緊急董事會', body: '一家被投公司的最大客戶在除夕下午寄來解約函，執行長希望晚上八點開會。', weight: 2, cooldown: 1000,
      when: { minDay: 300 },
      choices: [
        { label: '離席開三小時的會', fx: { energy: -5, reputation: 4, network: 2, health: -5 }, result: '應對方案當晚定案，年夜飯涼了，家人先收了碗筷。' },
        { label: '約初二早上再開', fx: { health: 6, reputation: -2 }, result: '你完整吃完年夜飯，執行長嘴上說理解。' }
      ] },
    { id: 'lx_family_photos', title: '整理老照片', body: '父母整理儲藏室，翻出幾大箱受潮的相簿與錄影帶，問你要不要幫忙。', weight: 1, once: true,
      choices: [
        { label: '送專業店家數位化', fx: { cash: -900, health: 4 }, result: '你在影片裡看到三歲的自己，全家輪流重播。' },
        { label: '自己花週末掃描', fx: { energy: -5, health: 7 }, result: '掃到一半聽父親講起創業失敗的往事，你第一次知道這件事。' },
        { label: '之後再說', fx: { health: -1 }, result: '箱子搬回原處，霉味又重了一點。' }
      ] },
    { id: 'lx_family_sibling', title: '手足被資遣', body: '弟弟任職的公司因 AI 導入裁撤整個部門。他沒告訴爸媽，只傳訊問你被投公司有沒有缺。', weight: 2, once: true,
      when: { minDay: 250 },
      choices: [
        { label: '推薦他去被投公司面試', p: 0.5, fx: { energy: -2, health: 5 }, result: '他通過面試，三個月後主管主動說表現不錯。',
          fail: { fx: { energy: -2, reputation: -4, health: -4 }, result: '他適應不良，創辦人礙於情面不好開口，最後由你出面收場。' } },
        { label: '陪他改履歷、練面試', fx: { energy: -5, health: 3 }, result: '兩個月後他靠自己找到工作。' },
        { label: '表示目前幫不上忙', fx: { health: -5 }, result: '弟弟回了一句沒事，之後半年很少出現在家裡。' }
      ] },

    // ───── 父母照護 ─────
    { id: 'lx_care_memory', title: '父親忘了回家的路', body: '里長打來說父親在市場外徘徊了一個多小時。醫師建議做認知功能評估。', weight: 2, once: true,
      when: { minDay: 600 },
      choices: [
        { label: '親自陪診並規劃照護', fx: { cash: -1500, energy: -7, health: 3 }, result: '確診輕度失智，你和母親排好服藥、日照與緊急聯絡方式。' },
        { label: '聘居家照服員', fx: { cash: -12000, energy: -2, health: 1 }, result: '照服員每週五天到府，母親終於能出門喘口氣。' },
        { label: '觀察一陣子再說', fx: { health: -10 }, result: '兩個月後瓦斯爐空燒，鄰居破門才沒出事。' }
      ] },
    { id: 'lx_care_fall', title: '母親在浴室滑倒', body: '髖部骨裂，出院後兩個月不能久站。老家浴室有高門檻，也沒有扶手。', weight: 2, once: true,
      when: { minDay: 500 },
      choices: [
        { label: '整修無障礙浴室', fx: { cash: -5000, energy: -3, health: 6 }, result: '門檻打掉、裝上扶手與止滑磚，父親也用得順手。' },
        { label: '接母親來同住', fx: { energy: -8, health: 4, network: -3 }, result: '你的客廳變成病房，晚上的聚會全數推掉。' },
        { label: '交給父親在旁攙扶', fx: { health: -7 }, result: '父親自己也扭傷了腰，兩老一起掛復健科，你滿心愧疚。' }
      ] },
    { id: 'lx_care_insurance', title: '長輩的保單即將停效', body: '你翻到父母一疊多年舊保單，其中一張長照險因扣款帳戶結清，再一個月就停效。', weight: 2, once: true,
      choices: [
        { label: '補繳並請顧問健檢保單', fx: { cash: -2500, energy: -3, health: 4 }, result: '保住了長照險，也停掉兩張重複的意外險。' },
        { label: '讓父母自己處理', p: 0.4, fx: {}, result: '母親臨櫃辦妥，沒出問題。',
          fail: { fx: { health: -6 }, result: '保單停效，以父親現在的病歷已無法重新投保。' } }
      ] },
    { id: 'lx_care_daycare', title: '日照中心的名額', body: '評價很好的日照中心釋出一個名額，父親堅決不肯去「老人班」。', weight: 2, once: true,
      when: { minDay: 700 },
      choices: [
        { label: '陪父親試讀一週', fx: { cash: -1200, energy: -6, health: 7 }, result: '第三天父親和另一位退休技師聊起機台，之後自己催著出門。' },
        { label: '放棄名額', fx: { health: -4 }, result: '母親繼續一個人看顧，電話裡的聲音越來越累。' }
      ] },
    { id: 'lx_care_driver', title: '該不該收走車鑰匙', body: '七十八歲的父親倒車撞上鄰居的花台，仍堅持自己開車很安全。', weight: 2, once: true,
      when: { minDay: 400 },
      choices: [
        { label: '陪他做駕駛能力評估', fx: { cash: -600, energy: -4, health: 3 }, result: '反應測驗不及格，由醫師開口，父親勉強交出鑰匙。' },
        { label: '請母親幫忙看管鑰匙', fx: { health: -4 }, result: '父親發現後大發脾氣，母親夾在中間，打電話向你哭訴。' },
        { label: '不想起衝突', p: 0.6, fx: {}, result: '暫時沒再出事，你每次接到老家電話仍會緊張。',
          fail: { fx: { cash: -7000, health: -9, reputation: -1 }, result: '父親擦撞機車，對方骨折，你出面賠償和解。' } }
      ] },

    // ───── 感情 ─────
    { id: 'lx_love_anniversary', title: '紀念日撞上交割日', body: '交往紀念日的餐廳兩個月前就訂好，律師卻通知股款交割文件必須當晚簽完。', weight: 2, cooldown: 900,
      when: { minDay: 100 },
      choices: [
        { label: '餐桌上抽空簽文件', p: 0.45, fx: { cash: -500, energy: -3, health: 4 }, result: '伴侶笑你像在加班，但這頓飯還算圓滿。',
          fail: { fx: { cash: -500, energy: -3, health: -7 }, result: '你接了四十分鐘電話，回座時對方已先結帳離開。' } },
        { label: '請律師爭取延一天', fx: { health: 7, reputation: -2 }, result: '公司方略有微詞，你換來一個完整的晚上。' },
        { label: '取消晚餐', fx: { health: -8 }, result: '伴侶只說沒關係，之後一週話很少。' }
      ] },
    { id: 'lx_love_transfer', title: '伴侶獲得外派機會', body: '伴侶升任海外分公司主管，任期兩年，希望聽聽你的想法。', weight: 2, once: true,
      when: { minDay: 450 },
      choices: [
        { label: '支持，並約定固定探望', fx: { cash: -5000, energy: -4, health: 3 }, result: '你每季飛一趟，時差中的視訊成了固定行程。' },
        { label: '一起搬去半年遠端工作', fx: { cash: -12000, energy: -5, health: 9, network: -7 }, result: '兩人關係更穩固，你在本地案源圈的存在感明顯下降。' },
        { label: '希望對方放棄', fx: { health: -10 }, result: '伴侶留下了，但偶爾提起那個職位時，空氣會安靜很久。' }
      ] },
    { id: 'lx_love_startup', title: '伴侶想辭職創業', body: '伴侶拿出準備半年的烘焙品牌企畫，問你以投資人的標準會不會投。', weight: 2, once: true,
      when: { minDay: 300 },
      choices: [
        { label: '照實指出漏洞', fx: { energy: -3, reputation: 1, health: -2 }, result: '對方紅了眼眶，一週後帶著修正版回來，毛利算得紮實多了。' },
        { label: '直接出資支持', p: 0.3, fx: { cash: 6000, health: 8 }, result: '品牌在節慶檔期打開知名度，兩年內回本還有盈餘。',
          fail: { fx: { cash: -16000, health: -6 }, result: '原料漲價加上通路抽成，資金燒完收場，兩人為此吵了幾次。' } },
        { label: '只說「你喜歡就好」', fx: { health: -4 }, result: '伴侶聽得出敷衍，之後不再和你談這件事。' }
      ] },
    { id: 'lx_love_money', title: '共同帳戶的提議', body: '伴侶認為兩人要長久，家用應該透明，提議開共同帳戶並揭露彼此資產負債。', weight: 2, once: true,
      when: { minDay: 200 },
      choices: [
        { label: '完整揭露並設定分擔', fx: { cash: -3000, energy: -2, health: 7 }, result: '對方看到你的持股流動性時皺了眉，但兩人從此少了猜測。' },
        { label: '只開家用帳戶', fx: { cash: -1500, health: 2 }, result: '日常開銷清楚了，投資部位仍各管各的。' },
        { label: '以工作保密為由拒絕', fx: { health: -5 }, result: '伴侶說，對方要的不是客戶名單。' }
      ] },
    { id: 'lx_love_inlaws', title: '伴侶父母的退休金', body: '伴侶的父親想把退休金交給你「挑幾家新創」，理由是一家人不會害一家人。', weight: 2, once: true,
      when: { minDay: 365 },
      choices: [
        { label: '婉拒並解釋流動性風險', fx: { energy: -3, reputation: 2 }, result: '對方起初覺得你藏私，後來改買分散型基金。' },
        { label: '代為投資一小部分', p: 0.25, fx: { cash: 4000, health: 3, shady: 6 }, result: '案子順利出場，但你實際上在沒有資格的情況下代操。',
          fail: { fx: { cash: -12000, health: -9, shady: 6 }, result: '公司倒閉，你自掏腰包補回本金，飯桌上仍氣氛尷尬。' } },
        { label: '交給伴侶去回絕', fx: { health: -4 }, result: '伴侶夾在中間，回家後對你有些怨言。' }
      ] },
    { id: 'lx_love_phone', title: '晚餐時的手機', body: '伴侶提議每晚七點到九點手機放進抽屜。你有三個創辦人習慣在這時段傳訊。', weight: 2, cooldown: 900,
      choices: [
        { label: '照辦並事先告知創辦人', fx: { energy: -1, health: 7, reputation: -1 }, result: '多數事情隔兩小時回覆也沒出事。' },
        { label: '只把通知調成震動', fx: { health: -3 }, result: '手機每震一次，對方就看你一眼。' }
      ] },
    { id: 'lx_love_ex', title: '前任傳來募資簡報', body: '分手多年的前任正在募種子輪，訊息寫道：只是覺得你會看得懂。', weight: 1, once: true,
      when: { minDay: 250 },
      choices: [
        { label: '告知伴侶後公事公辦', fx: { energy: -3, reputation: 2, network: 2, health: 1 }, result: '你給了具體意見並轉介另一位投資人，沒有親自出資。' },
        { label: '私下投一筆', p: 0.3, fx: { cash: 5000, health: -3 }, result: '公司發展不錯，但伴侶從股東名冊得知此事。',
          fail: { fx: { cash: -10000, health: -10 }, result: '公司停業，伴侶也發現你瞞著出資，冷戰了很久。' } },
        { label: '已讀不回', fx: {}, result: '對方沒有再傳訊息。' }
      ] },
    { id: 'lx_love_trip', title: '伴侶排好的離島行程', body: '出發前兩天，你領投的公司傳出共同創辦人請辭。伴侶看著你打開筆電。', weight: 2, cooldown: 1000,
      when: { minDay: 200 },
      choices: [
        { label: '照常出發，遠端處理一次', fx: { cash: -2000, energy: -3, health: 7, reputation: -1 }, result: '你在民宿陽台開了一場會，其餘時間都陪著對方。' },
        { label: '改期並負擔取消費', fx: { cash: -800, energy: -4, reputation: 4, health: -5 }, result: '你穩住團隊，伴侶默默把行李放回櫃子。' },
        { label: '讓伴侶先和朋友去', fx: { health: -6 }, result: '限時動態裡兩人分開出現，家人打來問是不是吵架了。' }
      ] },

    // ───── 朋友借錢 ─────
    { id: 'lx_loan_roommate', title: '大學室友周轉三十萬', body: '室友阿哲的餐酒館連虧四個月，下週要發薪水。阿哲保證旺季後三個月內還清。', weight: 2, once: true,
      when: { minCash: 30000 },
      choices: [
        { label: '借出三十萬並簽借據', p: 0.5, fx: { health: 3 }, result: '阿哲分五期還清，只晚了兩個月。',
          fail: { fx: { cash: -10000, health: -5 }, result: '店在旺季前收掉，阿哲避不接電話。' } },
        { label: '送三萬元，不必還', fx: { cash: -1000, health: 2 }, result: '阿哲沉默很久後收下，友情沒有變成帳務。' },
        { label: '婉拒，幫忙看報表', fx: { health: -2, reputation: 1 }, result: '你指出租金占比過高，阿哲一時聽不進去。' }
      ] },
    { id: 'lx_loan_guarantor', title: '請你當連帶保證人', body: '多年好友向鐵山銀行借五百萬元擴廠，授信條件要求一位有資力的保證人。', weight: 2, once: true,
      when: { minDay: 200, minCash: 80000 },
      choices: [
        { label: '簽字作保', p: 0.7, fx: { network: 3, health: -1 }, result: '工廠準時繳息，好友逢人就說你夠意思。',
          fail: { fx: { cash: -20000, reputation: -3, health: -10 }, result: '訂單被抽走後工廠跳票，銀行向你追償，協商後先付六十萬元。' } },
        { label: '改為小額借款', fx: { cash: -5000, health: 1 }, result: '對方有些失望，但至少你的風險有上限。' },
        { label: '明確拒絕', fx: { network: -3, health: -2 }, result: '你說明原則是不替任何人作保，對方許久沒聯絡。' }
      ] },
    { id: 'lx_loan_medical', title: '舊同事的手術費', body: '過去帶過你的前輩罹癌，標靶藥不在健保範圍。幾位舊同事發起募款。', weight: 2, once: true,
      when: { minDay: 300 },
      choices: [
        { label: '捐二十四萬元', fx: { cash: -8000, health: 5, reputation: 2 }, result: '前輩親自來電道謝，聲音比你記得的虛弱許多。' },
        { label: '捐款並每週探望', fx: { cash: -2000, energy: -5, health: 3, network: 2 }, result: '你聽前輩講了很多當年沒講的事。' },
        { label: '傳訊問候', fx: { health: -3 }, result: '訊息顯示已讀，沒有回覆。' }
      ] },
    { id: 'lx_loan_repay', title: '遲遲未還的那筆錢', body: '三年前借給朋友的二十萬元毫無動靜，對方近日卻在社群上貼出海外旅遊照。', weight: 2, once: true,
      when: { minDay: 900 },
      choices: [
        { label: '寄發存證信函', p: 0.55, fx: { cash: 4500, energy: -4, network: -2 }, result: '對方在期限前匯回大部分款項，附上一句「至於嗎」。',
          fail: { fx: { cash: -900, energy: -4, network: -3, health: -3 }, result: '對方否認是借款，你付了律師費仍拿不回錢。' } },
        { label: '私下約出來談', fx: { energy: -3, health: 1 }, result: '對方答應分期，下個月匯了第一筆後又沒了消息。' },
        { label: '當作付了學費', fx: { health: 2 }, result: '你把借據丟進碎紙機，心裡反而輕了些。' }
      ] },
    { id: 'lx_loan_crowd', title: '同學群組的標會邀請', body: '高中群組有人起會，強調都是熟人、利息比定存高得多，還差兩個名額。', weight: 2, cooldown: 1200,
      choices: [
        { label: '跟一會', p: 0.65, fx: { cash: 1500, network: 2 }, result: '會期平順結束，你多拿了幾萬元利息。',
          fail: { fx: { cash: -9000, network: -4, health: -4 }, result: '會首周轉不靈倒會，群組裡互相指責。' } },
        { label: '婉拒', fx: {}, result: '有人笑你當了投資人就看不上小錢。' }
      ] },

    // ───── 老同學合夥 ─────
    { id: 'lx_partner_cafe', title: '老同學邀你合開咖啡館', body: '國中同學看中車站旁的店面，希望你出四十五萬元占三成，「你只要當股東」。', weight: 2, once: true,
      when: { minCash: 40000 },
      choices: [
        { label: '入股', p: 0.3, fx: { cash: 3000, health: 5, network: 3 }, result: '店做出熟客圈，你偶爾去坐，分紅陸續回本。',
          fail: { fx: { cash: -15000, energy: -3, health: -4 }, result: '捷運出口改道後人潮驟減，清算時只剩幾台二手機器。' } },
        { label: '不入股，幫忙算損益兩平', fx: { energy: -3, health: 2 }, result: '你算出每天要賣兩百一十杯，同學決定換個小店面。' },
        { label: '直接回絕', fx: { health: -2 }, result: '同學說「懂了」，之後的聚會沒再找你。' }
      ] },
    { id: 'lx_partner_fund', title: '同窗提議合組基金', body: '研究所同學剛離開大型機構，想和你共同募一檔小型基金，掛兩人的名字。', weight: 2, once: true,
      when: { minDay: 700 },
      choices: [
        { label: '投入籌備半年', p: 0.45, fx: { cash: -6000, energy: -7, network: 8, reputation: 6 }, result: '首次募集到位，幾家家族辦公室願意跟進。',
          fail: { fx: { cash: -9000, energy: -7, network: -3, health: -5 }, result: '兩人對管理費與決策權僵持不下，律師費付完就散了。' } },
        { label: '只當掛名顧問', fx: { cash: 1500, shady: 4, network: 2 }, result: '募資簡報把你寫成實質合夥人，你沒有要求更正。' },
        { label: '維持單打獨鬥', fx: {}, result: '同學另找搭檔，偶爾仍會分享案源。' }
      ] },
    { id: 'lx_partner_mlm', title: '久違同學的「事業機會」', body: '失聯十年的同學約喝咖啡，半小時後拿出保健飲品的分層獎金制度圖。', weight: 2, cooldown: 1200,
      choices: [
        { label: '買一組打發', fx: { cash: -600, health: -1 }, result: '飲料在冰箱放到過期，下個月同學又傳訊問回購。' },
        { label: '直接點出制度問題', fx: { reputation: 1, network: -2 }, result: '你指出獎金來自下線而非銷售，對方臉色很難看。' },
        { label: '聽完找藉口離開', fx: {}, result: '你之後看到對方的訊息都晚幾天才回。' }
      ] },
    { id: 'lx_partner_reunion', title: '二十年同學會', body: '主揪希望你贊助場地費，並在會上分享「怎麼讓錢滾錢」。', weight: 2, once: true,
      when: { minDay: 150 },
      choices: [
        { label: '贊助場地並出席', fx: { cash: -1800, energy: -3, network: 6, health: 3 }, result: '有位當年不熟的同學現在是醫院採購主管，你們聊了很久。' },
        { label: '出席但不談投資', fx: { energy: -2, network: 3, health: 4 }, result: '你聽大家聊房貸和小孩，難得沒人問估值。' },
        { label: '缺席', fx: { network: -2 }, result: '群組裡有人說你現在很忙了。' }
      ] },
    { id: 'lx_partner_family_biz', title: '同學家的工廠想轉型', body: '同學接手虧損中的五金廠，請你掛名投資人參加銀行協調會，讓場面好看一點。', weight: 2, once: true,
      when: { minDay: 250 },
      choices: [
        { label: '出席並據實說明沒有出資', fx: { energy: -4, reputation: 3, network: 3 }, result: '銀行仍願意展延半年，理由是轉型計畫夠具體。' },
        { label: '配合暗示你會投資', fx: { energy: -3, network: 3, shady: 10 }, result: '銀行放款了。若日後出事，你在場說的話會被翻出來。' },
        { label: '不出席', fx: { network: -2 }, result: '同學自己硬著頭皮去談。' }
      ] },

    // ───── 租屋、買車與居家 ─────
    { id: 'lx_home_presale', title: '預售屋今晚截止下訂', body: '代銷說軌道建設即將核定，訂金六十萬元，今晚不下訂明天就漲。', weight: 2, cooldown: 1400,
      when: { minCash: 150000 },
      choices: [
        { label: '下訂', p: 0.35, fx: { cash: 9000, health: 3 }, result: '建設如期核定，你在交屋前轉手，扣掉稅費仍有賺。',
          fail: { fx: { cash: -20000, energy: -4, health: -4 }, result: '建案延宕、房市轉冷，你放棄訂金認賠。' } },
        { label: '花時間查建商紀錄', fx: { energy: -4, health: 1 }, result: '查到建商有兩件延遲交屋訴訟，你決定不碰。' },
        { label: '當場離開', fx: {}, result: '代銷在身後喊了一個新折扣，你沒有回頭。' }
      ] },
    { id: 'lx_home_renovate', title: '住處該整修了', body: '電線老舊跳電頻繁，視訊會議斷了兩次。水電師傅建議全屋管線更新。', weight: 2, once: true,
      when: { minDay: 300, minCash: 50000 },
      choices: [
        { label: '全屋更新並做書房', fx: { cash: -17000, energy: -5, health: 9, reputation: 1 }, result: '工期拖了三週，完工後有了真正能關門工作的空間。' },
        { label: '只換配電箱與線路', fx: { cash: -4000, energy: -2, health: 3 }, result: '不再跳電，壁癌下次再處理。' },
        { label: '拉延長線撐著', fx: { health: -4 }, result: '某晚插座冒煙，你半夜拿著滅火器站在客廳。' }
      ] },
    { id: 'lx_home_upstairs', title: '樓上的水滲進書房', body: '天花板出現大片水漬，裝著簽約正本的紙箱泡濕。樓上住戶堅稱不是他們的問題。', weight: 2, cooldown: 1100,
      choices: [
        { label: '請第三方抓漏鑑定', fx: { cash: -900, energy: -4, health: 2 }, result: '鑑定確認是樓上熱水管破裂，對方認帳並修繕。' },
        { label: '自己付錢修天花板', fx: { cash: -2400, energy: -2 }, result: '修好三個月後水漬又從旁邊冒出來。' },
        { label: '接個水盆先忙工作', fx: { health: -6 }, result: '霉味瀰漫，你的過敏整季沒停過。' }
      ] },
    { id: 'lx_home_office', title: '要不要租一間辦公室', body: '你一直在家和咖啡店工作。共享空間有獨立小間，年約十八萬元。', weight: 2, once: true,
      when: { minDay: 180 },
      choices: [
        { label: '簽一年', fx: { cash: -6000, health: 5, network: 6, reputation: 3 }, result: '下班有了界線，隔壁團隊也常順路敲門請教。' },
        { label: '需要時租會議室', fx: { cash: -900, network: 2 }, result: '彈性夠用，只是偶爾搶不到時段。' },
        { label: '繼續在家', fx: { health: -3 }, result: '你的餐桌上永遠堆著條件書。' }
      ] },
    { id: 'lx_home_accident', title: '停車場的擦撞', body: '你倒車時擦到一台休旅車。車主開口要六萬元私了，明顯高於合理修繕費。', weight: 2, cooldown: 900,
      when: { minDay: 80 },
      choices: [
        { label: '付錢了事', fx: { cash: -2000, health: -1 }, result: '對方收錢離開，你事後問車廠，行情不到一半。' },
        { label: '報警走保險程序', fx: { energy: -3, health: 1 }, result: '保險公司依估價單理賠，車主抱怨幾句後接受。' },
        { label: '留電話再慢慢談', p: 0.5, fx: {}, result: '對方冷靜後接受合理金額，由保險支付。',
          fail: { fx: { reputation: -3, health: -4 }, result: '車主認出你，在社群上寫「投資人撞車想拖」。' } }
      ] },
    { id: 'lx_home_ev', title: '試乘自動駕駛新車', body: '業務強調高速公路可輔助駕駛，訂金加頭期六十萬元，能讓你在通勤時喘口氣。', weight: 2, once: true,
      when: { minDay: 400, minCash: 120000 },
      choices: [
        { label: '訂車', fx: { cash: -20000, energy: 1, health: 3, reputation: 2 }, result: '長途拜訪輕鬆不少，車款話題也打開幾段對話。' },
        { label: '改用叫車服務半年', fx: { cash: -3000, energy: 1, health: 2 }, result: '後座成了第二個辦公室，不必再找車位。' },
        { label: '不換', fx: {}, result: '你開著原本的車回家。' }
      ] },
    { id: 'lx_home_board', title: '社區管委會找你當主委', body: '社區公共基金帳目不清，住戶聽說你會看報表，聯名拜託你接主委。', weight: 2, once: true,
      when: { minDay: 250 },
      choices: [
        { label: '接下一年任期', fx: { energy: -8, reputation: 4, network: 3, health: -3 }, result: '你追出兩筆重複請款，也被半夜敲門抱怨停車位。' },
        { label: '只協助查帳一次', fx: { energy: -3, reputation: 2 }, result: '你整理出疑點清單交給下任委員。' },
        { label: '婉拒', fx: {}, result: '主委由住最久的住戶續任。' }
      ] },

    // ───── 鄰居 ─────
    { id: 'lx_neighbor_noise', title: '隔壁深夜的裝修聲', body: '隔壁改建成短租套房，電鑽聲常到晚上十一點。你隔天一早有投資委員會。', weight: 1, cooldown: 900,
      choices: [
        { label: '聯合住戶向主管機關檢舉', fx: { energy: -3, reputation: 1, health: 4 }, result: '稽查後工程停在規定時段，違規隔間也拆了。' },
        { label: '外宿旅館幾晚', fx: { cash: -500, health: 2 }, result: '你睡飽了，工程還要兩個月。' },
        { label: '戴耳塞忍耐', fx: { health: -5 }, result: '你在委員會上漏看一項關鍵條款，事後補寄更正。' }
      ] },
    { id: 'lx_neighbor_kid', title: '鄰居孩子的科展', body: '樓下高中生做農田灌溉感測器，父母聽說你懂科技，問能否指點一下。', weight: 1, once: true,
      choices: [
        { label: '花幾個晚上指導', fx: { energy: -4, health: 6, network: 2 }, result: '作品拿下縣賽佳作，孩子開始問你怎麼成立公司。' },
        { label: '介紹工程師朋友線上看', fx: { network: 1, reputation: 1 }, result: '一次通話解決了感測器漂移的問題。' },
        { label: '推說很忙', fx: {}, result: '鄰居客氣地道謝離開。' }
      ] },
    { id: 'lx_neighbor_renew', title: '都更整合找上門', body: '整合人希望你先簽同意書，並私下表示若幫忙說服其他住戶，可多分一個車位。', weight: 2, once: true,
      when: { minDay: 500 },
      choices: [
        { label: '收下條件幫忙遊說', fx: { energy: -4, cash: 3000, shady: 11, network: -2 }, result: '同意比例上升，鄰居還不知道你另外拿了好處。' },
        { label: '要求條件對全體公開', fx: { energy: -4, reputation: 4 }, result: '整合人不太高興，但住戶會議開始認真逐條審閱。' },
        { label: '暫不表態', fx: {}, result: '案子停在說明會階段。' }
      ] },
    { id: 'lx_neighbor_parcel', title: '警衛代收的禮盒', body: '一盒高價茶葉寄到管理室，寄件人是正在募資、上週被你婉拒的公司。', weight: 2, cooldown: 900,
      when: { minDay: 100 },
      choices: [
        { label: '原封退回並附短信', fx: { cash: -100, reputation: 3 }, result: '對方有些尷尬，但之後改用更新版數據和你溝通。' },
        { label: '收下，不改決定', fx: { health: 1, shady: 3 }, result: '對方兩週後來電，語氣像是你欠了他們一次會議。' },
        { label: '轉送社區並告知對方', fx: { reputation: 2, network: 1 }, result: '管理室喝了一個月好茶，寄件人知道你不收禮。' }
      ] },

    // ───── 寵物 ─────
    { id: 'lx_pet_adopt', title: '收容所的老狗', body: '朋友在收容所當志工，一隻十歲米克斯長期沒人領養，問你要不要接手。', weight: 2, once: true,
      choices: [
        { label: '領養牠', fx: { cash: -1500, energy: -3, health: 12 }, result: '你開始每天早晚出門散步，回家有人在門口等。' },
        { label: '暫時中途兩個月', fx: { cash: -500, energy: -3, health: 5, reputation: 1 }, result: '牠被一對退休夫婦接走，你送到門口時有點捨不得。' },
        { label: '作息不適合', fx: {}, result: '朋友說理解，寧可不領也不要退養。' }
      ] },
    { id: 'lx_pet_surgery', title: '貓咪需要開刀', body: '家裡的貓突然不吃不喝，獸醫發現腸道異物，手術與住院約四萬五千元。', weight: 2, once: true,
      when: { minDay: 200 },
      choices: [
        { label: '立刻開刀', fx: { cash: -1500, energy: -3, health: 4 }, result: '取出一截橡皮筋，一週後牠又開始推你桌上的杯子。' },
        { label: '先保守治療', p: 0.3, fx: { cash: -300, health: 1 }, result: '異物自行排出，虛驚一場。',
          fail: { fx: { cash: -2400, energy: -4, health: -8 }, result: '腸道壞死後緊急手術，費用更高，牠瘦了一大圈。' } },
        { label: '排隊等公益門診', fx: { reputation: -1, health: -6 }, result: '名額排到十天後，牠撐過來了，但整整虛弱了一個月。' }
      ] },
    { id: 'lx_pet_sitter', title: '出差十天誰來餵', body: '海外拜訪行程排定，家裡的寵物沒人照顧。', weight: 2, cooldown: 800,
      when: { minDay: 150 },
      choices: [
        { label: '請到府保母', fx: { cash: -400, health: 2 }, result: '保母每天傳照片，牠看起來根本沒想你。' },
        { label: '拜託父母幫忙', fx: { health: 1 }, result: '回來時牠胖了一圈，母親順便唸你太少回家。' },
        { label: '縮短行程早點回', fx: { energy: -4, network: -3, health: 1 }, result: '你取消兩場拜會，趕搭紅眼班機回家。' }
      ] },
    { id: 'lx_pet_lost', title: '鸚鵡飛走了', body: '紗窗沒扣好，養了多年的鸚鵡飛出陽台。當天下午你有一場重要的條件書談判。', weight: 1, once: true,
      when: { minDay: 100 },
      choices: [
        { label: '延後會議出去找', fx: { energy: -5, health: 3, reputation: -2 }, result: '傍晚在兩條街外的行道樹上找到牠，牠還學你手機鈴聲。' },
        { label: '懸賞請鄰里協尋', fx: { cash: -300, health: 1 }, result: '三天後一位外送員拍到牠停在超商招牌上。' },
        { label: '先開會再說', p: 0.3, fx: {}, result: '牠自己飛回陽台，像什麼事都沒發生。',
          fail: { fx: { health: -8 }, result: '入夜後再也沒有消息，空鳥籠你放了很久才收。' } }
      ] },

    // ───── 旅行 ─────
    { id: 'lx_trip_solo', title: '一個人的鐵道旅行', body: '行事曆難得出現五天空白。你一直想沿東海岸一站一站慢慢坐車。', weight: 2, cooldown: 900,
      choices: [
        { label: '出發，關掉工作通知', fx: { cash: -1500, energy: -2, health: 12 }, result: '你在小站等車時想通一件拖了很久的決定。' },
        { label: '只在近郊走走', fx: { health: 4 }, result: '沒花什麼錢，回來時肩膀鬆了些。' },
        { label: '把空檔拿來補進度', fx: { energy: 2, health: -5 }, result: '積案清掉一半，你卻更提不起勁。' }
      ] },
    { id: 'lx_trip_parents', title: '父母的第一次長途旅行', body: '母親一直想去看極光。父親嘴上說太貴，卻偷偷收藏了行程網頁。', weight: 2, once: true,
      when: { minDay: 365, minCash: 80000 },
      choices: [
        { label: '全程陪同', fx: { cash: -10000, energy: -5, health: 10, network: -2 }, result: '極光只出現二十分鐘，父親哭了，說是風太大。' },
        { label: '出錢讓他們跟團', fx: { cash: -5000, health: 4 }, result: '回來的照片有三百張，母親每一張都要解說。' },
        { label: '等公司出場再說', fx: { health: -4 }, result: '母親沒再提，那個網頁書籤還在父親手機裡。' }
      ] },
    { id: 'lx_trip_study_tour', title: '海外產業考察團', body: '公會組團參訪北歐聯的儲能與機器人園區，團費十二萬元，名額兩天後截止。', weight: 2, cooldown: 800,
      when: { minCash: 30000 },
      choices: [
        { label: '報名參加', fx: { cash: -4000, energy: -6, network: 8, reputation: 2, health: -2 }, result: '你帶回一份供應商清單，其中兩家和被投公司開始通信。' },
        { label: '請參加者分享筆記', fx: { network: 2 }, result: '你拿到一份簡報檔，少了現場的閒聊。' },
        { label: '這次不去', fx: {}, result: '行事曆維持原樣。' }
      ] },
    { id: 'lx_trip_delay', title: '班機取消的那一晚', body: '出差回程班機因罷工取消，明早九點有簽約。櫃檯大排長龍。', weight: 1, cooldown: 1200,
      when: { minDay: 200 },
      choices: [
        { label: '自費改買轉機票', fx: { cash: -1600, energy: -5, health: -4 }, result: '你在清晨落地，直接從機場趕到律師事務所。' },
        { label: '請創辦人改線上簽署', fx: { reputation: -1, health: 2 }, result: '電子簽章順利完成，你在機場旅館睡足一晚。' }
      ] },
    { id: 'lx_trip_cruise', title: '郵輪上的投資人之旅', body: '主辦單位邀你搭五天郵輪，船上安排閉門簡報，標榜「下船前就能簽約」。', weight: 2, cooldown: 1200,
      when: { minDay: 300, minCash: 40000 },
      choices: [
        { label: '付費上船', p: 0.5, fx: { cash: -3000, energy: -4, network: 7, health: 3 }, result: '你認識兩位實在的製造業二代投資人。',
          fail: { fx: { cash: -5000, energy: -4, reputation: -2, health: -2 }, result: '簡報多是拼湊的案子，你的照片還被印進招商手冊。' } },
        { label: '婉拒', fx: {}, result: '你沒有上船。' }
      ] },

    // ───── 進修與興趣 ─────
    { id: 'lx_learn_emba', title: '高階管理學程招生', body: '名校週末班學費高昂，招生簡章直白寫著：同學本身就是最大資產。', weight: 2, once: true,
      when: { minDay: 300, minCash: 80000 },
      choices: [
        { label: '報名就讀', fx: { cash: -18000, energy: -8, network: 8, reputation: 6, health: -3 }, result: '兩年的週末沒了，通訊錄多了一批企業決策者。' },
        { label: '只修一門公司治理', fx: { cash: -1800, energy: -4, reputation: 3 }, result: '你回頭發現幾家被投公司的董事會紀錄有瑕疵。' },
        { label: '不報名', fx: {}, result: '你覺得案子本身就是最好的課堂。' }
      ] },
    { id: 'lx_learn_law', title: '條件書裡的陌生條款', body: '一份海外架構的可轉債讓你看了三遍仍沒把握。律師公會剛好開設投資法務短期班。', weight: 2, once: true,
      choices: [
        { label: '報名八週課程', fx: { cash: -900, energy: -5, reputation: 4, network: 3 }, result: '你學會看清算優先權的陷阱，授課律師也成了諮詢對象。' },
        { label: '付費請律師逐條講解', fx: { cash: -1500, energy: -1, reputation: 2 }, result: '這一份搞懂了，下一份還是得再問。' },
        { label: '照範本直接簽', fx: { reputation: -2 }, result: '半年後共同投資人問起轉換條件，你答不上來。' }
      ] },
    { id: 'lx_learn_ai', title: '自己動手做一次產品', body: '你投了幾家 AI 公司，卻沒親手串過模型。線上工作坊要求每週交作業。', weight: 2, once: true,
      when: { minDay: 100 },
      choices: [
        { label: '完整修完', fx: { cash: -600, energy: -7, reputation: 3, network: 3, health: -2 }, result: '你做出一個簡陋的簡報整理工具，之後問創辦人的問題尖銳許多。' },
        { label: '請被投公司工程師講半天', fx: { energy: -3, network: 2 }, result: '你搞懂大致架構與成本結構。' },
        { label: '看摘要就好', fx: {}, result: '你維持對名詞的熟悉。' }
      ] },
    { id: 'lx_learn_language', title: '聽不懂的那場晚宴', body: '外國基金的合夥人用母語聊到重點時，你只能微笑。回程你查了語言班。', weight: 1, once: true,
      when: { minDay: 200 },
      choices: [
        { label: '請一對一家教半年', fx: { cash: -2400, energy: -6, network: 6, health: 1 }, result: '下次見面你能開場寒暄，對方明顯放鬆。' },
        { label: '用翻譯工具撐場', fx: { network: 1 }, result: '工具翻得出字面，翻不出玩笑。' }
      ] },
    { id: 'lx_hobby_mountain', title: '百岳入門隊缺一人', body: '一位創辦人組隊爬三千公尺高山，兩天一夜，山上沒有訊號。', weight: 2, cooldown: 800,
      when: { minDay: 120 },
      choices: [
        { label: '添裝備跟隊', fx: { cash: -900, energy: -6, health: 10, network: 4 }, result: '在稜線上你們聊的全是公司以外的事，下山後信任多了幾分。' },
        { label: '只跟郊山練習', fx: { energy: -3, health: 5 }, result: '你走完三條步道，膝蓋沒抗議。' },
        { label: '留守平地', fx: {}, result: '你幫忙當了緊急聯絡人。' }
      ] },
    { id: 'lx_hobby_fishing', title: '清晨的堤防', body: '樓下店家老闆每週三清晨去釣魚，說多一支竿子可以借你。', weight: 1, cooldown: 900,
      choices: [
        { label: '跟著去', fx: { energy: -2, health: 8 }, result: '一條魚都沒釣到，但兩小時沒看手機。' },
        { label: '睡到自然醒', fx: { health: 3 }, result: '你補了眠。' },
        { label: '早起看海外盤', fx: { energy: 1, health: -4 }, result: '你看完收盤行情，什麼也沒能改變。' }
      ] },
    { id: 'lx_hobby_instrument', title: '塵封的吉他', body: '整理房間時翻出學生時代的吉他。附近樂器行有成人班，年底有發表會。', weight: 1, once: true,
      choices: [
        { label: '報班並上台', fx: { cash: -600, energy: -5, health: 10, reputation: 1 }, result: '你彈錯兩個和弦，台下的創辦人朋友錄了下來。' },
        { label: '自己在家練', fx: { energy: -1, health: 4 }, result: '斷續彈了幾週，指尖長回薄繭。' },
        { label: '收回櫃子', fx: {}, result: '吉他繼續待在角落。' }
      ] },
    { id: 'lx_hobby_art', title: '畫廊開幕的邀請', body: '策展人介紹一位新銳畫家，暗示兩年內價格至少翻倍，許多企業主正在收藏。', weight: 2, cooldown: 1000,
      when: { minCash: 60000 },
      choices: [
        { label: '買一件大作品', p: 0.25, fx: { cash: 8000, network: 4, health: 3 }, result: '畫家入圍重要獎項，畫廊高價向你買回。',
          fail: { fx: { cash: -9000, network: 3, health: 2 }, result: '市場沒有跟進，畫掛在客廳，至少你看著喜歡。' } },
        { label: '買一張小版畫', fx: { cash: -600, health: 2, network: 2 }, result: '你不指望增值，每天出門都會多看一眼。' },
        { label: '只喝杯酒就走', fx: {}, result: '你道了恭喜，沒有出手。' }
      ] },
    { id: 'lx_hobby_cycle', title: '環島單車挑戰', body: '投資圈幾位朋友揪九天環島，每天平均一百公里。', weight: 2, once: true,
      when: { minDay: 250 },
      choices: [
        { label: '全程參加', fx: { cash: -1500, energy: -8, health: 11, network: 7 }, result: '第六天你差點上補給車，最後仍騎完全程。' },
        { label: '只騎最後兩天', fx: { cash: -500, energy: -3, health: 4, network: 3 }, result: '你加入收尾路段，慶功宴照樣有座位。' },
        { label: '不參加', fx: { network: -2 }, result: '那九天的群組照片，你一張也不在裡面。' }
      ] },

    // ───── 詐騙 ─────
    { id: 'lx_scam_clone', title: '假帳號用你的臉招生', body: '有人盜用你的照片開設「天使投資跟單班」，已有受害者找上門要求你負責。', weight: 3, cooldown: 900,
      when: { minDay: 200 },
      choices: [
        { label: '報案並委任律師下架', fx: { cash: -2000, energy: -4, reputation: 3 }, result: '多數假帳號在兩週內下架，你公布正式聯絡管道。' },
        { label: '發文澄清', fx: { energy: -2, reputation: 1 }, result: '熟人看到了，仍有陌生人繼續受騙。' },
        { label: '不理會', fx: { reputation: -7, health: -3 }, result: '《島民爆料》貼出受害者自述，標題掛著你的名字。' }
      ] },
    { id: 'lx_scam_voice', title: '母親聲音的求救電話', body: '電話那頭哭著說出了車禍要立刻匯款，聲音和母親幾乎一樣。', weight: 2, cooldown: 1200,
      when: { minDay: 100 },
      choices: [
        { label: '掛斷後回撥母親號碼', fx: { health: 1 }, result: '母親正在看電視。你和家人約定了一組通關詞。' },
        { label: '先匯一部分再查證', fx: { cash: -3000, health: -6 }, result: '匯出後不到十分鐘，款項已層層轉走，那是合成語音。' }
      ] },
    { id: 'lx_scam_wire', title: '股款帳號臨時變更', body: '交割前一天收到創辦人信箱寄來的通知，要求改匯到另一個帳戶，語氣很急。', weight: 3, cooldown: 1000,
      when: { minDay: 150, minCash: 30000 },
      choices: [
        { label: '打電話向本人確認', fx: { reputation: 2 }, result: '創辦人完全不知情，公司信箱已遭入侵，你們及時攔下其他股東。' },
        { label: '照信件指示匯款', p: 0.15, fx: { health: -1 }, result: '帳戶變更確有其事，只是通知寫得太像詐騙。',
          fail: { fx: { cash: -12000, reputation: -4, health: -8 }, result: '信件是偽造的，銀行只凍結到部分款項。' } }
      ] },
    { id: 'lx_scam_award', title: '「年度傑出投資人」得獎通知', body: '某協會來信恭喜獲獎，但頒獎典禮座位與獎座需繳十八萬元。', weight: 2, cooldown: 1000,
      when: { minDay: 250 },
      choices: [
        { label: '繳費領獎', fx: { cash: -6000, reputation: -2, shady: 2 }, result: '會場上有四十位傑出投資人。業內人士看到獎座只是笑了笑。' },
        { label: '回信婉拒', fx: { reputation: 1 }, result: '協會三天後把同一個獎項頒給了別人。' },
        { label: '轉給記者朋友', fx: { network: 3 }, result: '記者整理成一篇付費獎項調查，引用了你的邀請函。' }
      ] },
    { id: 'lx_scam_recover', title: '代追回損失的顧問', body: '你在某案虧損後，一家「債權追索公司」主動聯絡，先收九萬元服務費保證追回。', weight: 2, cooldown: 1400,
      when: { minDay: 400, minCash: 20000 },
      choices: [
        { label: '付費委託', fx: { cash: -3000, health: -5 }, result: '對方寄來兩封格式潦草的函件後失聯。' },
        { label: '先查公司登記與判決', fx: { energy: -3, network: 2 }, result: '該公司登記不到半年，負責人有詐欺前科。' },
        { label: '直接封鎖', fx: {}, result: '虧損就是虧損，你沒有再追加。' }
      ] },

    // ───── 媒體 ─────
    { id: 'lx_media_cover', title: '雜誌想做你的封面故事', body: '對方希望拍攝住家、父母與伴侶，主題是「素人投資人的十年野心」。', weight: 2, once: true,
      when: { minDay: 700 },
      choices: [
        { label: '全面配合', fx: { energy: -5, reputation: 8, network: 5, health: -5 }, result: '報導很漂亮，陌生人開始在住家樓下遞簡報。' },
        { label: '只談工作不拍家人', fx: { energy: -3, reputation: 4 }, result: '版面從封面改成內頁，家人鬆了一口氣。' },
        { label: '婉拒', fx: {}, result: '雜誌改做另一位投資人。' }
      ] },
    { id: 'lx_media_quote', title: '記者截稿前四十分鐘', body: '《聯邦財經日報》記者來電，想請你評論蜂鳥雲裁撤新創扶植計畫。', weight: 2, cooldown: 800,
      when: { minDay: 120 },
      choices: [
        { label: '直接批評蜂鳥雲短視', p: 0.5, fx: { reputation: 6, network: 2 }, result: '這句話成為標題，許多受影響團隊轉貼。',
          fail: { fx: { reputation: -3, network: -5 }, result: '蜂鳥雲的主管記住了，原本洽談中的合作冷掉。' } },
        { label: '整理數據後書面回覆', fx: { energy: -3, reputation: 3, network: 2 }, result: '記者引用你的三個數字，稱你為長期觀察者。' },
        { label: '不接受採訪', fx: {}, result: '版面上出現別人的說法。' }
      ] },
    { id: 'lx_media_reality', title: '創業實境節目找評審', body: '節目要你在鏡頭前當場決定是否投資，製作單位暗示「劇情需要有人當壞人」。', weight: 2, once: true,
      when: { minDay: 300 },
      choices: [
        { label: '上節目照劇本演', fx: { cash: 4000, energy: -6, reputation: -4, network: 4, shady: 4 }, result: '你的毒舌片段瘋傳，幾個好團隊因此不敢找你。' },
        { label: '參加但堅持不配合演出', fx: { cash: 2000, energy: -6, reputation: 5 }, result: '播出時你的鏡頭不多，看懂的人給了不錯的評價。' },
        { label: '拒絕', fx: {}, result: '製作單位另找評審。' }
      ] },
    { id: 'lx_media_correction', title: '報導寫錯你的持股', body: '《新創內幕》把你沒投的爆雷公司列入你的投資組合，轉載已超過百次。', weight: 2, cooldown: 900,
      when: { minDay: 200 },
      choices: [
        { label: '提供股東名冊要求更正', fx: { energy: -3, reputation: 3, network: 1 }, result: '編輯部刊出更正啟事，並私下向你致歉。' },
        { label: '請律師發函', fx: { cash: -2500, reputation: 1, network: -3 }, result: '文章下架，記者從此對你公事公辦。' },
        { label: '放著不管', fx: { reputation: -5 }, result: '半年後仍有人在盡職調查時拿這篇問你。' }
      ] },
    { id: 'lx_media_newsletter', title: '匿名帳號起底投資圈', body: '一位匿名寫手來訊，願意拿對手基金的八卦換你提供的內部觀察，保證不具名。', weight: 2, cooldown: 1000,
      when: { minDay: 250 },
      choices: [
        { label: '交換消息', p: 0.6, fx: { network: 4, shady: 9 }, result: '你提早知道某基金募資受阻，佔了先機。',
          fail: { fx: { network: -7, reputation: -6, shady: 9, health: -4 }, result: '寫手的截圖外流，你說過的話被一一比對出來。' } },
        { label: '明確回絕', fx: { reputation: 1 }, result: '對方回了一句「可惜」。' }
      ] },

    // ───── 同業聚會 ─────
    { id: 'lx_peer_poker', title: '投資人的週五牌局', body: '幾位基金合夥人固定打牌，賭注不小，案子常在洗牌時分掉。', weight: 2, cooldown: 800,
      when: { minDay: 180, minCash: 30000 },
      choices: [
        { label: '入局', p: 0.4, fx: { cash: 2500, energy: -4, network: 7, shady: 4 }, result: '你小贏一點，順便拿到一個跟投名額。',
          fail: { fx: { cash: -5000, energy: -4, network: 5, shady: 4, health: -3 }, result: '你輸掉十五萬元，有人說這是入場費。' } },
        { label: '只喝茶旁觀', fx: { energy: -2, network: 3 }, result: '你聽到幾個消息，但沒分到名額。' },
        { label: '婉拒', fx: { network: -2 }, result: '下週五的訊息沒有再傳給你。' }
      ] },
    { id: 'lx_peer_club', title: '天使俱樂部收會費', body: '新成立的投資人俱樂部年費九萬元，標榜共享盡職調查與聯合出手。', weight: 2, once: true,
      when: { minDay: 100 },
      choices: [
        { label: '入會', fx: { cash: -3000, energy: -3, network: 8 }, result: '品質參差，但其中兩位成員的產業經驗很實用。' },
        { label: '先當來賓旁聽', fx: { energy: -2, network: 2 }, result: '你看出主事者想收案件仲介費，暫不加入。' },
        { label: '沒興趣', fx: {}, result: '你維持自己的節奏。' }
      ] },
    { id: 'lx_peer_postmortem', title: '閉門失敗檢討會', body: '幾位投資人約定輪流公開一個賠光的案子，今晚輪到你。', weight: 2, cooldown: 800,
      when: { minDay: 400 },
      choices: [
        { label: '攤開決策過程', fx: { energy: -4, reputation: 5, network: 5, health: 3 }, result: '有人指出你當時忽略的警訊，下次你會先查。' },
        { label: '講個修飾過的版本', fx: { energy: -2, network: 2 }, result: '大家客氣地點頭，沒有人追問。' },
        { label: '臨時缺席', fx: { network: -4 }, result: '之後的聚會少了你的名字。' }
      ] },
    { id: 'lx_peer_lead', title: '同業搶走你的案子', body: '談了兩個月的案子，另一位投資人開出更高估值截走，卻又傳訊邀你小額跟投。', weight: 2, cooldown: 900,
      when: { minDay: 150 },
      choices: [
        { label: '放下面子跟一點', p: 0.35, fx: { cash: 4000, network: 4 }, result: '公司下一輪估值翻倍，你賣出部分回收。',
          fail: { fx: { cash: -7000, network: 3 }, result: '高估值讓下一輪募不到錢，公司縮編。' } },
        { label: '婉拒並保持禮貌', fx: { reputation: 2 }, result: '創辦人記得你的風度，半年後介紹了朋友的案子。' },
        { label: '私下批評對方作風', fx: { health: 1, reputation: -5, network: -3 }, result: '話很快傳回本人耳中。' }
      ] },
    { id: 'lx_peer_newbie', title: '後進投資人請教', body: '剛賣掉公司的年輕人想跟著你學投資，提議每月固定喝咖啡。', weight: 2, once: true,
      when: { minDay: 500 },
      choices: [
        { label: '答應固定指導', fx: { energy: -5, reputation: 4, network: 6, health: 2 }, result: '對方資金寬裕又願意聽，幾次跟投補上了募資缺口。' },
        { label: '介紹幾本資料與聚會', fx: { energy: -1, network: 2 }, result: '對方道謝後自己摸索。' },
        { label: '沒空', fx: {}, result: '對方轉向另一位前輩。' }
      ] },
    { id: 'lx_peer_yearend', title: '公會年終晚會抽獎', body: '晚會要求每位投資人提供獎品，往年有人出機票，有人只出馬克杯。', weight: 1, cooldown: 700,
      choices: [
        { label: '提供雙人來回機票', fx: { cash: -1500, reputation: 3, network: 3 }, result: '主持人唸了三次你的名字。' },
        { label: '出一個月諮詢時段', fx: { energy: -4, network: 4 }, result: '抽中的創辦人很認真，帶了完整問題清單。' },
        { label: '請假不出席', fx: { network: -1 }, result: '你省下一晚。' }
      ] },

    // ───── 公益 ─────
    { id: 'lx_give_flood', title: '水災後的募款', body: '南部淹水，一家被投公司的員工宿舍與倉庫受災，地方團體同時募集物資與人力。', weight: 2, cooldown: 1100,
      choices: [
        { label: '捐款十五萬元', fx: { cash: -5000, reputation: 4, health: 3 }, result: '款項用於清淤機具，收據與支出明細都公開。' },
        { label: '週末下去幫忙清泥', fx: { energy: -7, reputation: 2, health: -2, network: 3 }, result: '你和創辦人一起搬泡水的紙箱，對方很久沒這樣笑過。' },
        { label: '轉貼募款訊息', fx: {}, result: '有幾位朋友看到後捐了款。' }
      ] },
    { id: 'lx_give_scholar', title: '以你的名義設獎學金', body: '母校提議設立創業獎學金，五年每年九萬元，可用你的名字命名。', weight: 2, once: true,
      when: { minDay: 600, minCash: 100000 },
      choices: [
        { label: '承諾五年並先撥首兩年', fx: { cash: -6000, reputation: 7, health: 5 }, result: '第一屆得主做的是漁港冷鏈監測，寫了一封很長的信。' },
        { label: '匿名捐一次', fx: { cash: -3000, health: 6 }, result: '沒有人知道是你，你看著名單覺得踏實。' },
        { label: '暫不考慮', fx: {}, result: '校方表示日後歡迎。' }
      ] },
    { id: 'lx_give_probono', title: '非營利組織求援', body: '照顧獨居長者的協會想導入排班系統，預算是零，問你能不能幫忙。', weight: 2, cooldown: 800,
      choices: [
        { label: '親自盤點需求並媒合', fx: { energy: -5, reputation: 5, network: 3, health: 3 }, result: '一家被投公司同意免費授權，協會每週省下二十小時。' },
        { label: '捐一筆系統費', fx: { cash: -2000, reputation: 2, health: 2 }, result: '協會找到便宜的現成軟體。' },
        { label: '婉拒', fx: {}, result: '協會繼續用紙本排班。' }
      ] },
    { id: 'lx_give_charity_fake', title: '善款去向成謎', body: '你固定捐款的基金會被爆行政費占七成，董事長是你認識的投資圈前輩。', weight: 2, once: true,
      when: { minDay: 400 },
      choices: [
        { label: '公開要求說明並停捐', fx: { energy: -3, reputation: 5, network: -5 }, result: '前輩圈子對你不滿，其他捐款人跟著要求帳目。' },
        { label: '私下詢問後低調停捐', fx: { energy: -2, health: 1 }, result: '你拿到一份含糊的說明，默默取消扣款。' },
        { label: '靜觀其變、不表態', fx: { reputation: -4 }, result: '媒體列出長期捐款人名單，你在其中，卻沒有任何說法。' }
      ] },
    { id: 'lx_give_blood', title: '公司樓下的捐血車', body: '血庫告急的新聞連播三天，捐血車正好停在你開會的大樓前。', weight: 1, cooldown: 700,
      choices: [
        { label: '上車捐血', fx: { energy: -1, health: 3 }, result: '護理師順手提醒你血壓偏高，該留意了。' },
        { label: '趕著下一場會', fx: {}, result: '你快步走過。' }
      ] },

    // ───── 稅務 ─────
    { id: 'lx_tax_season', title: '報稅季的鞋盒', body: '股利、顧問收入、股權交易憑證散在各處，申報截止剩一週。', weight: 2, cooldown: 730,
      when: { minDay: 90 },
      choices: [
        { label: '委託會計師事務所', fx: { cash: -900, energy: -1, health: 2 }, result: '會計師順便找出可扣除的投資損失憑證。' },
        { label: '自己整理申報', fx: { energy: -6, health: -2 }, result: '你熬了三晚完成，總算沒有遺漏。' },
        { label: '暫緩處理，先忙案子', fx: { reputation: -1, health: -5 }, result: '你逾期兩週才補申報，稅捐機關的催報通知寄到老家，母親緊張地打來追問。' }
      ] },
    { id: 'lx_tax_gift', title: '匯給家人的大筆款項', body: '你打算替父母清償房貸，會計師提醒超過免稅額需申報贈與稅。', weight: 2, once: true,
      when: { minDay: 300, minCash: 80000 },
      choices: [
        { label: '照實申報並繳稅', fx: { cash: -8000, health: 4 }, result: '程序清楚，父母拿到塗銷證明時很激動。' },
        { label: '分年在免稅額內給', fx: { health: 2 }, result: '清償要拖幾年，但完全合法、不必多繳。' },
        { label: '拆成多筆現金規避', fx: { health: 2, shady: 12 }, result: '房貸還清了，帳戶的異常提領紀錄也留下了。' }
      ] },
    { id: 'lx_tax_receipt', title: '可以開大一點的收據', body: '某協會表示捐三萬元能開三十萬元收據，「大家都這樣節稅」。', weight: 2, cooldown: 900,
      when: { minDay: 200 },
      choices: [
        { label: '照做', p: 0.55, fx: { cash: 1500, shady: 13 }, result: '當年稅款少了一截，那張收據還在你的檔案裡。',
          fail: { fx: { cash: -12000, reputation: -8, shady: 13, health: -6 }, result: '協會遭搜索，捐款人逐一被通知補稅並說明。' } },
        { label: '拒絕', fx: { reputation: 1 }, result: '你封鎖了那位聯絡人。' }
      ] },
    { id: 'lx_tax_refund', title: '漏掉的虧損扣抵', body: '重新檢視舊資料時發現，前年一筆清算損失沒有列報，仍在更正期限內。', weight: 1, once: true,
      when: { minDay: 800 },
      choices: [
        { label: '自己跑更正申請', fx: { cash: 2500, energy: -5 }, result: '補了三次文件，退稅款終於入帳。' },
        { label: '付費請人代辦', fx: { cash: 1500, energy: -1 }, result: '扣掉代辦費後仍拿回一部分。' },
        { label: '嫌麻煩作罷', fx: {}, result: '期限過了，那筆錢就此留在國庫。' }
      ] },
    { id: 'lx_tax_residency', title: '稅籍遷移的建議', body: '理財顧問建議每年在海外住滿半年以上改變稅籍，能大幅降低稅負。', weight: 2, once: true,
      when: { minDay: 700, minCash: 200000 },
      choices: [
        { label: '付費做完整規劃', fx: { cash: -5000, energy: -4 }, result: '試算後發現你要放掉的案源與陪家人時間遠超過省下的稅。' },
        { label: '假裝住在海外', fx: { cash: 4000, shady: 14 }, result: '紙面居住天數湊足了，你的手機定位紀錄說的是另一回事。' },
        { label: '留在本地照常繳稅', fx: { reputation: 1 }, result: '你沒有改變任何安排。' }
      ] },

    // ───── 舊東家 ─────
    { id: 'lx_old_return', title: '舊東家邀你回鍋', body: '待過的公司開出資深副總職位，年薪可觀，但要求停止個人天使投資。', weight: 2, once: true,
      when: { minDay: 300 },
      choices: [
        { label: '認真面談後婉拒', fx: { energy: -3, network: 4, health: 2 }, result: '你更確定自己要做什麼，也和新任執行長保持聯繫。' },
        { label: '改談半年兼任顧問', fx: { cash: 9000, energy: -8, network: 4, health: -5 }, result: '收入進帳，但你在兩邊的行事曆間疲於奔命。' },
        { label: '一口回絕', fx: { network: -2 }, result: '舊主管覺得你連談都不願談。' }
      ] },
    { id: 'lx_old_boss', title: '前主管出來創業了', body: '當年很照顧你的主管帶著簡報來訪，產品想法卻停留在五年前。', weight: 2, once: true,
      when: { minDay: 150 },
      choices: [
        { label: '念舊情投一筆', p: 0.2, fx: { cash: 8000, health: 3, network: 3 }, result: '前主管半途大幅轉向，意外找到利基市場。',
          fail: { fx: { cash: -9000, health: -4 }, result: '一年後資金用盡，你們見面時彼此都不知道說什麼。' } },
        { label: '直說問題並介紹客戶訪談', fx: { energy: -4, reputation: 3 }, result: '對方臉色不太好，兩個月後回信說你是對的。' },
        { label: '客氣地說再看看', fx: {}, result: '你沒有再收到更新版簡報。' }
      ] },
    { id: 'lx_old_lawsuit', title: '舊東家的律師函', body: '前公司主張你投資的某家公司使用他們的技術，要求你說明在職時接觸過什麼。', weight: 2, once: true,
      when: { minDay: 250 },
      choices: [
        { label: '委任律師完整回覆', fx: { cash: -4000, energy: -4, reputation: 2 }, result: '律師整理時間軸後對方沒有進一步動作。' },
        { label: '私下找舊同事打聽', p: 0.45, fx: { energy: -3, network: 2 }, result: '你得知這是例行嚇阻，虛驚一場。',
          fail: { fx: { network: -5, reputation: -4, shady: 6 }, result: '舊同事把對話轉給法務，被解讀為串供。' } },
        { label: '置之不理', fx: { reputation: -4, health: -5 }, result: '對方改寄給其他股東，你被迫在董事會上解釋。' }
      ] },
    { id: 'lx_old_layoff', title: '舊團隊整組被裁', body: '以前帶你的那個部門被收掉，六個人在群組裡問有沒有出路。', weight: 2, once: true,
      when: { minDay: 450 },
      choices: [
        { label: '辦一場媒合聚會', fx: { cash: -900, energy: -5, network: 7, reputation: 3 }, result: '四個人被被投公司錄用，另外兩人開始籌備自己的題目。' },
        { label: '幫忙寫推薦信', fx: { energy: -3, reputation: 2 }, result: '你寫得很具體，有人憑此拿到面試。' },
        { label: '留言加油', fx: {}, result: '群組安靜了下去。' }
      ] },

    // ───── 投資誘惑 ─────
    { id: 'lx_lure_token', title: '會員代幣私募', body: '一位講者邀你認購新代幣的私募額度，保證上架首日至少三倍。', weight: 2, cooldown: 800,
      when: { minCash: 30000 },
      choices: [
        { label: '認購三十萬元', p: 0.2, fx: { cash: 18000, shady: 7 }, result: '上架首日暴漲，你迅速出清。',
          fail: { fx: { cash: -10000, health: -4, shady: 3 }, result: '上架三天跌掉九成，講者的帳號隨即消失。' } },
        { label: '要求看合約與稽核', fx: { energy: -2, reputation: 1 }, result: '對方拿不出任何一份，你沒有投。' },
        { label: '拒絕', fx: {}, result: '你沒有參與。' }
      ] },
    { id: 'lx_lure_yield', title: '月息三分的借款標的', body: '熟識的理財專員私下介紹不動產二胎放款，每月配息三分，「本金有房子擔保」。', weight: 2, cooldown: 1000,
      when: { minCash: 60000 },
      choices: [
        { label: '投入六十萬元', p: 0.6, fx: { cash: 5000, shady: 5 }, result: '利息按月入帳，期滿本金收回。',
          fail: { fx: { cash: -20000, health: -7, shady: 5 }, result: '抵押物早有前順位設定，拍賣後你幾乎分不到錢。' } },
        { label: '調閱謄本再決定', fx: { energy: -3, reputation: 1 }, result: '謄本上層層設定，你打了退堂鼓。' },
        { label: '不碰', fx: {}, result: '你把名片收進抽屜。' }
      ] },
    { id: 'lx_lure_land', title: '重劃區的內部消息', body: '地方人士說某農地即將劃入科學園區，集資買地，每股九十萬元還差一股。', weight: 2, once: true,
      when: { minDay: 250, minCash: 80000 },
      choices: [
        { label: '入股', p: 0.25, fx: { cash: 20000, shady: 11 }, result: '公告範圍果然包含那塊地，有人開始追查消息來源。',
          fail: { fx: { cash: -16000, shady: 6, health: -5 }, result: '園區改址，土地掛名人還和其他股東鬧上法院。' } },
        { label: '婉拒', fx: {}, result: '你聽完道了謝。' },
        { label: '向媒體反映可疑集資', fx: { network: 2, reputation: 3 }, result: '記者追下去，發現同一塊地被賣給三組人。' }
      ] },
    { id: 'lx_lure_secondhand', title: '熱門公司的老股折扣', body: '掮客兜售深瀾 AI 員工持股，打七折，要求三天內匯款，透過一家特殊目的公司持有。', weight: 3, cooldown: 900,
      when: { minCash: 60000 },
      choices: [
        { label: '匯款認購', p: 0.35, fx: { cash: 15000, network: 2 }, result: '持股屬實，半年後有機構接手，你獲利了結。',
          fail: { fx: { cash: -20000, reputation: -3, health: -6 }, result: '股份根本未經公司同意轉讓，特殊目的公司是空殼。' } },
        { label: '要求公司出具同意函', fx: { energy: -2, reputation: 2 }, result: '掮客說流程不方便，從此沒再聯絡。' },
        { label: '直接略過', fx: {}, result: '你刪掉訊息。' }
      ] },
    { id: 'lx_lure_algo', title: '自動交易程式代操', body: '自稱前量化交易員者展示亮眼回測，要你把資金交給程式，獲利對分。', weight: 2, cooldown: 1100,
      when: { minCash: 40000 },
      choices: [
        { label: '投入試水', p: 0.3, fx: { cash: 3000 }, result: '前幾個月有賺，你見好就收。',
          fail: { fx: { cash: -9000, health: -4 }, result: '行情一轉向，程式在兩天內賠掉大半本金。' } },
        { label: '要求實盤紀錄', fx: { energy: -2, network: 1 }, result: '對方只肯給回測圖，你結束對話。' },
        { label: '沒興趣', fx: {}, result: '你的錢留在原處。' }
      ] },

    // ───── 灰色邀約 ─────
    { id: 'lx_grey_resort', title: '全額招待的度假村', body: '募資中的公司邀你全家住三天度假村，「純交朋友，不談案子」。', weight: 2, cooldown: 900,
      when: { minDay: 120 },
      choices: [
        { label: '帶家人接受招待', fx: { health: 7, shady: 10, network: 3 }, result: '第二天晚上，創辦人還是拿出了簡報。' },
        { label: '出席但自付費用', fx: { cash: -1500, health: 5, reputation: 3 }, result: '對方有些意外，你投不投都說得出口。' },
        { label: '婉拒', fx: { reputation: 1 }, result: '你建議改在辦公室談。' }
      ] },
    { id: 'lx_grey_nominee', title: '替人代持股份', body: '一位企業主想投競爭對手的供應商，不便出面，請你代持並給管理費。', weight: 2, once: true,
      when: { minDay: 200 },
      choices: [
        { label: '收費代持', fx: { cash: 9000, shady: 14 }, result: '股東名冊上是你的名字，實際決定權不在你手上。' },
        { label: '要求以揭露方式合資', fx: { energy: -4, reputation: 3, network: -2 }, result: '對方不願曝光，作罷。' },
        { label: '拒絕', fx: { network: -3 }, result: '對方冷淡地說還有別人願意。' }
      ] },
    { id: 'lx_grey_politics', title: '選舉募款餐會', body: '掌管產業園區審查的民代服務處邀你買餐券，暗示被投公司的案子「會好談」。', weight: 2, cooldown: 1100,
      when: { minCash: 30000 },
      choices: [
        { label: '依法捐款並出席', fx: { cash: -3000, energy: -3, network: 6 }, result: '收據在案，你換到一次正式陳情的機會。' },
        { label: '現金多給一些', fx: { cash: -9000, network: 7, shady: 15 }, result: '案子排程提前，那筆現金沒有任何紀錄在你這邊。' },
        { label: '不出席', fx: { network: -2 }, result: '服務處之後的電話少了。' }
      ] },
    { id: 'lx_grey_award_vote', title: '補助審查委員的私訊', body: '你受邀擔任政府創新補助審查委員，被投公司恰好送件，創辦人問能不能「關照一下」。', weight: 2, once: true,
      when: { minDay: 400 },
      choices: [
        { label: '揭露利益並迴避', fx: { reputation: 5 }, result: '公司憑自身條件通過初審，沒有人能質疑。' },
        { label: '不揭露，暗中加分', p: 0.65, fx: { network: 2, shady: 13 }, result: '公司拿到補助，帳面現金多撐一年。',
          fail: { fx: { reputation: -8, network: -6, shady: 13, health: -6 }, result: '落選者比對股東資料後檢舉，補助追回，你遭解聘。' } },
        { label: '辭去委員職務', fx: { network: -3, health: 2 }, result: '主辦單位換人，你省去嫌疑。' }
      ] },
    { id: 'lx_grey_review', title: '替自家公司刷評價', body: '被投公司上架前，創辦人請你動員親友留五星評價，並提供代打帳號名單。', weight: 2, cooldown: 900,
      when: { minDay: 100 },
      choices: [
        { label: '幫忙刷', p: 0.6, fx: { cash: 1500, shady: 9 }, result: '首週排名衝高，付費用戶跟著增加。',
          fail: { fx: { reputation: -7, shady: 9, network: -3 }, result: '平台偵測出灌水，應用程式下架，名單流出。' } },
        { label: '找真實用戶試用回饋', fx: { energy: -4, reputation: 3, network: 2 }, result: '評價只有三星半，但抱怨內容讓產品改對了方向。' },
        { label: '不參與', fx: {}, result: '創辦人自己想辦法。' }
      ] },
    { id: 'lx_grey_recording', title: '有人建議你偷錄董事會', body: '股東爭議升溫，一位董事私下建議你暗中錄下其他人的談話留作籌碼。', weight: 2, cooldown: 1000,
      when: { minDay: 300 },
      choices: [
        { label: '偷錄', fx: { shady: 8, health: -3 }, result: '錄音到手，你也開始懷疑別人是否在錄你。' },
        { label: '要求正式會議紀錄', fx: { energy: -3, reputation: 3 }, result: '逐字紀錄讓幾位董事說話收斂許多。' },
        { label: '不理會建議', fx: {}, result: '你照常開會。' }
      ] },
    { id: 'lx_grey_leak_back', title: '舊帳被人拿來交換', body: '一位仲介暗示手上有你過去的可疑紀錄，只要你替對方的案子背書就「當沒看過」。', weight: 3, cooldown: 800,
      when: { minShady: 30 },
      choices: [
        { label: '替對方背書', fx: { reputation: -4, shady: 10 }, result: '這次對方收手了，下一次的要求只會更大。' },
        { label: '找律師並保留對話', fx: { cash: -5000, energy: -4, reputation: 1 }, result: '律師發函警告恐嚇責任，仲介暫時消失。' },
        { label: '冷處理', p: 0.5, fx: { health: -3 }, result: '對方原來只是虛張聲勢。',
          fail: { fx: { reputation: -8, health: -6 }, result: '部分紀錄被貼上《島民爆料》。' } }
      ] },

    // ───── 創辦人的私人請託 ─────
    { id: 'lx_ask_salary', title: '創辦人私下借生活費', body: '被投公司創辦人三個月沒領薪，房租繳不出來，不想讓其他股東知道。', weight: 3, cooldown: 800,
      when: { minDay: 150 },
      choices: [
        { label: '私人借九萬元', p: 0.6, fx: { health: 2, reputation: 2 }, result: '下一輪募資到位後對方全數歸還。',
          fail: { fx: { cash: -3000, health: -3 }, result: '公司收掉，你沒有開口催討。' } },
        { label: '推動董事會核定合理薪資', fx: { energy: -4, reputation: 3 }, result: '其他股東同意調整預算，對方鬆了口氣。' },
        { label: '婉拒', fx: { reputation: -2, health: -1 }, result: '對方改刷信用卡循環，工作時明顯分心。' }
      ] },
    { id: 'lx_ask_reference', title: '幫創辦人寫入學推薦', body: '創辦人希望孩子進私立實驗學校，請你以投資人身分寫推薦信並向校董打招呼。', weight: 2, cooldown: 900,
      when: { minDay: 200 },
      choices: [
        { label: '寫信也打招呼', fx: { energy: -3, network: -3, reputation: -1 }, result: '孩子錄取，校董提醒你欠了一次人情。' },
        { label: '只寫你確實了解的事', fx: { energy: -2, reputation: 2 }, result: '信不華麗但誠實，對方仍道謝。' },
        { label: '婉拒', fx: {}, result: '對方表示理解，語氣有點客套。' }
      ] },
    { id: 'lx_ask_divorce', title: '創辦人婚變找你商量', body: '對方坦承正在協議離婚，股權可能分割，請你暫時不要告訴董事會。', weight: 3, cooldown: 900,
      when: { minDay: 300 },
      choices: [
        { label: '介紹律師並要求限期揭露', fx: { energy: -4, reputation: 4, network: 2 }, result: '股權協議先行簽好，董事會知道時風險已受控。' },
        { label: '答應保密到底', p: 0.45, fx: { health: -2, reputation: 1 }, result: '雙方私下談妥，公司未受影響。',
          fail: { fx: { reputation: -7, network: -4, health: -5 }, result: '對方配偶主張股權，募資中斷，股東質問你為何隱瞞。' } },
        { label: '請對方自己處理', fx: {}, result: '你沒有介入私事，也不清楚後續。' }
      ] },
    { id: 'lx_ask_witness', title: '創辦人請你當證婚人', body: '婚禮在外縣市，對方說公司能撐到今天，是因為你那張支票。', weight: 2, cooldown: 900,
      when: { minDay: 250 },
      choices: [
        { label: '出席並包大紅包', fx: { cash: -1200, energy: -4, health: 5, reputation: 2 }, result: '你的致詞很短，新人雙方父母輪流來握手。' },
        { label: '錄一段祝福影片', fx: { health: 1 }, result: '影片在婚禮上播放，對方事後傳來合照。' },
        { label: '推辭以保持距離', fx: { reputation: -2, network: -1 }, result: '對方說明白，之後匯報變得公事化。' }
      ] },
    { id: 'lx_ask_visa', title: '外籍共同創辦人的簽證', body: '技術長簽證下月到期，公司請你出具財力擔保並陪同向主管機關說明。', weight: 2, cooldown: 1000,
      when: { minDay: 180 },
      choices: [
        { label: '簽擔保並陪同', fx: { cash: -900, energy: -5, reputation: 3, network: 2 }, result: '簽證展延兩年，團隊沒有因此散掉。' },
        { label: '轉介移民專業律師', fx: { network: 1 }, result: '律師接手後補件兩次，勉強趕上期限。' }
      ] },
    { id: 'lx_ask_couch', title: '創辦人想借住你家', body: '對方賣掉租屋省錢，問能否在你的客房住兩個月，白天都在公司。', weight: 2, once: true,
      when: { minDay: 120 },
      choices: [
        { label: '讓對方住下', fx: { cash: -500, energy: -5, network: 2, health: -4 }, result: '兩個月變四個月，半夜還常拉著你討論定價。' },
        { label: '改幫忙墊一個月短租', fx: { cash: -900, reputation: 1 }, result: '對方很感激，界線也保住了。' },
        { label: '明說不方便', fx: {}, result: '對方搬去辦公室睡行軍床。' }
      ] },
    { id: 'lx_ask_relative', title: '塞一個人進公司', body: '創辦人的父親希望你以股東身分施壓，讓另一個孩子進公司當財務主管。', weight: 2, once: true,
      when: { minDay: 200 },
      choices: [
        { label: '替長輩轉達', fx: { energy: -2, reputation: -3, health: 1 }, result: '創辦人礙於情面答應，三個月後帳務出錯。' },
        { label: '建議走正式面試流程', fx: { energy: -3, reputation: 3 }, result: '面試結果不適任，由制度擋下，沒人撕破臉。' },
        { label: '表示不干涉人事', fx: {}, result: '長輩嘟囔著掛了電話。' }
      ] },
    { id: 'lx_ask_crisis', title: '創辦人凌晨傳來告別語氣', body: '訊息寫著公司的事之後交給你，手機隨即關機。此時凌晨兩點。', weight: 2, once: true,
      when: { minDay: 300 },
      choices: [
        { label: '立刻通報警消並趕過去', fx: { energy: -7, reputation: 3, health: -4 }, result: '人在住處找到，情緒崩潰但平安，你聯繫家屬陪同就醫。' },
        { label: '聯絡對方家人與共同創辦人', fx: { network: 1, health: -3 }, result: '家人半小時內趕到，事後對方開始接受治療。' }
      ] },

    // ───── 時間管理 ─────
    { id: 'lx_time_assistant', title: '要不要請兼職助理', body: '你漏掉一封重要股東信。朋友推薦一位能每週工作二十小時的助理。', weight: 3, once: true,
      when: { minDay: 120 },
      choices: [
        { label: '聘用半年', fx: { cash: -7000, energy: 4, health: 6, reputation: 2 }, result: '行程與文件有人盯著，你重新有了思考的時間。' },
        { label: '花一週建立自己的系統', fx: { energy: -5, health: 1, reputation: 1 }, result: '分類規則上路，漏信變少了。' },
        { label: '靠記憶撐', fx: { reputation: -3, health: -3 }, result: '下一次漏的是一份增資認股期限。' }
      ] },
    { id: 'lx_time_calendar', title: '一週四十三場會', body: '行事曆已無空白，連午餐都排了電話。你發現自己在會議中重複問同一個問題。', weight: 2, cooldown: 800,
      when: { minDay: 100 },
      choices: [
        { label: '砍掉三分之一會議', fx: { energy: 2, network: -4, health: 6 }, result: '幾位聯絡人抱怨約不到你，你的判斷品質回來了。' },
        { label: '固定空出週三不開會', fx: { energy: 1, network: -1, health: 3 }, result: '週三成了唯一能讀完整份財報的日子。' },
        { label: '硬撐下去', fx: { network: 4, health: -9 }, result: '你認識更多人，卻在簽約會議上叫錯對方公司名。' }
      ] },
    { id: 'lx_time_groups', title: '三百則未讀群組訊息', body: '投資群組、創辦人群組、同業群組日夜洗版，你半夜醒來也會滑一輪。', weight: 2, cooldown: 900,
      choices: [
        { label: '退出大部分群組', fx: { network: -5, health: 7 }, result: '安靜了許多，偶爾有消息比別人晚一天知道。' },
        { label: '設定固定時段查看', fx: { health: 3 }, result: '頭幾天很焦慮，兩週後發現沒錯過什麼大事。' },
        { label: '全部即時回覆', fx: { energy: -4, network: 4, health: -6 }, result: '大家稱讚你回得快，你的睡眠碎成一段一段。' }
      ] },
    { id: 'lx_time_boards', title: '董事席次太多了', body: '兩家公司的董事會固定撞期，另一家持股很少的公司仍要求你每月出席。', weight: 2, cooldown: 1000,
      when: { minDay: 500 },
      choices: [
        { label: '辭去一席並推薦接替者', fx: { energy: 2, network: -2, health: 4, reputation: 1 }, result: '接替者是產業老手，公司反而得到更多幫助。' },
        { label: '全部保留、輪流缺席', fx: { reputation: -4, health: -2 }, result: '某次缺席時通過了不利小股東的決議。' },
        { label: '每場都到', fx: { energy: -7, reputation: 3, health: -6 }, result: '你在車上、電梯裡接力開會，勉強沒漏掉任何一場。' }
      ] },
    { id: 'lx_time_retreat', title: '三天的禁語靜修', body: '朋友推薦山上的靜修課，全程收手機、不說話。這週正好沒有交割案。', weight: 1, cooldown: 1100,
      when: { minDay: 300 },
      choices: [
        { label: '報名上山', fx: { cash: -500, energy: -2, health: 11 }, result: '第二天最難熬，下山時你決定放掉一個拖了很久的執念。' },
        { label: '在家關機一天', fx: { health: 5 }, result: '你把舊書讀完，傍晚才開機。' },
        { label: '怕錯過訊息', fx: { health: -3 }, result: '那三天其實什麼急事也沒發生。' }
      ] }
  );
})(typeof window !== 'undefined' ? (window.G = window.G || {}) : (globalThis.G = globalThis.G || {}));
