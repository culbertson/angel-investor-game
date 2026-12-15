// 生活與選擇事件
(function (G) {
  G.LIFE = G.LIFE || [];
  G.LIFE.push(
    // ───── 健康 ─────
    { id: 'life_health_check', title: '健檢報告出現異常', body: '多項指數超出標準值。醫師建議你重新檢視作息與飲食，並安排追蹤。', weight: 4, cooldown: 400,
      when: { minDay: 60 },
      choices: [
        { label: '認真調養一個月', fx: { cash: -5000, energy: -5, health: 18 }, result: '你調整飲食與作息，複檢時多數指數回到正常範圍。' },
        { label: '購買保健食品', fx: { cash: -2000, health: 3 }, result: '保健食品無法取代治療與作息調整，改善有限。' },
        { label: '暫時不處理', fx: { health: -10 }, result: '你把報告收了起來。異常項目並未因此消失。' }
      ] },
    { id: 'life_health_insomnia', title: '長期失眠', body: '你為被投公司的現金流憂慮，連續數週凌晨三點仍無法入睡。', weight: 4, cooldown: 250,
      choices: [
        { label: '就診睡眠門診', fx: { cash: -1500, energy: -2, health: 8 }, result: '醫師協助你建立睡前習慣，睡眠逐漸改善。' },
        { label: '起身繼續工作', fx: { energy: 4, health: -8 }, result: '你處理了不少信件，但專注力下降，出現數次疏漏。' },
        { label: '週末暫停聯絡', fx: { network: -3, health: 7 }, result: '你獲得充分休息，僅部分訊息延後回覆。' }
      ] },
    { id: 'life_health_back', title: '腰部舊傷復發', body: '久坐多年後，你在視訊會議中起身時腰部劇痛，幾乎無法站直。', weight: 3, cooldown: 350,
      when: { minDay: 120 },
      choices: [
        { label: '接受教練指導，固定訓練', fx: { cash: -4000, energy: -4, health: 12 }, result: '經過三個月訓練，核心肌力提升，疼痛明顯減輕。' },
        { label: '添購人體工學椅', fx: { cash: -1800, health: 4 }, result: '久坐的不適略為減輕，但肌力不足的問題仍在。' },
        { label: '貼藥布繼續工作', fx: { health: -6 }, result: '疼痛反覆發作，工作效率受到影響。' }
      ] },
    { id: 'life_health_er', title: '會議中昏厥', body: '連續聽取多場募資簡報後，你在會議室失去意識。', weight: 4, cooldown: 500,
      when: { minDay: 200 },
      choices: [
        { label: '住院檢查並休養', fx: { cash: -12000, energy: -10, health: 20 }, result: '你完成詳細檢查並充分休息，身體狀況明顯恢復。' },
        { label: '當天出院返回會議', p: 0.4, fx: { reputation: 3, health: -8 }, result: '你抱病完成會議，敬業態度受到業界肯定。',
          fail: { fx: { cash: -20000, energy: -10, health: -22, reputation: -2 }, result: '你在電梯口再度昏倒，住院時間更長，醫療費用大幅增加。' } }
      ] },
    { id: 'life_health_therapy', title: '壓力超出負荷', body: '你近來易怒、難以專注。一位朋友私下建議你尋求心理諮商。', weight: 2, cooldown: 400,
      choices: [
        { label: '固定接受諮商', fx: { cash: -3000, energy: -3, health: 12 }, result: '你學會面對投資的不確定性，不再要求自己每次判斷都正確。' },
        { label: '認為自己沒有問題', fx: { health: -5 }, result: '你婉拒了建議，壓力持續累積。' }
      ] },
    { id: 'life_health_marathon', title: '路跑活動邀約', body: '業界舉辦路跑交流活動，多位創辦人與基金合夥人將出席。你已多年沒有規律運動。', weight: 2, cooldown: 360,
      choices: [
        { label: '訓練兩個月後參加', fx: { energy: -6, health: 10, network: 6 }, result: '你順利完賽，途中結識一位基金合夥人。' },
        { label: '不經訓練直接參加', p: 0.5, fx: { network: 8, reputation: 2, health: -2 }, result: '你撐完全程，並從同行跑者口中得知一個不錯的案源。',
          fail: { fx: { cash: -3000, health: -10, reputation: -2 }, result: '你在途中扭傷腳踝送醫，需休養一段時間。' } },
        { label: '到場支持不下場', fx: { network: 2 }, result: '你向參賽者致意，維持基本往來。' }
      ] },
    { id: 'life_health_flu', title: '重感冒', body: '你發燒、聲音沙啞，當天排定三場會議。', weight: 3, cooldown: 280,
      choices: [
        { label: '請假休養', fx: { energy: -5, health: 6 }, result: '會議順延，你很快恢復體力。' },
        { label: '戴口罩照常出席', fx: { health: -7, reputation: -1 }, result: '病情拖延，也有同席者受到傳染。' }
      ] },
    { id: 'life_health_vacation', title: '難得的休假機會', body: '你已兩年沒有連續休假超過三天。目前正好有合適的行程。', weight: 3, cooldown: 360,
      when: { minCash: 20000 },
      choices: [
        { label: '完全停工度假兩週', fx: { cash: -8000, energy: -6, health: 15 }, result: '你充分休息，回到工作時精神明顯改善。' },
        { label: '帶著工作去度假', fx: { cash: -8000, energy: -2, health: 5, network: 2 }, result: '你在旅途中持續參與董事會，休息效果有限。' },
        { label: '暫緩休假', fx: { health: -3 }, result: '你繼續工作，疲勞持續累積。' }
      ] },

    // ───── 家庭 ─────
    { id: 'life_family_dinner', title: '家族聚餐上的提問', body: '長輩關心你的工作，質疑天使投資風險過高、是否可靠。', weight: 3, cooldown: 300,
      choices: [
        { label: '耐心說明投資方式與風險', fx: { energy: -3, health: 3 }, result: '長輩仍有疑慮，但理解你的工作內容。' },
        { label: '簡單帶過', fx: { health: 1 }, result: '話題很快結束，你避免了爭論。' },
        { label: '分享獲利案例', fx: { reputation: 1, energy: -2 }, result: '幾位親戚表示有意跟投，你必須花時間說明風險。' }
      ] },
    { id: 'life_family_cousin', title: '親戚的創業募資', body: '表哥籌備寵物主人社群平台，希望你出資，並表示自家人不必做盡職調查。', weight: 3, cooldown: 600, once: true,
      when: { minCash: 30000 },
      choices: [
        { label: '出資六十萬元表示支持', p: 0.15, fx: { cash: 25000, health: 3, reputation: 2 }, result: '平台獲得市場接受，後續順利出售持股，本金與獲利回收。',
          fail: { fx: { cash: -20000, health: -2 }, result: '平台上線三個月後用戶稀少，宣告停運，投資款無法收回。' } },
        { label: '婉拒出資並提供建議', fx: { energy: -3, health: -2 }, result: '表哥感到失望，兩人關係一度緊張。' }
      ] },
    { id: 'life_family_parent', title: '母親住院', body: '母親來電表示只是小手術，要你專心工作。父親私下透露情況比她說的複雜。', weight: 3, cooldown: 700,
      when: { minDay: 150 },
      choices: [
        { label: '暫停工作返鄉陪伴', fx: { cash: -6000, energy: -8, health: 5, network: -3 }, result: '你陪伴母親度過術後恢復期，家人感到安心。' },
        { label: '聘請看護，每晚視訊問候', fx: { cash: -15000, energy: -3 }, result: '母親獲得妥善照顧，但仍希望你有空回家。' },
        { label: '等手上工作告一段落', fx: { health: -8 }, result: '工作如期完成，但你始終掛念病情，心神不寧。' }
      ] },
    { id: 'life_family_loan', title: '父親開口借錢', body: '老家房屋需要大規模修繕。父親一向不願向人開口，這次語帶遲疑地詢問你。', weight: 2, cooldown: 800,
      when: { minCash: 60000 },
      choices: [
        { label: '全額支付', fx: { cash: -40000, health: 6, reputation: 1 }, result: '房屋完成整修，父母十分感激。' },
        { label: '負擔一半', fx: { cash: -20000, health: 2 }, result: '屋頂先行修復，其餘工程延後。' },
        { label: '資金周轉困難，暫時無法協助', fx: { health: -6 }, result: '父親表示理解，你心中始終過意不去。' }
      ] },
    { id: 'life_family_partner', title: '伴侶提出溝通要求', body: '伴侶表示你長期心不在焉，兩人已許久沒有好好對話。', weight: 3, cooldown: 350,
      when: { minDay: 90 },
      choices: [
        { label: '安排固定相處時間', fx: { cash: -2000, energy: -5, health: 10 }, result: '你放下工作專心陪伴，關係逐漸修復。' },
        { label: '贈送貴重禮物', p: 0.4, fx: { cash: -8000, health: 5 }, result: '對方感受到你的心意，氣氛緩和。',
          fail: { fx: { cash: -8000, health: -7 }, result: '對方認為你以金錢代替陪伴，暫時返回娘家居住。' } },
        { label: '解釋本季工作特別關鍵', fx: { health: -8 }, result: '對方指出這樣的理由已重複多次，關係更加疏遠。' }
      ] },
    { id: 'life_family_wedding', title: '手足婚禮與募資大會撞期', body: '兩場活動在同一天。你是婚禮的重要親友，也是大會的壓軸講者。', weight: 2, once: true,
      when: { minDay: 100 },
      choices: [
        { label: '出席婚禮', fx: { cash: -3000, health: 8, network: -4 }, result: '你全程參與手足的重要時刻，但缺席大會影響業界往來。' },
        { label: '出席募資大會', fx: { network: 10, reputation: 3, health: -9 }, result: '演講獲得好評，家人對你的缺席十分失望。' },
        { label: '兩邊趕場', p: 0.35, fx: { energy: -10, network: 6, health: 3 }, result: '你勉強完成兩邊行程，雙方都未失禮。',
          fail: { fx: { energy: -10, health: -8, reputation: -3 }, result: '行程延誤，你錯過婚禮儀式，大會表現也受影響，兩邊都不諒解。' } }
      ] },
    { id: 'life_family_cat', title: '獨居鄰居需要照應', body: '住家附近的獨居長者近日健康惡化，身邊沒有親人可以協助。', weight: 2, once: true,
      choices: [
        { label: '定期探視並協助就醫', fx: { cash: -2000, energy: -3, health: 9 }, result: '長者狀況穩定下來，你也因這段往來感到踏實。' },
        { label: '聯繫社福單位與志工接手', fx: { network: 3, reputation: 2 }, result: '你整合資源促成長期照護安排，社區居民對此表示肯定。' },
        { label: '不介入', fx: { health: -2 }, result: '你照常出門，心中始終放不下這件事。' }
      ] },
    { id: 'life_family_move', title: '房東調漲房租', body: '房東通知租金調漲三成，理由是周邊科技產業進駐、行情上升。', weight: 2, cooldown: 600,
      when: { minDay: 300, minCash: 15000 },
      choices: [
        { label: '接受新租金', fx: { cash: -9000 }, result: '你維持原本的生活安排，支出增加。' },
        { label: '搬到租金較低的地區', fx: { cash: -2000, energy: -7, health: -3, network: -2 }, result: '租金負擔減輕，但通勤時間拉長。' },
        { label: '與房東協商', p: 0.5, fx: { cash: -3000, energy: -2 }, result: '你蒐集周邊行情佐證，房東同意縮小漲幅。',
          fail: { fx: { cash: -10000, energy: -5, health: -3 }, result: '協商破裂，房東維持漲幅並自押金扣除費用。' } }
      ] },

    // ───── 你自己的緋聞與名聲 ─────
    { id: 'life_gossip_photo', title: '社群爆料牽涉私人生活', body: '一張你與某創辦人深夜用餐的照片流出，文章暗示雙方關係不單純。實際上當時在討論估值。', weight: 3, cooldown: 500,
      when: { minDay: 120 },
      choices: [
        { label: '公開說明事實', p: 0.7, fx: { reputation: 3, energy: -3 }, result: '你提出會面紀錄與帳單，外界接受你的說明。',
          fail: { fx: { reputation: -5, energy: -3, health: -4 }, result: '說明未獲採信，質疑聲浪擴大。' } },
        { label: '不予回應', fx: { reputation: -2 }, result: '話題數日後降溫，但仍有人存疑。' },
        { label: '付費要求撤文', fx: { cash: -10000, shady: 8 }, result: '貼文下架，但對方掌握了你願意付款的紀錄。' }
      ] },
    { id: 'life_gossip_dating', title: '介紹認識的對象是競爭對手', body: '朋友安排的晚餐上，來者任職於競爭基金，上週才與你爭取同一個投資案。', weight: 2, once: true,
      choices: [
        { label: '撇開競爭，好好認識', fx: { cash: -500, health: 6, network: 5 }, result: '你們發現彼此理念相近，建立了良好的私人與專業關係。' },
        { label: '藉機探聽對方策略', p: 0.4, fx: { network: 3, shady: 6, reputation: 1 }, result: '你取得對方的投資考量，佔得先機。',
          fail: { fx: { reputation: -6, network: -4, health: -2 }, result: '對方察覺你的意圖並向同業提起，你的信譽受損。' } },
        { label: '禮貌提早離席', fx: { reputation: -1 }, result: '你避免了尷尬，但對方認為你缺乏誠意。' }
      ] },
    { id: 'life_gossip_talkshow', title: '評論節目點名批評', body: '知名財經評論節目質疑你的投資紀錄，指你支持的公司多以倒閉收場。', weight: 2, cooldown: 600,
      when: { minDay: 365 },
      choices: [
        { label: '上節目回應', fx: { energy: -4, reputation: 8, network: 4 }, result: '你坦率說明早期投資的風險與失敗案例，獲得觀眾認同。' },
        { label: '寄發律師函', fx: { cash: -7000, reputation: -6 }, result: '節目公開律師函內容，外界認為你迴避檢驗。' },
        { label: '不予回應', fx: { health: -3 }, result: '你沒有公開表態，但仍為此承受壓力。' }
      ] },
    { id: 'life_gossip_oldpost', title: '過去的言論遭翻出', body: '你多年前公開斷言投資 AI 並不明智，相關截圖正在流傳。', weight: 2, once: true,
      when: { minDay: 200 },
      choices: [
        { label: '坦承當年判斷錯誤', fx: { reputation: 6, health: 2 }, result: '你說明看法轉變的原因，坦誠態度獲得肯定。' },
        { label: '聲稱帳號遭盜用', p: 0.3, fx: { reputation: 1, shady: 4 }, result: '外界未再深究。',
          fail: { fx: { reputation: -10, shady: 4, network: -3 }, result: '有人提出你當年多次回覆留言的紀錄，說詞遭到戳破。' } },
        { label: '刪除過往貼文', fx: { energy: -3, reputation: -3 }, result: '截圖早已流傳，刪文反而引發更多質疑。' }
      ] },
    { id: 'life_gossip_ranking', title: '投資人排行榜的付費暗示', body: '《新創內幕》記者暗示，購買年度廣告方案的投資人通常能獲得較佳的排名。', weight: 2, cooldown: 365,
      when: { minDay: 300, minCash: 30000 },
      choices: [
        { label: '購買廣告方案', fx: { cash: -15000, reputation: 7, shady: 7 }, result: '你列名排行榜前段，實為付費換取的曝光。' },
        { label: '拒絕付費，如實受訪', p: 0.5, fx: { reputation: 6 }, result: '記者認同你的立場，刊出一篇正面報導。',
          fail: { fx: { reputation: -3 }, result: '你僅被列入觀察名單，報導篇幅有限。' } },
        { label: '不予理會', fx: {}, result: '你未列入排行榜，也沒有任何支出。' }
      ] },

    // ───── 人脈聚會 ─────
    { id: 'life_net_bbq', title: '羅震宇的私人聚會邀請', body: '巨核創辦人舉辦非正式聚會，僅邀請少數業界人士，是難得的交流機會。', weight: 2, cooldown: 500,
      when: { minDay: 150 },
      choices: [
        { label: '出席並專心交流', fx: { cash: -800, energy: -4, network: 12, reputation: 3 }, result: '你與羅震宇及多位產業主管建立聯繫。' },
        { label: '向他引介你的被投公司', p: 0.45, fx: { energy: -4, network: 8, reputation: 5 }, result: '他表示有興趣進一步了解，創辦人獲得重要機會。',
          fail: { fx: { energy: -4, network: -6, reputation: -3 }, result: '他認為聚會不宜談生意，對你的印象轉差。' } },
        { label: '婉拒出席', fx: { network: -2 }, result: '你錯過了這次交流機會。' }
      ] },
    { id: 'life_net_gala', title: '唐麗莎的慈善晚宴', body: '晚宴一席六十萬元台幣，出席者多為重要投資人與企業主。', weight: 3, cooldown: 360,
      when: { minCash: 50000 },
      choices: [
        { label: '認購席次出席', fx: { cash: -20000, energy: -4, network: 14, reputation: 6 }, result: '你與多位投資人交流，取得兩個優質案源。' },
        { label: '小額捐款，不出席', fx: { cash: -3000, reputation: 2 }, result: '你的名字列入捐款名冊。' },
        { label: '不參加', fx: {}, result: '你沒有支出，也未參與這場交流。' }
      ] },
    { id: 'life_net_chess', title: '沈萬鈞邀你下棋', body: '這位資深投資人邀你到茶室對弈。業界皆知他的邀約往往另有用意。', weight: 2, cooldown: 400,
      when: { minDay: 90 },
      choices: [
        { label: '專心對弈並虛心請教', fx: { energy: -3, network: 8, health: 2 }, result: '他分享多年經驗：先看人，再看數字，最後觀察經營者如何對待基層人員。' },
        { label: '試探他的下一步布局', p: 0.3, fx: { energy: -3, network: 6, reputation: 4 }, result: '他有意透露部分想法，認可你的敏銳。',
          fail: { fx: { energy: -3, network: -3, cash: -5000 }, result: '你依據他不經意透露的訊息投資，結果判斷錯誤而虧損。' } },
        { label: '以行程已滿婉拒', fx: { network: -3 }, result: '他沒有再次邀約。' }
      ] },
    { id: 'life_net_jia', title: '賈浩南邀你跟投', body: '他催促你在本輪截止前決定，卻無法清楚說明公司的業務內容。', weight: 3, cooldown: 300,
      when: { minCash: 25000 },
      choices: [
        { label: '小額跟投維繫關係', p: 0.3, fx: { cash: 18000, network: 5 }, result: '下一輪有新投資人承接，你獲利出場。',
          fail: { fx: { cash: -15000, network: 4 }, result: '公司三個月後放棄原業務，投資款大多無法收回。' } },
        { label: '婉拒', fx: { network: -2 }, result: '他轉向其他投資人募集。' },
        { label: '建議他先檢視財報', fx: { energy: -4, network: 6, reputation: 3 }, result: '他接受建議，對你的專業留下好印象。' }
      ] },
    { id: 'life_net_summit', title: '雪山投資峰會', body: '門票昂貴，但各國主權基金與大型機構代表都會出席。', weight: 2, cooldown: 365,
      when: { minCash: 40000 },
      choices: [
        { label: '付費參加', fx: { cash: -12000, energy: -6, network: 13, reputation: 3, health: -2 }, result: '你結識北歐聯主權基金經理，拓展國際人脈。' },
        { label: '僅觀看線上轉播', fx: { network: 1 }, result: '你掌握部分產業趨勢，但沒有交流機會。' }
      ] },
    { id: 'life_net_speech', title: '母校邀請演講', body: '主題是投資經驗分享。你的紀錄中有成功案例，也有不少虧損。', weight: 2, cooldown: 450,
      when: { minDay: 250 },
      choices: [
        { label: '坦白分享失敗經驗', fx: { energy: -4, reputation: 7, network: 3, health: 3 }, result: '學生反應熱烈，有人會後提出值得關注的構想。' },
        { label: '以成功經驗為主', fx: { energy: -3, reputation: 2 }, result: '演講順利結束，但迴響有限。' },
        { label: '婉拒邀請', fx: {}, result: '主辦單位另邀其他講者。' }
      ] },
    { id: 'life_net_podcast', title: '財經節目專訪邀約', body: '節目主持人希望你談談投資歷程，包括虧損最嚴重的一次。', weight: 3, cooldown: 300,
      when: { minDay: 100 },
      choices: [
        { label: '接受訪問，坦率分享', p: 0.7, fx: { energy: -3, reputation: 6, network: 4 }, result: '訪談內容廣受轉傳，主動接洽的案源增加。',
          fail: { fx: { energy: -3, reputation: -7, network: -2 }, result: '你公開評論某公司前景不佳，引發該公司抗議與外界批評。' } },
        { label: '只談保守的一般性看法', fx: { energy: -3, reputation: 1 }, result: '節目順利播出，反應平平。' },
        { label: '婉拒受訪', fx: {}, result: '你維持低調。' }
      ] },
    { id: 'life_net_golf', title: '高爾夫球敘邀約', body: '鐵山銀行授信主管邀你打球。你幾乎沒有打球經驗。', weight: 2, cooldown: 300,
      choices: [
        { label: '先上課再赴約', fx: { cash: -3500, energy: -5, network: 9, health: 4 }, result: '你表現認真，主管答應協助評估案件。' },
        { label: '直接赴約', fx: { energy: -3, network: 4, reputation: -1 }, result: '你球技生疏，仍與主管有所交流，部分場面略顯尷尬。' },
        { label: '婉拒', fx: { network: -2 }, result: '對方改邀其他投資人。' }
      ] },
    { id: 'life_net_meetup', title: '小型創業者聚會', body: '地點是簡陋的地下室，參加者多是仍在開發原型的早期團隊。', weight: 3, cooldown: 150,
      choices: [
        { label: '參加到活動結束', fx: { energy: -5, network: 7, health: -2 }, result: '你在深夜看到一個尚未成熟但具潛力的原型。' },
        { label: '短暫出席', fx: { energy: -2, network: 3 }, result: '你認識了幾個團隊。' },
        { label: '回家休息', fx: { health: 3 }, result: '你難得早睡，精神恢復。' }
      ] },
    { id: 'life_net_mentor', title: '創辦人深夜求助', body: '一位你未投資的創辦人傳訊表示快要撐不下去，希望和你談談。', weight: 3, cooldown: 300,
      choices: [
        { label: '約出來詳談', fx: { energy: -5, reputation: 5, health: -1, network: 3 }, result: '你陪他梳理困境與選項。他日後多次向他人提及你的協助。' },
        { label: '轉介專業人士', fx: { energy: -1, reputation: 2 }, result: '他獲得適當的協助，並向你道謝。' },
        { label: '讀過訊息但未回覆', fx: { reputation: -3, health: -2 }, result: '此事在創業圈傳開，你也感到愧疚。' }
      ] },

    // ───── 灰色誘惑 ─────
    { id: 'life_grey_insider', title: '未公開的併購消息', body: '舊同事私下透露蜂鳥雲下週將公布一項併購案，並告知標的名稱。依此交易涉及內線交易。', weight: 3, cooldown: 300,
      when: { minDay: 60, minCash: 20000 },
      choices: [
        { label: '大額買進', p: 0.75, fx: { cash: 60000, shady: 25 }, result: '併購如期公布，你獲得鉅額利益，但交易紀錄可能遭到追查。',
          fail: { fx: { cash: -30000, shady: 20 }, result: '併購破局，你蒙受虧損，並留下可疑的交易紀錄。' } },
        { label: '小額買進', fx: { cash: 12000, shady: 10 }, result: '你取得一筆獲利，但行為本身仍屬違法風險。' },
        { label: '拒絕並提醒他涉及違法', fx: { reputation: 2, network: -2 }, result: '對方不悅離去，你避免了法律風險。' }
      ] },
    { id: 'life_grey_metrics', title: '募資數字的修飾要求', body: '被投公司下週募資，創辦人想把註冊人數寫成活躍用戶，徵詢你的意見。', weight: 3, cooldown: 350,
      when: { minDay: 90 },
      choices: [
        { label: '同意並協助包裝', p: 0.65, fx: { cash: 15000, shady: 15, network: 2 }, result: '募資順利完成，你持股的帳面價值上升。',
          fail: { fx: { shady: 18, reputation: -10, network: -5 }, result: '新投資人查出數據不實，你被列入調查報告。' } },
        { label: '堅持據實揭露', fx: { energy: -3, reputation: 4 }, result: '募資金額低於預期，但沒有留下法律隱患。' },
        { label: '不表示意見', fx: { shady: 5 }, result: '身為股東知情未阻止，日後仍可能須負責任。' }
      ] },
    { id: 'life_grey_press', title: '付費報導的提案', body: '公關公司提供報價，包括人物專訪、聲量操作與針對競爭對手的負面輿論。', weight: 2, cooldown: 400,
      when: { minCash: 20000 },
      choices: [
        { label: '購買正面報導', fx: { cash: -10000, reputation: 6, shady: 8 }, result: '報導以新聞形式刊出，未揭露為付費內容。' },
        { label: '加購針對對手的負面操作', p: 0.55, fx: { cash: -18000, reputation: 3, shady: 20 }, result: '對手忙於應付輿論，你趁機取得案件。',
          fail: { fx: { cash: -18000, reputation: -12, shady: 22, network: -6 }, result: '操作帳號遭揭露，金流指向你，聲譽嚴重受損。' } },
        { label: '拒絕提案', fx: { reputation: 1 }, result: '你維持以實際績效建立聲譽。' }
      ] },
    { id: 'life_grey_tax', title: '會計師建議境外架構', body: '他建議透過三層境外公司節稅，但坦言合法性存在爭議。', weight: 2, cooldown: 500,
      when: { minCash: 80000 },
      choices: [
        { label: '採用該架構', fx: { cash: 25000, shady: 18 }, result: '應納稅額大幅降低，但日後可能面臨查核。' },
        { label: '僅採用合法節稅方式', fx: { cash: 5000, energy: -3 }, result: '節省有限，但所有憑證均可受檢驗。' },
        { label: '更換會計師', fx: { cash: -3000, shady: -4 }, result: '新任會計師作風保守，協助你調整既有風險項目。' }
      ] },
    { id: 'life_grey_spy', title: '來源可疑的隨身碟', body: '競爭基金的離職員工表示，裡面存有該基金的投資名單與投資條件書。', weight: 2, cooldown: 600,
      when: { minDay: 150 },
      choices: [
        { label: '付款取得資料', p: 0.6, fx: { cash: -8000, network: 4, shady: 22 }, result: '你搶先拿下兩個投資案，但此舉已涉及營業秘密。',
          fail: { fx: { cash: -8000, shady: 28, reputation: -8 }, result: '這是蒐證行動，對方掌握你收受資料的影像。' } },
        { label: '拒絕收受', fx: { reputation: 2 }, result: '你沒有接觸任何資料，避免了法律風險。' },
        { label: '通知該基金', fx: { network: 6, reputation: 5 }, result: '對方感謝你的告知，雙方建立信任。' }
      ] },
    { id: 'life_grey_kickback', title: '私下的顧問費', body: '一家募資中的公司表示，若你向其他投資人推薦，願私下支付顧問費。', weight: 2, cooldown: 350,
      when: { minDay: 120 },
      choices: [
        { label: '收下且不揭露', fx: { cash: 20000, shady: 16 }, result: '你取得款項，推薦時未告知利害關係。' },
        { label: '收下並公開揭露', fx: { cash: 10000, reputation: 1 }, result: '對方略有不滿，但利害關係已清楚說明。' },
        { label: '拒絕', fx: { reputation: 3 }, result: '你的推薦維持公信力。' }
      ] },
    { id: 'life_grey_secondary', title: '股份對作的邀約', body: '幾位股東提議互相以高價買賣少量股份，藉此墊高公司估值。', weight: 2, cooldown: 500,
      when: { minCash: 40000 },
      choices: [
        { label: '參與', p: 0.6, fx: { cash: 30000, shady: 25 }, result: '估值如預期上升，你趁勢出脫部分持股。',
          fail: { fx: { cash: -25000, shady: 25, reputation: -6 }, result: '沒有外部買家承接，彼此的交易紀錄成為涉嫌操縱的證據。' } },
        { label: '拒絕參與', fx: { network: -3 }, result: '部分股東對你態度轉為冷淡。' }
      ] },
    { id: 'life_grey_hire', title: '求職者攜帶前公司原始碼', body: '應徵者表示手上有前公司的程式備份，到職後即可使用。', weight: 2, once: true,
      when: { minDay: 100 },
      choices: [
        { label: '推薦給被投公司', fx: { network: 3, shady: 12 }, result: '產品進度加快，但公司因此背負侵權風險。' },
        { label: '當場拒絕並提醒法律責任', fx: { reputation: 3 }, result: '對方收回資料，了解此舉的嚴重性。' }
      ] },

    // ───── 調查與後果 ─────
    { id: 'life_probe_reporter', title: '記者查訪你的交易', body: '《聯邦財經日報》調查記者來訊，希望就幾筆時間點敏感的交易提出詢問。', weight: 5, cooldown: 250,
      when: { minShady: 20 },
      choices: [
        { label: '委請律師書面回覆', fx: { cash: -9000, shady: -5 }, result: '回覆內容嚴謹，記者暫未找到進一步切入點。' },
        { label: '私下會面說明', p: 0.35, fx: { energy: -3, network: 3, shady: -6 }, result: '記者認為事證不足，暫緩報導。',
          fail: { fx: { reputation: -10, shady: 6 }, result: '談話內容遭引述刊出，對你更加不利。' } },
        { label: '不回應', fx: { reputation: -4 }, result: '報導註明截稿前未獲回應，外界多有聯想。' }
      ] },
    { id: 'life_probe_interview', title: '監理署約談通知', body: '來函要求你就特定交易到署說明，並建議由律師陪同。', weight: 7, cooldown: 300,
      when: { minShady: 40 },
      choices: [
        { label: '委任律師團並配合調查', fx: { cash: -30000, energy: -8, shady: -18, health: -3 }, result: '你提交資料並繳納行政罰鍰，涉嫌程度大幅降低。' },
        { label: '自行出席說明', p: 0.3, fx: { energy: -6, shady: -10 }, result: '承辦人員未掌握直接證據。',
          fail: { fx: { cash: -40000, reputation: -12, shady: 8, health: -8 }, result: '你的說詞前後矛盾，案件進一步升高。' } },
        { label: '透過關係人請託', p: 0.25, fx: { cash: -25000, shady: -15, network: -3 }, result: '案件暫無下文。',
          fail: { fx: { cash: -25000, reputation: -15, shady: 22 }, result: '請託過程遭完整記錄，你另涉妨害調查。' } }
      ] },
    { id: 'life_probe_raid', title: '住家遭到搜索', body: '清晨六點，調查人員出示搜索票進入住處蒐證。', weight: 12, cooldown: 400,
      when: { minShady: 65 },
      choices: [
        { label: '認罪協商', fx: { cash: -80000, reputation: -15, shady: -45, health: -5, network: -8 }, result: '你付出重大代價，但避免更嚴厲的刑責。' },
        { label: '爭訟到底', p: 0.35, fx: { cash: -60000, energy: -10, shady: -40, reputation: 3, health: -10 }, result: '法院認定證據不足，你獲判無罪，身心耗損嚴重。',
          fail: { fx: { cash: -150000, reputation: -30, shady: -30, health: -20, network: -20 }, result: '敗訴定讞，高額罰金與緩刑使你的聲譽遭受重創。' } }
      ] },
    { id: 'life_probe_tax', title: '稅務查核', body: '稅捐機關通知調閱近年帳冊與憑證。', weight: 4, cooldown: 500,
      when: { minShady: 30 },
      choices: [
        { label: '主動補繳稅款', fx: { cash: -20000, shady: -10 }, result: '爭議項目順利結案。' },
        { label: '爭執認定結果', p: 0.4, fx: { energy: -5, health: -3 }, result: '歷時兩個月，查核未發現具體違法事證。',
          fail: { fx: { cash: -45000, reputation: -6, shady: 5, health: -5 }, result: '稅捐機關追補本稅、罰鍰與利息，金額遠高於原應納數。' } }
      ] },
    { id: 'life_probe_assistant', title: '前助理的威脅', body: '離職半年的助理傳來一張你熟悉的對話截圖，並暗示自己需要金錢。', weight: 4, once: true,
      when: { minShady: 35 },
      choices: [
        { label: '支付款項要求刪除', fx: { cash: -30000, shady: 6 }, result: '他聲稱已刪除，但你無法查證。' },
        { label: '報警並向主管機關自首', fx: { cash: -15000, reputation: -6, shady: -25, health: 4 }, result: '過程艱難，但你不再受制於人。' },
        { label: '明確警告對方', p: 0.45, fx: { shady: 3, health: -3 }, result: '他沒有再聯繫。',
          fail: { fx: { reputation: -18, shady: 12, network: -6 }, result: '對話截圖當晚即出現在社群爆料平台。' } }
      ] },
    { id: 'life_probe_clean', title: '檢視自身法律風險', body: '你重新翻閱幾份經不起檢驗的文件。律師朋友表示現在改正仍有機會。', weight: 3, cooldown: 400,
      when: { minShady: 25 },
      choices: [
        { label: '委託專業進行法遵整頓', fx: { cash: -18000, energy: -5, shady: -15, health: 5 }, result: '你補正揭露、退還不當款項，心理負擔減輕。' },
        { label: '捐款經營公益形象', fx: { cash: -12000, reputation: 5 }, result: '外界評價提升，但原有的法律風險並未消除。' },
        { label: '維持現狀', fx: { health: -3 }, result: '文件暫時收妥，問題依然存在。' }
      ] },

    // ───── 其他生活 ─────
    { id: 'life_misc_scam', title: '自稱檢察官的來電', body: '對方聲稱你的帳戶涉及洗錢，要求將資金轉入指定帳戶監管。', weight: 2, cooldown: 600,
      choices: [
        { label: '掛斷並通報警方', fx: { reputation: 1 }, result: '你確認這是詐騙手法，沒有任何損失。' },
        { label: '蒐集事證協助警方', fx: { energy: -3, reputation: 4, network: 1 }, result: '你的錄音協助警方追查，並獲採用為反詐宣導案例。' }
      ] },
    { id: 'life_misc_phone', title: '手機遺失', body: '手機意外落水，內有多年累積的創辦人聯絡資料，且未備份。', weight: 2, cooldown: 700,
      choices: [
        { label: '委託專業打撈與資料救援', fx: { cash: -4000, energy: -2 }, result: '多數聯絡資料順利復原。' },
        { label: '購買新機重新建立', fx: { cash: -1200, network: -7, health: 2 }, result: '生活清靜不少，但部分聯繫就此中斷。' },
        { label: '暫借舊手機使用', fx: { energy: -3, network: -8 }, result: '舊機功能受限，多數人脈暫時無法聯繫。' }
      ] },
    { id: 'life_misc_car', title: '考慮換車', body: '舊車故障頻繁，空調也已失效，影響通勤與拜訪行程。', weight: 2, once: true,
      when: { minCash: 100000 },
      choices: [
        { label: '購買雷霆旗艦車款', fx: { cash: -85000, reputation: 5, health: 3 }, result: '乘坐舒適、形象提升，支出可觀。' },
        { label: '購買實用的二手車', fx: { cash: -18000, health: 2 }, result: '車況良好，滿足日常需求。' },
        { label: '繼續使用舊車', fx: { reputation: -1, health: -2 }, result: '不便持續存在，部分合作對象對此印象不佳。' }
      ] },
    { id: 'life_misc_book', title: '出版社邀約寫書', body: '出版社希望你整理投資經驗成書，三個月內交稿。', weight: 2, once: true,
      when: { minDay: 500 },
      choices: [
        { label: '親自撰寫', fx: { cash: 8000, energy: -10, reputation: 10, health: -4 }, result: '書籍反應良好，提升你的專業聲望，但過程十分耗神。' },
        { label: '委託代筆', fx: { cash: 2000, reputation: 4, shady: 3 }, result: '書籍順利出版，但內容與你的實際經驗有落差。' },
        { label: '婉拒', fx: {}, result: '你將時間留給本業。' }
      ] },
    { id: 'life_misc_charity', title: '偏鄉程式教室募款', body: '教師來信說明，六名學生共用一台螢幕破裂的舊電腦。', weight: 2, cooldown: 400,
      choices: [
        { label: '捐贈整間教室設備', fx: { cash: -15000, reputation: 8, health: 6, network: 2 }, result: '學生獲得完整的學習環境，並寄來感謝卡。' },
        { label: '捐出幾台舊筆電', fx: { cash: -1000, reputation: 2, health: 2 }, result: '設備整理後交到學生手中。' },
        { label: '要求先審閱財務資料', fx: {}, result: '你暫未捐款，募款單位另尋支持。' }
      ] },
    { id: 'life_misc_consult', title: '企業顧問邀約', body: '一家大型企業願以高額報酬聘你每週講授新創趨勢。', weight: 3, cooldown: 300,
      when: { minDay: 60 },
      choices: [
        { label: '接受長期聘任', fx: { cash: 18000, energy: -9, health: -4, network: 3 }, result: '收入穩定，但占用大量時間與精力。' },
        { label: '僅接受一場講座', fx: { cash: 5000, energy: -3 }, result: '講座順利完成，取得單次報酬。' },
        { label: '專注投資本業', fx: { reputation: 1 }, result: '你將時間用於審閱案件。' }
      ] },
    { id: 'life_misc_watch', title: '限量名錶推銷', body: '業務人員稱這款名錶具保值性，可視為資產配置。', weight: 2, cooldown: 500,
      when: { minCash: 60000 },
      choices: [
        { label: '買下', p: 0.35, fx: { cash: 9000, reputation: 2 }, result: '半年後轉售，小幅獲利。',
          fail: { fx: { cash: -22000, reputation: 1 }, result: '二手行情下跌，轉售虧損逾六十萬元。' } },
        { label: '不購買', fx: {}, result: '你保留現金，沒有任何損失。' }
      ] },
    { id: 'life_misc_hobby', title: '培養工作以外的興趣', body: '朋友建議你參加週末陶藝課，緩解長期盯盤造成的焦慮。', weight: 2, cooldown: 400,
      choices: [
        { label: '報名一期課程', fx: { cash: -900, energy: -3, health: 9, network: 2 }, result: '你獲得固定的放鬆時間，焦慮明顯減輕。' },
        { label: '暫時沒有時間', fx: { health: -2 }, result: '工作壓力持續累積。' }
      ] }
  );
})(typeof window !== 'undefined' ? (window.G = window.G || {}) : (globalThis.G = globalThis.G || {}));
