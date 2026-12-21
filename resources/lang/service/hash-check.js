const HASH_CHECK_LANG = {
	"title": {
		"en": "Hash Check",
		"kr": "해시 검사",
		"jp": "ハッシュチェック",
		"cn": "哈希检验",
		"ru": "Проверка хэша"
	},
	"description": {
		"en": "Files are hashed inside your browser and never uploaded. Large files are read in chunks, so there is no size limit.",
		"kr": "파일은 브라우저 안에서만 계산되며 서버로 전송되지 않습니다. 큰 파일도 나눠 읽기 때문에 크기 제한이 없습니다.",
		"jp": "ファイルはブラウザ内だけで計算され、サーバーには送信されません。大きなファイルも分割して読み込むため、サイズ制限はありません。",
		"cn": "文件仅在浏览器内计算，不会上传到服务器。大文件会分块读取，因此没有大小限制。",
		"ru": "Файлы обрабатываются только в браузере и никуда не загружаются. Большие файлы читаются по частям, поэтому ограничения по размеру нет."
	},
	"container": {
		"en": "Drag & Drop your files here or click to select files",
		"kr": "검사할 파일을 드래그 드랍 하세요",
		"jp": "スキャンするファイルをドラッグ ドロップします",
		"cn": "在这里拖放文件或单击以选择文件",
		"ru": "Перетащите файлы здесь или нажмите, чтобы выбрать файлы"
	},
	"clear": {
		"en": "Clear history",
		"kr": "히스토리 제거",
		"jp": "履歴をクリア",
		"cn": "清除历史",
		"ru": "Очистить историю"
	},
	"filename": {
		"en": "File Name",
		"kr": "파일 이름",
		"jp": "ファイル名",
		"cn": "文件名",
		"ru": "Имя файла"
	},
	"size": {
		"en": "Size",
		"kr": "파일 크기",
		"jp": "サイズ",
		"cn": "大小",
		"ru": "Размер"
	},
	"copy": {
		"en": "Copy",
		"kr": "복사",
		"jp": "コピー",
		"cn": "复制",
		"ru": "Копировать"
	},
	"copied": {
		"en": "Copied",
		"kr": "복사됨",
		"jp": "コピーしました",
		"cn": "已复制",
		"ru": "Скопировано"
	},
	"too_large": {
		"en": "File is too large (128MB max).",
		"kr": "파일이 너무 큽니다 (최대 128MB).",
		"jp": "ファイルが大きすぎます（最大128MB）。",
		"cn": "文件过大（最大 128MB）。",
		"ru": "Файл слишком большой (макс. 128 МБ)."
	},
	"verify": {
		"en": "Compare with expected hash (optional)",
		"kr": "기대 해시와 비교 (선택)",
		"jp": "期待するハッシュと比較（任意）",
		"cn": "与预期哈希值比较（可选）",
		"ru": "Сравнить с ожидаемым хэшем (необязательно)"
	},
	"verify_ok": {
		"en": "Match found ({algo}). The file is intact.",
		"kr": "일치합니다 ({algo}). 파일이 변조되지 않았습니다.",
		"jp": "一致しました（{algo}）。ファイルは改ざんされていません。",
		"cn": "匹配成功（{algo}）。文件未被篡改。",
		"ru": "Совпадение найдено ({algo}). Файл не изменён."
	},
	"verify_fail": {
		"en": "No file matches this {algo} hash.",
		"kr": "이 {algo} 해시와 일치하는 파일이 없습니다.",
		"jp": "この{algo}ハッシュに一致するファイルはありません。",
		"cn": "没有文件与此 {algo} 哈希值匹配。",
		"ru": "Ни один файл не совпадает с этим хэшем {algo}."
	},
	"verify_invalid": {
		"en": "Enter an MD5 (32), SHA-1 (40), SHA-256 (64) or CRC32 (8) hex string.",
		"kr": "MD5(32자), SHA-1(40자), SHA-256(64자), CRC32(8자) 16진수 값을 입력하세요.",
		"jp": "MD5（32桁）、SHA-1（40桁）、SHA-256（64桁）、CRC32（8桁）の16進数を入力してください。",
		"cn": "请输入 MD5（32位）、SHA-1（40位）、SHA-256（64位）或 CRC32（8位）十六进制值。",
		"ru": "Введите шестнадцатеричную строку MD5 (32), SHA-1 (40), SHA-256 (64) или CRC32 (8)."
	},
	"verify_wait": {
		"en": "Add a file to compare.",
		"kr": "비교할 파일을 추가하세요.",
		"jp": "比較するファイルを追加してください。",
		"cn": "请添加要比较的文件。",
		"ru": "Добавьте файл для сравнения."
	}
}
LANGUAGE_OBJECT["HASH_CHECK_LANG"] = HASH_CHECK_LANG;