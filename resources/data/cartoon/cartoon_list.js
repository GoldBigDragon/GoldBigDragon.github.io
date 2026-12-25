const CARTOON_LIST = [
	{
		"title":{
			"en":"Developer Chat Room",
			"kr":"개발자 채팅방",
			"jp":"開発者チャットルーム",
			"cn":"开发者聊天室",
			"ru":"Чат разработчиков"
		},
		"translating":{
			"en":"Translated",
			"kr":"번역 완료",
			"jp":"翻訳完了",
			"cn":"翻译完成",
			"ru":"Перевод завершён"
		},
		"uid":"developer",
		"pages": [
			{
				"title": {
					"en":"Dereliction of Duty",
					"kr":"직무유기",
					"jp":"職務怠慢",
					"cn":"玩忽职守",
					"ru":"Халатность"
				},
				"img": "0001.png",
				"created-at": "2021-08-22"
			},
			{
				"title": {
					"en":"The GC No-Go Zone",
					"kr":"GC 불가침 영역",
					"jp":"GC不可侵領域",
					"cn":"GC不可侵犯区",
					"ru":"Зона, неприкосновенная для GC"
				},
				"img": "0002.png",
				"created-at": "2021-08-22"
			},
			{
				"title": {
					"en":"Gamer Teens Are Deeply Devoted to Their Parents",
					"kr":"게임하는 청소년은 효심이 깊어",
					"jp":"ゲームする青少年は親孝行",
					"cn":"打游戏的青少年孝心满满",
					"ru":"Подростки-геймеры очень почитают родителей"
				},
				"img": "0003.png",
				"created-at": "2021-08-22"
			},
			{
				"title": {
					"en":"The Main Quests Keep Piling Up",
					"kr":"쌓여가는 메인퀘스트",
					"jp":"溜まっていくメインクエスト",
					"cn":"越积越多的主线任务",
					"ru":"Основные квесты всё копятся"
				},
				"img": "0004.png",
				"created-at": "2021-09-12"
			},
			{
				"title": {
					"en":"Because That's What Adults Do",
					"kr":"그것이 어른이니까",
					"jp":"それが大人だから",
					"cn":"因为这就是大人啊",
					"ru":"Потому что так поступают взрослые"
				},
				"img": "0005.png",
				"created-at": "2021-09-12"
			},
			{
				"title": {
					"en":"A Feast of Code",
					"kr":"코드의 향연",
					"jp":"コードの饗宴",
					"cn":"代码的盛宴",
					"ru":"Пиршество кода"
				},
				"img": "0006.png",
				"created-at": "2021-09-12"
			},
			{
				"title": {
					"en":"Behold My Mighty Compooter",
					"kr":"내 어마무시한 콤푸타를 봐",
					"jp":"俺のとんでもないコンピューターを見よ",
					"cn":"快看我这台超猛的电脑",
					"ru":"Узрите мой могучий кампутер"
				},
				"img": "0007.png",
				"created-at": "2021-09-20"
			},
			{
				"title": {
					"en":"Still Won't Come Over to Our Side?",
					"kr":"이래도 안넘어 오실건가요?",
					"jp":"これでもまだこっちに来ませんか？",
					"cn":"这样你还不过来吗？",
					"ru":"И даже теперь не перейдёте на нашу сторону?"
				},
				"img": "0008.png",
				"created-at": "2021-09-20"
			},
			{
				"title": {
					"en":"Family-Size Spaghetti Source",
					"kr":"대용량 스파게티 소스",
					"jp":"大容量スパゲッティソース",
					"cn":"家庭装意面酱（源码）",
					"ru":"Спагетти-исходник в семейной упаковке"
				},
				"img": "0009.png",
				"created-at": "2021-10-04"
			},
			{
				"title": {
					"en":"A Virtually Commendable Effort",
					"kr":"노력이 가상하여",
					"jp":"その努力、まさに仮想（virtual）級",
					"cn":"努力可嘉，故称“虚拟”",
					"ru":"Похвально-виртуальные старания"
				},
				"img": "0010.png",
				"created-at": "2021-10-24"
			},
			{
				"title": {
					"en":"Dead Developers Tell No Tales",
					"kr":"죽은 개발자는 말이 없다",
					"jp":"死んだ開発者は語らない",
					"cn":"死去的开发者不会说话",
					"ru":"Мёртвые разработчики не болтают"
				},
				"img": "0011.png",
				"created-at": "2021-10-24"
			},
			{
				"title": {
					"en":"A Nasty, Closed-Minded Personality",
					"kr":"고약하고 폐쇄적인 성격",
					"jp":"意地悪で閉鎖的な性格",
					"cn":"刻薄又封闭的性格",
					"ru":"Скверный и замкнутый характер"
				},
				"img": "0012.png",
				"created-at": "2021-10-24"
			},
			{
				"title": {
					"en":"Schrödinger's Mosquito",
					"kr":"슈뢰딩거의 모기",
					"jp":"シュレーディンガーの蚊",
					"cn":"薛定谔的蚊子",
					"ru":"Комар Шрёдингера"
				},
				"img": "0013.png",
				"created-at": "2021-10-24"
			},
			{
				"title": {
					"en":"The Ultimate Negotiation Tool",
					"kr":"최고의 협상 도구",
					"jp":"最強の交渉ツール",
					"cn":"最强谈判工具",
					"ru":"Лучший инструмент для переговоров"
				},
				"img": "0014.png",
				"created-at": "2021-10-24"
			},
			{
				"title": {
					"en":"Apple Fanboy",
					"kr":"앱등이",
					"jp":"アップル信者",
					"cn":"果粉",
					"ru":"Яблочный фанатик"
				},
				"img": "0015.png",
				"created-at": "2021-10-24"
			},
			{
				"title": {
					"en":"Kidnapped into Grad School",
					"kr":"대학원 납치",
					"jp":"大学院拉致",
					"cn":"被绑架去读研",
					"ru":"Похищение в аспирантуру"
				},
				"img": "0016.png",
				"created-at": "2021-10-31"
			},
			{
				"title": {
					"en":"Developer Roulette",
					"kr":"개발자 룰렛",
					"jp":"開発者ルーレット",
					"cn":"开发者轮盘",
					"ru":"Рулетка разработчика"
				},
				"img": "0017.png",
				"created-at": "2021-10-31"
			},
			{
				"title": {
					"en":"Horror Incarnate",
					"kr":"끔찍함 그 자체",
					"jp":"恐怖そのもの",
					"cn":"恐怖的化身",
					"ru":"Ужас во плоти"
				},
				"img": "0018.png",
				"created-at": "2021-11-07"
			},
			{
				"title": {
					"en":"Three Transfers, Three Seconds of Murderous Thought",
					"kr":"삼초고려",
					"jp":"三顧の礼ならぬ三秒の殺意",
					"cn":"三转三秒起杀心",
					"ru":"Три перевода звонка и три секунды до убийства"
				},
				"img": "0019.png",
				"created-at": "2021-11-07"
			},
			{
				"title": {
					"en":"Secure Coding",
					"kr":"시큐어 코딩",
					"jp":"セキュアコーディング",
					"cn":"安全编码",
					"ru":"Безопасное программирование"
				},
				"img": "0020.png",
				"created-at": "2021-11-17"
			},
			{
				"title": {
					"en":"Blue Repository",
					"kr":"파란 저장소",
					"jp":"ブルーリポジトリ",
					"cn":"蔚蓝仓库",
					"ru":"Синий репозиторий"
				},
				"img": "0021.png",
				"created-at": "2021-11-17"
			},
			{
				"title": {
					"en":"Transaction",
					"kr":"트랜잭션",
					"jp":"トランザクション",
					"cn":"事务",
					"ru":"Транзакция"
				},
				"img": "0022.png",
				"created-at": "2021-11-17"
			},
			{
				"title": {
					"en": "Master Potato's Skull Water",
					"kr": "감자대사 해골물",
					"jp": "ジャガイモ大師の髑髏水",
					"cn": "土豆大师的骷髅水",
					"ru": "Мастер Картофель и вода из черепа"
				},
				"img": "0023.png",
				"created-at": "2021-11-22"
			},
			{
				"title": {
					"en": "Apple Killed a Man",
					"kr": "Apple이 사람을 죽였다",
					"jp": "Appleが人を殺した",
					"cn": "Apple杀人了",
					"ru": "Apple убила человека"
				},
				"img": "0024.png",
				"created-at": "2021-11-22"
			},
			{
				"title": {
					"en": "Otaku Mean Money",
					"kr": "오타쿠는 돈이 된다",
					"jp": "オタクは金になる",
					"cn": "御宅族能赚钱",
					"ru": "Отаку — это деньги"
				},
				"img": "0025.png",
				"created-at": "2021-11-22"
			},
			{
				"title": {
					"en": "Waiting",
					"kr": "기다림",
					"jp": "待つこと",
					"cn": "等待",
					"ru": "Ожидание"
				},
				"img": "0026.png",
				"created-at": "2021-12-05"
			},
			{
				"title": {
					"en": "Splitting Your Health in Two",
					"kr": "건강을 두쪽내는",
					"jp": "健康を真っ二つにする",
					"cn": "把健康劈成两半",
					"ru": "Раскалывающий здоровье пополам"
				},
				"img": "0027.png",
				"created-at": "2021-12-05"
			},
			{
				"title": {
					"en": "Hearthstone",
					"kr": "하스스톤",
					"jp": "ハースストーン",
					"cn": "炉石传说",
					"ru": "Hearthstone"
				},
				"img": "0028.png",
				"created-at": "2021-12-05"
			},
			{
				"title": {
					"en": "I Choose Death",
					"kr": "난 죽음을 택하겠다",
					"jp": "私は死を選ぶ",
					"cn": "我选择死亡",
					"ru": "Я выбираю смерть"
				},
				"img": "0029.png",
				"created-at": "2021-12-05"
			},
			{
				"title": {
					"en": "Why There Are So Few Coding YouTubers",
					"kr": "코딩 유튜버가 적은 이유",
					"jp": "コーディング系YouTuberが少ない理由",
					"cn": "编程博主为什么这么少",
					"ru": "Почему так мало ютуберов-программистов"
				},
				"img": "0030.png",
				"created-at": "2021-12-05"
			},
			{
				"title": {
					"en": "Blue Developer Archive",
					"kr": "푸른 개발자 아카이브",
					"jp": "ブルー開発者アーカイブ",
					"cn": "蔚蓝开发者档案",
					"ru": "Синий архив разработчиков"
				},
				"img": "0031.png",
				"created-at": "2021-12-05"
			},
			{
				"title": {
					"en": "Forgetfulness",
					"kr": "건망증",
					"jp": "物忘れ",
					"cn": "健忘症",
					"ru": "Забывчивость"
				},
				"img": "0032.png",
				"created-at": "2021-12-12"
			},
			{
				"title": {
					"en": "Breath of the Security Guard",
					"kr": "경비아저씨의 숨결",
					"jp": "警備員さんの息吹",
					"cn": "保安大叔之息",
					"ru": "Дыхание охранника"
				},
				"img": "0033.png",
				"created-at": "2021-12-12"
			},
			{
				"title": {
					"en": "And Lead Me Not into Assignments...",
					"kr": "저를 과제에 들게 하지 마시옵고...",
					"jp": "我を課題に遭わせず…",
					"cn": "不叫我遇见作业……",
					"ru": "И не введи меня в задание..."
				},
				"img": "0034.png",
				"created-at": "2021-12-12"
			},
			{
				"title": {
					"en": "Log4J",
					"kr": "Log4J",
					"jp": "Log4J",
					"cn": "Log4J",
					"ru": "Log4J"
				},
				"img": "0035.png",
				"created-at": "2021-12-12"
			},
			{
				"title": {
					"en": "Will I Have a Girlfriend by Then?",
					"kr": "그 때 되면 여자친구 생김?",
					"jp": "その頃には彼女できてる？",
					"cn": "到那时候能有女朋友吗？",
					"ru": "А к тому времени девушка появится?"
				},
				"img": "0036.png",
				"created-at": "2021-12-26"
			},
			{
				"title": {
					"en": "The Art of Summoning a Professor",
					"kr": "교수님 소환술",
					"jp": "教授召喚術",
					"cn": "教授召唤术",
					"ru": "Искусство призыва профессора"
				},
				"img": "0037.png",
				"created-at": "2021-12-26"
			},
			{
				"title": {
					"en": "Shorting an Idea",
					"kr": "아이디어 공매도",
					"jp": "アイデアの空売り",
					"cn": "做空创意",
					"ru": "Шорт идеи"
				},
				"img": "0038.png",
				"created-at": "2021-12-26"
			},
			{
				"title": {
					"en": "Bald Profile Picture",
					"kr": "대머리 프로필",
					"jp": "ハゲのプロフィール画像",
					"cn": "秃头头像",
					"ru": "Лысая аватарка"
				},
				"img": "0039.png",
				"created-at": "2021-12-26"
			},
			{
				"title": {
					"en": "Gender Anonymity on the Internet",
					"kr": "인터넷 성별 익명성",
					"jp": "ネットの性別匿名性",
					"cn": "网络上的性别匿名",
					"ru": "Гендерная анонимность в интернете"
				},
				"img": "0040.png",
				"created-at": "2021-12-26"
			},
			{
				"title": {
					"en": "Free Chicken",
					"kr": "무료 닭고기",
					"jp": "無料の鶏肉",
					"cn": "免费鸡肉",
					"ru": "Бесплатная курятина"
				},
				"img": "0041.png",
				"created-at": "2021-12-26"
			},
			{
				"title":{
					"en": "The Long, Rough Road to a Job",
					"kr": "멀고도 험한 취업길",
					"jp": "遠く険しい就職への道",
					"cn": "漫长而艰难的求职路",
					"ru": "Долгий и тернистый путь к работе"
				},
				"img": "0042.png",
				"created-at": "2022-01-02"
			},
			{
				"title":{
					"en": "NullPointerException",
					"kr": "NullPointerException",
					"jp": "NullPointerException",
					"cn": "NullPointerException",
					"ru": "NullPointerException"
				},
				"img": "0043.png",
				"created-at": "2022-01-02"
			},
			{
				"title":{
					"en": "Merch for Developers",
					"kr": "개발자를 위한 굿즈",
					"jp": "開発者向けグッズ",
					"cn": "开发者专属周边",
					"ru": "Мерч для разработчиков"
				},
				"img": "0044.png",
				"created-at": "2022-01-02"
			},
			{
				"title":{
					"en": "Responsibility Without the Pleasure",
					"kr": "쾌락 없는 책임",
					"jp": "快楽なき責任",
					"cn": "没有快乐的责任",
					"ru": "Ответственность без удовольствия"
				},
				"img": "0045.png",
				"created-at": "2022-01-09"
			},
			{
				"title":{
					"en": "The Frontend Wasteland",
					"kr": "프론트엔드 불모지",
					"jp": "フロントエンド不毛の地",
					"cn": "前端荒漠",
					"ru": "Фронтенд-пустыня"
				},
				"img": "0046.png",
				"created-at": "2022-01-09"
			},
			{
				"title":{
					"en": "Do Dead Things Still Count as Living Things?",
					"kr": "죽은것도 생물로 쳐주나요?",
					"jp": "死んだものも生き物に数えますか？",
					"cn": "死掉的也算生物吗？",
					"ru": "Мёртвое тоже считается живым?"
				},
				"img": "0047.png",
				"created-at": "2022-01-09"
			},
			{
				"title":{
					"en": "Developers Have Dead Eyes",
					"kr": "개발자 눈은 죽은 눈",
					"jp": "開発者の目は死んだ目",
					"cn": "开发者的眼睛是死鱼眼",
					"ru": "У разработчиков мёртвые глаза"
				},
				"img": "0048.png",
				"created-at": "2022-01-09"
			},
			{
				"title":{
					"en": "The Definition of Malware",
					"kr": "악성코드의 정의",
					"jp": "マルウェアの定義",
					"cn": "恶意代码的定义",
					"ru": "Определение вредоносного кода"
				},
				"img": "0049.png",
				"created-at": "2022-01-09"
			},
			{
				"title":{
					"en": "May You Escape the Lab Soon...",
					"kr": "하루빨리 연구실을 떠나시길...",
					"jp": "一日も早く研究室を去れますように…",
					"cn": "愿你早日离开实验室……",
					"ru": "Скорее бы вам покинуть лабораторию..."
				},
				"img": "0050.png",
				"created-at": "2022-01-23"
			},
			{
				"title":{
					"en": "Diabetes Self-Check",
					"kr": "당뇨 자가진단",
					"jp": "糖尿病セルフチェック",
					"cn": "糖尿病自我诊断",
					"ru": "Самодиагностика диабета"
				},
				"img": "0051.png",
				"created-at": "2022-01-23"
			},
			{
				"title":{
					"en": "Double Major, Double Revenge",
					"kr": "복수전공하면 복수 당한다",
					"jp": "複数専攻すると復讐される",
					"cn": "修双学位，会被双倍报复",
					"ru": "Двойная специальность — двойная месть"
				},
				"img": "0052.png",
				"created-at": "2022-01-23"
			},
			{
				"title":{
					"en": "Morse Code Communication",
					"kr": "모스 부호 통신",
					"jp": "モールス信号通信",
					"cn": "摩斯电码通信",
					"ru": "Связь азбукой Морзе"
				},
				"img": "0053.png",
				"created-at": "2022-01-23"
			},
			{
				"title":{
					"en": "What Comes to Mind When You Hear \"Core\"",
					"kr": "Core 하면 떠오르는 것",
					"jp": "「Core」と聞いて思い浮かぶもの",
					"cn": "提到Core会想到什么",
					"ru": "Что приходит на ум при слове «Core»"
				},
				"img": "0054.png",
				"created-at": "2022-01-23"
			},
			{
				"title":{
					"en": "QA Engineer",
					"kr": "QA 엔지니어",
					"jp": "QAエンジニア",
					"cn": "QA工程师",
					"ru": "QA-инженер"
				},
				"img": "0055.png",
				"created-at": "2022-01-23"
			},
			{
				"title":{
					"en": "Generous Countryside Hospitality",
					"kr": "후덕한 시골 인심",
					"jp": "田舎の温かい人情",
					"cn": "乡下的淳朴人情",
					"ru": "Щедрое деревенское гостеприимство"
				},
				"img": "0056.png",
				"created-at": "2022-01-30"
			},
			{
				"title":{
					"en": "There's Never Enough Storage",
					"kr": "저장공간은 항상 부족하지",
					"jp": "ストレージはいつも足りない",
					"cn": "存储空间永远不够",
					"ru": "Места на диске всегда не хватает"
				},
				"img": "0057.png",
				"created-at": "2022-02-06"
			},
			{
				"title":{
					"en": "For the Sake of the Environment",
					"kr": "환경을 생각해서",
					"jp": "環境に配慮して",
					"cn": "为了环保",
					"ru": "Ради заботы об экологии"
				},
				"img": "0058.png",
				"created-at": "2022-02-06"
			},
			{
				"title":{
					"en": "Animal Abuse",
					"kr": "동물학대",
					"jp": "動物虐待",
					"cn": "虐待动物",
					"ru": "Жестокое обращение с животными"
				},
				"img": "0059.png",
				"created-at": "2022-02-06"
			},
			{
				"title":{
					"en": "Base 9",
					"kr": "9진법",
					"jp": "9進法",
					"cn": "九进制",
					"ru": "Девятеричная система"
				},
				"img": "0060.png",
				"created-at": "2022-02-06"
			},
			{
				"title":{
					"en": "Not Fine at All",
					"kr": "멀쩡하지 않아",
					"jp": "大丈夫じゃない",
					"cn": "一点也不正常",
					"ru": "Совсем не в порядке"
				},
				"img": "0061.png",
				"created-at": "2022-02-13"
			},
			{
				"title":{
					"en": "The Word \"Girlfriend\"...",
					"kr": "'여자친구' 단어는...",
					"jp": "「彼女」という単語は…",
					"cn": "“女朋友”这个词……",
					"ru": "Слово «девушка»..."
				},
				"img": "0062.png",
				"created-at": "2022-02-13"
			},
			{
				"title":{
					"en": "It's Gone Bad",
					"kr": "상했습니다",
					"jp": "腐りました",
					"cn": "变质了",
					"ru": "Испортилось"
				},
				"img": "0063.png",
				"created-at": "2022-02-13"
			},
			{
				"title":{
					"en": "Bipolar Disorder",
					"kr": "조울증",
					"jp": "躁うつ病",
					"cn": "躁郁症",
					"ru": "Биполярное расстройство"
				},
				"img": "0064.png",
				"created-at": "2022-02-13"
			},
			{
				"title":{
					"en": "Shun Romance, Embrace Development",
					"kr": "연애를 멀리하고 개발을 가까이하세요",
					"jp": "恋愛を遠ざけ、開発に近づけ",
					"cn": "远离恋爱，亲近开发",
					"ru": "Подальше от романов, поближе к разработке"
				},
				"img": "0065.png",
				"created-at": "2022-02-20"
			},
			{
				"title":{
					"en": "Behind You..!",
					"kr": "당신 뒤에..!",
					"jp": "後ろに…！",
					"cn": "在你身后……！",
					"ru": "Позади тебя..!"
				},
				"img": "0066.png",
				"created-at": "2022-02-20"
			},
			{
				"title":{
					"en": "Physical Overproduction",
					"kr": "물리적 과생산",
					"jp": "物理的過剰生産",
					"cn": "物理性过度生产",
					"ru": "Физическое перепроизводство"
				},
				"img": "0067.png",
				"created-at": "2022-02-20"
			},
			{
				"title":{
					"en": "Blessing in Disguise",
					"kr": "새옹지마",
					"jp": "塞翁が馬",
					"cn": "塞翁失马",
					"ru": "Не было бы счастья, да несчастье помогло"
				},
				"img": "0068.png",
				"created-at": "2022-03-06"
			},
			{
				"title":{
					"en": "Hard to Meet",
					"kr": "만나기는 힘듦",
					"jp": "会うのは難しい",
					"cn": "见一面可真难",
					"ru": "Встретиться непросто"
				},
				"img": "0069.png",
				"created-at": "2022-03-06"
			},
			{
				"title":{
					"en": "Busted Right Away, Huh?",
					"kr": "바로 들켰죠?",
					"jp": "すぐバレたでしょ？",
					"cn": "马上就露馅了吧？",
					"ru": "Сразу спалился, да?"
				},
				"img": "0070.png",
				"created-at": "2022-03-06"
			},
			{
				"title":{
					"en": "IQ Tracking",
					"kr": "IQ 추적",
					"jp": "IQ追跡",
					"cn": "追踪IQ",
					"ru": "Отслеживание IQ"
				},
				"img": "0071.png",
				"created-at": "2022-03-13"
			},
			{
				"title":{
					"en": "Hug Me",
					"kr": "안아줘요",
					"jp": "ハグして",
					"cn": "抱抱我",
					"ru": "Обними меня"
				},
				"img": "0072.png",
				"created-at": "2022-03-27"
			},
			{
				"title":{
					"en": "Everyone's Steeped in Code",
					"kr": "다들 코딩에 찌들었어",
					"jp": "みんなコードに毒されてる",
					"cn": "大家都被代码腌入味了",
					"ru": "Все насквозь пропитались кодом"
				},
				"img": "0073.png",
				"created-at": "2022-03-27"
			},
			{
				"title":{
					"en": "undo",
					"kr": "undo",
					"jp": "undo",
					"cn": "undo",
					"ru": "undo"
				},
				"img": "0074.png",
				"created-at": "2022-03-27"
			},
			{
				"title":{
					"en": "I Was Talking to Myself",
					"kr": "내 자신에게 한 말이다",
					"jp": "自分に言い聞かせたんだ",
					"cn": "这话是说给我自己听的",
					"ru": "Это я себе сказал"
				},
				"img": "0075.png",
				"created-at": "2022-04-03"
			},
			{
				"title":{
					"en": "Rubber-Hose Cryptanalysis",
					"kr": "고무호스 암호분석",
					"jp": "ゴムホース暗号解読",
					"cn": "橡胶管密码分析",
					"ru": "Криптоанализ резиновым шлангом"
				},
				"img": "0076.png",
				"created-at": "2022-04-03"
			},
			{
				"title":{
					"en": "I Did Not Wake Up",
					"kr": "나는 기상하지 않았다",
					"jp": "私は起きなかった",
					"cn": "我没有起床",
					"ru": "Я не просыпался"
				},
				"img": "0077.png",
				"created-at": "2022-04-03"
			},
			{
				"title":{
					"en": "Let's Settle This with Code!",
					"kr": "코드로 승부하자!",
					"jp": "コードで勝負だ！",
					"cn": "用代码一决胜负！",
					"ru": "Решим всё кодом!"
				},
				"img": "0078.png",
				"created-at": "2022-04-03"
			},
			{
				"title":{
					"en": "Smart People Are Just Different",
					"kr": "똑똑한 사람들은 뭔가 달라",
					"jp": "頭のいい人は何かが違う",
					"cn": "聪明人就是不一样",
					"ru": "Умные люди всё-таки другие"
				},
				"img": "0079.png",
				"created-at": "2022-04-10"
			},
			{
				"title":{
					"en": "Dolphins and Whales",
					"kr": "돌고래와 고래",
					"jp": "イルカとクジラ",
					"cn": "海豚与鲸鱼",
					"ru": "Дельфины и киты"
				},
				"img": "0080.png",
				"created-at": "2022-04-10"
			},
			{
				"title":{
					"en": "It Works, Somehow",
					"kr": "어쨌든 동작함",
					"jp": "とにかく動く",
					"cn": "反正能跑",
					"ru": "Как-то работает же"
				},
				"img": "0081.png",
				"created-at": "2022-04-10"
			},
			{
				"title":{
					"en": "Digital Girlfriend",
					"kr": "전자 여자친구",
					"jp": "電子の彼女",
					"cn": "电子女友",
					"ru": "Электронная девушка"
				},
				"img": "0082.png",
				"created-at": "2022-04-17"
			},
			{
				"title":{
					"en": "Raising Apple Zealots",
					"kr": "Apple 광신도 양성",
					"jp": "Apple信者の育成",
					"cn": "培养Apple狂信徒",
					"ru": "Выращивание фанатиков Apple"
				},
				"img": "0083.png",
				"created-at": "2022-04-17"
			},
			{
				"title":{
					"en": "Kicked Off the Train",
					"kr": "강제 하차",
					"jp": "強制下車",
					"cn": "被强制下车",
					"ru": "Высадили силой"
				},
				"img": "0084.png",
				"created-at": "2022-04-17"
			},
			{
				"title":{
					"en": "Acting It Out in Person",
					"kr": "몸소 표현하네요",
					"jp": "身をもって表現してますね",
					"cn": "亲身示范了呢",
					"ru": "Наглядно, на собственном примере"
				},
				"img": "0085.png",
				"created-at": "2022-04-24"
			},
			{
				"title":{
					"en": "Recursive Function",
					"kr": "재귀함수",
					"jp": "再帰関数",
					"cn": "递归函数",
					"ru": "Рекурсивная функция"
				},
				"img": "0086.png",
				"created-at": "2022-04-24"
			},
			{
				"title":{
					"en": "Requesting a Meeting, Dark Souls Style",
					"kr": "다크소울식 면담 신청",
					"jp": "ダークソウル式面談申請",
					"cn": "黑暗之魂式面谈申请",
					"ru": "Запрос на встречу в стиле Dark Souls"
				},
				"img": "0087.png",
				"created-at": "2022-04-24"
			},
			{
				"title":{
					"en": "Who Said You Could Rest?",
					"kr": "어딜 쉬시려고",
					"jp": "休めると思った？",
					"cn": "想休息？门都没有",
					"ru": "Отдыхать вздумал?"
				},
				"img": "0088.png",
				"created-at": "2022-04-24"
			},
			{
				"title":{
					"en": "The Second Crusade",
					"kr": "제2의 십자군 전쟁",
					"jp": "第二次十字軍",
					"cn": "第二次十字军东征",
					"ru": "Второй крестовый поход"
				},
				"img": "0089.png",
				"created-at": "2022-05-01"
			},
			{
				"title":{
					"en": "Collective Monologue",
					"kr": "집단적 독백",
					"jp": "集団的独語",
					"cn": "集体独白",
					"ru": "Коллективный монолог"
				},
				"img": "0090.png",
				"created-at": "2022-05-08"
			},
			{
				"title":{
					"en": "The Color of Communism",
					"kr": "공산주의의 색",
					"jp": "共産主義の色",
					"cn": "共产主义的颜色",
					"ru": "Цвет коммунизма"
				},
				"img": "0091.png",
				"created-at": "2022-05-16"
			},
			{
				"title":{
					"en": "Bottomless",
					"kr": "한도 끝도 없는",
					"jp": "底なし",
					"cn": "毫无下限",
					"ru": "Без дна"
				},
				"img": "0092.png",
				"created-at": "2022-05-16"
			},
			{
				"title":{
					"en": "No Sound Sleep in IT",
					"kr": "IT 직종은 숙면할 수 없음",
					"jp": "IT職は熟睡できない",
					"cn": "IT从业者睡不了好觉",
					"ru": "В IT не выспишься"
				},
				"img": "0093.png",
				"created-at": "2022-05-23"
			},
			{
				"title":{
					"en": "The Bug Split in Two!",
					"kr": "버그가 분열했다!",
					"jp": "バグが分裂した！",
					"cn": "Bug分裂了！",
					"ru": "Баг разделился!"
				},
				"img": "0094.png",
				"created-at": "2022-05-23"
			},
			{
				"title":{
					"en": "Recursive Function 2",
					"kr": "재귀함수2",
					"jp": "再帰関数2",
					"cn": "递归函数2",
					"ru": "Рекурсивная функция 2"
				},
				"img": "0095.png",
				"created-at": "2022-05-29"
			},
			{
				"title":{
					"en": "Minecraft",
					"kr": "마인크래프트",
					"jp": "マインクラフト",
					"cn": "我的世界",
					"ru": "Minecraft"
				},
				"img": "0096.png",
				"created-at": "2022-05-29"
			},
			{
				"title":{
					"en": "Legal Drugs",
					"kr": "합법 마약",
					"jp": "合法ドラッグ",
					"cn": "合法毒品",
					"ru": "Легальные наркотики"
				},
				"img": "0097.png",
				"created-at": "2022-05-29"
			},
			{
				"title":{
					"en": "Let It Ride, Go Double",
					"kr": "묻고 더블로 가",
					"jp": "倍プッシュだ",
					"cn": "梭哈翻倍",
					"ru": "Удваиваю ставку"
				},
				"img": "0098.png",
				"created-at": "2022-06-05"
			},
			{
				"title":{
					"en": "Email Queue",
					"kr": "Email Queue",
					"jp": "Email Queue",
					"cn": "Email Queue",
					"ru": "Email Queue"
				},
				"img": "0099.png",
				"created-at": "2022-06-05"
			},
			{
				"title":{
					"en": "The Peak of Mount Stupid",
					"kr": "우매함의 봉우리",
					"jp": "馬鹿の山の頂",
					"cn": "愚昧之巅",
					"ru": "Пик глупости"
				},
				"img": "0100.png",
				"created-at": "2022-06-05"
			},
			{
				"title":{
					"en": "Single Core",
					"kr": "싱글코어",
					"jp": "シングルコア",
					"cn": "单核",
					"ru": "Одноядерный"
				},
				"img": "0101.png",
				"created-at": "2022-06-05"
			},
			{
				"title":{
					"en": "This Action Cannot Be Undone",
					"kr": "이 작업은 되돌릴 수 없습니다",
					"jp": "この操作は元に戻せません",
					"cn": "此操作无法撤销",
					"ru": "Это действие нельзя отменить"
				},
				"img": "0102.png",
				"created-at": "2022-06-22"
			},
			{
				"title":{
					"en": "Investing Tax Money in Crypto",
					"kr": "세금으로 코인 투자",
					"jp": "税金で仮想通貨投資",
					"cn": "用税金炒币",
					"ru": "Вложить налоги в крипту"
				},
				"img": "0103.png",
				"created-at": "2022-06-22"
			},
			{
				"title":{
					"en": "Apple Zealot",
					"kr": "Apple 광신도",
					"jp": "Apple信者",
					"cn": "Apple狂信徒",
					"ru": "Фанатик Apple"
				},
				"img": "0104.png",
				"created-at": "2022-06-22"
			},
			{
				"title":{
					"en": "GitHub Profile",
					"kr": "Github 프로파일",
					"jp": "GitHubプロフィール",
					"cn": "GitHub个人主页",
					"ru": "Профиль GitHub"
				},
				"img": "0105.png",
				"created-at": "2022-06-22"
			},
			{
				"title":{
					"en": "The Fastest Route to an F",
					"kr": "F로 가는 가장 빠른 길",
					"jp": "Fへの最短ルート",
					"cn": "拿F的最快捷径",
					"ru": "Кратчайший путь к F"
				},
				"img": "0106.png",
				"created-at": "2022-06-26"
			},
			{
				"title":{
					"en": "Cryptographically Secure Soup",
					"kr": "암호학적으로 안전한 국물요리",
					"jp": "暗号学的に安全な汁物",
					"cn": "密码学安全的汤",
					"ru": "Криптографически стойкий суп"
				},
				"img": "0107.png",
				"created-at": "2022-06-26"
			},
			{
				"title":{
					"en": "Earth Is Bugged Again Today",
					"kr": "오늘도 지구는 버그났습니다",
					"jp": "今日も地球はバグってます",
					"cn": "今天地球也出bug了",
					"ru": "Сегодня Земля опять глючит"
				},
				"img": "0108.png",
				"created-at": "2022-06-26"
			},
			{
				"title":{
					"en": "A Disciple Without a Master",
					"kr": "스승 없는 제자",
					"jp": "師なき弟子",
					"cn": "没有师父的徒弟",
					"ru": "Ученик без учителя"
				},
				"img": "0109.png",
				"created-at": "2022-06-26"
			},
			{
				"title":{
					"en": "Forging a Forgery...",
					"kr": "위조를 위조하면...",
					"jp": "偽造を偽造すれば…",
					"cn": "伪造的伪造……",
					"ru": "Если подделать подделку..."
				},
				"img": "0110.png",
				"created-at": "2022-07-03"
			},
			{
				"title":{
					"en": "Death to Developers and Non-Developers Alike",
					"kr": "개발자와 개발자가 아닌 자를 죽이겠다",
					"jp": "開発者も非開発者も殺す",
					"cn": "开发者和非开发者通通杀掉",
					"ru": "Убью и разработчиков, и не разработчиков"
				},
				"img": "0111.png",
				"created-at": "2022-07-03"
			},
			{
				"title":{
					"en": "I Don't Like Any of Them",
					"kr": "모두 싫어요",
					"jp": "全部いやです",
					"cn": "全都不要",
					"ru": "Мне всё не нравится"
				},
				"img": "0112.png",
				"created-at": "2022-07-03"
			},
			{
				"title":{
					"en": "C++++",
					"kr": "C++++",
					"jp": "C++++",
					"cn": "C++++",
					"ru": "C++++"
				},
				"img": "0113.png",
				"created-at": "2022-07-03"
			},
			{
				"title":{
					"en": "1 + 1 ≠ 3",
					"kr": "1 + 1 ≠ 3",
					"jp": "1 + 1 ≠ 3",
					"cn": "1 + 1 ≠ 3",
					"ru": "1 + 1 ≠ 3"
				},
				"img": "0114.png",
				"created-at": "2022-07-10"
			},
			{
				"title":{
					"en": "How Did Only the Workload Get Backed Up?",
					"kr": "어떻게 일거리만 백업 된거죠?",
					"jp": "どうして仕事だけバックアップされたの？",
					"cn": "为什么只有工作被备份了？",
					"ru": "Как так вышло, что в бэкапе уцелела только работа?"
				},
				"img": "0115.png",
				"created-at": "2022-07-10"
			},
			{
				"title":{
					"en": "I Think I Know Why They Call Me \"Robot\"",
					"kr": "내 별명이 왜 로봇인지 알 것 같아",
					"jp": "自分のあだ名がロボットな理由が分かった気がする",
					"cn": "我好像知道我为什么外号叫机器人了",
					"ru": "Кажется, я понял, почему меня зовут Роботом"
				},
				"img": "0116.png",
				"created-at": "2022-07-17"
			},
			{
				"title":{
					"en": "Commuting to the Metaverse",
					"kr": "메타버스 출근",
					"jp": "メタバース出勤",
					"cn": "去元宇宙上班",
					"ru": "На работу в метавселенную"
				},
				"img": "0117.png",
				"created-at": "2022-07-17"
			},
			{
				"title":{
					"en": "No-Lifer",
					"kr": "폐인",
					"jp": "廃人",
					"cn": "废人",
					"ru": "Задрот"
				},
				"img": "0118.png",
				"created-at": "2022-07-17"
			},
			{
				"title":{
					"en": "Landing a Big-Tech Job Is Hard...",
					"kr": "대기업 취업은 어렵고...",
					"jp": "大企業への就職は難しく…",
					"cn": "大厂难进……",
					"ru": "В крупную компанию не устроиться..."
				},
				"img": "0119.png",
				"created-at": "2022-07-17"
			},
			{
				"title":{
					"en": "Apple Warrior",
					"kr": "Apple 용사",
					"jp": "Apple勇者",
					"cn": "Apple勇者",
					"ru": "Воин Apple"
				},
				"img": "0120.png",
				"created-at": "2022-07-17"
			},
			{
				"title":{
					"en": "The Enlightened Developer Chat",
					"kr": "깨달음의 개발자 대화방",
					"jp": "悟りの開発者チャットルーム",
					"cn": "顿悟的开发者聊天室",
					"ru": "Чат просветлённых разработчиков"
				},
				"img": "0121.png",
				"created-at": "2022-08-01"
			},
			{
				"title":{
					"en": "The Needle Assassin",
					"kr": "바늘 암살자",
					"jp": "針の暗殺者",
					"cn": "针之刺客",
					"ru": "Убийца-иголка"
				},
				"img": "0122.png",
				"created-at": "2022-08-01"
			},
			{
				"title":{
					"en": "Cooking It All Wrong",
					"kr": "잘못된 요리방식",
					"jp": "間違った調理法",
					"cn": "错误的烹饪方式",
					"ru": "Неправильный способ готовки"
				},
				"img": "0123.png",
				"created-at": "2022-08-01"
			},
			{
				"title":{
					"en": "The Republic of Seoul",
					"kr": "서울 공화국",
					"jp": "ソウル共和国",
					"cn": "首尔共和国",
					"ru": "Республика Сеул"
				},
				"img": "0124.png",
				"created-at": "2022-08-01"
			},
			{
				"title":{
					"en": "Enter the Avatar",
					"kr": "Avatar 등장",
					"jp": "Avatar登場",
					"cn": "Avatar登场",
					"ru": "Появление Аватара"
				},
				"img": "0125.png",
				"created-at": "2022-08-14"
			},
			{
				"title":{
					"en": "Torrential Rain",
					"kr": "폭우",
					"jp": "豪雨",
					"cn": "暴雨",
					"ru": "Ливень"
				},
				"img": "0126.png",
				"created-at": "2022-08-14"
			},
			{
				"title":{
					"en": "Nice Graphics, Huh?",
					"kr": "그래픽 좋은걸?",
					"jp": "グラフィックいいじゃん？",
					"cn": "画质不错嘛？",
					"ru": "Неплохая графика, а?"
				},
				"img": "0127.png",
				"created-at": "2022-08-14"
			},
			{
				"title":{
					"en": "Conscientious Objection on Religious Grounds",
					"kr": "종교적 신념에 의한 병역 거부",
					"jp": "宗教的信念による兵役拒否",
					"cn": "因宗教信仰拒服兵役",
					"ru": "Отказ от военной службы по религиозным убеждениям"
				},
				"img": "0128.png",
				"created-at": "2022-08-14"
			},
			{
				"title":{
					"en": "Power Hog",
					"kr": "전기 먹는 하마",
					"jp": "電気食い虫",
					"cn": "电老虎",
					"ru": "Пожиратель электричества"
				},
				"img": "0129.png",
				"created-at": "2022-08-21"
			},
			{
				"title":{
					"en": "I Don't Want to Live as a Soldier in Korea",
					"kr": "한국에서 군인으로 살고싶지 않아",
					"jp": "韓国で軍人として生きたくない",
					"cn": "我不想在韩国当兵",
					"ru": "Не хочу жить солдатом в Корее"
				},
				"img": "0130.png",
				"created-at": "2022-08-21"
			},
			{
				"title":{
					"en": "A Lewd Human",
					"kr": "야한 인간",
					"jp": "エッチな人間",
					"cn": "色色的人类",
					"ru": "Пошлый человек"
				},
				"img": "0131.png",
				"created-at": "2022-08-21"
			},
			{
				"title":{
					"en": "One Michelin Star",
					"kr": "미슐랭 1스타",
					"jp": "ミシュラン一つ星",
					"cn": "米其林一星",
					"ru": "Одна звезда Мишлен"
				},
				"img": "0132.png",
				"created-at": "2022-08-28"
			},
			{
				"title":{
					"en": "Looks Fine on the Surface",
					"kr": "겉보기에는 아무 이상 없음",
					"jp": "見た目には異常なし",
					"cn": "表面上一切正常",
					"ru": "Внешне всё в порядке"
				},
				"img": "0133.png",
				"created-at": "2022-08-28"
			},
			{
				"title":{
					"en": "A Living Corpse",
					"kr": "살아있는 시체",
					"jp": "生ける屍",
					"cn": "行尸走肉",
					"ru": "Живой труп"
				},
				"img": "0134.png",
				"created-at": "2022-08-28"
			},
			{
				"title":{
					"en": "The Taste of Ruin",
					"kr": "파멸의 맛",
					"jp": "破滅の味",
					"cn": "毁灭的味道",
					"ru": "Вкус погибели"
				},
				"img": "0135.png",
				"created-at": "2022-08-28"
			},
			{
				"title":{
					"en": "Hard Truth",
					"kr": "맞는 말",
					"jp": "正論",
					"cn": "大实话",
					"ru": "Горькая правда"
				},
				"img": "0136.png",
				"created-at": "2022-08-28"
			},
			{
				"title":{
					"en": "Fan Designs Beat the Official Ones",
					"kr": "공식 디자인보다 좋은 개인 디자인",
					"jp": "公式より良いファンデザイン",
					"cn": "比官方还好的同人设计",
					"ru": "Фанатский дизайн лучше официального"
				},
				"img": "0137.png",
				"created-at": "2022-09-04"
			},
			{
				"title":{
					"en": "You Skipped a Few Steps There",
					"kr": "단계를 너무 뛰어넘었네",
					"jp": "段階を飛ばしすぎ",
					"cn": "步子迈太大了",
					"ru": "Слишком много шагов пропустил"
				},
				"img": "0138.png",
				"created-at": "2022-09-04"
			},
			{
				"title":{
					"en": "The Workload Gap",
					"kr": "학업량의 차이",
					"jp": "学業量の差",
					"cn": "学业量的差距",
					"ru": "Разница в учебной нагрузке"
				},
				"img": "0139.png",
				"created-at": "2022-09-04"
			},
			{
				"title":{
					"en": "Developers Turn into Frogs at the Word \"Girlfriend\"",
					"kr": "개발자는 '여자친구' 단어에 개구리가 된다",
					"jp": "開発者は「彼女」という単語でカエルになる",
					"cn": "开发者一听到“女朋友”就变成青蛙",
					"ru": "Разработчики превращаются в лягушек от слова «девушка»"
				},
				"img": "0140.png",
				"created-at": "2022-09-04"
			},
			{
				"title":{
					"en": "Remote Attack",
					"kr": "원격 공격",
					"jp": "遠隔攻撃",
					"cn": "远程攻击",
					"ru": "Удалённая атака"
				},
				"img": "0141.png",
				"created-at": "2022-09-11"
			},
			{
				"title":{
					"en": "Timeline Merge Failed",
					"kr": "시간선 merge 실패",
					"jp": "時間軸のmerge失敗",
					"cn": "时间线merge失败",
					"ru": "Не удалось сделать merge временных линий"
				},
				"img": "0142.png",
				"created-at": "2022-09-18"
			},
			{
				"title":{
					"en": "Already Too Late",
					"kr": "이미 늦음",
					"jp": "もう手遅れ",
					"cn": "已经晚了",
					"ru": "Уже поздно"
				},
				"img": "0143.png",
				"created-at": "2022-09-18"
			},
			{
				"title":{
					"en": "What Do You Even Do?",
					"kr": "뭐하는 사람이야?",
					"jp": "何者なの？",
					"cn": "你到底是干什么的？",
					"ru": "Чем ты вообще занимаешься?"
				},
				"img": "0144.png",
				"created-at": "2022-09-18"
			},
			{
				"title":{
					"en": "The Glass Wallet",
					"kr": "유리지갑",
					"jp": "ガラス張りの財布",
					"cn": "透明钱包",
					"ru": "Прозрачный кошелёк"
				},
				"img": "0145.png",
				"created-at": "2022-09-26"
			},
			{
				"title":{
					"en": "math.ceil",
					"kr": "math.ceil",
					"jp": "math.ceil",
					"cn": "math.ceil",
					"ru": "math.ceil"
				},
				"img": "0146.png",
				"created-at": "2022-09-26"
			},
			{
				"title":{
					"en": "The Trap of Averages",
					"kr": "평균의 함정",
					"jp": "平均の罠",
					"cn": "平均数陷阱",
					"ru": "Ловушка среднего"
				},
				"img": "0147.png",
				"created-at": "2022-09-26"
			},
			{
				"title":{
					"en": "Achievement Unlocked, Anyway",
					"kr": "아무튼 업적 달성",
					"jp": "とにかく実績解除",
					"cn": "总之成就达成",
					"ru": "Как бы то ни было, достижение получено"
				},
				"img": "0148.png",
				"created-at": "2022-10-03"
			},
			{
				"title":{
					"en": "Ninja code",
					"kr": "Ninja code",
					"jp": "Ninja code",
					"cn": "Ninja code",
					"ru": "Ninja code"
				},
				"img": "0149.png",
				"created-at": "2022-10-03"
			},
			{
				"title":{
					"en": "Trade Secret Leak",
					"kr": "영업 기밀 유출",
					"jp": "企業秘密の漏洩",
					"cn": "泄露商业机密",
					"ru": "Утечка коммерческой тайны"
				},
				"img": "0150.png",
				"created-at": "2022-10-03"
			},
			{
				"title":{
					"en": "A Massage from Big Sis",
					"kr": "누나가 해주는 마사지",
					"jp": "お姉さんのマッサージ",
					"cn": "姐姐的按摩",
					"ru": "Массаж от сестрёнки"
				},
				"img": "0151.png",
				"created-at": "2022-10-09"
			},
			{
				"title":{
					"en": "Question Mark Collector",
					"kr": "갈고리 수집가",
					"jp": "ハテナ収集家",
					"cn": "问号收集者",
					"ru": "Коллекционер вопросительных знаков"
				},
				"img": "0152.png",
				"created-at": "2022-10-16"
			},
			{
				"title":{
					"en": "Letters Aren't for Mixing Like Bibimbap",
					"kr": "글자는 비비는게 아니예요",
					"jp": "文字は混ぜるものじゃありません",
					"cn": "文字可不是拌饭",
					"ru": "Буквы — не пибимпап, их не перемешивают"
				},
				"img": "0153.png",
				"created-at": "2022-10-16"
			},
			{
				"title":{
					"en": "Trolling Skill Up",
					"kr": "분탕 기술 증가",
					"jp": "荒らしスキル上昇",
					"cn": "捣乱技能提升",
					"ru": "Навык троллинга повышен"
				},
				"img": "0154.png",
				"created-at": "2022-10-22"
			},
			{
				"title":{
					"en": "Such a Place Really Exists",
					"kr": "실제로 존재하는 곳",
					"jp": "実在する場所",
					"cn": "真实存在的地方",
					"ru": "Такое место действительно существует"
				},
				"img": "0155.png",
				"created-at": "2022-10-22"
			},
			{
				"title":{
					"en": "Huh, That Actually Works",
					"kr": "이게 되네",
					"jp": "これ、いけるんだ",
					"cn": "这也行",
					"ru": "Надо же, работает"
				},
				"img": "0156.png",
				"created-at": "2022-10-22"
			},
			{
				"title":{
					"en": "Gimmick Poser Busted",
					"kr": "컨셉충 검거",
					"jp": "キャラ作り勢、確保",
					"cn": "人设狂魔落网",
					"ru": "Позёр пойман"
				},
				"img": "0157.png",
				"created-at": "2022-10-30"
			},
			{
				"title":{
					"en": "Disaster Alert",
					"kr": "재난 알람",
					"jp": "災害アラート",
					"cn": "灾难警报",
					"ru": "Экстренное оповещение"
				},
				"img": "0158.png",
				"created-at": "2022-10-30"
			},
			{
				"title":{
					"en": "Dodging Draft Dodging",
					"kr": "병역 기피를 기피함",
					"jp": "兵役逃れから逃れる",
					"cn": "逃避逃避兵役",
					"ru": "Уклоняюсь от уклонения"
				},
				"img": "0159.png",
				"created-at": "2022-11-06"
			},
			{
				"title":{
					"en": "Shadow Boxing",
					"kr": "쉐도우 복싱",
					"jp": "シャドーボクシング",
					"cn": "影子拳击",
					"ru": "Бой с тенью"
				},
				"img": "0160.png",
				"created-at": "2022-11-06"
			},
			{
				"title":{
					"en": "Log",
					"kr": "Log",
					"jp": "Log",
					"cn": "Log",
					"ru": "Log"
				},
				"img": "0161.png",
				"created-at": "2022-11-20"
			},
			{
				"title":{
					"en": "Index 1",
					"kr": "Index 1",
					"jp": "Index 1",
					"cn": "Index 1",
					"ru": "Index 1"
				},
				"img": "0162.png",
				"created-at": "2022-11-20"
			},
			{
				"title":{
					"en": "TS",
					"kr": "TS",
					"jp": "TS",
					"cn": "TS",
					"ru": "TS"
				},
				"img": "0163.png",
				"created-at": "2022-12-11"
			},
			{
				"title":{
					"en": "The Greatest Quote",
					"kr": "최고의 명언",
					"jp": "最高の名言",
					"cn": "至理名言",
					"ru": "Лучшая цитата"
				},
				"img": "0164.png",
				"created-at": "2022-12-11"
			},
			{
				"title":{
					"en": "Native Pronunciation",
					"kr": "원어민 발음",
					"jp": "ネイティブ発音",
					"cn": "母语者发音",
					"ru": "Произношение носителя"
				},
				"img": "0165.png",
				"created-at": "2022-12-31"
			},
			{
				"title":{
					"en": "Fine-Tuning",
					"kr": "파인튜닝",
					"jp": "ファインチューニング",
					"cn": "微调",
					"ru": "Файнтюнинг"
				},
				"img": "0166.png",
				"created-at": "2022-12-31"
			},
			{
				"title":{
					"en": "Two as One",
					"kr": "하나같은 둘",
					"jp": "一心同体の二人",
					"cn": "合二为一",
					"ru": "Двое как одно целое"
				},
				"img": "0167.png",
				"created-at": "2023-01-08"
			},
			{
				"title":{
					"en": "Developers Need to Talk More at Year's End",
					"kr": "개발자들은 연말이 되면 말을 많이해야 함",
					"jp": "開発者は年末になったらたくさん喋らないといけない",
					"cn": "开发者到了年底就得多说话",
					"ru": "В конце года разработчикам надо побольше болтать"
				},
				"img": "0168.png",
				"created-at": "2023-01-08"
			},
			{
				"title":{
					"en": "LAN Quarantine",
					"kr": "LAN 방역",
					"jp": "LAN防疫",
					"cn": "网线防疫",
					"ru": "Карантин по LAN"
				},
				"img": "0169.png",
				"created-at": "2023-01-22"
			},
			{
				"title":{
					"en": "The Best White Noise",
					"kr": "최고의 백색소음",
					"jp": "最高のホワイトノイズ",
					"cn": "最棒的白噪音",
					"ru": "Лучший белый шум"
				},
				"img": "0170.png",
				"created-at": "2023-01-22"
			},
			{
				"title":{
					"en": "Eating Your Work Raw",
					"kr": "일을 날로먹기",
					"jp": "仕事を生で食べる",
					"cn": "生吃工作",
					"ru": "Съесть работу сырой"
				},
				"img": "0171.png",
				"created-at": "2023-01-22"
			},
			{
				"title":{
					"en": "As Long as It's Pretty, That's All That Matters",
					"kr": "아무튼 예쁘면 그만이야",
					"jp": "可愛ければそれでいい",
					"cn": "反正好看就够了",
					"ru": "Главное — чтоб было красиво"
				},
				"img": "0172.png",
				"created-at": "2023-02-12"
			},
			{
				"title":{
					"en": "ChatNoNo",
					"kr": "ChatNoNo",
					"jp": "ChatNoNo",
					"cn": "ChatNoNo",
					"ru": "ChatNoNo"
				},
				"img": "0173.png",
				"created-at": "2023-03-05"
			},
			{
				"title":{
					"en": "The Senior in a Freshman Class",
					"kr": "1학년 수업 듣는 고학번",
					"jp": "1年生の授業を受ける高学年",
					"cn": "上大一课程的高年级学长",
					"ru": "Старшекурсник на занятиях первокурсников"
				},
				"img": "0174.png",
				"created-at": "2023-03-05"
			},
			{
				"title":{
					"en": "Dreams, Hope, and...",
					"kr": "꿈과 희망 그리고...",
					"jp": "夢と希望と…",
					"cn": "梦想与希望，还有……",
					"ru": "Мечты, надежды и..."
				},
				"img": "0175.png",
				"created-at": "2023-03-12"
			},
			{
				"title":{
					"en": "Sweatshop Employer",
					"kr": "블랙 기업",
					"jp": "ブラック企業",
					"cn": "黑心企业",
					"ru": "Компания-потогонка"
				},
				"img": "0176.png",
				"created-at": "2023-03-12"
			},
			{
				"title":{
					"en": "Changing Jobs",
					"kr": "이직",
					"jp": "転職",
					"cn": "跳槽",
					"ru": "Смена работы"
				},
				"img": "0177.png",
				"created-at": "2023-03-12"
			},
			{
				"title":{
					"en": "Bioterrorism on the Subway",
					"kr": "지하철내 생화학 테러",
					"jp": "地下鉄内バイオテロ",
					"cn": "地铁生化袭击",
					"ru": "Биотеракт в метро"
				},
				"img": "0178.png",
				"created-at": "2023-03-19"
			},
			{
				"title":{
					"en": "I Didn't Lie, Though",
					"kr": "거짓말 하지는 않았어요",
					"jp": "嘘はついてません",
					"cn": "我可没撒谎",
					"ru": "Я ведь не врал"
				},
				"img": "0179.png",
				"created-at": "2023-04-09"
			},
			{
				"title":{
					"en": "Tastes Like Dragon Meat",
					"kr": "용고기 맛",
					"jp": "ドラゴン肉の味",
					"cn": "龙肉味",
					"ru": "Вкус драконьего мяса"
				},
				"img": "0180.png",
				"created-at": "2023-04-24"
			},
			{
				"title":{
					"en": "We Are Vitrified Waste",
					"kr": "우리는 유리화된 폐기물",
					"jp": "私たちはガラス固化された廃棄物",
					"cn": "我们是玻璃固化废料",
					"ru": "Мы — остеклованные отходы"
				},
				"img": "0181.png",
				"created-at": "2023-04-24"
			},
			{
				"title":{
					"en": "At Least the Pay Is Good",
					"kr": "월급은 좋아",
					"jp": "給料はいい",
					"cn": "工资倒是不错",
					"ru": "Зарплата хотя бы хорошая"
				},
				"img": "0182.png",
				"created-at": "2023-04-24"
			},
			{
				"title":{
					"en": "Comma",
					"kr": "쉼표",
					"jp": "カンマ",
					"cn": "逗号",
					"ru": "Запятая"
				},
				"img": "0183.png",
				"created-at": "2023-05-15"
			},
			{
				"title":{
					"en": "How to Recycle a Botched Dataset",
					"kr": "잘못 만든 데이터셋의 재활용 방법",
					"jp": "失敗したデータセットの再利用法",
					"cn": "废弃数据集的回收利用法",
					"ru": "Как переработать неудачный датасет"
				},
				"img": "0184.png",
				"created-at": "2023-07-03"
			},
			{
				"title":{
					"en": "Developers Have Genders?",
					"kr": "개발자가 성별이 있어요?",
					"jp": "開発者に性別ってあるんですか？",
					"cn": "开发者还分性别？",
					"ru": "У разработчиков есть пол?"
				},
				"img": "0185.png",
				"created-at": "2023-07-03"
			},
			{
				"title":{
					"en": "Escape from This Mortal World",
					"kr": "이승 Escape",
					"jp": "この世からのEscape",
					"cn": "人间Escape",
					"ru": "Побег из этого мира"
				},
				"img": "0186.png",
				"created-at": "2023-07-03"
			},
			{
				"title":{
					"en": "Attending the Seniors' Meetup as a Memorial Photo",
					"kr": "노인정 모임때 사진으로 참여",
					"jp": "老人会の集まりに遺影で参加",
					"cn": "以遗照形式参加老年活动",
					"ru": "Явиться на встречу пенсионеров в виде портрета с траурной лентой"
				},
				"img": "0187.png",
				"created-at": "2023-07-03"
			},
			{
				"title":{
					"en": "There's Nothing Wrong with the Product",
					"kr": "제품에는 문제가 없습니다",
					"jp": "製品に問題はありません",
					"cn": "产品没有问题",
					"ru": "С продуктом всё в порядке"
				},
				"img": "0188.png",
				"created-at": "2023-07-03"
			},
			{
				"title":{
					"en": "The Cruelest Punishment for a Mortal",
					"kr": "필멸자에게 주는 최대의 형벌",
					"jp": "定命の者への最大の刑罰",
					"cn": "对凡人最重的刑罚",
					"ru": "Самая страшная кара для смертного"
				},
				"img": "0189.png",
				"created-at": "2023-08-13"
			},
			{
				"title":{
					"en": "Wanna Come In for Some Ramen?",
					"kr": "우리 집에서 라면 먹고 갈래?",
					"jp": "うちでラーメン食べてく？",
					"cn": "要不要去我家吃碗泡面？",
					"ru": "Зайдёшь ко мне на рамён?"
				},
				"img": "0190.png",
				"created-at": "2023-08-13"
			},
			{
				"title":{
					"en": "Am I a Robot?",
					"kr": "나는 로봇인가?",
					"jp": "私はロボットなのか？",
					"cn": "我是机器人吗？",
					"ru": "Я робот?"
				},
				"img": "0191.png",
				"created-at": "2023-08-13"
			},
			{
				"title":{
					"en": "Don't Study Machine Learning to Get Better at Your Job",
					"kr": "업무 향상을 위해 머신러닝 공부하지 마세요",
					"jp": "業務改善のために機械学習を勉強するな",
					"cn": "别为了提升工作效率去学机器学习",
					"ru": "Не учите машинное обучение ради работы"
				},
				"img": "0192.png",
				"created-at": "2023-08-13"
			},
			{
				"title":{
					"en": "AI Tamer",
					"kr": "인공지능 조련사",
					"jp": "AI調教師",
					"cn": "AI驯兽师",
					"ru": "Дрессировщик ИИ"
				},
				"img": "0193.png",
				"created-at": "2023-08-13"
			},
			{
				"title":{
					"en": "A Twist on a Past Exam Question",
					"kr": "기출 문제 변형",
					"jp": "過去問のアレンジ",
					"cn": "真题变形",
					"ru": "Вариация на тему старой задачи"
				},
				"img": "0194.png",
				"created-at": "2023-08-28"
			},
			{
				"title":{
					"en": "Earning More Isn't Always Good",
					"kr": "돈 많이 벌면 좋지 않아",
					"jp": "お金をたくさん稼ぐのも良くない",
					"cn": "赚得多也不好",
					"ru": "Много зарабатывать — не всегда хорошо"
				},
				"img": "0195.png",
				"created-at": "2023-08-28"
			},
			{
				"title":{
					"en": "A Fun Story",
					"kr": "재미있는 이야기",
					"jp": "面白い話",
					"cn": "有趣的故事",
					"ru": "Забавная история"
				},
				"img": "0196.png",
				"created-at": "2023-08-28"
			},
			{
				"title":{
					"en": "PlayStation Scam",
					"kr": "플레이스테이션 스캠",
					"jp": "プレステ詐欺",
					"cn": "PlayStation骗局",
					"ru": "Развод с PlayStation"
				},
				"img": "0197.png",
				"created-at": "2023-08-28"
			},
			{
				"title":{
					"en": "body.open(2.5)",
					"kr": "body.open(2.5)",
					"jp": "body.open(2.5)",
					"cn": "body.open(2.5)",
					"ru": "body.open(2.5)"
				},
				"img": "0198.png",
				"created-at": "2023-09-04"
			},
			{
				"title":{
					"en": "The Earliest Record of Humans Using Fire...",
					"kr": "인간이 불을 사용한 기록은...",
					"jp": "人類が火を使った記録は…",
					"cn": "人类使用火的记录……",
					"ru": "Первое упоминание об использовании огня человеком..."
				},
				"img": "0199.png",
				"created-at": "2023-09-25"
			},
			{
				"title":{
					"en": "Fan Art",
					"kr": "팬아트",
					"jp": "ファンアート",
					"cn": "同人图",
					"ru": "Фан-арт"
				},
				"img": "0200.png",
				"created-at": "2023-10-09"
			},
			{
				"title":{
					"en": "If You Can't Avoid It, Enjoy It",
					"kr": "피하지 못하면 즐겨라",
					"jp": "避けられないなら楽しめ",
					"cn": "既然躲不掉，那就享受吧",
					"ru": "Не можешь избежать — наслаждайся"
				},
				"img": "0201.png",
				"created-at": "2023-10-09"
			},
			{
				"title":{
					"en": "Fake News",
					"kr": "가짜뉴스",
					"jp": "フェイクニュース",
					"cn": "假新闻",
					"ru": "Фейковые новости"
				},
				"img": "0202.png",
				"created-at": "2023-12-10"
			},
			{
				"title":{
					"en": "Pork Doesn't Come in Medium",
					"kr": "돼지고기에는 Medium이 없다",
					"jp": "豚肉にミディアムはない",
					"cn": "猪肉没有五分熟",
					"ru": "У свинины не бывает прожарки medium"
				},
				"img": "0203.png",
				"created-at": "2023-12-10"
			},
			{
				"title":{
					"en": "Misfortune +99",
					"kr": "불행+99",
					"jp": "不幸+99",
					"cn": "不幸+99",
					"ru": "Невезение +99"
				},
				"img": "0204.png",
				"created-at": "2023-12-10"
			},
			{
				"title":{
					"en": "Exit 8",
					"kr": "Exit 8",
					"jp": "8番出口",
					"cn": "8号出口",
					"ru": "Exit 8"
				},
				"img": "0205.png",
				"created-at": "2023-12-10"
			},
			{
				"title":{
					"en": "Dragon Tail Meat",
					"kr": "용 꼬리 고기",
					"jp": "ドラゴンのしっぽ肉",
					"cn": "龙尾肉",
					"ru": "Мясо драконьего хвоста"
				},
				"img": "0206.png",
				"created-at": "2023-12-10"
			},
			{
				"title":{
					"en": "The Unsolved Problem",
					"kr": "난제",
					"jp": "難題",
					"cn": "难题",
					"ru": "Нерешённая задача"
				},
				"img": "0207.png",
				"created-at": "2023-12-29"
			},
			{
				"title":{
					"en": "Framework",
					"kr": "프레임 워크",
					"jp": "フレームワーク",
					"cn": "框架",
					"ru": "Фреймворк"
				},
				"img": "0208.png",
				"created-at": "2023-12-29"
			},
			{
				"title":{
					"en": "Look Forward to It",
					"kr": "기대하십쇼",
					"jp": "楽しみにしててくださいね",
					"cn": "敬请期待",
					"ru": "Ну, ждите"
				},
				"img": "0209.png",
				"created-at": "2023-12-29"
			},
			{
				"title":{
					"en": "If It Weren't for You...",
					"kr": "당신만 아니었다면...",
					"jp": "あなたさえいなければ…",
					"cn": "要不是你……",
					"ru": "Если бы не ты..."
				},
				"img": "0210.png",
				"created-at": "2023-12-29"
			},
			{
				"title":{
					"en": "Coupon Queue",
					"kr": "Coupon Queue",
					"jp": "Coupon Queue",
					"cn": "Coupon Queue",
					"ru": "Coupon Queue"
				},
				"img": "0211.png",
				"created-at": "2023-12-31"
			},
			{
				"title":{
					"en": "All I Have Is 2D",
					"kr": "저에게는 2D밖에 없습니다",
					"jp": "私には2Dしかありません",
					"cn": "我只有二次元",
					"ru": "У меня есть только 2D"
				},
				"img": "0212.png",
				"created-at": "2023-12-31"
			},
			{
				"title":{
					"en": "Fair Game to Steal",
					"kr": "뺏어먹어도 합법",
					"jp": "奪って食べても合法",
					"cn": "抢来吃也合法",
					"ru": "Отобрать и съесть — законно"
				},
				"img": "0213.png",
				"created-at": "2024-01-07"
			},
			{
				"title":{
					"en": "Are You Sure It's the Compile That Blew Up?",
					"kr": "터진게 컴파일인 것이 확실한가요?",
					"jp": "爆発したのは本当にコンパイルですか？",
					"cn": "你确定炸的是编译？",
					"ru": "Ты уверен, что взорвалась именно компиляция?"
				},
				"img": "0214.png",
				"created-at": "2024-01-07"
			},
			{
				"title":{
					"en": "Extreme Life",
					"kr": "Extreme Life",
					"jp": "Extreme Life",
					"cn": "Extreme Life",
					"ru": "Extreme Life"
				},
				"img": "0215.png",
				"created-at": "2024-01-07"
			},
			{
				"title":{
					"en": "Free Fan Art",
					"kr": "무료 팬아트",
					"jp": "無料ファンアート",
					"cn": "免费同人图",
					"ru": "Бесплатный фан-арт"
				},
				"img": "0216.png",
				"created-at": "2024-01-29"
			},
			{
				"title":{
					"en": "The Victim Is to Blame Too",
					"kr": "피해자도 책임이 있다",
					"jp": "被害者にも責任がある",
					"cn": "受害者也有责任",
					"ru": "Жертва тоже виновата"
				},
				"img": "0217.png",
				"created-at": "2024-01-29"
			},
			{
				"title":{
					"en": "Befriend a Station Worker Before the Holidays",
					"kr": "명절을 대비하여 역무원 친구를 사귀어라",
					"jp": "連休に備えて駅員の友達を作れ",
					"cn": "为了过节，去交个铁路员工朋友吧",
					"ru": "Перед праздниками заведите друга-железнодорожника"
				},
				"img": "0218.png",
				"created-at": "2024-02-10"
			},
			{
				"title":{
					"en": "The Root of It All",
					"kr": "그 모든 일의 원흉",
					"jp": "すべての元凶",
					"cn": "一切的罪魁祸首",
					"ru": "Корень всех бед"
				},
				"img": "0219.png",
				"created-at": "2024-02-10"
			},
			{
				"title":{
					"en": "Compilation Failed",
					"kr": "컴파일 실패",
					"jp": "コンパイル失敗",
					"cn": "编译失败",
					"ru": "Ошибка компиляции"
				},
				"img": "0220.png",
				"created-at": "2024-02-20"
			},
			{
				"title":{
					"en": "Gained 20 kg in One Year",
					"kr": "1년 만에 체중 20Kg 증가",
					"jp": "1年で体重20kg増加",
					"cn": "一年胖了20公斤",
					"ru": "+20 кг за год"
				},
				"img": "0221.png",
				"created-at": "2024-02-20"
			},
			{
				"title":{
					"en": "Cold Dragon",
					"kr": "Cold Dragon",
					"jp": "Cold Dragon",
					"cn": "Cold Dragon",
					"ru": "Cold Dragon"
				},
				"img": "0222.png",
				"created-at": "2024-03-18"
			},
			{
				"title":{
					"en": "Apple Vision Pro",
					"kr": "Apple Vision Pro",
					"jp": "Apple Vision Pro",
					"cn": "Apple Vision Pro",
					"ru": "Apple Vision Pro"
				},
				"img": "0223.png",
				"created-at": "2024-03-18"
			},
			{
				"title":{
					"en": "Twice the Usual Price",
					"kr": "평소의 2배 가격",
					"jp": "いつもの2倍の値段",
					"cn": "平时的两倍价格",
					"ru": "Вдвое дороже обычного"
				},
				"img": "0224.png",
				"created-at": "2024-03-18"
			},
			{
				"title":{
					"en": "Species Downgrade",
					"kr": "종족 다운그레이드",
					"jp": "種族ダウングレード",
					"cn": "种族降级",
					"ru": "Даунгрейд расы"
				},
				"img": "0225.png",
				"created-at": "2024-03-18"
			},
			{
				"title":{
					"en": "Parallel World",
					"kr": "평행 세계",
					"jp": "平行世界",
					"cn": "平行世界",
					"ru": "Параллельный мир"
				},
				"img": "0226.png",
				"created-at": "2024-04-21"
			},
			{
				"title":{
					"en": "The Virtue of an AI Tamer",
					"kr": "인공지능 조련사의 미덕",
					"jp": "AI調教師の美徳",
					"cn": "AI驯兽师的美德",
					"ru": "Добродетель дрессировщика ИИ"
				},
				"img": "0227.png",
				"created-at": "2024-04-21"
			},
			{
				"title":{
					"en": "Sneaky Snapshot",
					"kr": "도촬",
					"jp": "盗撮",
					"cn": "偷拍",
					"ru": "Тайная съёмка"
				},
				"img": "0228.png",
				"created-at": "2024-04-27"
			},
			{
				"title":{
					"en": "Cloning the Research Environment",
					"kr": "연구환경 복제",
					"jp": "研究環境の複製",
					"cn": "复制研究环境",
					"ru": "Клонирование исследовательской среды"
				},
				"img": "0229.png",
				"created-at": "2024-04-27"
			},
			{
				"title":{
					"en": "Inheritance",
					"kr": "상속",
					"jp": "継承",
					"cn": "继承",
					"ru": "Наследование"
				},
				"img": "0230.png",
				"created-at": "2024-05-11"
			},
			{
				"title":{
					"en": "He Must Not Rest",
					"kr": "그가 쉬어서는 안돼",
					"jp": "彼を休ませてはならない",
					"cn": "不能让他休息",
					"ru": "Ему нельзя отдыхать"
				},
				"img": "0231.png",
				"created-at": "2024-05-11"
			},
			{
				"title":{
					"en": "Breakthrough Compression Technology",
					"kr": "획기적인 압축 기술",
					"jp": "画期的な圧縮技術",
					"cn": "革命性的压缩技术",
					"ru": "Прорывная технология сжатия"
				},
				"img": "0232.png",
				"created-at": "2024-06-02"
			},
			{
				"title":{
					"en": "Restraining Order",
					"kr": "접근 금지",
					"jp": "接近禁止",
					"cn": "禁止接近",
					"ru": "Запрет на приближение"
				},
				"img": "0233.png",
				"created-at": "2024-06-02"
			},
			{
				"title":{
					"en": "Twisted Fandom",
					"kr": "뒤틀린 팬심",
					"jp": "歪んだファン心理",
					"cn": "扭曲的粉丝心",
					"ru": "Искажённая любовь фаната"
				},
				"img": "0234.png",
				"created-at": "2024-06-02"
			},
			{
				"title":{
					"en": "Mabinogi Player",
					"kr": "마비노기 유저",
					"jp": "マビノギユーザー",
					"cn": "洛奇玩家",
					"ru": "Игрок Mabinogi"
				},
				"img": "0235.png",
				"created-at": "2024-06-09"
			},
			{
				"title":{
					"en": "The One Who Started It",
					"kr": "원인 제공자",
					"jp": "原因を作った人",
					"cn": "始作俑者",
					"ru": "Тот, кто всё начал"
				},
				"img": "0236.png",
				"created-at": "2024-06-09"
			},
			{
				"title":{
					"en": "Weather Coin",
					"kr": "날씨 코인",
					"jp": "天気コイン",
					"cn": "天气币",
					"ru": "Погодный койн"
				},
				"img": "0237.png",
				"created-at": "2024-06-30"
			},
			{
				"title":{
					"en": "Development Solves Everything",
					"kr": "개발 만능주의",
					"jp": "開発万能主義",
					"cn": "开发万能论",
					"ru": "Вера во всемогущество разработки"
				},
				"img": "0238.png",
				"created-at": "2024-06-30"
			},
			{
				"title":{
					"en": "How to Summon a Professor",
					"kr": "교수님 소환 방법",
					"jp": "教授の召喚方法",
					"cn": "召唤教授的方法",
					"ru": "Как призвать профессора"
				},
				"img": "0239.png",
				"created-at": "2024-07-06"
			},
			{
				"title":{
					"en": "Autoplay",
					"kr": "연속 재생",
					"jp": "連続再生",
					"cn": "连续播放",
					"ru": "Автовоспроизведение"
				},
				"img": "0240.png",
				"created-at": "2024-07-06"
			},
			{
				"title":{
					"en": "Thanks for the Loot",
					"kr": "잘 털어갑니다",
					"jp": "ありがたく頂いていきます",
					"cn": "那我就不客气地搜刮走了",
					"ru": "Спасибо за добычу"
				},
				"img": "0241.png",
				"created-at": "2024-07-07"
			},
			{
				"title":{
					"en": "Daily Life, Preserved Forever",
					"kr": "일상 박제",
					"jp": "日常、永久保存",
					"cn": "日常被永久挂出",
					"ru": "Будни, увековеченные навсегда"
				},
				"img": "0242.png",
				"created-at": "2024-07-07"
			},
			{
				"title":{
					"en": "Zeno's Paradox",
					"kr": "제논의 역설",
					"jp": "ゼノンのパラドックス",
					"cn": "芝诺悖论",
					"ru": "Парадокс Зенона"
				},
				"img": "0243.png",
				"created-at": "2024-07-29"
			},
			{
				"title":{
					"en": "Can You Sleep?",
					"kr": "잘 수 있어요?",
					"jp": "眠れますか？",
					"cn": "你睡得着吗？",
					"ru": "Сможешь уснуть?"
				},
				"img": "0244.png",
				"created-at": "2024-07-29"
			},
			{
				"title":{
					"en": "Apology Not Included",
					"kr": "사과 미포함",
					"jp": "謝罪は含まれません",
					"cn": "不含道歉",
					"ru": "Извинения не включены"
				},
				"img": "0245.png",
				"created-at": "2024-07-29"
			},
			{
				"title":{
					"en": "INFJ",
					"kr": "INFJ",
					"jp": "INFJ",
					"cn": "INFJ",
					"ru": "INFJ"
				},
				"img": "0246.png",
				"created-at": "2024-08-18"
			},
			{
				"title":{
					"en": "Other (Guitar)",
					"kr": "기타",
					"jp": "その他（ギター）",
					"cn": "其他（吉他）",
					"ru": "Прочее (гитара)"
				},
				"img": "0247.png",
				"created-at": "2024-08-18"
			},
			{
				"title":{
					"en": "Recursive Function",
					"kr": "재귀 함수",
					"jp": "再帰関数",
					"cn": "递归函数",
					"ru": "Рекурсивная функция"
				},
				"background-color": "rgb(49, 51, 56)",
				"img": "0248.png",
				"created-at": "2024-10-27"
			},
			{
				"title":{
					"en": "Kidnap-able",
					"kr": "납치able",
					"jp": "拉致able",
					"cn": "绑架able",
					"ru": "Похищ-able"
				},
				"background-color": "rgb(49, 51, 56)",
				"img": "0249.png",
				"created-at": "2024-10-27"
			},
			{
				"title":{
					"en": "The Topic Black Hole",
					"kr": "주제 블랙홀",
					"jp": "話題のブラックホール",
					"cn": "话题黑洞",
					"ru": "Чёрная дыра тем"
				},
				"background-color": "rgb(49, 51, 56)",
				"img": "0250.png",
				"created-at": "2024-11-02"
			},
			{
				"title":{
					"en": "Regression",
					"kr": "회귀",
					"jp": "回帰",
					"cn": "重生",
					"ru": "Возвращение в прошлое"
				},
				"background-color": "rgb(49, 51, 56)",
				"img": "0251.png",
				"created-at": "2024-11-02"
			},
			{
				"title":{
					"en": "Relatively Happy",
					"kr": "상대적 해피",
					"jp": "相対的ハッピー",
					"cn": "相对幸福",
					"ru": "Относительное счастье"
				},
				"background-color": "rgb(49, 51, 56)",
				"img": "0252.png",
				"created-at": "2024-11-02"
			},
			{
				"title":{
					"en": "Patient Zero",
					"kr": "제 1 병자",
					"jp": "第1号患者",
					"cn": "零号病人",
					"ru": "Нулевой пациент"
				},
				"background-color": "rgb(16, 16, 17)",
				"img": "0253.png",
				"created-at": "2025-04-27"
			},
			{
				"title":{
					"en": "Chill Guy",
					"kr": "Chill Guy",
					"jp": "Chill Guy",
					"cn": "Chill Guy",
					"ru": "Chill Guy"
				},
				"background-color": "rgb(16, 16, 17)",
				"img": "0254.png",
				"created-at": "2025-04-27"
			},
			{
				"title":{
					"en": "QA",
					"kr": "QA",
					"jp": "QA",
					"cn": "QA",
					"ru": "QA"
				},
				"background-color": "rgb(16, 16, 17)",
				"img": "0255.png",
				"created-at": "2025-04-27"
			}
		]
	},
	{
		"title":{
			"en":"Gameplay",
			"kr":"게임플레이",
			"jp":"ゲームプレイ",
			"cn":"游戏实况",
			"ru":"Геймплей"
		},
		"translating":{
			"en":"Translated",
			"kr":"번역 완료",
			"jp":"翻訳完了",
			"cn":"翻译完成",
			"ru":"Перевод завершён"
		},
		"uid":"gameplay",
		"pages": [
			{
				"title":{
					"en": "[EVE Online] Scam",
					"kr": "[EVE Online] 스캠",
					"jp": "[EVE Online] スキャム",
					"cn": "[EVE Online] 诈骗",
					"ru": "[EVE Online] Скам"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "EVE_Online_001.png",
				"created-at": "2022-03-15"
			},
			{
				"title":{
					"en": "[Monster Hunter Rise] Bought With My Own Money",
					"kr": "[몬스터 헌터 라이즈] 내돈내산",
					"jp": "[モンスターハンターライズ] 自腹で購入",
					"cn": "[怪物猎人：崛起] 自掏腰包",
					"ru": "[Монстер Хантер Райз] Куплено на свои"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "MONSTER_HUNTER_RISE_001.png",
				"created-at": "2022-10-22"
			},
			{
				"title":{
					"en": "[Monster Hunter Rise] Gunlance",
					"kr": "[몬스터 헌터 라이즈] 건 랜스",
					"jp": "[モンスターハンターライズ] ガンランス",
					"cn": "[怪物猎人：崛起] 铳枪",
					"ru": "[Монстер Хантер Райз] Копьепушка"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "MONSTER_HUNTER_RISE_002.png",
				"created-at": "2022-10-22"
			},
			{
				"title":{
					"en": "[Monster Hunter Rise] Teabagging",
					"kr": "[몬스터 헌터 라이즈] 티배깅",
					"jp": "[モンスターハンターライズ] 屈伸煽り",
					"cn": "[怪物猎人：崛起] 蹲起嘲讽",
					"ru": "[Монстер Хантер Райз] Тибэггинг"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "MONSTER_HUNTER_RISE_003.png",
				"created-at": "2022-10-22"
			},
			{
				"title":{
					"en": "[Monster Hunter Rise] Hoonter",
					"kr": "[몬스터 헌터 라이즈] 훈타",
					"jp": "[モンスターハンターライズ] ふんたー",
					"cn": "[怪物猎人：崛起] 猛汉",
					"ru": "[Монстер Хантер Райз] Охотнег"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "MONSTER_HUNTER_RISE_004.png",
				"created-at": "2022-10-22"
			},
			{
				"title":{
					"en": "[Monster Hunter Rise] Keep this on the down-low",
					"kr": "[몬스터 헌터 라이즈] 쉬쉬 합시다",
					"jp": "[モンスターハンターライズ] 内密にしましょう",
					"cn": "[怪物猎人：崛起] 这事咱别声张",
					"ru": "[Монстер Хантер Райз] Тсс, никому ни слова"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "MONSTER_HUNTER_RISE_005.png",
				"created-at": "2022-10-30"
			},
			{
				"title":{
					"en": "[Monster Hunter Rise] Can't pass up this opportunity",
					"kr": "[몬스터 헌터 라이즈] 기회(은)는 놓칠 수 없음",
					"jp": "[モンスターハンターライズ] チャンスは逃せない",
					"cn": "[怪物猎人：崛起] 这波机会不能错过",
					"ru": "[Монстер Хантер Райз] Такой шанс упускать нельзя"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "MONSTER_HUNTER_RISE_006.png",
				"created-at": "2022-10-30"
			},
			{
				"title":{
					"en": "[Monster Hunter Rise] Let's b1ow up together",
					"kr": "[몬스터 헌터 라이즈] 함께 폭4하자",
					"jp": "[モンスターハンターライズ] 一緒に爆散しよう",
					"cn": "[怪物猎人：崛起] 一起原地爆炸吧",
					"ru": "[Монстер Хантер Райз] Взорвёмся вместе"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "MONSTER_HUNTER_RISE_007.png",
				"created-at": "2022-10-30"
			},
			{
				"title":{
					"en": "[Monster Hunter Rise] Group chat created",
					"kr": "[몬스터 헌터 라이즈] 단체 톡방 개설",
					"jp": "[モンスターハンターライズ] グループチャット開設",
					"cn": "[怪物猎人：崛起] 新建群聊",
					"ru": "[Монстер Хантер Райз] Создан групповой чат"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "MONSTER_HUNTER_RISE_008.png",
				"created-at": "2022-11-07"
			},
			{
				"title":{
					"en": "[Monster Hunter Rise] Uncompromising on Ingredients",
					"kr": "[몬스터 헌터 라이즈] 원재료 뚝심",
					"jp": "[モンスターハンターライズ] 素材へのこだわり",
					"cn": "[怪物猎人：崛起] 对原料的执着",
					"ru": "[Монстер Хантер Райз] Никаких компромиссов с ингредиентами"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "MONSTER_HUNTER_RISE_009.png",
				"created-at": "2022-11-07"
			},
			{
				"title":{
					"en": "[Monster Hunter Rise] Precognition",
					"kr": "[몬스터 헌터 라이즈] 예지",
					"jp": "[モンスターハンターライズ] 予知",
					"cn": "[怪物猎人：崛起] 预知",
					"ru": "[Монстер Хантер Райз] Предвидение"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "MONSTER_HUNTER_RISE_010.png",
				"created-at": "2022-11-28"
			},
			{
				"title":{
					"en": "[Monster Hunter Rise] The Desire Sensor is real",
					"kr": "[몬스터 헌터 라이즈] 몬헌이 몬헌함",
					"jp": "[モンスターハンターライズ] 物欲センサーが働いてる",
					"cn": "[怪物猎人：崛起] 被读心了",
					"ru": "[Монстер Хантер Райз] Сенсор желаний"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "MONSTER_HUNTER_RISE_011.png",
				"created-at": "2022-11-28"
			},
			{
				"title":{
					"en": "[Monster Hunter Rise] Hey AI! What kind of weapon are the Dual Blades?",
					"kr": "[몬스터 헌터 라이즈] 인공지능! 쌍검은 어떤 무기야?",
					"jp": "[モンスターハンターライズ] AI！双剣ってどんな武器？",
					"cn": "[怪物猎人：崛起] AI！双剑是什么武器？",
					"ru": "[Монстер Хантер Райз] ИИ! Что за оружие парные клинки?"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "MONSTER_HUNTER_RISE_012.png",
				"created-at": "2022-12-10"
			},
			{
				"title":{
					"en": "[Monster Hunter Rise] Hey AI! Who is the Palico?",
					"kr": "[몬스터 헌터 라이즈] 인공지능! 아이루는 누구야?",
					"jp": "[モンスターハンターライズ] AI！アイルーって誰？",
					"cn": "[怪物猎人：崛起] AI！艾露猫是谁？",
					"ru": "[Монстер Хантер Райз] ИИ! Кто такой палико?"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "MONSTER_HUNTER_RISE_013.png",
				"created-at": "2022-12-10"
			},
			{
				"title":{
					"en": "[Monster Hunter Rise] Hey AI! Who is the Palamute?",
					"kr": "[몬스터 헌터 라이즈] 인공지능! 가루크는 누구야?",
					"jp": "[モンスターハンターライズ] AI！ガルクって誰？",
					"cn": "[怪物猎人：崛起] AI！牙猎犬是谁？",
					"ru": "[Монстер Хантер Райз] ИИ! Кто такой паламут?"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "MONSTER_HUNTER_RISE_014.png",
				"created-at": "2022-12-10"
			},
			{
				"title":{
					"en": "[Mabinogi] Do you know you died?",
					"kr": "[마비노기] 두유노우 유다희",
					"jp": "[マビノギ] YOU DIEDって知ってる？",
					"cn": "[洛奇] 你知道YOU DIED吗？",
					"ru": "[Мабиноги] А ты знаешь «Вы погибли»?"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "MABINOGI_001.png",
				"created-at": "2023-07-28"
			},
			{
				"title":{
					"en": "[Mabinogi] Madness",
					"kr": "[마비노기] 광기",
					"jp": "[マビノギ] 狂気",
					"cn": "[洛奇] 疯狂",
					"ru": "[Мабиноги] Безумие"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "MABINOGI_002.png",
				"created-at": "2023-07-28"
			},
			{
				"title":{
					"en": "[Mabinogi] Wanna see my cat?",
					"kr": "[마비노기] 고양이 보러 갈래?",
					"jp": "[マビノギ] 猫を見に行かない?",
					"cn": "[洛奇] 要不要去看猫?",
					"ru": "[Мабиноги] Пойдём посмотрим на котиков?"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "MABINOGI_003.png",
				"created-at": "2023-08-28"
			},
			{
				"title":{
					"en": "[Mabinogi] Robot",
					"kr": "[마비노기] 로봇",
					"jp": "[マビノギ] ロボット",
					"cn": "[洛奇] 机器人",
					"ru": "[Мабиноги] Робот"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "MABINOGI_004.png",
				"created-at": "2023-09-17"
			},
			{
				"title":{
					"en": "[Mabinogi] It's not poisoned",
					"kr": "[마비노기] 독이 들어있지 않습니다",
					"jp": "[マビノギ] 毒は入っていません",
					"cn": "[洛奇] 这里面没有毒",
					"ru": "[Мабиноги] Здесь нет яда"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "MABINOGI_005.png",
				"created-at": "2023-09-26"
			},
			{
				"title":{
					"en": "[Mabinogi] Slam",
					"kr": "[마비노기] 패대기",
					"jp": "[マビノギ] 叩きつけ",
					"cn": "[洛奇] 重摔",
					"ru": "[Мабиноги] Бросок о землю"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "MABINOGI_006.png",
				"created-at": "2023-09-26"
			},
			{
				"title":{
					"en": "[Mabinogi] Charity",
					"kr": "[마비노기] 자선사업",
					"jp": "[マビノギ] 慈善事業",
					"cn": "[洛奇] 慈善事业",
					"ru": "[Мабиноги] Благотворительность"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "MABINOGI_007.png",
				"created-at": "2023-09-26"
			},
			{
				"title":{
					"en": "[Mabinogi] Death sentence",
					"kr": "[마비노기] 사형선고",
					"jp": "[マビノギ] 死刑宣告",
					"cn": "[洛奇] 死刑宣判",
					"ru": "[Мабиноги] Смертный приговор"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "MABINOGI_008.png",
				"created-at": "2023-10-08"
			},
			{
				"title":{
					"en": "[Mabinogi] Magic bean",
					"kr": "[마비노기] 마법 콩",
					"jp": "[マビノギ] 魔法の豆",
					"cn": "[洛奇] 魔法豆",
					"ru": "[Мабиноги] Волшебный боб"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "MABINOGI_009.png",
				"created-at": "2023-10-08"
			},
			{
				"title":{
					"en": "[Mabinogi] The mad chef",
					"kr": "[마비노기] 광기의 주방장",
					"jp": "[マビノギ] 狂気の料理長",
					"cn": "[洛奇] 疯狂的主厨",
					"ru": "[Мабиноги] Безумный шеф-повар"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "MABINOGI_010.png",
				"created-at": "2023-10-15"
			},
			{
				"title":{
					"en": "[Mabinogi] Rookie spirit",
					"kr": "[마비노기] 초보자 근성",
					"jp": "[マビノギ] 初心者の根性",
					"cn": "[洛奇] 新手的拼劲",
					"ru": "[Мабиноги] Упорство новичка"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "MABINOGI_011.png",
				"created-at": "2023-10-15"
			},
			{
				"title":{
					"en": "[HELLDIVERS 2] Which",
					"kr": "[헬다이버즈 2] Which",
					"jp": "[HELLDIVERS 2] Which",
					"cn": "[绝地潜兵2] Which",
					"ru": "[HELLDIVERS 2] Which"
				},
				"background-color": "rgb(39, 39, 39)",
				"img": "HELLDIVERS_2_001.png",
				"created-at": "2024-10-06"
			}
		]
	},
	{
		"title":{
			"en":"Daily Life",
			"kr":"일상",
			"jp":"日常",
			"cn":"日常",
			"ru":"Повседневность"
		},
		"translating":{
			"en":"Translated",
			"kr":"번역 완료",
			"jp":"翻訳完了",
			"cn":"翻译完成",
			"ru":"Перевод завершён"
		},
		"uid":"daily",
		"pages": [
			{
				"title":{
					"en": "Déjà Vu",
					"kr": "데자뷰",
					"jp": "デジャヴ",
					"cn": "既视感",
					"ru": "Дежавю"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 001-01.png",
				"created-at": "2021-07-04"
			},
			{
				"title":{
					"en": "Company Life (1)",
					"kr": "회사 생활 (1)",
					"jp": "会社生活（1）",
					"cn": "公司生活（1）",
					"ru": "Жизнь в компании (1)"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 002-01.png",
				"created-at": "2021-07-17"
			},
			{
				"title":{
					"en": "Company Life (2)",
					"kr": "회사 생활 (2)",
					"jp": "会社生活（2）",
					"cn": "公司生活（2）",
					"ru": "Жизнь в компании (2)"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 002-02.png",
				"created-at": "2021-07-17"
			},
			{
				"title":{
					"en": "Things That Happened at BoB (1)",
					"kr": "BoB 하면서 겪은 일 (1)",
					"jp": "BoBで経験したこと（1）",
					"cn": "BoB期间的经历（1）",
					"ru": "Что было на BoB (1)"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 003-01.png",
				"created-at": "2021-07-25"
			},
			{
				"title":{
					"en": "Things That Happened at BoB (2)",
					"kr": "BoB 하면서 겪은 일 (2)",
					"jp": "BoBで経験したこと（2）",
					"cn": "BoB期间的经历（2）",
					"ru": "Что было на BoB (2)"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 003-02.png",
				"created-at": "2021-07-25"
			},
			{
				"title":{
					"en": "Daily Comic (1)",
					"kr": "일상 만화 (1)",
					"jp": "日常漫画（1）",
					"cn": "日常漫画（1）",
					"ru": "Повседневный комикс (1)"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 004-01.png",
				"created-at": "2021-07-25"
			},
			{
				"title":{
					"en": "Daily Comic (2)",
					"kr": "일상 만화 (2)",
					"jp": "日常漫画（2）",
					"cn": "日常漫画（2）",
					"ru": "Повседневный комикс (2)"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 004-02.png",
				"created-at": "2021-07-25"
			},
			{
				"title":{
					"en": "Company Downsides",
					"kr": "회사 단점",
					"jp": "会社の短所",
					"cn": "公司的缺点",
					"ru": "Минусы компании"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 006-01.png",
				"created-at": "2021-08-07"
			},
			{
				"title":{
					"en": "Becoming a Full-Timer",
					"kr": "정직원 전환",
					"jp": "正社員登用",
					"cn": "转正",
					"ru": "Переход в штат"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 006-02.png",
				"created-at": "2021-08-07"
			},
			{
				"title":{
					"en": "Dandelion Seed · Eel Extract",
					"kr": "민들레 홑씨 · 장어즙",
					"jp": "タンポポの綿毛 · うなぎエキス",
					"cn": "蒲公英种子 · 鳗鱼浓缩液",
					"ru": "Пушинка одуванчика · Экстракт угря"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 007-01.png",
				"created-at": "2021-08-15"
			},
			{
				"title":{
					"en": "IT Team Lab · OT Team Lab",
					"kr": "IT팀 연구실 · OT팀 연구실",
					"jp": "ITチーム研究室 · OTチーム研究室",
					"cn": "IT组研究室 · OT组研究室",
					"ru": "Лаборатория IT · Лаборатория OT"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 007-02.png",
				"created-at": "2021-08-15"
			},
			{
				"title":{
					"en": "My Cool Mentor · Pasty Skin",
					"kr": "쿨 하신 멘토님 · 허여멀건 피부",
					"jp": "クールなメンター · 青白い肌",
					"cn": "爽快的导师 · 惨白的皮肤",
					"ru": "Крутой ментор · Бледная кожа"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 008-01.png",
				"created-at": "2021-08-22"
			},
			{
				"title":{
					"en": "Favorite Celebrity · Stomachache",
					"kr": "좋아하는 연예인 · 배탈",
					"jp": "好きな芸能人 · 腹痛",
					"cn": "喜欢的明星 · 闹肚子",
					"ru": "Любимая знаменитость · Расстройство желудка"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 008-02.png",
				"created-at": "2021-08-22"
			},
			{
				"title":{
					"en": "\"That\" Coin · Miz Restocked",
					"kr": "그 코인 · 미쯔 입고",
					"jp": "例のコイン · ミッツ入荷",
					"cn": "“那个”币 · Miz到货",
					"ru": "«Та самая» монета · Завезли Miz"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 009-01.png",
				"created-at": "2021-08-29"
			},
			{
				"title":{
					"en": "Dunning-Kruger Effect · Too Dev-Minded",
					"kr": "더닝크루거 효과 · 너무 개발적",
					"jp": "ダニング＝クルーガー効果 · 開発脳すぎる",
					"cn": "达克效应 · 太程序员思维",
					"ru": "Эффект Даннинга — Крюгера · Слишком программист"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 009-02.png",
				"created-at": "2021-08-29"
			},
			{
				"title":{
					"en": "Mosquito in the Tent · Too Technical",
					"kr": "텐트 속 모기 · 너무 기술적",
					"jp": "テントの中の蚊 · 技術的すぎる",
					"cn": "帐篷里的蚊子 · 太技术化",
					"ru": "Комар в палатке · Слишком технично"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 010-01.png",
				"created-at": "2021-09-05"
			},
			{
				"title":{
					"en": "PL · Rather Than an API...",
					"kr": "PL · API 보다는...",
					"jp": "PL · APIよりは…",
					"cn": "PL · 比起API……",
					"ru": "PL · Лучше бы не API..."
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 010-02.png",
				"created-at": "2021-09-05"
			},
			{
				"title":{
					"en": "Ideal Type · Stocks",
					"kr": "이상형 · 주식",
					"jp": "理想のタイプ · 株",
					"cn": "理想型 · 股票",
					"ru": "Идеал · Акции"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 010-03.png",
				"created-at": "2021-09-05"
			},
			{
				"title":{
					"en": "Styling · Small Hobby",
					"kr": "코디 · 소소한 취미",
					"jp": "コーディネート · ささやかな趣味",
					"cn": "穿搭 · 小小的爱好",
					"ru": "Стиль · Маленькое хобби"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 011-01.png",
				"created-at": "2021-09-12"
			},
			{
				"title":{
					"en": "Coding · Small Bad Hobby",
					"kr": "코딩 · 소소한 악취미",
					"jp": "コーディング · ささやかな悪趣味",
					"cn": "写代码 · 小小的恶趣味",
					"ru": "Кодинг · Маленькое злое хобби"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 011-02.png",
				"created-at": "2021-09-12"
			},
			{
				"title":{
					"en": "PL · Art Style",
					"kr": "PL · 그림체",
					"jp": "PL · 絵柄",
					"cn": "PL · 画风",
					"ru": "PL · Стиль рисовки"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 011-03.png",
				"created-at": "2021-09-12"
			},
			{
				"title":{
					"en": "Recycling Glass Bottles · Bound by Rules",
					"kr": "유리병 재활용 · 룰에 얽매인",
					"jp": "ガラス瓶のリサイクル · ルールに縛られた",
					"cn": "玻璃瓶回收 · 被规则束缚",
					"ru": "Переработка стекла · В плену правил"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 012-01.png",
				"created-at": "2021-09-20"
			},
			{
				"title":{
					"en": "Annual Leave · Chuseok",
					"kr": "연차 · 추석",
					"jp": "有給休暇 · 秋夕",
					"cn": "年假 · 中秋",
					"ru": "Отпуск · Чхусок"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 012-02.png",
				"created-at": "2021-09-20"
			},
			{
				"title":{
					"en": "Info Processing Exam · Info Security Exam",
					"kr": "정보처리기사 필기 · 정보보안기사 필기",
					"jp": "情報処理技士 筆記 · 情報セキュリティ技士 筆記",
					"cn": "信息处理技师 笔试 · 信息安全技师 笔试",
					"ru": "Экзамен по ИТ · Экзамен по ИБ"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 013-01.png",
				"created-at": "2021-09-26"
			},
			{
				"title":{
					"en": "Re: Starting From Zero · Vir-tual YouTuber",
					"kr": "Re 제로부터 시작하는 · 버-츄얼 유튜버",
					"jp": "Re:ゼロから始める · バ－チャルYouTuber",
					"cn": "Re：从零开始 · 虚～拟主播",
					"ru": "Re: С нуля · Вир-туальный ютубер"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 013-02.png",
				"created-at": "2021-09-26"
			},
			{
				"title":{
					"en": "Wizards · Exam Results",
					"kr": "마법사 · 시험 결과",
					"jp": "魔法使い · 試験結果",
					"cn": "魔法师 · 考试结果",
					"ru": "Волшебники · Результаты"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 013-03.png",
				"created-at": "2021-09-26"
			},
			{
				"title":{
					"en": "Thinking of Rest · Cup Noodles",
					"kr": "쉴 생각 · 컵라면",
					"jp": "休むつもり · カップ麺",
					"cn": "想休息 · 杯面",
					"ru": "Мечты об отдыхе · Лапша в стакане"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 014-01.png",
				"created-at": "2021-10-04"
			},
			{
				"title":{
					"en": "Execution · Why I Leave You Be",
					"kr": "처형 · 가만히 두는 이유",
					"jp": "処刑 · 放っておく理由",
					"cn": "处刑 · 放着不管的理由",
					"ru": "Казнь · Почему не трогаю"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 014-02.png",
				"created-at": "2021-10-04"
			},
			{
				"title":{
					"en": "Day Off · Hobby",
					"kr": "월차 · 취미",
					"jp": "月次休暇 · 趣味",
					"cn": "月假 · 爱好",
					"ru": "Отгул · Хобби"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 015-01.png",
				"created-at": "2021-10-10"
			},
			{
				"title":{
					"en": "Collab TIP · Wishful Thinking",
					"kr": "협업 TIP · 행복회로",
					"jp": "協業TIP · 幸せ回路",
					"cn": "合作TIP · 幸福回路",
					"ru": "Совет по работе · Розовые мечты"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 015-02.png",
				"created-at": "2021-10-10"
			},
			{
				"title":{
					"en": "12 Rules for Life · final_final_final.java",
					"kr": "12가지 인생의 법칙 · 최종_최종_최종.java",
					"jp": "人生の12の法則 · 最終_最終_最終.java",
					"cn": "人生十二法则 · 最终_最终_最终.java",
					"ru": "12 правил жизни · финал_финал_финал.java"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 016-01.png",
				"created-at": "2021-10-17"
			},
			{
				"title":{
					"en": "Background Game · Weekend Plans?",
					"kr": "백그라운드 게임 · 주말에 뭐하나요?",
					"jp": "バックグラウンドゲーム · 週末は何してる？",
					"cn": "后台游戏 · 周末做什么？",
					"ru": "Фоновая игра · Что на выходных?"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 016-02.png",
				"created-at": "2021-10-17"
			},
			{
				"title":{
					"en": "A 30,000-Won Utility · There Is No Final",
					"kr": "3만원짜리 유틸 · 최종은 없다",
					"jp": "3万ウォンのツール · 最終はない",
					"cn": "3万韩元的工具 · 没有最终版",
					"ru": "Утилита за 30 000 · Финала нет"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 017-01.png",
				"created-at": "2021-10-24"
			},
			{
				"title":{
					"en": "Commute Time · It's Not the Headcount",
					"kr": "출퇴근 시간 · 인원이 문제가 아니야",
					"jp": "通勤時間 · 人数の問題じゃない",
					"cn": "通勤时间 · 不是人手的问题",
					"ru": "Дорога на работу · Дело не в людях"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 017-02.png",
				"created-at": "2021-10-24"
			},
			{
				"title":{
					"en": "A 30,000-Won Utility (The Making)",
					"kr": "3만원짜리 유틸 (제작 과정)",
					"jp": "3万ウォンのツール（制作過程）",
					"cn": "3万韩元的工具（制作过程）",
					"ru": "Утилита за 30 000 (процесс)"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 017-03.png",
				"created-at": "2021-10-24"
			},
			{
				"title":{
					"en": "A Late-Learned Vice · Sweet Potato Coin Listed",
					"kr": "늦게 배운 도둑질 · 고구마 코인 상장",
					"jp": "遅く覚えた道楽 · サツマイモコイン上場",
					"cn": "半路学来的瘾 · 红薯币上市",
					"ru": "Поздняя страсть · Листинг бататкоина"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 018-01.png",
				"created-at": "2021-10-31"
			},
			{
				"title":{
					"en": "Seeing Through · Security Practical",
					"kr": "꿰뚫어보는 · 정보보안기사 실기",
					"jp": "見抜く目 · 情報セキュリティ技士 実技",
					"cn": "看穿 · 信息安全技师 实操",
					"ru": "Видящий насквозь · Практика по ИБ"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 018-02.png",
				"created-at": "2021-10-31"
			},
			{
				"title":{
					"en": "The Trigger · The Chance",
					"kr": "계기 · 기회",
					"jp": "きっかけ · 機会",
					"cn": "契机 · 机会",
					"ru": "Повод · Шанс"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 019-01.png",
				"created-at": "2021-11-07"
			},
			{
				"title":{
					"en": "They Are Always Right · So Is He",
					"kr": "그분은 항상 옳다 · 그분도 항상 옳다",
					"jp": "あの方はいつも正しい · あの方もいつも正しい",
					"cn": "那位总是对的 · 那位也总是对的",
					"ru": "Всегда прав · И он тоже прав"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 019-02.png",
				"created-at": "2021-11-07"
			},
			{
				"title":{
					"en": "Shining from Behind · Horror Game",
					"kr": "뒤에서 빛나는 주인공 · 공포게임",
					"jp": "裏で輝く主役 · ホラーゲーム",
					"cn": "幕后闪耀的主角 · 恐怖游戏",
					"ru": "Герой, сияющий за кадром · Хоррор"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 019-03.png",
				"created-at": "2021-11-07"
			},
			{
				"title":{
					"en": "Search Failed · Bowling Alley",
					"kr": "탐색실패 · 볼링장",
					"jp": "探索失敗 · ボウリング場",
					"cn": "搜索失败 · 保龄球馆",
					"ru": "Поиск не удался · Боулинг"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 020-01.png",
				"created-at": "2021-11-17"
			},
			{
				"title":{
					"en": "The Law of Work · Avocado",
					"kr": "일의 법칙 · 아보카도",
					"jp": "仕事の法則 · アボカド",
					"cn": "工作定律 · 牛油果",
					"ru": "Закон работы · Авокадо"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 020-02.png",
				"created-at": "2021-11-17"
			},
			{
				"title":{
					"en": "Fine Dust · Get the Beating Early",
					"kr": "미세먼지 · 매도 미리 맞아야",
					"jp": "PM2.5 · 叱られるなら早めに",
					"cn": "雾霾 · 早挨打早了事",
					"ru": "Смог · Лучше получить раньше"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 021-01.png",
				"created-at": "2021-11-22"
			},
			{
				"title":{
					"en": "Fingerprint Scan · Ideas",
					"kr": "지문 인식 · 아이디어",
					"jp": "指紋認証 · アイデア",
					"cn": "指纹识别 · 创意",
					"ru": "Отпечаток · Идея"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 021-02.png",
				"created-at": "2021-11-22"
			},
			{
				"title":{
					"en": "Robot Replacement · Mummy Chicken",
					"kr": "로봇 교체 · 미라 치킨",
					"jp": "ロボット交代 · ミイラチキン",
					"cn": "机器人替换 · 木乃伊炸鸡",
					"ru": "Замена робота · Курица-мумия"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 022-01.png",
				"created-at": "2021-11-27"
			},
			{
				"title":{
					"en": "Hard to Talk To · Hard to Speak",
					"kr": "말걸기 힘든 · 말하기 힘든",
					"jp": "話しかけにくい · 話しにくい",
					"cn": "难以搭话 · 难以开口",
					"ru": "Не подступиться · Не выговорить"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 022-02.png",
				"created-at": "2021-11-27"
			},
			{
				"title":{
					"en": "Core Security Is Hiring",
					"kr": "코어시큐리티 채용 공고",
					"jp": "コアセキュリティ採用案内",
					"cn": "Core Security招聘启事",
					"ru": "Core Security ищет сотрудников"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 022-03.png",
				"created-at": "2021-11-27"
			},
			{
				"title":{
					"en": "Company Perks and How to Apply",
					"kr": "회사 자랑과 지원 방법",
					"jp": "会社自慢と応募方法",
					"cn": "公司优点与应聘方法",
					"ru": "Чем гордимся и как откликнуться"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 022-04.png",
				"created-at": "2021-11-27"
			},
			{
				"title":{
					"en": "What Core Security Does: Hello",
					"kr": "코어시큐리티가 하는 일: 인사말",
					"jp": "コアセキュリティの仕事：挨拶",
					"cn": "Core Security的工作：开场白",
					"ru": "Чем занимается Core Security: привет"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 022-05.png",
				"created-at": "2021-11-27"
			},
			{
				"title":{
					"en": "IT Security R&D · OT Security R&D",
					"kr": "IT 보안기술 연구 · OT 보안기술 연구",
					"jp": "ITセキュリティ研究 · OTセキュリティ研究",
					"cn": "IT安全技术研究 · OT安全技术研究",
					"ru": "Исследования ИТ-ИБ · Исследования OT-ИБ"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 022-06.png",
				"created-at": "2021-11-27"
			},
			{
				"title":{
					"en": "Content Creation · Programming",
					"kr": "콘텐츠 제작 · 프로그래밍",
					"jp": "コンテンツ制作 · プログラミング",
					"cn": "内容制作 · 编程",
					"ru": "Создание контента · Программирование"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 022-07.png",
				"created-at": "2021-11-27"
			},
			{
				"title":{
					"en": "Crypto Tracking · Core Security",
					"kr": "가상화폐 추적 · 코어시큐리티",
					"jp": "仮想通貨追跡 · コアセキュリティ",
					"cn": "虚拟货币追踪 · Core Security",
					"ru": "Слежка за криптой · Core Security"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 022-08.png",
				"created-at": "2021-11-27"
			},
			{
				"title":{
					"en": "Business Trip · Causes",
					"kr": "출장 · 원인",
					"jp": "出張 · 原因",
					"cn": "出差 · 原因",
					"ru": "Командировка · Причины"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 023-01.png",
				"created-at": "2021-12-05"
			},
			{
				"title":{
					"en": "PMs Are Tanks · Access Control",
					"kr": "PM은 탱커 · 출입 통제",
					"jp": "PMはタンク · 立入規制",
					"cn": "PM是坦克 · 出入管制",
					"ru": "PM — это танк · Вход закрыт"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 023-02.png",
				"created-at": "2021-12-05"
			},
			{
				"title":{
					"en": "Asst. Manager vs. Manager · Variable Init Failed",
					"kr": "대리와 과장의 차이 · 변수 초기화 실패",
					"jp": "代理と課長の違い · 変数初期化失敗",
					"cn": "代理和科长的区别 · 变量初始化失败",
					"ru": "Менеджер и начальник · Сбой инициализации"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 023-03.png",
				"created-at": "2021-12-05"
			},
			{
				"title":{
					"en": "Robot Replacement · Leftover Panels",
					"kr": "로봇 교체 · 남는 컷",
					"jp": "ロボット交代 · 余ったコマ",
					"cn": "机器人替换 · 剩余的格子",
					"ru": "Замена робота · Лишние кадры"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 023-04.png",
				"created-at": "2021-12-05"
			},
			{
				"title":{
					"en": "Trip, Week 2 · Virtualization Wizard",
					"kr": "출장 2주차 · 가상환경 마법사",
					"jp": "出張2週目 · 仮想環境の魔法使い",
					"cn": "出差第2周 · 虚拟环境魔法师",
					"ru": "Командировка: неделя 2 · Маг виртуализации"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 024-01.png",
				"created-at": "2021-12-12"
			},
			{
				"title":{
					"en": "Once Upon a Time · What I Learned in 2 Weeks",
					"kr": "옛날 옛적 · 출장 2주동안 배운것",
					"jp": "昔々 · 出張2週間で学んだこと",
					"cn": "很久很久以前 · 出差2周学到的",
					"ru": "Давным-давно · Чему научили 2 недели"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 024-02.png",
				"created-at": "2021-12-12"
			},
			{
				"title":{
					"en": "Trip, Week 3 · Golden Brown",
					"kr": "출장 3주차 · 노릇노릇",
					"jp": "出張3週目 · こんがり",
					"cn": "出差第3周 · 金黄焦香",
					"ru": "Командировка: неделя 3 · До корочки"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 025-01.png",
				"created-at": "2021-12-19"
			},
			{
				"title":{
					"en": "BoB Team Projects End · Too Many Movies",
					"kr": "BoB 팀 프로젝트 종료 · 영화를 너무 많이본",
					"jp": "BoBチーム課題終了 · 映画の見すぎ",
					"cn": "BoB团队项目结束 · 电影看太多",
					"ru": "Проекты BoB завершены · Пересмотрел кино"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 025-02.png",
				"created-at": "2021-12-19"
			},
			{
				"title":{
					"en": "Causality · Red Square",
					"kr": "인과성 · 붉은 광장",
					"jp": "因果性 · 赤の広場",
					"cn": "因果性 · 红场",
					"ru": "Причинность · Красная площадь"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 026-01.png",
				"created-at": "2021-12-26"
			},
			{
				"title":{
					"en": "Борщ (Borscht)",
					"kr": "Борщ (보르시)",
					"jp": "Борщ (ボルシチ)",
					"cn": "Борщ (红菜汤)",
					"ru": "Борщ"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 026-02.png",
				"created-at": "2021-12-26"
			},
			{
				"title":{
					"en": "Borscht Recipe",
					"kr": "보르시 레시피",
					"jp": "ボルシチのレシピ",
					"cn": "红菜汤食谱",
					"ru": "Рецепт борща"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 026-03.png",
				"created-at": "2021-12-26"
			},
			{
				"title":{
					"en": "Heart Juice",
					"kr": "심장주스",
					"jp": "心臓ジュース",
					"cn": "心脏果汁",
					"ru": "Сок для сердца"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 026-04.png",
				"created-at": "2021-12-26"
			},
			{
				"title":{
					"en": "Borscht Photo",
					"kr": "보르시 사진",
					"jp": "ボルシチの写真",
					"cn": "红菜汤照片",
					"ru": "Фото борща"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 026-05.png",
				"created-at": "2021-12-26"
			},
			{
				"title":{
					"en": "Heart Juice Photo",
					"kr": "심장주스 사진",
					"jp": "心臓ジュースの写真",
					"cn": "心脏果汁照片",
					"ru": "Фото сока для сердца"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 026-06.png",
				"created-at": "2021-12-26"
			},
			{
				"title":{
					"en": "Happy Bug Year · Simply",
					"kr": "새해 벅 많이 받으세요 · 간단하게",
					"jp": "あけましてバグおめでとう · 簡単に",
					"cn": "新年快BUG · 简单地",
					"ru": "С новым багом! · Просто"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 027-01.png",
				"created-at": "2022-01-02"
			},
			{
				"title":{
					"en": "Algorithm (In Production) · Purrfessor!",
					"kr": "알고리즘 (생산 중) · 꾜쑨님!",
					"jp": "アルゴリズム(生産中) · きょうじゅしゃま！",
					"cn": "算法(生产中) · 教叟！",
					"ru": "Алгоритм (в работе) · Плафессор!"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 027-02.png",
				"created-at": "2022-01-02"
			},
			{
				"title":{
					"en": "A Well-Prepared Kickoff · Typing Game",
					"kr": "준비된 시무식 · 타자 게임",
					"jp": "万全の仕事始め式 · タイピングゲーム",
					"cn": "精心准备的开年会 · 打字游戏",
					"ru": "Готовое открытие года · Игра на скорость"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 028-01.png",
				"created-at": "2022-01-09"
			},
			{
				"title":{
					"en": "Fishing Game · Bingo Game",
					"kr": "낚시 게임 · 빙고 게임",
					"jp": "釣りゲーム · ビンゴゲーム",
					"cn": "钓鱼游戏 · 宾果游戏",
					"ru": "Рыбалка · Бинго"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 028-02.png",
				"created-at": "2022-01-09"
			},
			{
				"title":{
					"en": "Overwhelming Thanks · Lottery",
					"kr": "압도적 감사 · 복권",
					"jp": "圧倒的感謝 · 宝くじ",
					"cn": "压倒性感谢 · 彩票",
					"ru": "Безмерная благодарность · Лотерея"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 028-03.png",
				"created-at": "2022-01-09"
			},
			{
				"title":{
					"en": "Moving · Too Filthy",
					"kr": "이사 · 너무 더러운",
					"jp": "引っ越し · 汚すぎる",
					"cn": "搬家 · 太脏了",
					"ru": "Переезд · Слишком грязно"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 029-01.png",
				"created-at": "2022-01-15"
			},
			{
				"title":{
					"en": "Not a Chance · Repair Robot",
					"kr": "어림도 없지 · 수리 로봇",
					"jp": "甘かった · 修理ロボット",
					"cn": "想得美 · 维修机器人",
					"ru": "Не тут-то было · Робот-ремонтник"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 029-02.png",
				"created-at": "2022-01-15"
			},
			{
				"title":{
					"en": "Not Enough Minerals · Additional Supply Depots Required",
					"kr": "미네랄이 부족합니다 · 보급고가 부족합니다",
					"jp": "ミネラルが足りません · サプライが足りません",
					"cn": "水晶矿不足 · 补给站不足",
					"ru": "Недостаточно минералов · Нужны хранилища"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 030-01.png",
				"created-at": "2022-01-23"
			},
			{
				"title":{
					"en": "Not Enough Energy · Nuclear Launch Detected",
					"kr": "에너지가 부족합니다 · 핵 공격이 감지되었습니다",
					"jp": "エネルギーが足りません · 核攻撃を感知しました",
					"cn": "能量不足 · 探测到核弹发射",
					"ru": "Недостаточно энергии · Обнаружен ядерный пуск"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 030-02.png",
				"created-at": "2022-01-23"
			},
			{
				"title":{
					"en": "Fake Security Staff · Fake Developer",
					"kr": "가짜 보안인력 · 가짜 개발자",
					"jp": "偽セキュリティ人材 · 偽開発者",
					"cn": "假安全人员 · 假开发者",
					"ru": "Липовый безопасник · Липовый разработчик"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 031-01.png",
				"created-at": "2022-01-30"
			},
			{
				"title":{
					"en": "Fake Creator · You Need a Specialty",
					"kr": "가짜 크리에이터 · 주특기가 있어야",
					"jp": "偽クリエイター · 得意技が必要",
					"cn": "假创作者 · 得有专长",
					"ru": "Липовый творец · Нужен свой конёк"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 031-02.png",
				"created-at": "2022-01-30"
			},
			{
				"title":{
					"en": "Lunar New Year · Extra Holidays",
					"kr": "설날 · 추가 휴일",
					"jp": "旧正月 · 追加の休日",
					"cn": "春节 · 额外假期",
					"ru": "Лунный Новый год · Лишние выходные"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 032-01.png",
				"created-at": "2022-02-06"
			},
			{
				"title":{
					"en": "Conclusion · Timing Is Everything",
					"kr": "결론 · 결국 시기가 중요한",
					"jp": "結論 · 結局は時期が大事",
					"cn": "结论 · 终究时机重要",
					"ru": "Вывод · Всё решает момент"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 032-02.png",
				"created-at": "2022-02-06"
			},
			{
				"title":{
					"en": "Voice Phishing · Phishing the Phisher",
					"kr": "보이스 피싱 · 보이스 피싱 피싱",
					"jp": "ボイスフィッシング · フィッシングをフィッシング",
					"cn": "电信诈骗 · 反钓诈骗犯",
					"ru": "Телефонные мошенники · Ловля мошенника"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 033-01.png",
				"created-at": "2022-02-13"
			},
			{
				"title":{
					"en": "Are You Mad? · Useless Hands",
					"kr": "화나셨어요? · 손 고자",
					"jp": "怒りました？ · 手がポンコツ",
					"cn": "生气了吗？ · 手残党",
					"ru": "Вы злитесь? · Руки-крюки"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 033-02.png",
				"created-at": "2022-02-13"
			},
			{
				"title":{
					"en": "Valentine's Day · You'll Know in Time",
					"kr": "발렌타인 데이 · 때가 되면 알게 될",
					"jp": "バレンタインデー · その時が来れば分かる",
					"cn": "情人节 · 到时候就知道",
					"ru": "День Валентина · Скоро узнаете"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 034-01.png",
				"created-at": "2022-02-20"
			},
			{
				"title":{
					"en": "Da-na-kka Kindergarten · Ideal Type",
					"kr": "다나까 유치원 · 이상형",
					"jp": "ダナッカ幼稚園 · 理想のタイプ",
					"cn": "“da-na-kka”幼儿园 · 理想型",
					"ru": "Армейский детсад · Идеал"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 034-02.png",
				"created-at": "2022-02-20"
			},
			{
				"title":{
					"en": "Monday Blues? · COVID?",
					"kr": "월요병? · 코로나?",
					"jp": "月曜病？ · コロナ？",
					"cn": "周一综合征？ · 新冠？",
					"ru": "Понедельник? · Ковид?"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 035-01.png",
				"created-at": "2022-02-27"
			},
			{
				"title":{
					"en": "A New Variant? · Rage Virus!",
					"kr": "새로운 변종? · 분노바이러스!",
					"jp": "新たな変異株？ · 怒りウイルス！",
					"cn": "新变种？ · 愤怒病毒！",
					"ru": "Новый вариант? · Вирус ярости!"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 035-02.png",
				"created-at": "2022-02-27"
			},
			{
				"title":{
					"en": "Omicron Confirmed · Odd Symptom",
					"kr": "오미크론 확진 · 이상 증상",
					"jp": "オミクロン確定 · 異常症状",
					"cn": "确诊奥密克戎 · 异常症状",
					"ru": "Омикрон подтверждён · Странный симптом"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 036-01.png",
				"created-at": "2022-03-06"
			},
			{
				"title":{
					"en": "The Moving Furball · Officer, Over Here!",
					"kr": "움직이는 털뭉탱이 · 경찰아저씨, 여기예요!",
					"jp": "動く毛玉 · おまわりさん、こっちです！",
					"cn": "会动的毛团 · 警察叔叔，在这儿！",
					"ru": "Ходячий пушистик · Полиция, сюда!"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 036-02.png",
				"created-at": "2022-03-06"
			},
			{
				"title":{
					"en": "What Earns a Like · The Like Aftermath",
					"kr": "좋아요 영상의 조건 · 좋아요 후폭풍",
					"jp": "高評価動画の条件 · 高評価の後遺症",
					"cn": "点赞视频的条件 · 点赞后遗症",
					"ru": "За что ставят лайк · Последствия лайка"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 037-01.png",
				"created-at": "2022-03-09"
			},
			{
				"title":{
					"en": "Perilla by Perilla by · Areas of Interest",
					"kr": "깻잎 옆에 깻잎 옆에 깻잎 · 관심 분야",
					"jp": "エゴマの隣にエゴマ · 関心分野",
					"cn": "苏子叶旁边苏子叶 · 关注领域",
					"ru": "Перилла к перилле · Интересы"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 037-02.png",
				"created-at": "2022-03-09"
			},
			{
				"title":{
					"en": "Payday",
					"kr": "월급날",
					"jp": "給料日",
					"cn": "发薪日",
					"ru": "День зарплаты"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 038-01.png",
				"created-at": "2022-03-13"
			},
			{
				"title":{
					"en": "Speaking in Sequential Numbers",
					"kr": "연속된 숫자 화법",
					"jp": "連続数字話法",
					"cn": "连续数字话术",
					"ru": "Речь по порядку чисел"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 038-02.png",
				"created-at": "2022-03-13"
			},
			{
				"title":{
					"en": "Wicked Thoughts",
					"kr": "음흉한 생각",
					"jp": "腹黒い考え",
					"cn": "阴险的想法",
					"ru": "Коварные мысли"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 038-03.png",
				"created-at": "2022-03-13"
			},
			{
				"title":{
					"en": "Company Interview",
					"kr": "사내 인터뷰",
					"jp": "社内インタビュー",
					"cn": "公司采访",
					"ru": "Интервью в компании"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 039-01.png",
				"created-at": "2022-03-14"
			},
			{
				"title":{
					"en": "Urgent Work · Omen of Doom",
					"kr": "긴급업무 · 멸망의 전조",
					"jp": "緊急業務 · 滅亡の前兆",
					"cn": "紧急任务 · 灭亡的前兆",
					"ru": "Срочная работа · Вестник конца"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 040-01.png",
				"created-at": "2022-03-20"
			},
			{
				"title":{
					"en": "Healer · Kill the Healer First",
					"kr": "힐러 · 힐러부터 잘라야",
					"jp": "ヒーラー · まずヒーラーから",
					"cn": "奶妈 · 先切奶妈",
					"ru": "Хилер · Сначала бей хилера"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 040-02.png",
				"created-at": "2022-03-20"
			},
			{
				"title":{
					"en": "I Didn't Think I'd Do It Either · Fun in Production",
					"kr": "나도 해 낼 줄은 몰랐지 · 유쾌함 in 실 서비스",
					"jp": "自分でもやれるとは · 本番サービスにユーモア",
					"cn": "我也没想到能做成 · 正式服务里的幽默",
					"ru": "Сам не ждал, что смогу · Юмор на продакшене"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 041-01.png",
				"created-at": "2022-03-26"
			},
			{
				"title":{
					"en": "Your Code Is Filthy · Just 3 More Weeks",
					"kr": "니 코드 더러워 · 3주만 더 버티면",
					"jp": "お前のコード汚い · あと3週間耐えれば",
					"cn": "你的代码好脏 · 再撑3周",
					"ru": "Твой код — грязь · Ещё 3 недели"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 041-02.png",
				"created-at": "2022-03-26"
			},
			{
				"title":{
					"en": "Brainwashgorithm · Can't Resist a Dragon",
					"kr": "세뇌고리즘 · 용 들어가면 못 참지",
					"jp": "洗脳ゴリズム · 「竜」が付くと弱い",
					"cn": "洗脑算法 · 带“龙”字忍不了",
					"ru": "Мозгоритм · Слово «дракон» — слабость"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 041-03.png",
				"created-at": "2022-03-26"
			},
			{
				"title":{
					"en": "Tear-Apart Protein · Teaches by Experience",
					"kr": "찢어 먹는 단백질 · 몸소 깨닫게 하는 타입",
					"jp": "裂けるタンパク質 · 身をもって悟らせる人",
					"cn": "手撕蛋白质 · 让人亲身领悟型",
					"ru": "Рвущийся белок · Учит на опыте"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 042-01.png",
				"created-at": "2022-04-03"
			},
			{
				"title":{
					"en": "The CEO's Lecture · I Dreamed of a Rooftop Haven!",
					"kr": "대표님 특강 · 옥상 쉼터가 있는 꿈을 꿨어!",
					"jp": "代表の特別講義 · 屋上の憩いの場の夢を見た！",
					"cn": "代表特别讲座 · 我梦见了屋顶休息区！",
					"ru": "Лекция гендира · Мне снился приют на крыше!"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 042-02.png",
				"created-at": "2022-04-03"
			},
			{
				"title":{
					"en": "A Heartfelt Lie · Lousy Naming Sense",
					"kr": "영혼을 담은 거짓말 · 구린 작명센스",
					"jp": "魂を込めた嘘 · ダサい命名センス",
					"cn": "倾注灵魂的谎言 · 糟糕的起名品味",
					"ru": "Ложь от души · Плохо с названиями"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 043-01.png",
				"created-at": "2022-04-09"
			},
			{
				"title":{
					"en": "Extremes · That Was My Afterimage",
					"kr": "극과 극 · 그건 제 잔상입니다만?",
					"jp": "極と極 · それは私の残像ですが？",
					"cn": "两个极端 · 那是我的残影哦？",
					"ru": "Крайности · То был мой фантом"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 043-02.png",
				"created-at": "2022-04-09"
			},
			{
				"title":{
					"en": "1st Anniversary · How to Gain Personal Time",
					"kr": "1주년 · 개인 시간을 늘리는 방법",
					"jp": "1周年 · 自分の時間を増やす方法",
					"cn": "一周年 · 增加个人时间的方法",
					"ru": "Годовщина · Как найти время для себя"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 044-01.png",
				"created-at": "2022-04-14"
			},
			{
				"title":{
					"en": "He Was Good Compost · Everyone Got Jobs",
					"kr": "그는 좋은 퇴비였습니다 · 다들 취업했어",
					"jp": "彼は良い堆肥でした · みんな就職した",
					"cn": "他是好堆肥 · 大家都就业了",
					"ru": "Он был славным компостом · Все нашли работу"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 045-01.png",
				"created-at": "2022-04-17"
			},
			{
				"title":{
					"en": "A Subscriber Who Doesn't Watch · Illustration",
					"kr": "구독 안하는 구독자 · 일러스트",
					"jp": "見ない登録者 · イラスト",
					"cn": "不看的订阅者 · 插画",
					"ru": "Подписчик, что не смотрит · Иллюстрации"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 045-02.png",
				"created-at": "2022-04-17"
			},
			{
				"title":{
					"en": "Shirt · Rooftop Watermelon",
					"kr": "셔츠 · 옥상 수박",
					"jp": "シャツ · 屋上スイカ",
					"cn": "衬衫 · 屋顶西瓜",
					"ru": "Рубашка · Арбузы на крыше"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 046-01.png",
				"created-at": "2022-04-24"
			},
			{
				"title":{
					"en": "Pull-Up Bar · Poopy Puppy",
					"kr": "철봉 · 똥깡아지",
					"jp": "鉄棒 · うんちワンちゃん",
					"cn": "单杠 · 小屁孩",
					"ru": "Турник · Какашонок"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 046-02.png",
				"created-at": "2022-04-24"
			},
			{
				"title":{
					"en": "Wedding Invitation · How to Spot a Fib",
					"kr": "청첩장 · 구라 판독 기준",
					"jp": "結婚式の招待状 · 嘘の判定基準",
					"cn": "婚礼请柬 · 谎言判定标准",
					"ru": "Приглашение · Как распознать враньё"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 047-01.png",
				"created-at": "2022-05-01"
			},
			{
				"title":{
					"en": "Protective Instinct · Project Zomboid",
					"kr": "보호본능 · 프로젝트 좀보이드",
					"jp": "防衛本能 · プロジェクトゾンボイド",
					"cn": "保护本能 · 僵尸毁灭工程",
					"ru": "Защитный инстинкт · Project Zomboid"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 047-02.png",
				"created-at": "2022-05-01"
			},
			{
				"title":{
					"en": "Win by Numbers · Conservation of Pain",
					"kr": "머릿 수로 밀어붙여 · 고통량 보존의 법칙",
					"jp": "数で押し切る · 苦痛量保存の法則",
					"cn": "以数量取胜 · 痛苦守恒定律",
					"ru": "Взять числом · Закон сохранения боли"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 048-01.png",
				"created-at": "2022-05-08"
			},
			{
				"title":{
					"en": "An Aging CPU · Work After Work",
					"kr": "노후된 CPU · 퇴근 후 출근",
					"jp": "老朽化したCPU · 退勤後に出勤",
					"cn": "老化的CPU · 下班后上班",
					"ru": "Старый процессор · После работы на работу"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 048-02.png",
				"created-at": "2022-05-08"
			},
			{
				"title":{
					"en": "Teachers' Day · Common Topics",
					"kr": "스승의날 · 공통 주제",
					"jp": "先生の日 · 共通の話題",
					"cn": "教师节 · 共同话题",
					"ru": "День учителя · Общие темы"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 049-01.png",
				"created-at": "2022-05-15"
			},
			{
				"title":{
					"en": "For Your Courage · Sourcing NPK Fertilizer",
					"kr": "용기가 가상하여 · NPK 비료 수급",
					"jp": "その勇気に免じて · NPK肥料の調達",
					"cn": "勇气可嘉 · NPK肥料供给",
					"ru": "За смелость · Где взять NPK"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 049-02.png",
				"created-at": "2022-05-15"
			},
			{
				"title":{
					"en": "Birthday Alert · Seaweed Soup Tomorrow",
					"kr": "생일 알림 · 미역국은 내일",
					"jp": "誕生日通知 · わかめスープは明日",
					"cn": "生日提醒 · 海带汤明天喝",
					"ru": "О дне рождения · Суп будет завтра"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 050-01.png",
				"created-at": "2022-05-19"
			},
			{
				"title":{
					"en": "Birthday Cake",
					"kr": "생일 케이크",
					"jp": "誕生日ケーキ",
					"cn": "生日蛋糕",
					"ru": "Торт на день рождения"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 050-02.png",
				"created-at": "2022-05-19"
			},
			{
				"title":{
					"en": "The Wedding · White Hat Legion",
					"kr": "결혼식 · 화이트햇 군단",
					"jp": "結婚式 · ホワイトハット軍団",
					"cn": "婚礼 · 白帽军团",
					"ru": "Свадьба · Легион белых шляп"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 051-01.png",
				"created-at": "2022-05-23"
			},
			{
				"title":{
					"en": "Parents Are All the Same · Drought",
					"kr": "부모님은 모두 똑같구나 · 가뭄",
					"jp": "親はみんな同じだな · 干ばつ",
					"cn": "父母都一个样 · 干旱",
					"ru": "Родители все одинаковы · Засуха"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 051-02.png",
				"created-at": "2022-05-23"
			},
			{
				"title":{
					"en": "This Is a Partner! -Hope- · This Is a Partner! -Reality-",
					"kr": "이것이 협업체다! -희망편- · 이것이 협업체다! -현실편-",
					"jp": "これが協力会社だ！-希望編- · これが協力会社だ！-現実編-",
					"cn": "这才是合作方！-希望篇- · 这才是合作方！-现实篇-",
					"ru": "Вот это партнёр! -Надежда- · Вот это партнёр! -Реальность-"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 052-01.png",
				"created-at": "2022-05-29"
			},
			{
				"title":{
					"en": "Department Transfer · Before My 20s End",
					"kr": "부서 이동 · 20대가 지나기 전에",
					"jp": "部署異動 · 20代が終わる前に",
					"cn": "部门调动 · 二十多岁结束之前",
					"ru": "Перевод в другой отдел · Пока мне ещё нет 30"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 052-02.png",
				"created-at": "2022-05-29"
			},
			{
				"title":{
					"en": "A Core Security Feast · Where Are You Running?",
					"kr": "코어시큐리티 한 상 · 어딜 도망가",
					"jp": "コアセキュリティ御膳 · どこへ逃げる",
					"cn": "Core Security一桌菜 · 往哪儿跑",
					"ru": "Застолье Core Security · Куда собрался?"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 053-01.png",
				"created-at": "2022-06-05"
			},
			{
				"title":{
					"en": "Grow, Beard, Beard · Not Necessarily",
					"kr": "자라나라 수염수염 · 꼭 그렇지만은 않아",
					"jp": "生えろヒゲヒゲ · 必ずしもそうではない",
					"cn": "长吧胡子胡子 · 也不一定哦",
					"ru": "Расти, борода · Не обязательно так"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 053-02.png",
				"created-at": "2022-06-05"
			},
			{
				"title":{
					"en": "Growing Bean Sprouts",
					"kr": "콩나물 키우기",
					"jp": "もやしを育てる",
					"cn": "种豆芽",
					"ru": "Выращиваем ростки"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 053-03.png",
				"created-at": "2022-06-05"
			},
			{
				"title":{
					"en": "The Beginning · Development",
					"kr": "발단 · 전개",
					"jp": "発端 · 展開",
					"cn": "开端 · 发展",
					"ru": "Завязка · Развитие"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 054-01.png",
				"created-at": "2022-06-22"
			},
			{
				"title":{
					"en": "Crisis · Ending",
					"kr": "위기 · 결말",
					"jp": "危機 · 結末",
					"cn": "危机 · 结局",
					"ru": "Кульминация · Развязка"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 054-02.png",
				"created-at": "2022-06-22"
			},
			{
				"title":{
					"en": "Who..? · Delivery Service",
					"kr": "누구..? · 딜리버리 서비스",
					"jp": "誰..？ · デリバリーサービス",
					"cn": "谁..？ · 送货服务",
					"ru": "Кто..? · Служба доставки"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 054-03.png",
				"created-at": "2022-06-22"
			},
			{
				"title":{
					"en": "Alien Code · Not Wrong, but Different",
					"kr": "외계인 코드 · 틀린건 아닌데 달라",
					"jp": "宇宙人コード · 間違ってないけど違う",
					"cn": "外星人代码 · 没错但不一样",
					"ru": "Инопланетный код · Не ошибка, но иначе"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 055-01.png",
				"created-at": "2022-07-03"
			},
			{
				"title":{
					"en": "Benign Neuroma · Anything but Watermelon",
					"kr": "양성 신경종 · 수박만 아니면 되",
					"jp": "良性神経腫 · スイカ以外ならいい",
					"cn": "良性神经瘤 · 只要不是西瓜就行",
					"ru": "Доброкачественная невринома · Лишь бы не арбуз"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 055-02.png",
				"created-at": "2022-07-03"
			},
			{
				"title":{
					"en": "Everyone Minds Their Health · I Should Too",
					"kr": "다들 건강을 챙기는군 · 나도 건강을 챙겨야지",
					"jp": "みんな健康に気を使うな · 私も健康に気を使おう",
					"cn": "大家都很注重健康 · 我也得注意健康",
					"ru": "Все следят за здоровьем · И мне пора о здоровье"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 056-01.png",
				"created-at": "2022-07-10"
			},
			{
				"title":{
					"en": "Wishes · Mom Is Right",
					"kr": "희망 사항 · 어머니는 옳다",
					"jp": "希望事項 · 母は正しい",
					"cn": "愿望 · 妈妈是对的",
					"ru": "Мечты · Мама права"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 056-02.png",
				"created-at": "2022-07-10"
			},
			{
				"title":{
					"en": "The 10kg Villain · Leaving Early",
					"kr": "10Kg 빌런 · 빠른 퇴근",
					"jp": "10kgヴィラン · 早い退勤",
					"cn": "10公斤反派 · 早早下班",
					"ru": "Злодей на 10 кг · Ранний уход"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 057-01.png",
				"created-at": "2022-07-16"
			},
			{
				"title":{
					"en": "Passive Skill · Bring On the Extra Requests",
					"kr": "패시브 스킬 · 추가 요구사항 딱대",
					"jp": "パッシブスキル · 追加要求かかってこい",
					"cn": "被动技能 · 追加需求放马过来",
					"ru": "Пассивный навык · Доработки, подходи"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 057-02.png",
				"created-at": "2022-07-16"
			},
			{
				"title":{
					"en": "Say You Don't Know · Say \"Got It\"",
					"kr": "모른다고 해보자 · 알겠다고 해보자",
					"jp": "知らないと言ってみよう · 分かったと言ってみよう",
					"cn": "试着说不知道 · 试着说知道了",
					"ru": "Скажи, что не знаешь · Скажи «понял»"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 058-01.png",
				"created-at": "2022-07-24"
			},
			{
				"title":{
					"en": "We're an Infosec Company · Feeling Inflation",
					"kr": "정보보안 회사입니다 · 물가 상승 체감",
					"jp": "情報セキュリティ会社です · 物価上昇を体感",
					"cn": "我们是信息安全公司 · 感受物价上涨",
					"ru": "Мы ИБ-компания · Ощутил инфляцию"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 058-02.png",
				"created-at": "2022-07-24"
			},
			{
				"title":{
					"en": "I Thought You Were Elderly · This Is Where It Hurts, Right?",
					"kr": "어르신인줄 알았어요 · 여기가 아프시죠?",
					"jp": "ご年配かと思いました · ここが痛いでしょう？",
					"cn": "还以为您是长辈 · 这里疼吧？",
					"ru": "Думал, вы пожилой · Здесь болит, да?"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 060-01.png",
				"created-at": "2022-07-31"
			},
			{
				"title":{
					"en": "Two Old-Timers · Goodbye, Everyone",
					"kr": "두 꼰대 · 안녕히 계세요 여러분",
					"jp": "二人の老害 · 皆さんさようなら",
					"cn": "两个老顽固 · 各位再见了",
					"ru": "Два старпёра · Прощайте, все"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 060-02.png",
				"created-at": "2022-07-31"
			},
			{
				"title":{
					"en": "The Power of Nature · The Power of Man",
					"kr": "자연의 힘 · 인간의 힘",
					"jp": "自然の力 · 人間の力",
					"cn": "自然之力 · 人类之力",
					"ru": "Сила природы · Сила человека"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 061-01.png",
				"created-at": "2022-08-07"
			},
			{
				"title":{
					"en": "Exam Study · Shaved Ten Years Off My Life",
					"kr": "시험 공부 · 십년 감수",
					"jp": "試験勉強 · 寿命が十年縮んだ",
					"cn": "备考 · 吓得折寿十年",
					"ru": "Подготовка к экзамену · Минус десять лет жизни"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 062-01.png",
				"created-at": "2022-08-14"
			},
			{
				"title":{
					"en": "The Cycle of Nature · House Prices",
					"kr": "자연 순환 · 집값",
					"jp": "自然の循環 · 家の値段",
					"cn": "自然循环 · 房价",
					"ru": "Круговорот природы · Цены на жильё"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 062-02.png",
				"created-at": "2022-08-14"
			},
			{
				"title":{
					"en": "Workshop Prep · Ping-Pong",
					"kr": "워크샵 대비 · 탁구",
					"jp": "ワークショップ準備 · 卓球",
					"cn": "研讨会准备 · 乒乓球",
					"ru": "Готовимся к выезду · Пинг-понг"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 063-01.png",
				"created-at": "2022-08-21"
			},
			{
				"title":{
					"en": "Career Experience · Fair Point",
					"kr": "경력 · 맞는 말",
					"jp": "経歴 · ごもっとも",
					"cn": "资历 · 说得对",
					"ru": "Стаж · Верно подмечено"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 065-01.png",
				"created-at": "2022-08-27"
			},
			{
				"title":{
					"en": "Image Laundering · K-Heat",
					"kr": "이미지 세탁 · K-더위",
					"jp": "イメージ洗浄 · K-猛暑",
					"cn": "洗白形象 · K-酷暑",
					"ru": "Отмываю имидж · К-жара"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 065-02.png",
				"created-at": "2022-08-27"
			},
			{
				"title":{
					"en": "Easy to Tease · Reactions",
					"kr": "놀리기 손 쉬운 · 반응",
					"jp": "からかいやすい · 反応",
					"cn": "容易捉弄 · 反应",
					"ru": "Легко дразнить · Реакции"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 066-01.png",
				"created-at": "2022-09-04"
			},
			{
				"title":{
					"en": "Chuseok Gifts · Roar Resistance",
					"kr": "추석선물 · 포효내성",
					"jp": "秋夕の贈り物 · 咆哮耐性",
					"cn": "中秋礼物 · 咆哮耐性",
					"ru": "Дары на Чхусок · Стойкость к рёву"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 067-01.png",
				"created-at": "2022-09-11"
			},
			{
				"title":{
					"en": "Work, Hassan · Didn't Hear the Rest",
					"kr": "일해라 핫산 · 뒷말을 못들었어요",
					"jp": "働けハッサン · 続きが聞こえませんでした",
					"cn": "干活吧哈桑 · 没听到后面的话",
					"ru": "Работай, Хасан · Не дослушал"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 068-01.png",
				"created-at": "2022-09-18"
			},
			{
				"title":{
					"en": "Scared After Saying It · A New Interest",
					"kr": "말해놓고 두려운 · 새로운 관심사",
					"jp": "言っておいて怖い · 新しい関心事",
					"cn": "说完就怕了 · 新的兴趣",
					"ru": "Сказал и испугался · Новое увлечение"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 068-02.png",
				"created-at": "2022-09-18"
			},
			{
				"title":{
					"en": "Chest Spasm + Toothache · Drowsy Coding",
					"kr": "흉담 치통 콤보 · 졸음 코딩",
					"jp": "胸痛＋歯痛コンボ · 居眠りコーディング",
					"cn": "胸痛牙疼连击 · 瞌睡编程",
					"ru": "Комбо: грудь и зуб · Сонный кодинг"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 069-01.png",
				"created-at": "2022-09-25"
			},
			{
				"title":{
					"en": "Beta Test · Bald Spot",
					"kr": "베타 테스트 · 땜빵",
					"jp": "ベータテスト · ハゲ",
					"cn": "Beta测试 · 斑秃",
					"ru": "Бета-тест · Проплешина"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 069-02.png",
				"created-at": "2022-09-25"
			},
			{
				"title":{
					"en": "Gradual Effects · No Way, Not Them",
					"kr": "점진적인 효과 · 쟤는 그럴리가 없어",
					"jp": "少しずつ出る効果 · あの子に限ってない",
					"cn": "循序渐进的效果 · 那家伙不可能",
					"ru": "Постепенный эффект · Быть такого не может"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 070-01.png",
				"created-at": "2022-10-02"
			},
			{
				"title":{
					"en": "Laundering Failed · Routing",
					"kr": "이미지 세탁 실패 · 라우팅",
					"jp": "イメージ洗浄失敗 · ルーティング",
					"cn": "洗白失败 · 路由",
					"ru": "Отмыть не вышло · Маршрутизация"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 070-02.png",
				"created-at": "2022-10-02"
			},
			{
				"title":{
					"en": "A Time to Learn · Fatigue Sensor",
					"kr": "배워나가는 시기 · 피로도 센서",
					"jp": "学んでいく時期 · 疲労度センサー",
					"cn": "学习的时期 · 疲劳传感器",
					"ru": "Время учиться · Датчик усталости"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 071-01.png",
				"created-at": "2022-10-09"
			},
			{
				"title":{
					"en": "Things Choose Their Owner · Lookalike",
					"kr": "물건이 주인을 택한다 · 닮았어요",
					"jp": "物が主を選ぶ · 似てます",
					"cn": "物择其主 · 好像啊",
					"ru": "Вещь выбирает хозяина · Похож"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 071-02.png",
				"created-at": "2022-10-09"
			},
			{
				"title":{
					"en": "The Candy Diet · Reverse Learning",
					"kr": "사탕 다이어트 · 역학습",
					"jp": "飴ダイエット · 逆学習",
					"cn": "糖果减肥 · 反向学习",
					"ru": "Леденцовая диета · Обратное обучение"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 072-01.png",
				"created-at": "2022-10-16"
			},
			{
				"title":{
					"en": "Security Vulnerability · Passive Income",
					"kr": "보안 취약점 · 불로소득",
					"jp": "セキュリティ脆弱性 · 不労所得",
					"cn": "安全漏洞 · 被动收入",
					"ru": "Уязвимость · Пассивный доход"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 073-01.png",
				"created-at": "2022-10-23"
			},
			{
				"title":{
					"en": "Emoticons · Office Stories",
					"kr": "이모티콘 · 회사 이야기",
					"jp": "スタンプ · 会社の話",
					"cn": "表情贴 · 公司的故事",
					"ru": "Стикеры · Про работу"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 073-02.png",
				"created-at": "2022-10-23"
			},
			{
				"title":{
					"en": "Tuesday · Wednesday",
					"kr": "화요일 · 수요일",
					"jp": "火曜日 · 水曜日",
					"cn": "星期二 · 星期三",
					"ru": "Вторник · Среда"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 074-01.png",
				"created-at": "2022-10-30"
			},
			{
				"title":{
					"en": "The Monster · Robot X Robot",
					"kr": "굇수 · 로봇 X 로봇",
					"jp": "怪物 · ロボット X ロボット",
					"cn": "怪物级高手 · 机器人 X 机器人",
					"ru": "Монстр · Робот X Робот"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 075-01.png",
				"created-at": "2022-11-06"
			},
			{
				"title":{
					"en": "Can't Decide · Secluded Training",
					"kr": "선택장애 · 폐관 수련",
					"jp": "優柔不断 · 閉関修行",
					"cn": "选择困难 · 闭关修炼",
					"ru": "Не могу выбрать · Затворничество"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 075-02.png",
				"created-at": "2022-11-06"
			},
			{
				"title":{
					"en": "I Thought I Smiled a Lot..! · Legendary Grade",
					"kr": "자주 웃은 것 같은데..! · 전설 등급",
					"jp": "よく笑ってたのに..！ · 伝説級",
					"cn": "我明明常笑啊..！ · 传说级",
					"ru": "Я же часто улыбаюсь..! · Легендарный ранг"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 076-01.png",
				"created-at": "2022-11-13"
			},
			{
				"title":{
					"en": "Grrr · Legendary Grade 2",
					"kr": "꾸엉 · 전설 등급 2",
					"jp": "ガオー · 伝説級 2",
					"cn": "嗷呜 · 传说级 2",
					"ru": "Р-р-р · Легендарный ранг 2"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 076-02.png",
				"created-at": "2022-11-13"
			},
			{
				"title":{
					"en": "Coding Shaman · Cool Tone",
					"kr": "코딩무당 · 쿨톤",
					"jp": "コーディング巫女 · ブルベ",
					"cn": "编程巫师 · 冷色调",
					"ru": "Кодер-шаман · Холодный тон"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 077-01.png",
				"created-at": "2022-11-20"
			},
			{
				"title":{
					"en": "All Roads Lead to Bachelor · Wasn't It a Joke?!",
					"kr": "기승전 노총각 · 농담 아니었어?!",
					"jp": "結局は独身ネタ · 冗談じゃなかったの？！",
					"cn": "话题总是大龄单身 · 不是玩笑吗？！",
					"ru": "Всё сводится к холостяку · Это не шутка?!"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 077-02.png",
				"created-at": "2022-11-20"
			},
			{
				"title":{
					"en": "Memory Management · Handed Down",
					"kr": "메모리 관리 · 되물림",
					"jp": "メモリ管理 · 受け継がれるもの",
					"cn": "内存管理 · 代代相传",
					"ru": "Управление памятью · По наследству"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 078-01.png",
				"created-at": "2022-11-26"
			},
			{
				"title":{
					"en": "Perfect Timing · Preparing a Gift",
					"kr": "시기적절 · 선물 준비",
					"jp": "絶妙なタイミング · プレゼント準備",
					"cn": "时机正好 · 准备礼物",
					"ru": "Как раз вовремя · Готовлю подарок"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 078-02.png",
				"created-at": "2022-11-26"
			},
			{
				"title":{
					"en": "What Do You Do for Work? · External Brain Drive",
					"kr": "무슨 일을 하고 있나요? · 뇌장하드",
					"jp": "どんな仕事をしてるの？ · 脳付けHDD",
					"cn": "你们是做什么的？ · 外接大脑硬盘",
					"ru": "Что у вас за работа? · Внешний мозг"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 079-01.png",
				"created-at": "2022-12-04"
			},
			{
				"title":{
					"en": "Squawk Squawk · It's Always Stress",
					"kr": "끼룩 끼룩 · 기승전 스트레스",
					"jp": "クエッ クエッ · 結局はストレス",
					"cn": "嘎嘎 嘎嘎 · 总之都是压力",
					"ru": "Кря-кря · Во всём виноват стресс"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 079-02.png",
				"created-at": "2022-12-04"
			},
			{
				"title":{
					"en": "Willful Negligence · Honey Is Love",
					"kr": "미필적 고의 · 허니는 사랑",
					"jp": "未必の故意 · ハニーは愛",
					"cn": "间接故意 · 蜂蜜味是爱",
					"ru": "Косвенный умысел · Honey — это любовь"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 080-01.png",
				"created-at": "2022-12-11"
			},
			{
				"title":{
					"en": "Four-dori · Reactions",
					"kr": "four돌이 · 반응",
					"jp": "フォードリ · 反応",
					"cn": "four乭伊 · 反应",
					"ru": "Four-дори · Реакции"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 080-02.png",
				"created-at": "2022-12-11"
			},
			{
				"title":{
					"en": "The Plant Food Works",
					"kr": "식물 영양제의 효과",
					"jp": "植物栄養剤の効果",
					"cn": "植物营养剂的效果",
					"ru": "Действие удобрения"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 080-03.png",
				"created-at": "2022-12-11"
			},
			{
				"title":{
					"en": "Ground-Floor Burgers · Multipurpose",
					"kr": "1층 버거집 · 다용도",
					"jp": "1階のバーガー屋 · 多用途",
					"cn": "一楼汉堡店 · 多用途",
					"ru": "Бургерная внизу · Универсал"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 081-01.png",
				"created-at": "2022-12-18"
			},
			{
				"title":{
					"en": "Eyes Are the Window · Project Safely Done",
					"kr": "눈은 마음의 창 · 프로젝트 무사종료",
					"jp": "目は心の窓 · プロジェクト無事終了",
					"cn": "眼睛是心灵之窗 · 项目顺利结束",
					"ru": "Глаза — зеркало души · Проект завершён"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 081-02.png",
				"created-at": "2022-12-18"
			},
			{
				"title":{
					"en": "So Unfair · My Type",
					"kr": "억울 · 이상형",
					"jp": "無実なのに · 理想のタイプ",
					"cn": "冤枉 · 理想型",
					"ru": "Несправедливо · Идеал"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 081-03.png",
				"created-at": "2022-12-18"
			},
			{
				"title":{
					"en": "Elemental Attack · Corporate Security",
					"kr": "속성 공격 · 기업보안",
					"jp": "属性攻撃 · 企業セキュリティ",
					"cn": "属性攻击 · 企业安全",
					"ru": "Урон стихией · Безопасность фирмы"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 083-01.png",
				"created-at": "2022-12-25"
			},
			{
				"title":{
					"en": "Unexpected · Jesus",
					"kr": "예상치 못한 · 지져스",
					"jp": "予想外 · ジーザス",
					"cn": "出乎意料 · 耶稣啊",
					"ru": "Неожиданно · Джизус"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 083-02.png",
				"created-at": "2022-12-25"
			},
			{
				"title":{
					"en": "NurungjiDragon · A VIP",
					"kr": "누룽지Dragon · 귀하신 분이",
					"jp": "おこげDragon · 高貴なお方が",
					"cn": "锅巴Dragon · 贵客",
					"ru": "НурунджиDragon · Важный гость"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 084-01.png",
				"created-at": "2022-12-31"
			},
			{
				"title":{
					"en": "New Phone · Battery Extension",
					"kr": "새 휴대폰 · 배터리 연장술",
					"jp": "新しいスマホ · バッテリー延命術",
					"cn": "新手机 · 电池延寿术",
					"ru": "Новый телефон · Продление батареи"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 084-02.png",
				"created-at": "2022-12-31"
			},
			{
				"title":{
					"en": "How to Hear Your Pet Cry",
					"kr": "반려동물 울음소리 듣는 방법",
					"jp": "ペットの鳴き声を聞く方法",
					"cn": "听宠物叫声的方法",
					"ru": "Как услышать голос питомца"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 084-03.png",
				"created-at": "2022-12-31"
			},
			{
				"title":{
					"en": "Given Up on Dog Life",
					"kr": "견생 다 포기한 모습",
					"jp": "犬生を諦めた姿",
					"cn": "放弃狗生的模样",
					"ru": "Бросил собачью жизнь"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 084-04.png",
				"created-at": "2022-12-31"
			},
			{
				"title":{
					"en": "The Cashchemist · Take the Money and Run",
					"kr": "현금술사 · 돈을 갖고 튀어라",
					"jp": "現金術師 · 金を持って逃げろ",
					"cn": "炼金(钱)术士 · 拿了钱就跑",
					"ru": "Кэшхимик · Хватай деньги и беги"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 085-01.png",
				"created-at": "2023-01-08"
			},
			{
				"title":{
					"en": "Ditto · Fooled Again, Rookie!",
					"kr": "메타몽 · 막내야 또 속았구나!",
					"jp": "メタモン · 新人よ、また騙されたな！",
					"cn": "百变怪 · 小菜鸟又上当了！",
					"ru": "Дитто · Снова попался, младший!"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 085-02.png",
				"created-at": "2023-01-08"
			},
			{
				"title":{
					"en": "Work Appraisal · Work Position",
					"kr": "업무 평가서 · 업무 포지션",
					"jp": "業務評価書 · 業務ポジション",
					"cn": "工作评估表 · 工作位置",
					"ru": "Оценка работы · Рабочая позиция"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 086-01.png",
				"created-at": "2023-01-15"
			},
			{
				"title":{
					"en": "Passive Income · VR Services",
					"kr": "불로소득 · VR 서비스",
					"jp": "不労所得 · VRサービス",
					"cn": "被动收入 · VR服务",
					"ru": "Пассивный доход · VR-сервисы"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 086-02.png",
				"created-at": "2023-01-15"
			},
			{
				"title":{
					"en": "Everyone Reacts Alike · Lunar New Year",
					"kr": "모두가 비슷한 반응 · 설날",
					"jp": "みんな似た反応 · 旧正月",
					"cn": "大家反应差不多 · 春节",
					"ru": "Все реагируют одинаково · Лунный Новый год"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 087-02.png",
				"created-at": "2023-01-22"
			},
			{
				"title":{
					"en": "Definitely Different · Comic Time Capsule",
					"kr": "확실히 다름 · 만화 타임캡슐",
					"jp": "確かに違う · 漫画タイムカプセル",
					"cn": "确实不一样 · 漫画时间胶囊",
					"ru": "Явная разница · Капсула времени"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 089-01.png",
				"created-at": "2023-01-29"
			},
			{
				"title":{
					"en": "PM · Nightmare Energy",
					"kr": "PM · 악몽 에너지",
					"jp": "PM · 悪夢エネルギー",
					"cn": "PM · 噩梦能量",
					"ru": "PM · Энергия кошмара"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 089-02.png",
				"created-at": "2023-01-29"
			},
			{
				"title":{
					"en": "Hellfire Sweet · Not a Bad Idea",
					"kr": "지옥불당맛 · 괜찮은 생각",
					"jp": "地獄火の甘さ · 悪くない考え",
					"cn": "地狱火甜味 · 不错的主意",
					"ru": "Адская сладость · Неплохая идея"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 090-01.png",
				"created-at": "2023-02-05"
			},
			{
				"title":{
					"en": "Suddenly in Charge · True Duty: No Repeats",
					"kr": "갑자기 책임지게 됨 · 진정한 책임은 재발방지",
					"jp": "突然の責任者 · 真の責任は再発防止",
					"cn": "突然要负责 · 真正的负责是防止再发",
					"ru": "Внезапно отвечаю · Ответственность — без повторов"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 090-02.png",
				"created-at": "2023-02-05"
			},
			{
				"title":{
					"en": "Trip Doping · This Code Review May Differ From Reality",
					"kr": "출장 도핑 · 본 코드 리뷰는 실제와 다를 수 있습니다",
					"jp": "出張ドーピング · 本コードレビューは実際と異なる場合があります",
					"cn": "出差兴奋剂 · 本代码评审可能与实际不符",
					"ru": "Допинг в дорогу · Код-ревью может отличаться от реального"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 091-01.png",
				"created-at": "2023-02-12"
			},
			{
				"title":{
					"en": "Deadlock Relationship · Family Culture Project",
					"kr": "데드락 관계 · 가족 문화 사업",
					"jp": "デッドロックな関係 · 家族文化事業",
					"cn": "死锁关系 · 家庭文化事业",
					"ru": "Дедлок-отношения · Семейное искусство"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 091-02.png",
				"created-at": "2023-02-12"
			},
			{
				"title":{
					"en": "Valentine's Day · Just 6 Months Earlier...",
					"kr": "발렌타인데이 · 6개월만 일찍...",
					"jp": "バレンタインデー · あと半年早ければ…",
					"cn": "情人节 · 早6个月就好了……",
					"ru": "День влюблённых · На полгода раньше бы..."
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 092-01.png",
				"created-at": "2023-02-19"
			},
			{
				"title":{
					"en": "Delivery Dates May Vary by Item · Matching Lengths: Irresistible",
					"kr": "제품마다 배송일정은 다를 수 있으며 · 글자 수 맞춤은 못 참지",
					"jp": "配送日程は商品により異なる場合があります · 文字数揃えは我慢できない",
					"cn": "各商品配送日期可能有所不同 · 对齐字数忍不住",
					"ru": "Сроки доставки могут отличаться · Ровная длина — это святое"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 092-02.png",
				"created-at": "2023-02-19"
			},
			{
				"title":{
					"en": "How About a Doll · Counting Chickens",
					"kr": "인형은 어때요 · 김칫국",
					"jp": "ぬいぐるみはどう · ぬか喜び",
					"cn": "玩偶怎么样 · 空欢喜",
					"ru": "А может, игрушку? · Раскатали губу"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 093-01.png",
				"created-at": "2023-02-26"
			},
			{
				"title":{
					"en": "One After Another · Gaslighting",
					"kr": "산 넘 산 · 가스라이팅",
					"jp": "一難去って · ガスライティング",
					"cn": "一山又一山 · 煤气灯效应",
					"ru": "Гора за горой · Газлайтинг"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 093-02.png",
				"created-at": "2023-02-26"
			},
			{
				"title":{
					"en": "Use WASD to Move · Dungeon Time Attack",
					"kr": "WASD로 이동할 수 있습니다 · 던전 타임 어택",
					"jp": "WASDで移動できます · ダンジョンタイムアタック",
					"cn": "按WASD即可移动 · 地下城计时赛",
					"ru": "Двигайтесь клавишами WASD · Данж на время"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 094-01.png",
				"created-at": "2023-03-05"
			},
			{
				"title":{
					"en": "Core of Fighter · Many Causes",
					"kr": "Core of Fighter · 원인이 많음",
					"jp": "Core of Fighter · 原因が多い",
					"cn": "Core of Fighter · 原因很多",
					"ru": "Core of Fighter · Причин много"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 094-02.png",
				"created-at": "2023-03-05"
			},
			{
				"title":{
					"en": "Rigged Odds · Art Is an Explosion",
					"kr": "확률 조작 · 예술은 폭발이다",
					"jp": "確率操作 · 芸術は爆発だ",
					"cn": "操纵概率 · 艺术就是爆炸",
					"ru": "Подкрутка шансов · Искусство — это взрыв"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 095-01.png",
				"created-at": "2023-03-12"
			},
			{
				"title":{
					"en": "What Did I Do for 100 Weeks · The Next 100 Weeks",
					"kr": "100주 동안 무엇을 했는가 · 앞으로의 100주",
					"jp": "100週間何をしたか · これからの100週",
					"cn": "100周里我做了什么 · 今后的100周",
					"ru": "Что я сделал за 100 недель · Следующие 100 недель"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 095-02.png",
				"created-at": "2023-03-12"
			},
			{
				"title":{
					"en": "A Serious Pervert Exists · Take Your Poison",
					"kr": "상당한 변태가 존재함 · 사약 받아라",
					"jp": "相当な変態がいる · 毒薬を受け取れ",
					"cn": "有个大变态 · 赐你毒药",
					"ru": "Тут завёлся извращенец · Прими яд"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 096-01.png",
				"created-at": "2023-03-19"
			},
			{
				"title":{
					"en": "Even Better · White Day",
					"kr": "오히려 좋아 · 화이트데이",
					"jp": "むしろ好都合 · ホワイトデー",
					"cn": "反而更好 · 白色情人节",
					"ru": "Так даже лучше · Белый день"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 096-02.png",
				"created-at": "2023-03-19"
			},
			{
				"title":{
					"en": "Employee from Another World · It Rises When I Buy",
					"kr": "이세계 사원님 · 사려고 하면 오름",
					"jp": "異世界の社員さん · 買おうとすると上がる",
					"cn": "异世界职员 · 一想买就涨",
					"ru": "Сотрудница из исэкая · Хочу купить — дорожает"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 097-01.png",
				"created-at": "2023-03-26"
			},
			{
				"title":{
					"en": "March Is Proposal Season · The Last Promise",
					"kr": "3월은 제안 단계 · 마지막 약속",
					"jp": "3月は提案段階 · 最後の約束",
					"cn": "3月是提案阶段 · 最后的约定",
					"ru": "Март — пора заявок · Последнее обещание"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 097-02.png",
				"created-at": "2023-03-26"
			},
			{
				"title":{
					"en": "Dodge One Weak Spot, Hit Another · Hunters Lurk Around",
					"kr": "급소를 피해 급소를 · 주변에 헌터가 도사린다",
					"jp": "急所を避けて急所を · 周りにハンターが潜む",
					"cn": "避开要害又中要害 · 周围潜伏着猎人",
					"ru": "Мимо больного по больному · Вокруг рыщут охотники"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 098-01.png",
				"created-at": "2023-04-02"
			},
			{
				"title":{
					"en": "Unforeseen · Time Traveler",
					"kr": "예기치 않은 · 시간 여행자",
					"jp": "予期せぬ · 時間旅行者",
					"cn": "意料之外 · 时间旅行者",
					"ru": "Непредвиденное · Путник во времени"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 098-02.png",
				"created-at": "2023-04-02"
			},
			{
				"title":{
					"en": "Blossoms, Round 2 · My Mom's Love Got Compared",
					"kr": "꽃놀이 2차 · 사랑을 비교당했어",
					"jp": "花見2次会 · 愛を比べられた",
					"cn": "赏花第二场 · 母爱被比下去了",
					"ru": "Цветы, раунд 2 · Сравнили мамину любовь"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 098-03.png",
				"created-at": "2023-04-02"
			},
			{
				"title":{
					"en": "Could You Be Sick Here? · It Has Already Begun",
					"kr": "내 앞에서 아파줄래? · 이미 시작 되었다",
					"jp": "私の前で発症して？ · もう始まっている",
					"cn": "能在我面前发病吗？ · 已经开始了",
					"ru": "Заболейте при мне? · Уже началось"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 099-01.png",
				"created-at": "2023-04-09"
			},
			{
				"title":{
					"en": "Technology Makes Me Lazy · Blood Donation Center",
					"kr": "기술 발전은 나를 게으르게 한다 · 헌혈의 집",
					"jp": "技術の発展は私を怠けさせる · 献血ルーム",
					"cn": "技术进步让我变懒 · 献血屋",
					"ru": "Прогресс делает меня ленивым · Пункт сдачи крови"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 099-02.png",
				"created-at": "2023-04-09"
			},
			{
				"title":{
					"en": "Overtreatment · Guinea Pig",
					"kr": "과잉진료 · 마루타",
					"jp": "過剰診療 · モルモット",
					"cn": "过度医疗 · 小白鼠",
					"ru": "Лишнее лечение · Подопытный"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 099-03.png",
				"created-at": "2023-04-09"
			},
			{
				"title":{
					"en": "Fooling the Brain · Streamers Are Different",
					"kr": "뇌속임 · 스트리머는 달라",
					"jp": "脳をだます · 配信者は違う",
					"cn": "骗过大脑 · 主播就是不一样",
					"ru": "Обман мозга · Стримеры другие"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 100-01.png",
				"created-at": "2023-04-16"
			},
			{
				"title":{
					"en": "100 Weeks into the Tutorial · Action and Reaction",
					"kr": "100주째 튜토리얼 진행 중 · 작용 반작용",
					"jp": "100週目もチュートリアル中 · 作用と反作用",
					"cn": "第100周还在新手教程 · 作用与反作用",
					"ru": "100-я неделя туториала · Действие и противодействие"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 100-02.png",
				"created-at": "2023-04-16"
			},
			{
				"title":{
					"en": "Uncanny · Hopeful Relief Circuit",
					"kr": "용함 · 구제 희망회로",
					"jp": "よく当たる · 救済の希望回路",
					"cn": "真灵验 · 救济幻想回路",
					"ru": "Чудо-лекарь · Схема надежды"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 101-01.png",
				"created-at": "2023-04-23"
			},
			{
				"title":{
					"en": "Back from the Dead · Stocks Are a Scam",
					"kr": "죽음에서 돌아온 · 주식은 사기",
					"jp": "死から蘇った · 株は詐欺",
					"cn": "死而复生 · 股票是骗局",
					"ru": "Восставшие из мёртвых · Акции — обман"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 101-02.png",
				"created-at": "2023-04-23"
			},
			{
				"title":{
					"en": "That Season · Same-Day Request",
					"kr": "그 계절 · 당일 신청",
					"jp": "あの季節 · 当日申請",
					"cn": "那个季节 · 当天申请",
					"ru": "Тот самый сезон · Заявка день в день"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 103-01.png",
				"created-at": "2023-05-07"
			},
			{
				"title":{
					"en": "Free of Mass Production · Paradox",
					"kr": "양산형 청정구역 · 역설",
					"jp": "量産型クリーン地帯 · 逆説",
					"cn": "无量产净土 · 悖论",
					"ru": "Без ширпотреба · Парадокс"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 103-02.png",
				"created-at": "2023-05-07"
			},
			{
				"title":{
					"en": "Remove the Cause · It Always Ends in Romance",
					"kr": "원인을 제거 · 기승전연애",
					"jp": "原因を除去 · 結局は恋愛",
					"cn": "消除病因 · 最后总是恋爱",
					"ru": "Убрать причину · Всё сводится к любви"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 104-01.png",
				"created-at": "2023-05-14"
			},
			{
				"title":{
					"en": "Sharing the Load · Fire-Type Good Child",
					"kr": "분담 · 불속성 효자",
					"jp": "分担 · 火属性の孝行者",
					"cn": "分担 · 火属性孝子",
					"ru": "Разделить ношу · Сын стихии огня"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 104-02.png",
				"created-at": "2023-05-14"
			},
			{
				"title":{
					"en": "Accumulated Damage · Down Perm",
					"kr": "누적 데미지 · 다운 펌",
					"jp": "蓄積ダメージ · ダウンパーマ",
					"cn": "累积伤害 · 下压烫",
					"ru": "Накопленный урон · Даун-перм"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 105-01.png",
				"created-at": "2023-07-03"
			},
			{
				"title":{
					"en": "Seen Only When You Stop · Trading Favors",
					"kr": "멈춰야 보이는 것 · 품앗이",
					"jp": "止まって見えるもの · 助け合い",
					"cn": "停下才看得见 · 互相帮工",
					"ru": "Видно, лишь остановясь · Услуга за услугу"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 105-02.png",
				"created-at": "2023-07-03"
			},
			{
				"title":{
					"en": "Finding the Pattern · I Fix My Own Body",
					"kr": "패턴 파악 · 내 몸 내가 고쳐 쓴다",
					"jp": "パターン把握 · 自分の体は自分で直す",
					"cn": "摸清规律 · 自己的身体自己修",
					"ru": "Выявить закономерность · Своё тело чиню сам"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 106-01.png",
				"created-at": "2023-07-10"
			},
			{
				"title":{
					"en": "No Coming Back Alive · No Shame",
					"kr": "살아돌아 올 수 없음 · 양심 없음",
					"jp": "生きて帰れない · 良心なし",
					"cn": "有去无回 · 没良心",
					"ru": "Живым не вернуться · Ни стыда"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 106-02.png",
				"created-at": "2023-07-10"
			},
			{
				"title":{
					"en": "Lookalike",
					"kr": "닮은꼴",
					"jp": "そっくりさん",
					"cn": "撞脸",
					"ru": "Двойник"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 106-03.png",
				"created-at": "2023-07-10"
			},
			{
				"title":{
					"en": "The Lookalike Herself",
					"kr": "그 닮은꼴의 정체",
					"jp": "そっくりさんの正体",
					"cn": "撞脸本尊",
					"ru": "Тот самый двойник"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 106-04.jpg",
				"created-at": "2023-07-10"
			},
			{
				"title":{
					"en": "Milletian · Raid",
					"kr": "밀레시안 · 레이드",
					"jp": "ミレシアン · レイド",
					"cn": "米列希安 · 团队副本",
					"ru": "Милезиан · Рейд"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 107-01.png",
				"created-at": "2023-07-17"
			},
			{
				"title":{
					"en": "Global Warming · A Harmful Bird",
					"kr": "온난화 · 해로운 새다",
					"jp": "温暖化 · 害鳥だ",
					"cn": "变暖 · 害鸟",
					"ru": "Потепление · Вредная птица"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 107-02.png",
				"created-at": "2023-07-17"
			},
			{
				"title":{
					"en": "The Actual Planter",
					"kr": "그 화분",
					"jp": "その植木鉢",
					"cn": "那个花盆",
					"ru": "Та самая кадка"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 107-03.jpg",
				"created-at": "2023-07-17"
			},
			{
				"title":{
					"en": "A Shift in Thinking · It All Leads to Marriage",
					"kr": "발상의 전환 · 기승전결혼",
					"jp": "発想の転換 · 結局は結婚",
					"cn": "转换思路 · 最后总是结婚",
					"ru": "Сменить взгляд · Всё к свадьбе"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 108-01.png",
				"created-at": "2023-07-25"
			},
			{
				"title":{
					"en": "Separating Meat from Bone · Medical Assistive Device",
					"kr": "뼈와 살을 분리 · 의료보조기기",
					"jp": "骨と肉を分離 · 医療補助機器",
					"cn": "骨肉分离 · 医疗辅助设备",
					"ru": "Отделить мясо от костей · Медицинский прибор"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 108-02.png",
				"created-at": "2023-07-25"
			},
			{
				"title":{
					"en": "Team Water Deer · What the Deer Means",
					"kr": "고라니 팀 · 고라니의 의미",
					"jp": "キバノロチーム · キバノロの意味",
					"cn": "獐子队 · 獐子的含义",
					"ru": "Команда оленей · Что значит олень"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 108-03.png",
				"created-at": "2023-07-25"
			},
			{
				"title":{
					"en": "EGO · Bad Timing",
					"kr": "에고 · 시기 부적절",
					"jp": "エゴ · 時期が悪い",
					"cn": "EGO · 时机不对",
					"ru": "ЭГО · Не время"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 108-04.png",
				"created-at": "2023-07-25"
			},
			{
				"title":{
					"en": "The Law of Demos · Greatest Profit for the Greatest Number",
					"kr": "시연의 법칙 · 최대 다수의 최대 이익",
					"jp": "デモの法則 · 最大多数の最大利益",
					"cn": "演示定律 · 最大多数的最大利益",
					"ru": "Закон демонстрации · Наибольшая выгода большинства"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 109-01.png",
				"created-at": "2023-08-06"
			},
			{
				"title":{
					"en": "The Age of Threats · Cost Price",
					"kr": "예고의 시대 · 원가",
					"jp": "予告の時代 · 原価",
					"cn": "预告时代 · 成本",
					"ru": "Эпоха угроз · Себестоимость"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 109-02.png",
				"created-at": "2023-08-06"
			},
			{
				"title":{
					"en": "Hogging It All · Can't Be Planned",
					"kr": "독식 · 계획 할 수 없는",
					"jp": "独り占め · 計画できない",
					"cn": "独吞 · 无法计划",
					"ru": "Всё себе · Не распланируешь"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 110-01.png",
				"created-at": "2023-08-13"
			},
			{
				"title":{
					"en": "Don't Eat Without Me · Coin Alchemist",
					"kr": "나만 빼고 먹지마 · 코인의 연금술사",
					"jp": "私抜きで食べないで · コインの錬金術師",
					"cn": "别背着我吃 · 炼币术师",
					"ru": "Не ешьте без меня · Криптоалхимик"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 110-02.png",
				"created-at": "2023-08-13"
			},
			{
				"title":{
					"en": "Where Did All That Material Come From · They Come on Their Own",
					"kr": "그 많던 소재들은 어디서 온걸까 · 알아서 찾아오더라",
					"jp": "あんなに多いネタはどこから来たのか · 勝手にやって来る",
					"cn": "那么多素材从哪儿来的 · 自己找上门",
					"ru": "Откуда взялись все эти сюжеты · Сами приходят"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 111-01.png",
				"created-at": "2023-08-28"
			},
			{
				"title":{
					"en": "Pros and Cons of Remote Work · How Remote Differs",
					"kr": "재택근무 장단점 · 재택근무 차이점",
					"jp": "在宅勤務の長所短所 · 在宅勤務の違い",
					"cn": "居家办公优缺点 · 居家办公的区别",
					"ru": "Плюсы и минусы удалёнки · Отличия удалёнки"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 111-02.png",
				"created-at": "2023-08-28"
			},
			{
				"title":{
					"en": "Self Cyber Undertaker · Grave Robbers",
					"kr": "셀프 사이버 장의사 · 무덤 도굴꾼",
					"jp": "セルフサイバー葬儀屋 · 墓荒らし",
					"cn": "自助网络入殓师 · 盗墓贼",
					"ru": "Кибергробовщик для себя · Расхитители гробниц"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 111-03.png",
				"created-at": "2023-08-28"
			},
			{
				"title":{
					"en": "Matured · Guide",
					"kr": "숙성 · 가이드",
					"jp": "熟成 · ガイド",
					"cn": "熟成 · 指南",
					"ru": "Выдержка · Гайд"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 112-01.png",
				"created-at": "2023-09-04"
			},
			{
				"title":{
					"en": "Go Ahead, Buy · Level of Polish",
					"kr": "구매 해 보시지 · 완성도",
					"jp": "買ってみな · 完成度",
					"cn": "有种就买 · 完成度",
					"ru": "Ну давай, купи · Проработка"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 112-02.png",
				"created-at": "2023-09-04"
			},
			{
				"title":{
					"en": "Lucky with Food · Class",
					"kr": "먹을 복 · 클라스",
					"jp": "食べ物運 · 格の違い",
					"cn": "口福 · 档次",
					"ru": "Везёт на еду · Класс"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 112-03.png",
				"created-at": "2023-09-04"
			},
			{
				"title":{
					"en": "Happy Reservist · Armor Penetration",
					"kr": "즐거운 예비군 · 방어 관통",
					"jp": "楽しい予備軍 · 防御貫通",
					"cn": "快乐预备役 · 穿透防御",
					"ru": "Весёлый резервист · Пробитие брони"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 113-01.png",
				"created-at": "2023-09-16"
			},
			{
				"title":{
					"en": "Urban Combat · Make Do with What You Have",
					"kr": "시가지 전투 · 이가 없으면 잇몸으로",
					"jp": "市街地戦闘 · 歯がなければ歯茎で",
					"cn": "巷战 · 没牙用牙龈",
					"ru": "Бой в городе · Нет зубов — есть дёсны"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 113-02.png",
				"created-at": "2023-09-16"
			},
			{
				"title":{
					"en": "Lighting Filter · The Upside of Comics",
					"kr": "빛 보정 · 만화의 순기능",
					"jp": "光の補正 · 漫画の効用",
					"cn": "光线滤镜 · 漫画的正面作用",
					"ru": "Эффект света · Польза комиксов"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 113-03.png",
				"created-at": "2023-09-16"
			},
			{
				"title":{
					"en": "Security and Safety in the AI Era · Lessons of Chat GPT and Europol's Innovation",
					"kr": "AI 시대의 보안과 안전 · Chat GPT의 시사점과 유로폴의 혁신활동",
					"jp": "AI時代のセキュリティと安全 · Chat GPTの示唆とユーロポールの革新活動",
					"cn": "AI时代的安全与保障 · Chat GPT的启示与欧洲刑警的创新",
					"ru": "Безопасность в эпоху ИИ · Уроки Chat GPT и инновации Европола"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 113-04.png",
				"created-at": "2023-09-16"
			},
			{
				"title":{
					"en": "Evolution of Online Abuse and Zepeto's Duty · [Active Forensics] From Spy Chips to the Dark Web",
					"kr": "온라인 악용의 진화와 제페토의 책임 · [능동적 포렌식] 스파이칩부터 다크웹까지",
					"jp": "オンライン悪用の進化とゼペットの責任 · [能動的フォレンジック]スパイチップからダークウェブまで",
					"cn": "网络滥用的演变与ZEPETO的责任 · [主动取证]从间谍芯片到暗网",
					"ru": "Эволюция онлайн-насилия и долг Zepeto · [Активная форензика] От чипов-шпионов до даркнета"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 113-05.png",
				"created-at": "2023-09-16"
			},
			{
				"title":{
					"en": "A New Model for International Law Enforcement Cooperation: CLOUD Act · Korea's Cyber Threat Trends and Changing Response",
					"kr": "법집행기관 간 국제협력을 위한 새로운 모델 : 클라우드 액트 · 한국의 사이버위협 동향과 대응전략 변화",
					"jp": "法執行機関の国際協力のための新モデル：クラウド法 · 韓国のサイバー脅威動向と対応戦略の変化",
					"cn": "执法机构国际合作的新模式：云法案 · 韩国网络威胁动向与应对策略变化",
					"ru": "Новая модель сотрудничества правоохранителей: CLOUD Act · Киберугрозы Кореи и смена стратегии"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 113-06.png",
				"created-at": "2023-09-16"
			},
			{
				"title":{
					"en": "Recent Targeted Attacks: Traits and Cases · Seek Death and You'll Live - The Endless War -",
					"kr": "최근 타겟형 공격의 특징과 사례 · 필사즉생 필생즉사 - 끝나지 않을 전쟁 -",
					"jp": "最近の標的型攻撃の特徴と事例 · 必死則生 必生則死 - 終わらない戦争 -",
					"cn": "近期定向攻击的特点与案例 · 必死则生 必生则死 - 不会结束的战争 -",
					"ru": "Целевые атаки: черты и примеры · Готов умереть — будешь жить - Бесконечная война -"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 113-07.png",
				"created-at": "2023-09-16"
			},
			{
				"title":{
					"en": "First Trip · Any Plans for Chuseok?",
					"kr": "첫 출장 · 추석 때 뭐하니",
					"jp": "初出張 · 秋夕は何する？",
					"cn": "首次出差 · 中秋干嘛呢",
					"ru": "Первая поездка · Планы на Чусок?"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 114-01.png",
				"created-at": "2023-09-25"
			},
			{
				"title":{
					"en": "Cartoon Blockchain · Digestion",
					"kr": "카툰 블록체인 · 소화",
					"jp": "漫画ブロックチェーン · 消化",
					"cn": "漫画区块链 · 消化",
					"ru": "Комикс-блокчейн · Пищеварение"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 114-02.png",
				"created-at": "2023-09-25"
			},
			{
				"title":{
					"en": "Cooked Nice and Cold · Block Size Exceeded",
					"kr": "차갑게 잘 익은 · 블록 용량 초과",
					"jp": "冷たくよく焼けた · ブロック容量超過",
					"cn": "冷冰冰地烤熟 · 区块容量超限",
					"ru": "Прожарка на холоде · Блок переполнен"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 114-03.png",
				"created-at": "2023-09-25"
			},
			{
				"title":{
					"en": "Give It Your All · Fruit Cut",
					"kr": "뭐든 열심히 · 과일컷",
					"jp": "何でも一生懸命 · フルーツカット",
					"cn": "凡事都要努力 · 水果头",
					"ru": "Старайся во всём · Фруктовая стрижка"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 115-01.png",
				"created-at": "2023-10-09"
			},
			{
				"title":{
					"en": "My Life Wasn't Wasted · About to Waste It",
					"kr": "인생 헛 살진 않음 · 곧 헛 살 예정",
					"jp": "人生無駄じゃなかった · もうすぐ無駄になる",
					"cn": "没白活 · 即将白活",
					"ru": "Жизнь не зря · Скоро будет зря"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 115-02.png",
				"created-at": "2023-10-09"
			},
			{
				"title":{
					"en": "The Tail Wags the Dog · Be Glad the Tail Is Small",
					"kr": "배보다 배꼽이 더 큼 · 배꼽이 작은걸 다행으로 여기십시오",
					"jp": "本末転倒 · これでも幸運と思いなさい",
					"cn": "本末倒置 · 请庆幸末不算大",
					"ru": "Овчинка дороже выделки · Радуйтесь, что выделка недорогая"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 115-03.png",
				"created-at": "2023-10-09"
			},
			{
				"title":{
					"en": "Default Security Settings · Where Do They All...",
					"kr": "기본 보안 설정 · 어디서 이렇게나...",
					"jp": "デフォルトのセキュリティ設定 · 一体どこから…",
					"cn": "默认安全设置 · 都从哪儿来的……",
					"ru": "Защита по умолчанию · Откуда столько..."
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 116-01.png",
				"created-at": "2023-10-15"
			},
			{
				"title":{
					"en": "The Side Road · Anyway, It's Styled",
					"kr": "갓길 · 아무튼 꾸민거임",
					"jp": "脇道 · とにかく着飾った",
					"cn": "岔路 · 反正打扮了",
					"ru": "Обочина · Но я же нарядил"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 116-02.png",
				"created-at": "2023-10-15"
			},
			{
				"title":{
					"en": "Work Never Ends · Fainting Disguised as Sleep",
					"kr": "일이 끊이지 않는 · 잠을 가장한 기절",
					"jp": "途切れない仕事 · 睡眠を装った気絶",
					"cn": "活儿不断 · 伪装成睡觉的昏厥",
					"ru": "Работа без конца · Обморок под видом сна"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 117-01.png",
				"created-at": "2023-11-06"
			},
			{
				"title":{
					"en": "Thanks to Sis · Thanks to Friends",
					"kr": "누나빨 · 지인빨",
					"jp": "姉のおかげ · 知人のおかげ",
					"cn": "姐姐加持 · 好友加持",
					"ru": "Спасибо сестре · Спасибо друзьям"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 117-02.png",
				"created-at": "2023-11-06"
			},
			{
				"title":{
					"en": "Main Quest · Wintering",
					"kr": "메인 퀘스트 · 겨울나기",
					"jp": "メインクエスト · 冬越し",
					"cn": "主线任务 · 过冬",
					"ru": "Главный квест · Зимовка"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 118-02.png",
				"created-at": "2023-11-13"
			},
			{
				"title":{
					"en": "Learning the Hard Way · Something Did Happen",
					"kr": "몸으로 배워요 · 아무 일도 있었다",
					"jp": "体で学ぶ · 何かあった",
					"cn": "用身体学习 · 什么事都有",
					"ru": "Учусь на себе · Что-то да случилось"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 119-01.png",
				"created-at": "2023-11-19"
			},
			{
				"title":{
					"en": "Silent Pressure · Based on Experience",
					"kr": "무언의 압박 · 경험을 토대로",
					"jp": "無言の圧力 · 経験を元に",
					"cn": "无言的压力 · 基于经验",
					"ru": "Молчаливое давление · Опираясь на опыт"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 119-02.png",
				"created-at": "2023-11-19"
			},
			{
				"title":{
					"en": "Double Meeting · Brainwashing",
					"kr": "더블 미팅 · 세뇌",
					"jp": "ダブルミーティング · 洗脳",
					"cn": "双重会议 · 洗脑",
					"ru": "Двойная встреча · Промывка мозгов"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 120-01.png",
				"created-at": "2023-11-26"
			},
			{
				"title":{
					"en": "KYC · Reactor",
					"kr": "KYC · Reactor",
					"jp": "KYC · Reactor",
					"cn": "KYC · Reactor",
					"ru": "KYC · Reactor"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 120-02.png",
				"created-at": "2023-11-26"
			},
			{
				"title":{
					"en": "Training by Being Pushed off a Cliff · Survived the Cliff Once Again",
					"kr": "절벽 아래로 밀치기식 교육 · 이번에도 절벽에서 살아남았다",
					"jp": "崖から突き落とす教育 · 今回も崖から生き残った",
					"cn": "推下悬崖式教育 · 这次也从悬崖活下来了",
					"ru": "Обучение толчком со скалы · И на этот раз уцелел на скале"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 121-01.png",
				"created-at": "2023-12-03"
			},
			{
				"title":{
					"en": "Is Luck Blooming? · Quick Handoff",
					"kr": "운이 피려나 · 빠르게 떠넘김",
					"jp": "運が開くかな · 素早く押し付け",
					"cn": "要转运了吗 · 迅速甩锅",
					"ru": "Удача расцветёт? · Быстро сплавить"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 121-02.png",
				"created-at": "2023-12-03"
			},
			{
				"title":{
					"en": "Tactical Flu · What Should We Do",
					"kr": "전술 독감 · 무엇을 해야 할까",
					"jp": "戦術インフルエンザ · 何をすべきか",
					"cn": "战术流感 · 该做什么呢",
					"ru": "Тактический грипп · Чем заняться"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 121-03.png",
				"created-at": "2023-12-03"
			},
			{
				"title":{
					"en": "Mining · Suffering",
					"kr": "채굴 · 고통받는",
					"jp": "採掘 · 苦しめられる",
					"cn": "挖矿 · 饱受折磨",
					"ru": "Майнинг · Страдалец"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 122-01.png",
				"created-at": "2023-12-10"
			},
			{
				"title":{
					"en": "He Can't PVP · Work, Hassan!",
					"kr": "그는 PVP를 못해 · 일해라, 핫산!",
					"jp": "彼はPVPができない · 働け、ハッサン！",
					"cn": "他玩不了PVP · 干活，哈桑！",
					"ru": "Он не умеет в PVP · Работай, Хасан!"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 122-02.png",
				"created-at": "2023-12-10"
			},
			{
				"title":{
					"en": "Empty Seat · Dud",
					"kr": "빈자리 · 꽝",
					"jp": "空席 · ハズレ",
					"cn": "空位 · 落空",
					"ru": "Пустое место · Мимо"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 123-01.png",
				"created-at": "2023-12-17"
			},
			{
				"title":{
					"en": "Pest to Guest · Jack of All Trades",
					"kr": "손놈 to 손님 · 잡캐",
					"jp": "迷惑客 to お客様 · 器用貧乏",
					"cn": "刁客 to 贵客 · 杂学角色",
					"ru": "Из нахала в гости · Мастер на все руки"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 123-02.png",
				"created-at": "2023-12-17"
			},
			{
				"title":{
					"en": "Christmas · The Coin Market",
					"kr": "크리스마스 · 코인장",
					"jp": "クリスマス · コイン市場",
					"cn": "圣诞节 · 币市",
					"ru": "Рождество · Рынок крипты"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 124-01.png",
				"created-at": "2023-12-29"
			},
			{
				"title":{
					"en": "Hunting for Ideas · Character Design",
					"kr": "소재 몰색 · 캐릭터 디자인",
					"jp": "ネタ探し · キャラクターデザイン",
					"cn": "寻找素材 · 角色设计",
					"ru": "Поиск темы · Дизайн персонажа"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 124-02.png",
				"created-at": "2023-12-29"
			},
			{
				"title":{
					"en": "Picking an Art Style · Next Target",
					"kr": "그림체 선정 · 다음 대상",
					"jp": "画風選び · 次のターゲット",
					"cn": "选择画风 · 下一个目标",
					"ru": "Выбор стиля · Следующая цель"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 124-03.png",
				"created-at": "2023-12-29"
			},
			{
				"title":{
					"en": "Snack Sense · Hello world",
					"kr": "다과 센스 · Hello world",
					"jp": "お菓子のセンス · Hello world",
					"cn": "茶点品味 · Hello world",
					"ru": "Вкус к снекам · Hello world"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 125-01.png",
				"created-at": "2024-01-14"
			},
			{
				"title":{
					"en": "Work Review 2 · Work Position 2",
					"kr": "업무 평가서 2 · 업무 포지션 2",
					"jp": "業務評価書2 · 業務ポジション2",
					"cn": "工作评估表2 · 工作定位2",
					"ru": "Оценка работы 2 · Рабочая роль 2"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 126-01.png",
				"created-at": "2024-01-21"
			},
			{
				"title":{
					"en": "ISMS-P · Critical Thinking DLC",
					"kr": "ISMS-P · 비판적 사고 DLC",
					"jp": "ISMS-P · 批判的思考DLC",
					"cn": "ISMS-P · 批判性思维DLC",
					"ru": "ISMS-P · DLC «Критика»"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 126-02.png",
				"created-at": "2024-01-21"
			},
			{
				"title":{
					"en": "Emoticon Review · Next Unearned Income",
					"kr": "이모티콘 심사 · 다음 불로소득",
					"jp": "スタンプ審査 · 次の不労所得",
					"cn": "表情包审核 · 下一份不劳所得",
					"ru": "Проверка стикеров · Следующий пассивный доход"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 127-01.png",
				"created-at": "2024-01-29"
			},
			{
				"title":{
					"en": "Craving Not Working · Meditation",
					"kr": "불로 마렵다 · 명상",
					"jp": "不労がしたい · 瞑想",
					"cn": "好想不劳而获 · 冥想",
					"ru": "Хочу не работать · Медитация"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 127-02.png",
				"created-at": "2024-01-29"
			},
			{
				"title":{
					"en": "Value Isn't Proportional to Time Invested · Oops, I Hit John Wick",
					"kr": "가치는 투자 시간에 비례하지 않는다 · 때리고 보니 존윅",
					"jp": "価値は投資時間に比例しない · 殴ったらジョン・ウィック",
					"cn": "价值与投入时间不成正比 · 打完才知是John Wick",
					"ru": "Ценность не зависит от затраченного времени · Ударил — а это Джон Уик"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 128-01.png",
				"created-at": "2024-02-04"
			},
			{
				"title":{
					"en": "Graveyard View · I'm Scared of Interns",
					"kr": "묘지뷰 · 나는 인턴이 무서워요",
					"jp": "墓地ビュー · 私はインターンが怖い",
					"cn": "墓景房 · 我害怕实习生",
					"ru": "Вид на кладбище · Я боюсь стажёров"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 128-02.png",
				"created-at": "2024-02-04"
			},
			{
				"title":{
					"en": "Last Day · Worrying 2024",
					"kr": "마지막 날 · 걱정되는 2024",
					"jp": "最終日 · 心配な2024",
					"cn": "最后一天 · 令人担心的2024",
					"ru": "Последний день · Тревожный 2024"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 129-01.png",
				"created-at": "2024-02-10"
			},
			{
				"title":{
					"en": "The Culturally Challenged · The Survivor Is Strong",
					"kr": "문화약자 계층 · 살아 남은자가 강하다",
					"jp": "文化弱者層 · 生き残った者が強い",
					"cn": "文化弱势群体 · 幸存者才是强者",
					"ru": "Культурно отсталый · Силён тот, кто выжил"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 129-02.png",
				"created-at": "2024-02-10"
			},
			{
				"title":{
					"en": "Fine Without Him · Two CEOs",
					"kr": "없어도 잘 함 · 대표님이 둘",
					"jp": "いなくても平気 · 代表が二人",
					"cn": "不在也挺好 · 两个代表",
					"ru": "И без него хорошо · Два гендира"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 130-02.png",
				"created-at": "2024-02-20"
			},
			{
				"title":{
					"en": "A Job Everyone Discourages · Dependency Injection",
					"kr": "뜯어 말리는 직업 · 의존성 주입",
					"jp": "全力で止められる職業 · 依存性注入",
					"cn": "人人劝阻的职业 · 依赖注入",
					"ru": "Профессия, от которой отговаривают · Внедрение зависимости"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 130-03.png",
				"created-at": "2024-02-20"
			},
			{
				"title":{
					"en": "Business Trip Fatigue · Fruit Dividend",
					"kr": "출장 피로 · 과일 배당",
					"jp": "出張疲れ · 果物配当",
					"cn": "出差疲劳 · 水果分红",
					"ru": "Усталость от поездок · Фруктовые дивиденды"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 131-01.png",
				"created-at": "2024-02-26"
			},
			{
				"title":{
					"en": "Learning Never Ends · Direct Donation Idea",
					"kr": "배움은 끝이 없다 · 직접적 기부 아이디어",
					"jp": "学びに終わりはない · 直接的な寄付アイデア",
					"cn": "学无止境 · 直接捐赠点子",
					"ru": "Учиться никогда не поздно · Идея прямой помощи"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 131-02.png",
				"created-at": "2024-02-26"
			},
			{
				"title":{
					"en": "Desperation · Coordinate Error",
					"kr": "간절함 · 좌표 오류",
					"jp": "切実さ · 座標エラー",
					"cn": "迫切 · 坐标错误",
					"ru": "Отчаяние · Ошибка координат"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 132-01.png",
				"created-at": "2024-03-18"
			},
			{
				"title":{
					"en": "The Importance of Records · Don't Be Like Me",
					"kr": "기록의 중요성 · 저처럼 되지 마세요",
					"jp": "記録の重要性 · 私みたいにならないで",
					"cn": "记录的重要性 · 别变成我这样",
					"ru": "Важность записей · Не будьте как я"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 132-02.png",
				"created-at": "2024-03-18"
			},
			{
				"title":{
					"en": "First Impression · First-First Impression",
					"kr": "첫 인상 · 첫첫 인상",
					"jp": "第一印象 · 第一の第一印象",
					"cn": "第一印象 · 第一第一印象",
					"ru": "Первое впечатление · Самое первое впечатление"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 133-01.png",
				"created-at": "2024-04-06"
			},
			{
				"title":{
					"en": "The Boy Who Cried Wolf · T",
					"kr": "양치기 소년 · T",
					"jp": "オオカミ少年 · T",
					"cn": "狼来了的孩子 · T",
					"ru": "Мальчик, кричавший «Волки!» · T"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 133-02.png",
				"created-at": "2024-04-06"
			},
			{
				"title":{
					"en": "Vacation 1 · Vacation 2",
					"kr": "휴1가 · 휴2가",
					"jp": "休1暇 · 休2暇",
					"cn": "休1假 · 休2假",
					"ru": "Отпуск 1 · Отпуск 2"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 134-01.png",
				"created-at": "2024-04-21"
			},
			{
				"title":{
					"en": "The Hardest Language in the World · AI Does the Tricks, Others Get the Money",
					"kr": "세상에서 가장 어려운 언어 · 재주는 AI가 넘고 돈은 되놈이 번다",
					"jp": "世界で一番難しい言語 · 芸はAIがして金は他人が稼ぐ",
					"cn": "世界上最难的语言 · AI耍把戏，别人赚钱",
					"ru": "Самый трудный язык в мире · Трюки делает ИИ, а деньги — хозяину"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 134-02.png",
				"created-at": "2024-04-21"
			},
			{
				"title":{
					"en": "Archaeology · JS-Based Service",
					"kr": "고고학 · JS 기반 서비스",
					"jp": "考古学 · JSベースのサービス",
					"cn": "考古学 · 基于JS的服务",
					"ru": "Археология · Сервис на JS"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 135-01.png",
				"created-at": "2024-05-04"
			},
			{
				"title":{
					"en": "May · 1M Won Challenge",
					"kr": "5월 · 100만원 챌린지",
					"jp": "5月 · 100万ウォンチャレンジ",
					"cn": "5月 · 100万韩元挑战",
					"ru": "Май · Челлендж на 1 млн вон"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 135-02.png",
				"created-at": "2024-05-04"
			},
			{
				"title":{
					"en": "Restoring Relics · Nuri Cops",
					"kr": "유물 복구 · 누리캅스",
					"jp": "遺物の復元 · ヌリキャップス",
					"cn": "文物修复 · Nuri Cops",
					"ru": "Реставрация · «Нури Копс»"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 136-01.png",
				"created-at": "2024-05-11"
			},
			{
				"title":{
					"en": "The Paradox of Learning · 1000% Bad Child",
					"kr": "배움의 역설 · 불효1000%",
					"jp": "学びの逆説 · 親不孝1000%",
					"cn": "学习的悖论 · 不孝1000%",
					"ru": "Парадокс учения · Плохое чадо 1000%"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 137-01.png",
				"created-at": "2024-05-20"
			},
			{
				"title":{
					"en": "Buddha's Birthday · Pallet Town",
					"kr": "부처님 오신날 · 태초마을",
					"jp": "お釈迦様の誕生日 · マサラタウン",
					"cn": "佛诞节 · 真新镇",
					"ru": "День Будды · Паллет-Таун"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 137-02.png",
				"created-at": "2024-05-20"
			},
			{
				"title":{
					"en": "No Idea When We'll Eat · Title Mismatch",
					"kr": "언제 먹을지 모름 · 칭호 불일치",
					"jp": "いつ食べるか不明 · 称号不一致",
					"cn": "不知何时能吃 · 称号不符",
					"ru": "Неизвестно, когда поедим · Звание не то"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 138-01.png",
				"created-at": "2024-06-03"
			},
			{
				"title":{
					"en": "Not-a-Sunflower · Reuse",
					"kr": "해 안바라기 · 재사용",
					"jp": "向かぬ日葵 · 再利用",
					"cn": "不向日葵 · 重复利用",
					"ru": "Неподсолнух · Повторное использование"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 138-02.png",
				"created-at": "2024-06-03"
			},
			{
				"title":{
					"en": "Time Machine · A Leading Question as Natural as Breathing",
					"kr": "타임머신 · 숨쉬듯이 자연스러운 유도심문",
					"jp": "タイムマシン · 息をするように自然な誘導尋問",
					"cn": "时光机 · 自然如呼吸的诱导提问",
					"ru": "Машина времени · Наводящий вопрос, лёгкий как дыхание"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 139-01.png",
				"created-at": "2024-06-24"
			},
			{
				"title":{
					"en": "Self-Directed Learning · Maybe It's Already Begun",
					"kr": "자기주도학습 · 이미 시작되었을지도",
					"jp": "自己主導学習 · もう始まっているかも",
					"cn": "自主学习 · 也许已经开始了",
					"ru": "Самообучение · Может, уже началось"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 139-02.png",
				"created-at": "2024-06-24"
			},
			{
				"title":{
					"en": "Overqualified · Underqualified",
					"kr": "오버스펙 · 언더스펙",
					"jp": "オーバースペック · アンダースペック",
					"cn": "资历过剩 · 资历不足",
					"ru": "Сверхквалификация · Недоквалификация"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 140-01.png",
				"created-at": "2024-07-01"
			},
			{
				"title":{
					"en": "No Subordinates · The Weakest",
					"kr": "아랫사람 없음 · 최약체",
					"jp": "部下なし · 最弱",
					"cn": "没有下属 · 最弱者",
					"ru": "Без подчинённых · Слабейший"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 140-02.png",
				"created-at": "2024-07-01"
			},
			{
				"title":{
					"en": "Three Kingdoms · Guaranteed Effect",
					"kr": "삼국지 · 효과 보장",
					"jp": "三国志 · 効果保証",
					"cn": "三国志 · 效果保证",
					"ru": "Троецарствие · Эффект гарантирован"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 141-01.png",
				"created-at": "2024-07-08"
			},
			{
				"title":{
					"en": "How to Measure · Something in Common",
					"kr": "측정 방법 · 공통점",
					"jp": "測定方法 · 共通点",
					"cn": "测定方法 · 共同点",
					"ru": "Способ измерения · Общее"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 142-01.png",
				"created-at": "2024-07-15"
			},
			{
				"title":{
					"en": "So Far Away · Body Weight",
					"kr": "멀고도 먼 · 몸무게",
					"jp": "遥か遠い · 体重",
					"cn": "遥远又遥远 · 体重",
					"ru": "Так далеко · Вес"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 142-02.png",
				"created-at": "2024-07-15"
			},
			{
				"title":{
					"en": "Start of a Disaster · Born Sweet",
					"kr": "재앙 초입 · 태생부터 단맛",
					"jp": "災厄の入口 · 生まれつき甘い",
					"cn": "灾难伊始 · 天生就甜",
					"ru": "Начало бедствия · Сладкая с рождения"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 143-01.png",
				"created-at": "2024-07-28"
			},
			{
				"title":{
					"en": "Blisters · Why Don't You Have One?",
					"kr": "물집 · 왜 없어요?",
					"jp": "水ぶくれ · なぜいないの？",
					"cn": "水泡 · 为什么没有？",
					"ru": "Мозоли · Почему нет?"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 145-01.png",
				"created-at": "2024-10-06"
			},
			{
				"title":{
					"en": "Once Upon a Time · I Dweamt of a Ghost",
					"kr": "옛날 옛적에 · 기싱꿈 꿔써",
					"jp": "昔々 · おばけの夢みたの",
					"cn": "很久很久以前 · 梦到鬼鬼了",
					"ru": "Давным-давно · Мне пвиснився пвизрак"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 145-02.png",
				"created-at": "2024-10-06"
			},
			{
				"title":{
					"en": "Early? Leave · Physical Hacking",
					"kr": "조?기 퇴근 · 물리 해킹",
					"jp": "早？退 · 物理ハッキング",
					"cn": "提？早下班 · 物理黑客",
					"ru": "Ранний? уход · Физический взлом"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 146-01.png",
				"created-at": "2024-10-27"
			},
			{
				"title":{
					"en": "Sleeping at Attention · Funeral Business Profits",
					"kr": "정자세 수면 · 장례 업체 이윤",
					"jp": "正しい姿勢の睡眠 · 葬儀業者の利益",
					"cn": "端正睡姿 · 殡葬公司的利润",
					"ru": "Сон по стойке смирно · Прибыль похоронщиков"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 146-02.png",
				"created-at": "2024-10-27"
			},
			{
				"title":{
					"en": "On-site Work · US Presidential Election",
					"kr": "상주 근무 · 미국 대선",
					"jp": "常駐勤務 · 米大統領選",
					"cn": "驻场工作 · 美国大选",
					"ru": "Работа на выезде · Выборы в США"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 147-01.png",
				"created-at": "2024-11-16"
			},
			{
				"title":{
					"en": "Slow at Work · Applying to College",
					"kr": "느린 업무 처리 · 입학 원서 제출",
					"jp": "遅い仕事処理 · 入学願書の提出",
					"cn": "工作太慢 · 提交入学申请",
					"ru": "Медленная работа · Заявление в вуз"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 148-01.png",
				"created-at": "2024-12-08"
			},
			{
				"title":{
					"en": "Elder Abuse · Monk Fruit",
					"kr": "노인학대 · 나한과",
					"jp": "老人虐待 · 羅漢果",
					"cn": "虐待老人 · 罗汉果",
					"ru": "Насилие над стариками · Архат"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 149-01.png",
				"created-at": "2024-12-15"
			},
			{
				"title":{
					"en": "Foresight · The Perfect PC Password",
					"kr": "선견지명 · 완벽한 PC 암호",
					"jp": "先見の明 · 完璧なPCパスワード",
					"cn": "先见之明 · 完美的电脑密码",
					"ru": "Прозорливость · Идеальный пароль"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 149-02.png",
				"created-at": "2024-12-15"
			},
			{
				"title":{
					"en": "The Weakest · I'm Satisfied",
					"kr": "최약체 · 나는 만족해",
					"jp": "最弱 · 私は満足",
					"cn": "最弱者 · 我很满意",
					"ru": "Самый слабый · Я доволен"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 150-01.png",
				"created-at": "2024-12-22"
			},
			{
				"title":{
					"en": "Invasion from the Past · Herbivore Stomach",
					"kr": "과거로 부터의 침공 · 초식성 위장",
					"jp": "過去からの侵攻 · 草食性の胃",
					"cn": "来自过去的入侵 · 食草性肠胃",
					"ru": "Вторжение из прошлого · Травоядный желудок"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 150-02.png",
				"created-at": "2024-12-22"
			},
			{
				"title":{
					"en": "A Waste of Ingredients · Tropical Famine Crop",
					"kr": "재료낭비 · 열대 구황작물",
					"jp": "材料の無駄 · 熱帯の救荒作物",
					"cn": "浪费食材 · 热带救荒作物",
					"ru": "Перевод продуктов · Тропическая культура от голода"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 151-01.png",
				"created-at": "2024-12-30"
			},
			{
				"title":{
					"en": "Main Quest Begins · Come to Think of It",
					"kr": "메인퀘 시작 · 생각해 보면",
					"jp": "メインクエスト開始 · 考えてみれば",
					"cn": "主线任务开始 · 仔细想想",
					"ru": "Начало главного квеста · Если подумать"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 151-02.png",
				"created-at": "2024-12-30"
			},
			{
				"title":{
					"en": "Prosperity · Devoted Fan",
					"kr": "번창 · 열성 팬",
					"jp": "繁盛 · 熱狂的ファン",
					"cn": "兴旺 · 狂热粉丝",
					"ru": "Процветание · Ярая фанатка"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 152-01.png",
				"created-at": "2025-01-12"
			},
			{
				"title":{
					"en": "Donation Angel · Fair Price",
					"kr": "기부 천사 · 정당한 대가",
					"jp": "寄付の天使 · 正当な対価",
					"cn": "捐款天使 · 合理的报酬",
					"ru": "Ангел-благотворитель · Справедливая цена"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 152-02.png",
				"created-at": "2025-01-12"
			},
			{
				"title":{
					"en": "Pandora's Box · Memory-Erasing Hardware",
					"kr": "판도라의 상자 · 기억을 지우는 하드웨어",
					"jp": "パンドラの箱 · 記憶を消すハードウェア",
					"cn": "潘多拉的盒子 · 消除记忆的硬件",
					"ru": "Ящик Пандоры · Железо, стирающее память"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 153-01.png",
				"created-at": "2025-01-25"
			},
			{
				"title":{
					"en": "Teacher Knows Everything · So Much I Want to Learn",
					"kr": "선생님은 모든걸 알고 계신대 · 배우고 싶은게 너무 많아",
					"jp": "先生は何でも知っている · 学びたい事が多すぎる",
					"cn": "老师什么都知道 · 想学的太多了",
					"ru": "Учитель знает всё · Столько хочется изучить"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 153-02.png",
				"created-at": "2025-01-25"
			},
			{
				"title":{
					"en": "Praise Makes Even AI Dance · Drunken Truth",
					"kr": "칭찬은 AI도 춤추게 한다 · 취중진담",
					"jp": "褒めればAIも踊りだす · 酔った本音",
					"cn": "表扬能让AI也跳舞 · 酒后吐真言",
					"ru": "От похвалы и ИИ запляшет · Что у пьяного на языке"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 154-01.png",
				"created-at": "2025-03-17"
			},
			{
				"title":{
					"en": "Thankyou for your service · What I'm Good At",
					"kr": "Thankyou for your service · 잘 하는거",
					"jp": "Thankyou for your service · 得意なこと",
					"cn": "Thankyou for your service · 擅长的事",
					"ru": "Thankyou for your service · В чём я хорош"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 155-01.png",
				"created-at": "2025-04-07"
			},
			{
				"title":{
					"en": "Hell · Uh-oh... Being Replaced...",
					"kr": "지옥 · 어어... 대체된다...",
					"jp": "地獄 · ああ…代替される…",
					"cn": "地狱 · 呃呃……要被取代了……",
					"ru": "Ад · Ой-ой... Меня заменят..."
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 155-02.png",
				"created-at": "2025-04-07"
			},
			{
				"title":{
					"en": "The Type Who Makes Work · Leaving a Footprint",
					"kr": "일을 만드는 타입 · 발자취 남기기",
					"jp": "仕事を作るタイプ · 足跡を残す",
					"cn": "没活找活型 · 留下足迹",
					"ru": "Сам себе найдёт работу · Оставить след"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 156-01.png",
				"created-at": "2025-04-26"
			},
			{
				"title":{
					"en": "Wrong Choice of Words · Boldness",
					"kr": "단어 선택 실패 · 패기",
					"jp": "言葉選びの失敗 · 覇気",
					"cn": "用词失误 · 霸气",
					"ru": "Неудачные слова · Дерзость"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 156-02.png",
				"created-at": "2025-04-26"
			},
			{
				"title":{
					"en": "Relief · Financial Incident",
					"kr": "안도 · 금융 사고",
					"jp": "安堵 · 金融事故",
					"cn": "安心 · 金融事故",
					"ru": "Облегчение · Финансовый сбой"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 156-03.png",
				"created-at": "2025-04-26"
			},
			{
				"title":{
					"en": "Was It So? · Social Contribution",
					"kr": "그랬나? · 사회 공헌",
					"jp": "そうだったか？ · 社会貢献",
					"cn": "是这样吗？ · 社会贡献",
					"ru": "Разве? · Вклад в общество"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 157-01.png",
				"created-at": "2025-05-11"
			},
			{
				"title":{
					"en": "Graded on a Curve? · Low-Power Farm",
					"kr": "상대 평가? · 저전력 팜",
					"jp": "相対評価？ · 低電力ファーム",
					"cn": "相对评分？ · 低功耗农场",
					"ru": "Оценка по кривой? · Экоферма"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 157-02.png",
				"created-at": "2025-05-11"
			},
			{
				"title":{
					"en": "Pure Will to Learn · Pressure x100",
					"kr": "순수한 배움 의지 · 부담 백배",
					"jp": "純粋な学ぶ意志 · プレッシャー百倍",
					"cn": "纯粹的求学心 · 压力百倍",
					"ru": "Чистая тяга к знаниям · Давление ×100"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 158-01.png",
				"created-at": "2025-08-16"
			},
			{
				"title":{
					"en": "Insider · Outsider",
					"kr": "내부자 · 외부자",
					"jp": "内部者 · 外部者",
					"cn": "内部人 · 外部人",
					"ru": "Свои · Чужой"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 158-02.png",
				"created-at": "2025-08-16"
			},
			{
				"title":{
					"en": "Blessed with Sleep · I'm Scared",
					"kr": "수면 복 · 나 무서워",
					"jp": "睡眠の福 · 私こわい",
					"cn": "睡眠福气 · 我好怕",
					"ru": "Дар сна · Мне страшно"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 158-03.png",
				"created-at": "2025-08-16"
			},
			{
				"title":{
					"en": "Problem Setter's Paradox · Simply Light",
					"kr": "출제자 패러독스 · 그저 빛",
					"jp": "出題者のパラドックス · ただただ光",
					"cn": "出题者悖论 · 简直是光",
					"ru": "Парадокс автора задач · Просто свет"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 159-01.png",
				"created-at": "2025-09-15"
			},
			{
				"title":{
					"en": "Hidden Problems · Download Issue",
					"kr": "숨겨진 문제 · 다운로드 이슈",
					"jp": "隠された問題 · ダウンロード問題",
					"cn": "隐藏的问题 · 下载问题",
					"ru": "Скрытые задачи · Проблема загрузки"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 159-02.png",
				"created-at": "2025-09-15"
			},
			{
				"title":{
					"en": "Knows Good Food · I'm Not a Robot",
					"kr": "맛 잘 알 · 로봇이 아닙니다",
					"jp": "味が分かる人 · ロボットではありません",
					"cn": "懂吃的人 · 我不是机器人",
					"ru": "Знаток вкусного · Я не робот"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 159-03.png",
				"created-at": "2025-09-15"
			},
			{
				"title":{
					"en": "Crashing Class Again · Smi?shi?ng",
					"kr": "2차 도강 · 스?미?싱",
					"jp": "2度目の潜り受講 · ス?ミッシ?ング",
					"cn": "第二次蹭课 · 短？信？诈骗",
					"ru": "Снова на чужой лекции · Сми?ши?нг"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 160-01.png",
				"created-at": "2025-09-20"
			},
			{
				"title":{
					"en": "Very Unprepared · Strategy Meeting",
					"kr": "매우 준비 안됨 · 작전회의",
					"jp": "全く準備できてない · 作戦会議",
					"cn": "完全没准备 · 作战会议",
					"ru": "Совсем не готов · Военный совет"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 160-02.png",
				"created-at": "2025-09-20"
			},
			{
				"title":{
					"en": "In Reverse · Possibility",
					"kr": "반대로 · 가능성",
					"jp": "逆に · 可能性",
					"cn": "反过来 · 可能性",
					"ru": "Наоборот · Возможность"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 161-01.png",
				"created-at": "2025-09-29"
			},
			{
				"title":{
					"en": "Aeroponics · Sublimation Printing",
					"kr": "분무 재배 · 승화 인쇄",
					"jp": "噴霧栽培 · 昇華印刷",
					"cn": "雾培 · 热升华印刷",
					"ru": "Аэропоника · Сублимация"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 161-02.png",
				"created-at": "2025-09-29"
			},
			{
				"title":{
					"en": "Consideration · Flag",
					"kr": "배려 · 플래그",
					"jp": "気遣い · フラグ",
					"cn": "体贴 · Flag",
					"ru": "Деликатность · Флаг"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 162-01.png",
				"created-at": "2025-10-11"
			},
			{
				"title":{
					"en": "Sharing the Seat · Hard to Get a Meal",
					"kr": "합석 · 밥 먹기 힘듦",
					"jp": "相席 · ご飯を食べるのは大変",
					"cn": "拼桌 · 吃饭真难",
					"ru": "За одним столом · Поесть непросто"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 162-02.png",
				"created-at": "2025-10-11"
			},
			{
				"title":{
					"en": "If You're Not Handy · Everyone's Too Young",
					"kr": "손재주가 없으면 · 다들 너무 젊어",
					"jp": "不器用なら · みんな若すぎる",
					"cn": "手不巧的话 · 大家都太年轻",
					"ru": "Если руки не оттуда · Все слишком молоды"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 163-01.png",
				"created-at": "2025-10-18"
			},
			{
				"title":{
					"en": "Dev Stream · Dev Expiration Date",
					"kr": "개발 방송 · 개발 소비기한",
					"jp": "開発配信 · 開発の消費期限",
					"cn": "开发直播 · 开发保质期",
					"ru": "Стрим разработки · Срок годности"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 163-02.png",
				"created-at": "2025-10-18"
			},
			{
				"title":{
					"en": "Starting Small · Beware of Anomalies",
					"kr": "작은 일 부터 · 괴이 주의",
					"jp": "小さな事から · 怪異に注意",
					"cn": "从小事做起 · 小心怪异",
					"ru": "Начать с малого · Осторожно: аномалии"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 164-01.png",
				"created-at": "2025-10-26"
			},
			{
				"title":{
					"en": "Maphack · The Rich Get Richer",
					"kr": "맵핵 · 부익부 빈익빈",
					"jp": "マップハック · 富む者は富む",
					"cn": "全图挂 · 富者愈富",
					"ru": "Мапхак · Богатые богатеют"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 164-02.png",
				"created-at": "2025-10-26"
			},
			{
				"title":{
					"en": "Tail Bigger Than the Dog · Botchimization",
					"kr": "배 보다 배꼽 · 발적화",
					"jp": "本末転倒 · 最悪化",
					"cn": "本末倒置 · 负优化",
					"ru": "Овчинка дороже выделки · Деоптимизация"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 165-01.png",
				"created-at": "2025-11-03"
			},
			{
				"title":{
					"en": "Just Buy Them · Born to Wander",
					"kr": "그냥 사 드세요 · 역마살",
					"jp": "普通に買って食べて · 放浪の星",
					"cn": "直接买来吃吧 · 奔波命",
					"ru": "Просто купите · Охота к перемене мест"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 165-02.png",
				"created-at": "2025-11-03"
			},
			{
				"title":{
					"en": "Antibiotic Skin · Conspicuous",
					"kr": "항생 피부 · 눈에 띄는",
					"jp": "抗生肌 · 目立つ",
					"cn": "抗生素皮肤 · 显眼",
					"ru": "Антибиотик для кожи · Приметный"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 166-01.png",
				"created-at": "2025-11-10"
			},
			{
				"title":{
					"en": "Speed of Spread · The Streaming Market",
					"kr": "전파 속도 · 방송 시장",
					"jp": "拡散速度 · 配信市場",
					"cn": "传播速度 · 直播市场",
					"ru": "Скорость распространения · Рынок стримов"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 166-02.png",
				"created-at": "2025-11-10"
			},
			{
				"title":{
					"en": "Networking Party · Making Business Cards",
					"kr": "네트워킹 파티 · 명함 제작",
					"jp": "ネットワーキングパーティー · 名刺作り",
					"cn": "社交派对 · 制作名片",
					"ru": "Нетворкинг-вечеринка · Визитки"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 167-01.png",
				"created-at": "2025-11-16"
			},
			{
				"title":{
					"en": "Supplies · Frail Supplies",
					"kr": "보급품 · 골골품",
					"jp": "補給品 · 病弱品",
					"cn": "补给品 · 病弱品",
					"ru": "Припасы · Припасы хворого"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 167-02.png",
				"created-at": "2025-11-16"
			},
			{
				"title":{
					"en": "Just in Case, Twice · A Changed Person",
					"kr": "만일의 만일 대비 · 사람이 달라짐",
					"jp": "万が一の万が一に備え · 人が変わった",
					"cn": "以防万一的万一 · 换了个人",
					"ru": "На самый крайний случай · Другой человек"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 167-03.png",
				"created-at": "2025-11-16"
			},
			{
				"title":{
					"en": "G-Star: The Plan · G-Star: The Reality",
					"kr": "G-Star 계획 · G-Star 현실",
					"jp": "G-Star 計画 · G-Star 現実",
					"cn": "G-Star 计划 · G-Star 现实",
					"ru": "G-Star: план · G-Star: реальность"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 167-04.png",
				"created-at": "2025-11-16"
			},
			{
				"title":{
					"en": "Cosplay · Game Traits",
					"kr": "코스프레 · 게임 특징",
					"jp": "コスプレ · ゲームの特徴",
					"cn": "角色扮演 · 游戏特点",
					"ru": "Косплей · Особенности игр"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 167-05.png",
				"created-at": "2025-11-16"
			},
			{
				"title":{
					"en": "No Accidents, Please · Paparazzi",
					"kr": "사고는 안돼요 · 파파라치",
					"jp": "事故はダメです · パパラッチ",
					"cn": "不能出事故 · 狗仔队",
					"ru": "Только без аварий · Папарацци"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 168-01.png",
				"created-at": "2025-11-22"
			},
			{
				"title":{
					"en": "Luckily It Went Well · Behind the Problems",
					"kr": "다행히 잘 끝남 · 출제 비하인드",
					"jp": "無事に終わった · 出題の裏話",
					"cn": "还好顺利结束 · 出题幕后",
					"ru": "К счастью, обошлось · За кулисами задач"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 168-02.png",
				"created-at": "2025-11-22"
			},
			{
				"title":{
					"en": "The Victim · Asking for Solutions",
					"kr": "피해자 · 풀이 문의",
					"jp": "被害者 · 解説の問い合わせ",
					"cn": "受害者 · 求题解",
					"ru": "Жертва · Где разборы?"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 168-03.png",
				"created-at": "2025-11-22"
			},
			{
				"title":{
					"en": "Way More Than Expected · Beyond Expectations",
					"kr": "생각보다 훨씬 많음 · 예상을 뛰어넘는",
					"jp": "思ったよりずっと多い · 予想を超える",
					"cn": "比想象的多得多 · 超出预料",
					"ru": "Куда больше, чем думал · Сверх ожиданий"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 168-04.png",
				"created-at": "2025-11-22"
			},
			{
				"title":{
					"en": "Double Vision · Copper Golem",
					"kr": "겹쳐 보임 · 구리 골렘",
					"jp": "重なって見える · 銅のゴーレム",
					"cn": "重影 · 铜傀儡",
					"ru": "Как две капли · Медный голем"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 169-01_001.png",
				"created-at": "2025-11-30"
			},
			{
				"title":{
					"en": "Responsive Design · What Are You Making?",
					"kr": "반응형 디자인 · 뭐 만듦?",
					"jp": "レスポンシブデザイン · 何作ってるの？",
					"cn": "响应式设计 · 在做什么？",
					"ru": "Адаптивный дизайн · Что делаешь?"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 169-02_001.png",
				"created-at": "2025-11-30"
			},
			{
				"title":{
					"en": "Optimization · Computation",
					"kr": "최적화 · 연산",
					"jp": "最適化 · 演算",
					"cn": "优化 · 运算",
					"ru": "Оптимизация · Вычисления"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 170-01.png",
				"created-at": "2025-12-07"
			},
			{
				"title":{
					"en": "Images · Video",
					"kr": "이미지 · 동영상",
					"jp": "画像 · 動画",
					"cn": "图片 · 视频",
					"ru": "Картинки · Видео"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 170-02.png",
				"created-at": "2025-12-07"
			},
			{
				"title":{
					"en": "Modeling · Audio",
					"kr": "모델링 · 음원",
					"jp": "モデリング · 音源",
					"cn": "建模 · 音频",
					"ru": "Моделирование · Аудио"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 170-03.png",
				"created-at": "2025-12-07"
			},
			{
				"title":{
					"en": "One Surprise After Another · John doe",
					"kr": "연속 돌발상황 · John doe",
					"jp": "突発事態の連続 · John doe",
					"cn": "突发状况连连 · John doe",
					"ru": "Сплошные сюрпризы · John doe"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 171-01.png",
				"created-at": "2025-12-14"
			},
			{
				"title":{
					"en": "The Praised Onion · Daily Rhythm",
					"kr": "칭찬 양파 · 생활패턴",
					"jp": "褒められタマネギ · 生活リズム",
					"cn": "表扬洋葱 · 作息",
					"ru": "Луковица похвалы · Режим дня"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 171-02.png",
				"created-at": "2025-12-14"
			},
			{
				"title":{
					"en": "Buying a House · A True Believer from Today",
					"kr": "부동산 매매 · 오늘부터 맹신자",
					"jp": "不動産売買 · 今日から狂信者",
					"cn": "买房 · 从今天起是信徒",
					"ru": "Покупка жилья · С сегодня — верующий"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 172-01.png",
				"created-at": "2025-12-22"
			},
			{
				"title":{
					"en": "Hoping for a Harvest · Hard Things First",
					"kr": "수확 기대 · 어려운 것 먼저",
					"jp": "収穫への期待 · 難しい事から先に",
					"cn": "期待收获 · 先难后易",
					"ru": "В ожидании урожая · Сначала сложное"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 172-02.png",
				"created-at": "2025-12-22"
			},
			{
				"title":{
					"en": "Not Like 10 Years Ago · Same as 10 Years Ago",
					"kr": "10년 전과 다름 · 10년 전과 같음",
					"jp": "10年前とは違う · 10年前と同じ",
					"cn": "和10年前不同 · 和10年前一样",
					"ru": "Не как 10 лет назад · Как и 10 лет назад"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 173-01.png",
				"created-at": "2025-12-29"
			},
			{
				"title":{
					"en": "Super Earth · House Hunting",
					"kr": "슈퍼 지구 · 부동산 탐색",
					"jp": "スーパーアース · 不動産探し",
					"cn": "超级地球 · 找房",
					"ru": "Супер-Земля · Поиск жилья"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 174-01.png",
				"created-at": "2026-01-04"
			},
			{
				"title":{
					"en": "Fake Fortune-teller · Skin Renewal",
					"kr": "가짜 역술인 · 피부 재생",
					"jp": "偽占い師 · 皮膚再生",
					"cn": "假算命先生 · 皮肤再生",
					"ru": "Лжегадатель · Обновление кожи"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 174-02.png",
				"created-at": "2026-01-04"
			},
			{
				"title":{
					"en": "Orknology · High Freedom",
					"kr": "옼스놀러지 · 높은 자유도",
					"jp": "オルクノロジー · 高い自由度",
					"cn": "欧克科技 · 高自由度",
					"ru": "Оркнология · Высокая свобода"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 175-01.png",
				"created-at": "2026-01-12"
			},
			{
				"title":{
					"en": "Breaking the Cage · Stake",
					"kr": "새장을 부수면 · 지분",
					"jp": "鳥籠を壊せば · 持ち分",
					"cn": "打破鸟笼 · 股份",
					"ru": "Если сломать клетку · Доля"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 175-02.png",
				"created-at": "2026-01-12"
			},
			{
				"title":{
					"en": "Drawings Remain · AI Clone",
					"kr": "남는건 그림 · AI 클론",
					"jp": "残るのは絵 · AIクローン",
					"cn": "留下的是画 · AI克隆",
					"ru": "Остаются рисунки · ИИ-клон"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 176-01.png",
				"created-at": "2026-01-25"
			},
			{
				"title":{
					"en": "The AI Law · Irony",
					"kr": "AI법 · 아이러니",
					"jp": "AI法 · アイロニー",
					"cn": "AI法 · 讽刺",
					"ru": "Закон об ИИ · Ирония"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 176-02.png",
				"created-at": "2026-01-25"
			},
			{
				"title":{
					"en": "Soul-Searching · If the Features Are Alike...",
					"kr": "자아 탐색 · 비슷한 기능이면...",
					"jp": "自我探索 · 似た機能なら…",
					"cn": "自我探索 · 功能相似的话……",
					"ru": "Поиск себя · Если функции похожи..."
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 177-01.png",
				"created-at": "2026-02-09"
			},
			{
				"title":{
					"en": "I Work with 4 Teammates · Tracing Folk Paintings",
					"kr": "나는 4명의 팀원과 함께하고 있어요 · 민화 선 따기",
					"jp": "私は4人のチームと一緒です · 民画の線画起こし",
					"cn": "我和4位队友在一起 · 描民画线稿",
					"ru": "Со мной 4 коллеги · Обводка народной живописи"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 177-02.png",
				"created-at": "2026-02-09"
			},
			{
				"title":{
					"en": "Buying a House · When Things Go Wrong",
					"kr": "부동산 매매 · 뜻대로 안 될 때",
					"jp": "不動産売買 · 思い通りにならない時",
					"cn": "买房 · 不如意的时候",
					"ru": "Покупка жилья · Когда всё не так"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 178-01.png",
				"created-at": "2026-03-08"
			},
			{
				"title":{
					"en": "Expert Tournament · Tau-s Less Jol-s",
					"kr": "전문가 토너먼트 · 타우스 레스 졸스",
					"jp": "専門家トーナメント · タウス レス ジョルス",
					"cn": "专家锦标赛 · 套斯莱斯卓斯",
					"ru": "Турнир экспертов · Таус Лес Джолс"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 178-02.png",
				"created-at": "2026-03-08"
			},
			{
				"title":{
					"en": "Or So I Once Thought · Mutual",
					"kr": "라고 생각했던 적이 · 쌍방",
					"jp": "と思っていた時期が · お互い様",
					"cn": "曾经这样以为 · 双向",
					"ru": "Когда-то я так думал · Взаимно"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 179-01.png",
				"created-at": "2026-03-14"
			},
			{
				"title":{
					"en": "Resource Optimization · No Users",
					"kr": "리소스 최적화 · 사용자 부재",
					"jp": "リソース最適化 · ユーザー不在",
					"cn": "资源优化 · 没有用户",
					"ru": "Оптимизация ресурсов · Нет пользователей"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 179-02.png",
				"created-at": "2026-03-14"
			},
			{
				"title":{
					"en": "Ideal and Reality · The Painful Truth",
					"kr": "이상과 현실 · 뼈아픈 진실",
					"jp": "理想と現実 · 痛い真実",
					"cn": "理想与现实 · 扎心的真相",
					"ru": "Идеал и реальность · Горькая правда"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 180-01.png",
				"created-at": "2026-03-23"
			},
			{
				"title":{
					"en": "The Abyss · Love and Agonize More Fiercely",
					"kr": "나락 · 더 치열하게 사랑하고, 고뇌하라",
					"jp": "奈落 · もっと激しく愛し、苦悩せよ",
					"cn": "深渊 · 更炽烈地去爱、去苦恼",
					"ru": "Бездна · Люби и терзайся сильнее"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 180-02.png",
				"created-at": "2026-03-23"
			},
			{
				"title":{
					"en": "Margin · Biome Change",
					"kr": "마진 · 바이옴 변경",
					"jp": "マージン · バイオーム変更",
					"cn": "利润 · 生物群系变更",
					"ru": "Маржа · Смена биома"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 180-03.png",
				"created-at": "2026-03-23"
			},
			{
				"title":{
					"en": "Jobless with Free Time · Those Days",
					"kr": "시간 많은 백수 · 그 시절",
					"jp": "暇な無職 · あの頃",
					"cn": "时间多的无业游民 · 那个时候",
					"ru": "Безработный с кучей времени · Те времена"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 181-01.png",
				"created-at": "2026-03-29"
			},
			{
				"title":{
					"en": "Gwanaksan · Cliffhanger",
					"kr": "관악산 · 궁금증 유발",
					"jp": "冠岳山 · 続きが気になる",
					"cn": "冠岳山 · 吊人胃口",
					"ru": "Кванаксан · На самом интересном"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 181-02.png",
				"created-at": "2026-03-29"
			},
			{
				"title":{
					"en": "GPT Plagiarism · Uncommon Sense",
					"kr": "GPT 표절 · 상식의 비상식",
					"jp": "GPT盗作 · 常識の非常識",
					"cn": "GPT抄袭 · 常识中的非常识",
					"ru": "Плагиат GPT · Здравый смысл — редкость"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 182-01.png",
				"created-at": "2026-04-08"
			},
			{
				"title":{
					"en": "Losing Humanity · Black Hole",
					"kr": "인간 상실 · 블랙홀",
					"jp": "人間喪失 · ブラックホール",
					"cn": "人间丧失 · 黑洞",
					"ru": "Утрата человека · Чёрная дыра"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 182-02.png",
				"created-at": "2026-04-08"
			},
			{
				"title":{
					"en": "The Manspreader · Petty Thief",
					"kr": "쩍벌남 · 좀도둑",
					"jp": "大股開き男 · こそ泥",
					"cn": "叉腿男 · 小毛贼",
					"ru": "Мэнспредер · Воришка"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 183-01.png",
				"created-at": "2026-04-18"
			},
			{
				"title":{
					"en": "Soviet Meme · Sterilization",
					"kr": "소련 밈 · 살균",
					"jp": "ソ連ミーム · 殺菌",
					"cn": "苏联梗 · 杀菌",
					"ru": "Советский мем · Стерилизация"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 183-02.png",
				"created-at": "2026-04-18"
			},
			{
				"title":{
					"en": "Coding Kitchen · Avoiding Analysis",
					"kr": "코딩 주방 · 분석 기피",
					"jp": "コーディングキッチン · 分析忌避",
					"cn": "编程厨房 · 逃避分析",
					"ru": "Кухня кодера · Лишь бы не анализ"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 184-01.png",
				"created-at": "2026-04-27"
			},
			{
				"title":{
					"en": "Mafia Mayhem · Burning the Books",
					"kr": "대환장 마피아 · 분서갱유",
					"jp": "カオス人狼 · 焚書坑儒",
					"cn": "混乱黑手党 · 焚书坑儒",
					"ru": "Безумная мафия · Сожжение книг"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 184-02.png",
				"created-at": "2026-04-27"
			},
			{
				"title":{
					"en": "Rapid Learning · Nuke map",
					"kr": "급속 지식 학습 · Nuke map",
					"jp": "急速知識学習 · Nuke map",
					"cn": "急速学习知识 · Nuke map",
					"ru": "Быстрое обучение · Nuke map"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 185-01.png",
				"created-at": "2026-05-09"
			},
			{
				"title":{
					"en": "A Hole in Progress · UI/UX",
					"kr": "기술 발전의 구멍 · UI/UX",
					"jp": "技術発展の穴 · UI/UX",
					"cn": "技术发展的漏洞 · UI/UX",
					"ru": "Дыра в прогрессе · UI/UX"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 185-02.png",
				"created-at": "2026-05-09"
			},
			{
				"title":{
					"en": "Did I??? · Yes, I'm Going.",
					"kr": "내가요??? · 네, 가요.",
					"jp": "私が？？？ · はい、行きます。",
					"cn": "我吗？？？ · 好的，我去。",
					"ru": "Я??? · Да, еду."
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 186-01.png",
				"created-at": "2026-05-18"
			},
			{
				"title":{
					"en": "Those on High · Ascension Rite Pick #1",
					"kr": "높으신 분들 · 승천제 1순위",
					"jp": "偉い方々 · 昇天祭の筆頭",
					"cn": "高高在上的人们 · 升天祭头号人选",
					"ru": "Вышестоящие · Первый на вознесение"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 186-02.png",
				"created-at": "2026-05-18"
			},
			{
				"title":{
					"en": "Energy Transition · Request for Cooperation",
					"kr": "에너지 전환 · 협조 요청",
					"jp": "エネルギー転換 · 協力要請",
					"cn": "能量转换 · 协助请求",
					"ru": "Смена энергии · Просьба о содействии"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 187-01.png",
				"created-at": "2026-05-27"
			},
			{
				"title":{
					"en": "Machine Spirit · A Heavy Gift",
					"kr": "기계령 · 무거운 선물",
					"jp": "機械霊 · 重い贈り物",
					"cn": "机魂 · 沉重的礼物",
					"ru": "Дух машины · Тяжёлый подарок"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 187-02.png",
				"created-at": "2026-05-27"
			},
			{
				"title":{
					"en": "Not an AI · Greed",
					"kr": "AI가 아닙니다 · 욕심",
					"jp": "AIではありません · 欲",
					"cn": "不是AI · 贪心",
					"ru": "Я не ИИ · Жадность"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 188-01.png",
				"created-at": "2026-06-07"
			},
			{
				"title":{
					"en": "Simple is best · Drop",
					"kr": "Simple is best · 강하",
					"jp": "Simple is best · 降下",
					"cn": "Simple is best · 空降",
					"ru": "Simple is best · Десант"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 188-02.png",
				"created-at": "2026-06-07"
			},
			{
				"title":{
					"en": "A Question · Calculation",
					"kr": "의문 · 계산",
					"jp": "疑問 · 計算",
					"cn": "疑问 · 计算",
					"ru": "Вопрос · Расчёт"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 189-01.png",
				"created-at": "2026-06-14"
			},
			{
				"title":{
					"en": "Preparation · Result",
					"kr": "준비 · 결과",
					"jp": "準備 · 結果",
					"cn": "准备 · 结果",
					"ru": "Подготовка · Результат"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 189-02.png",
				"created-at": "2026-06-14"
			},
			{
				"title":{
					"en": "Sharing · An Unfamiliar Side",
					"kr": "나눔 · 낯선 모습",
					"jp": "お裾分け · 見慣れぬ姿",
					"cn": "分享 · 陌生的样子",
					"ru": "Делюсь · Непривычный вид"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 189-03.png",
				"created-at": "2026-06-14"
			},
			{
				"title":{
					"en": "People I Owe Meat +1 · How Are You Doing?",
					"kr": "고기 사줘야 할 사람+1 · 잘 지내시죠?",
					"jp": "肉を奢る人+1 · お元気ですか？",
					"cn": "要请吃肉的人+1 · 过得好吗？",
					"ru": "Должен мяса: +1 · Как поживаете?"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 189-04.png",
				"created-at": "2026-06-14"
			},
			{
				"title":{
					"en": "Major Rigging · The No. 1 Country",
					"kr": "전공조작 · 1위 국가",
					"jp": "専攻操作 · 1位の国",
					"cn": "专业操作 · 第一名的国家",
					"ru": "Подгонка курса · Страна номер один"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 190-01.png",
				"created-at": "2026-08-06"
			},
			{
				"title":{
					"en": "Disaster Community · A Trick",
					"kr": "재난 커뮤니티 · 꼼수",
					"jp": "災害コミュニティ · 裏技",
					"cn": "灾难社区 · 小花招",
					"ru": "Сообщество выживания · Уловка"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 190-02.png",
				"created-at": "2026-08-06"
			},
			{
				"title":{
					"en": "zeta · While I'm At It",
					"kr": "zeta · 겸사겸사",
					"jp": "zeta · ついでに",
					"cn": "zeta · 顺便",
					"ru": "zeta · Заодно"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 190-03.png",
				"created-at": "2026-08-06"
			},
			{
				"title":{
					"en": "Public Authority · Not Even Dragons Escape Death and Taxes",
					"kr": "공권력 · 죽음과 세금은 드래곤도 피할 수 없다",
					"jp": "公権力 · 死と税金は竜でも避けられない",
					"cn": "公权力 · 死亡与税收，龙也逃不过",
					"ru": "Власть закона · От смерти и налогов не уйдёт и дракон"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 190-04.png",
				"created-at": "2026-08-06"
			},
			{
				"title":{
					"en": "AI's Sharp Remark · It Takes Anything",
					"kr": "AI 일침 · 아무튼 다 받아줌",
					"jp": "AIの一言 · とにかく全部受ける",
					"cn": "AI的一针见血 · 反正全都接",
					"ru": "Колкость от ИИ · Примет всё"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 190-05.png",
				"created-at": "2026-08-06"
			},
			{
				"title":{
					"en": "The Whole Universe Helps · Instagram",
					"kr": "온 우주가 돕는다 · 인스타그램",
					"jp": "全宇宙が味方する · インスタグラム",
					"cn": "全宇宙都在帮忙 · Instagram",
					"ru": "Вся вселенная помогает · Instagram"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 191-01.png",
				"created-at": "2026-08-22"
			},
			{
				"title":{
					"en": "Out of Ideas · Machine Deities",
					"kr": "아이디어 고갈 · 기계 신령",
					"jp": "アイデア枯渇 · 機械の神霊",
					"cn": "灵感枯竭 · 机械神灵",
					"ru": "Идеи кончились · Духи машин"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 191-02.png",
				"created-at": "2026-08-22"
			},
			{
				"title":{
					"en": "Dev Pouch · Beyond Learning",
					"kr": "개발 주머니 · 초월 학습",
					"jp": "開発ポケット · 超越学習",
					"cn": "开发口袋 · 超越学习",
					"ru": "Карман разработчика · Сверхобучение"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 192-01.png",
				"created-at": "2026-09-13"
			},
			{
				"title":{
					"en": "Cyber Disaster · Glass Body",
					"kr": "사이버 재난 · 유리몸",
					"jp": "サイバー災害 · ガラスの体",
					"cn": "网络灾难 · 玻璃身体",
					"ru": "Кибербедствие · Хрустальное тело"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 192-02.png",
				"created-at": "2026-09-13"
			},
			{
				"title":{
					"en": "Ack! Asst. 'I Love Meat So Much' · Attack on Cucumber",
					"kr": "악! 고기 너무 좋아 대리님 · 진격의 오이",
					"jp": "あぁ！肉が大好き代理 · 進撃のキュウリ",
					"cn": "啊！超爱吃肉的代理 · 进击的黄瓜",
					"ru": "Ах! Чо, обожающая мясо · Атака огурца"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 193-01.png",
				"created-at": "2026-09-20"
			},
			{
				"title":{
					"en": "Possibility · Return",
					"kr": "가능성 · 복귀",
					"jp": "可能性 · 復帰",
					"cn": "可能性 · 回归",
					"ru": "Возможность · Возвращение"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 194-01.png",
				"created-at": "2026-10-18"
			},
			{
				"title":{
					"en": "Adult ADHD · I'm Listening",
					"kr": "성인 ADHD · 듣고 있어요",
					"jp": "大人のADHD · 聞いてるよ",
					"cn": "成人ADHD · 我在听",
					"ru": "Взрослый СДВГ · Я слушаю"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 194-02.png",
				"created-at": "2026-10-18"
			},
			{
				"title":{
					"en": "Refusing the App · Youth About to Rest",
					"kr": "앱 설치 거부 · 앞으로 쉴 청년",
					"jp": "アプリ導入拒否 · これから休む若者",
					"cn": "拒绝安装应用 · 即将躺平的青年",
					"ru": "Отказ от приложения · Молодёжь на отдыхе"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 195-01.png",
				"created-at": "2026-10-25"
			},
			{
				"title":{
					"en": "Trading Favors · One-Click AI",
					"kr": "품앗이 · AI 딸깍",
					"jp": "助け合い · AIワンクリック",
					"cn": "互帮互助 · AI一键生成",
					"ru": "Взаимопомощь · ИИ в один клик"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 195-02.png",
				"created-at": "2026-10-25"
			},
			{
				"title":{
					"en": "AI Slop · Dead Internet, Faster",
					"kr": "AI Slop · 죽은 인터넷 가속화",
					"jp": "AI Slop · 加速するデッドネット",
					"cn": "AI Slop · 死亡互联网加速",
					"ru": "AI Slop · Мёртвый интернет"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 196-01.png",
				"created-at": "2026-11-05"
			},
			{
				"title":{
					"en": "Deduction · Too Much Liability",
					"kr": "연역법 · 책임 과다",
					"jp": "演繹法 · 責任過多",
					"cn": "演绎法 · 责任过重",
					"ru": "Дедукция · Избыток вины"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 196-02.png",
				"created-at": "2026-11-05"
			},
			{
				"title":{
					"en": "6x · A Normal Hobby",
					"kr": "6배 · 정상 취미",
					"jp": "6倍 · 正常な趣味",
					"cn": "6倍 · 正常爱好",
					"ru": "6 раз · Нормальное хобби"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 197-01.png",
				"created-at": "2026-11-13"
			},
			{
				"title":{
					"en": "Don't Get Careless · Curing Hair Loss",
					"kr": "방심 주의 · 탈모 치료",
					"jp": "油断大敵 · 脱毛症の治療",
					"cn": "切勿大意 · 治疗脱发",
					"ru": "Не расслабляйся · Лечение облысения"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 197-02.png",
				"created-at": "2026-11-13"
			},
			{
				"title":{
					"en": "Official Launch · Godot",
					"kr": "정식 출시 · Godot",
					"jp": "正式リリース · Godot",
					"cn": "正式上架 · Godot",
					"ru": "Релиз · Godot"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 198-01_001.png",
				"created-at": "2026-11-28"
			},
			{
				"title":{
					"en": "Optimization · Mushrooms",
					"kr": "최적화 · 버섯",
					"jp": "最適化 · キノコ",
					"cn": "优化 · 蘑菇",
					"ru": "Оптимизация · Грибы"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 198-02_001.png",
				"created-at": "2026-11-28"
			},
			{
				"title":{
					"en": "Sees Through It All · Farming Twitter",
					"kr": "모든걸 꿰뚫어보는 · 트위터작",
					"jp": "全てを見抜く · Twitter育成",
					"cn": "看穿一切 · 刷推特",
					"ru": "Видит всё насквозь · Прокачка Twitter"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 199-01.png",
				"created-at": "2026-12-06"
			},
			{
				"title":{
					"en": "Crime Is Death · Star",
					"kr": "범죄는 죽음 · 별",
					"jp": "犯罪は死 · 星",
					"cn": "犯罪即死亡 · 星",
					"ru": "Преступление — смерть · Звезда"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 200-01.png",
				"created-at": "2026-12-13"
			},
			{
				"title":{
					"en": "Gesellschaft · No-Lifer",
					"kr": "게젤샤프트 · 폐인",
					"jp": "ゲゼルシャフト · 廃人",
					"cn": "法理社会 · 废人",
					"ru": "Гезельшафт · Задрот"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 200-02.png",
				"created-at": "2026-12-13"
			},
			{
				"title":{
					"en": "Clash of the Titans · Worth the Wait",
					"kr": "자강두천 · 기다린 보람",
					"jp": "両雄激突 · 待った甲斐",
					"cn": "龙争虎斗 · 没有白等",
					"ru": "Битва титанов · Не зря ждал"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 201-01.png",
				"created-at": "2026-12-19"
			},
			{
				"title":{
					"en": "First Aid Ban · Economy",
					"kr": "응급처치 금지법 · 경제",
					"jp": "応急処置禁止法 · 経済",
					"cn": "急救禁止法 · 经济",
					"ru": "Запрет первой помощи · Экономика"
				},
				"background-color": "rgb(255, 255, 255)",
				"img": "일상 201-02.png",
				"created-at": "2026-12-19"
			}
		]
	}
];