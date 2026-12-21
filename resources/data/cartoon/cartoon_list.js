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
				"created-at": "2024-02-31"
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
				"created-at": "2024-02-31"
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
				"created-at": "2024-02-31"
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
				"created-at": "2024-02-31"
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
					"ru": "[EVE Online] скам"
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
					"jp": "[モンスターハンターライズ] はんたー",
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
					"ru": "[Мабиноги] робот"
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
	}
];