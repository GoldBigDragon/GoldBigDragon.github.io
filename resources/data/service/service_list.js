const SERVICE_LIST = [
	{
		"url": "/service/temp-chat.html?r13",
		"name": {
			"en": "Temporary Chat",
			"kr": "임시 채팅방",
			"jp": "一時チャット",
			"cn": "临时聊天室",
			"ru": "Временный чат"
		},
		"description": {
			"en": "Chat without signing in. Messages are encrypted, arrive in real time, and are deleted automatically after at most 3 days.",
			"kr": "로그인 없이 대화할 수 있습니다. 메시지는 암호화되어 실시간으로 전달되며, 최대 3일 후 자동 삭제됩니다.",
			"jp": "ログインなしでチャットできます。メッセージは暗号化されてリアルタイムに届き、最大3日後に自動で削除されます。",
			"cn": "无需登录即可聊天。消息经过加密并实时送达，最多 3 天后自动删除。",
			"ru": "Общайтесь без входа в систему. Сообщения шифруются, приходят в реальном времени и автоматически удаляются максимум через 3 дня."
		},
		"tag": [
			"chat",
			"temp",
			"encrypt",
			"messenger",
			"realtime"
		],
		"icon": "/resources/img/service/logo/temp-chat.svg",
		"created-at": "2026-09-02",
		"updated-at": "2026-12-21"
	},
	{
		"url": "/service/image-converter.html",
		"ai-command": "image",
		"name": {
			"en": "Image Converter",
			"kr": "이미지 변환",
			"jp": "画像コンバーター",
			"cn": "图像转换器",
			"ru": "Конвертер изображений"
		},
		"description": {
			"en": "Convert images to PNG, JPEG, WebP or multi-size ICO, resize with aspect ratio kept, compress, or remove backgrounds. Paste with Ctrl+V.",
			"kr": "이미지를 PNG·JPEG·WebP·다중 크기 ICO로 변환하고, 비율을 유지한 채 크기를 바꾸거나 용량을 줄이고 배경을 제거할 수 있습니다. Ctrl+V 붙여 넣기도 지원합니다.",
			"jp": "画像をPNG・JPEG・WebP・マルチサイズICOに変換し、縦横比を保ったままリサイズ、圧縮、背景除去ができます。Ctrl+Vでの貼り付けにも対応しています。",
			"cn": "可将图片转换为 PNG、JPEG、WebP 或多尺寸 ICO，保持比例调整大小、压缩体积或去除背景。支持 Ctrl+V 粘贴。",
			"ru": "Конвертируйте изображения в PNG, JPEG, WebP или многоразмерный ICO, меняйте размер с сохранением пропорций, сжимайте и удаляйте фон. Поддерживается вставка через Ctrl+V."
		},
		"tag": [
			"image",
			"convert",
			"compress",
			"editor",
			"ico",
			"favicon"
		],
		"icon": "/resources/img/service/logo/image-converter.png",
		"created-at": "2024-10-06",
		"updated-at": "2026-12-21"
	},
	{
		"url": "/service/pdf-editor.html",
		"ai-command": "pdf-merge, pdf-pages, pdf-png",
		"name": {
			"en": "PDF Editor",
			"kr": "PDF 편집",
			"jp": "PDFエディタ",
			"cn": "PDF编辑器",
			"ru": "PDF-редактор"
		},
		"description": {
			"en": "Merge PDFs and images into one PDF, reorder, rotate or delete pages, or export pages as PNG images.",
			"kr": "여러 PDF와 이미지를 하나의 PDF로 합치고, 페이지 순서 변경·회전·삭제를 하거나 페이지를 PNG 이미지로 내보낼 수 있습니다.",
			"jp": "複数のPDFや画像を1つのPDFにまとめ、ページの並べ替え・回転・削除や、ページのPNG書き出しができます。",
			"cn": "可将多个 PDF 和图片合并为一个 PDF，调整页面顺序、旋转或删除页面，或将页面导出为 PNG 图片。",
			"ru": "Объединяйте PDF и изображения в один PDF, меняйте порядок, поворачивайте и удаляйте страницы или экспортируйте их в PNG."
		},
		"tag": [
			"pdf",
			"convert",
			"editor",
			"merge",
			"image"
		],
		"icon": "/resources/img/service/logo/pdf-editor.png",
		"created-at": "2024-10-09",
		"updated-at": "2026-12-21"
	},
	{
		"url": "/service/hash-check.html",
		"ai-command": "hash",
		"name": {
			"en": "Hash Check",
			"kr": "해시 검사",
			"jp": "ハッシュチェック",
			"cn": "哈希检验",
			"ru": "Проверка хэша"
		},
		"description": {
			"en": "Compute MD5, SHA-1, SHA-256 and CRC32 hashes of files of any size and compare them with an expected value.",
			"kr": "크기 제한 없이 파일의 MD5·SHA-1·SHA-256·CRC32 해시를 계산하고, 기대 해시와 일치하는지 비교할 수 있습니다.",
			"jp": "サイズ制限なしでファイルのMD5・SHA-1・SHA-256・CRC32ハッシュを計算し、期待値と一致するか比較できます。",
			"cn": "不限大小计算文件的 MD5、SHA-1、SHA-256、CRC32 哈希值，并与预期值进行比较。",
			"ru": "Вычисляйте хэши MD5, SHA-1, SHA-256 и CRC32 для файлов любого размера и сравнивайте их с ожидаемым значением."
		},
		"tag": [
			"md5",
			"sha1",
			"sha256",
			"crc32",
			"forensic",
			"hash"
		],
		"icon": "/resources/img/service/logo/hash-check.png",
		"created-at": "2024-10-15",
		"updated-at": "2026-12-21"
	},
	{
		"url": "/service/exif-viewer.html",
		"ai-command": "exif, strip",
		"name": {
			"en": "EXIF Viewer",
			"kr": "EXIF 뷰어",
			"jp": "EXIF ビューア",
			"cn": "EXIF 查看器",
			"ru": "EXIF Просмотрщик"
		},
		"description": {
			"en": "View EXIF metadata such as camera, lens and GPS location on a map, and remove metadata from photos before sharing.",
			"kr": "카메라·렌즈·촬영 위치(지도) 등 이미지의 EXIF 정보를 확인하고, 공유 전에 사진의 메타데이터를 제거할 수 있습니다.",
			"jp": "カメラ・レンズ・撮影場所（地図）などのEXIF情報を確認し、共有前に写真のメタデータを削除できます。",
			"cn": "查看相机、镜头、拍摄位置（地图）等 EXIF 信息，并在分享前删除照片中的元数据。",
			"ru": "Просматривайте EXIF-данные: камеру, объектив и место съёмки на карте, а также удаляйте метаданные из фото перед публикацией."
		},
		"tag": [
			"image",
			"viewer",
			"exif",
			"gps",
			"location",
			"forensic",
			"privacy"
		],
		"icon": "/resources/img/service/logo/exif-viewer.png",
		"created-at": "2024-11-01",
		"updated-at": "2026-12-21"
	}
];
