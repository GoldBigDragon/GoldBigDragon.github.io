(function (global) {
  "use strict";

  const LANGS = ["en", "kr", "jp", "cn", "ru"];
  const COOKIE = "lang";
  const I18N = {
    menu: { en: "Menu", kr: "메뉴", jp: "メニュー", cn: "菜单", ru: "Меню" },
    home: { en: "Home", kr: "홈", jp: "ホーム", cn: "主页", ru: "Главная" },
    cartoon: { en: "Cartoon", kr: "만화", jp: "カートゥーン", cn: "漫画", ru: "Комикс" },
    music: { en: "Music", kr: "음악", jp: "音楽", cn: "音乐", ru: "Музыка" },
    service: { en: "Service", kr: "서비스", jp: "サービス", cn: "服务", ru: "Сервис" },
    program: { en: "Program", kr: "프로그램", jp: "プログラム", cn: "程序", ru: "Программы" },
    career: { en: "Career", kr: "경력", jp: "経歴", cn: "经历", ru: "Карьера" },
    education: { en: "Education", kr: "교육", jp: "教育", cn: "教育", ru: "Образование" },
    certificate: { en: "Certificate", kr: "자격증", jp: "資格", cn: "证书", ru: "Сертификаты" },
    etc: { en: "Awards", kr: "수상", jp: "表彰", cn: "表彰", ru: "Награды" },
    name: { en: "Name", kr: "이름", jp: "名前", cn: "姓名", ru: "Имя" },
    nameValue: { en: "TaeRyong Kim", kr: "김태룡", jp: "金泰龍", cn: "金泰龍", ru: "TaeRyong Kim" },
    country: { en: "Country", kr: "국적", jp: "国籍", cn: "国籍", ru: "Страна" },
    countryValue: { en: "South Korea", kr: "대한민국", jp: "韓国", cn: "韩国", ru: "Южная Корея" },
    contact: { en: "Contact", kr: "연락처", jp: "連絡先", cn: "联系", ru: "Контакт" },
    close: { en: "Close", kr: "닫기", jp: "閉じる", cn: "关闭", ru: "Закрыть" },
    back: { en: "Back", kr: "뒤로", jp: "戻る", cn: "返回", ru: "Назад" },
    language: { en: "Language", kr: "언어", jp: "言語", cn: "语言", ru: "Язык" },
    loading: { en: "Loading", kr: "불러오는 중", jp: "読み込み中", cn: "加载中", ru: "Загрузка" },
    search: { en: "Search", kr: "검색", jp: "検索", cn: "搜索", ru: "Поиск" },
    companyName: { en: "Company", kr: "회사", jp: "会社", cn: "公司", ru: "Компания" },
    companySite: { en: "Link", kr: "홈페이지", jp: "リンク", cn: "链接", ru: "Ссылка" },
    period: { en: "Period", kr: "기간", jp: "期間", cn: "期间", ru: "Период" },
    department: { en: "Department", kr: "부서", jp: "部署", cn: "部门", ru: "Отдел" },
    team: { en: "Team", kr: "팀", jp: "チーム", cn: "团队", ru: "Команда" },
    position: { en: "Position", kr: "직급", jp: "職級", cn: "职级", ru: "Должность" },
    task: { en: "Work", kr: "수행 업무", jp: "業務", cn: "工作", ru: "Задачи" },
    educationName: { en: "Program", kr: "교육명", jp: "教育名", cn: "教育名称", ru: "Программа" },
    degree: { en: "Degree", kr: "학위", jp: "学位", cn: "学位", ru: "Степень" },
    institution: { en: "Institution", kr: "교육기관", jp: "機関", cn: "机构", ru: "Учреждение" },
    proof: { en: "Proof", kr: "증빙", jp: "証明", cn: "证明", ru: "Подтверждение" },
    certName: { en: "Certificate", kr: "자격증명", jp: "資格名", cn: "证书名称", ru: "Сертификат" },
    issuer: { en: "Issuer", kr: "발급기관", jp: "発行機関", cn: "发证机关", ru: "Орган" },
    certNo: { en: "Number", kr: "번호", jp: "番号", cn: "编号", ru: "Номер" },
    acquired: { en: "Acquired", kr: "취득일", jp: "取得日", cn: "取得日期", ru: "Получено" },
    awardName: { en: "Award", kr: "상훈명", jp: "賞名", cn: "奖项", ru: "Награда" },
    org: { en: "Organization", kr: "기관", jp: "機関", cn: "机构", ru: "Организация" },
    awardDate: { en: "Date", kr: "일자", jp: "日付", cn: "日期", ru: "Дата" },
    reason: { en: "Reason", kr: "사유", jp: "理由", cn: "事由", ru: "Причина" },
    download: { en: "Download", kr: "다운로드", jp: "ダウンロード", cn: "下载", ru: "Скачать" },
    document: { en: "Document", kr: "문서", jp: "資料", cn: "文档", ru: "Документ" },
    video: { en: "Video", kr: "영상", jp: "動画", cn: "视频", ru: "Видео" },
    tag: { en: "Tag", kr: "태그", jp: "タグ", cn: "标签", ru: "Тег" },
    nameField: { en: "Name", kr: "이름", jp: "名前", cn: "名称", ru: "Имя" },
    progLang: { en: "Language", kr: "언어", jp: "言語", cn: "语言", ru: "Язык" },
    updated: { en: "Updated", kr: "수정일", jp: "更新日", cn: "更新日期", ru: "Обновлено" },
    created: { en: "Created", kr: "등록일", jp: "登録日", cn: "创建日期", ru: "Создано" },
    playlist: { en: "Playlist", kr: "플레이리스트", jp: "プレイリスト", cn: "播放列表", ru: "Плейлист" },
    tracks: { en: "Tracks", kr: "곡", jp: "曲", cn: "曲目", ru: "Треки" },
    play: { en: "Play", kr: "재생", jp: "再生", cn: "播放", ru: "Играть" },
    lyrics: { en: "Lyrics", kr: "가사", jp: "歌詞", cn: "歌词", ru: "Текст" },
    composedAt: { en: "Composed", kr: "작곡일", jp: "作曲日", cn: "作曲日期", ru: "Написано" },
    composedWith: { en: "Tool", kr: "작곡 도구", jp: "ツール", cn: "工具", ru: "Инструмент" },
    instrumentation: { en: "Instrumentation", kr: "악기 구성", jp: "編成", cn: "乐器", ru: "Состав" },
    key: { en: "Key", kr: "키", jp: "キー", cn: "调", ru: "Тональность" },
    tempo: { en: "Tempo", kr: "템포", jp: "テンポ", cn: "速度", ru: "Темп" },
    meter: { en: "Meter", kr: "박자", jp: "拍子", cn: "拍号", ru: "Метр" },
    duration: { en: "Duration", kr: "길이", jp: "長さ", cn: "时长", ru: "Длительность" },
    details: { en: "Details", kr: "상세", jp: "詳細", cn: "详情", ru: "Подробнее" },
    empty: { en: "No results", kr: "결과가 없습니다", jp: "結果がありません", cn: "没有结果", ru: "Нет результатов" },
    translating: { en: "Translation", kr: "번역", jp: "翻訳", cn: "翻译", ru: "Перевод" },
    page: { en: "Page", kr: "페이지", jp: "ページ", cn: "页", ru: "Страница" },
    unfinished: { en: "This tool is not finished yet.", kr: "아직 완성되지 않은 도구입니다.", jp: "未完成のツールです。", cn: "该工具尚未完成。", ru: "Этот инструмент ещё не готов." },
    textVersion: { en: "Text version", kr: "텍스트 버전", jp: "テキスト版", cn: "文本版", ru: "Текстовая версия" },
    toolList: { en: "All services", kr: "서비스 목록", jp: "サービス一覧", cn: "服务列表", ru: "Все сервисы" },
    logoDescription: {
      en: "East Asian dragon motif",
      kr: "동양 용 문양",
      jp: "東洋の龍文様",
      cn: "东方龙纹",
      ru: "Восточный драконий узор"
    }
  };

  function svg(path, view) {
    return `<svg viewBox="${view || "0 0 24 24"}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
  }

  const ICON = {
    home: svg('<path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1v-8z"/>'),
    menu: svg('<path d="M4 7h16M4 12h16M4 17h16"/>'),
    close: svg('<path d="M6 6l12 12M18 6L6 18"/>'),
    back: svg('<path d="M15 5l-7 7 7 7"/>'),
    mail: svg('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 7 9-7"/>'),
    github: svg('<path d="M9 19c-4.3 1.4-4.3-2.1-6-2.5m12 5v-3.4c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6 0C6.1 2.4 5 2.7 5 2.7a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 3.6 9.1c0 4.6 2.7 5.7 5.5 6-.6.5-.6 1.2-.5 2V21"/>'),
    youtube: svg('<rect x="2.5" y="6" width="19" height="12" rx="3"/><path d="M10 9.5v5l5-2.5-5-2.5z" fill="currentColor" stroke="none"/>'),
    cafe: svg('<path d="M4 8h13v7a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17"/><path d="M8 4s.5 1.2 0 2M12 4s.5 1.2 0 2"/>'),
    briefcase: svg('<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1M3 13h18"/>'),
    education: svg('<path d="M3 10l9-5 9 5-9 5-9-5z"/><path d="M7 12.5V17c0 .8 2.2 2 5 2s5-1.2 5-2v-4.5"/>'),
    medal: svg('<circle cx="12" cy="8" r="5"/><path d="M8.5 12.5L7 21l5-2.5L17 21l-1.5-8.5"/>'),
    trophy: svg('<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4z"/><path d="M7 6H5a3 3 0 0 0 3 5M17 6h2a3 3 0 0 1-3 5"/>'),
    book: svg('<path d="M4 5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2V5z"/><path d="M6 19a2 2 0 0 1 2-2h10"/>'),
    music: svg('<path d="M9 18V6l10-2v12"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="16" r="2"/>'),
    wrench: svg('<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17l3 3 5.3-5.3a4 4 0 0 0 5.4-5.4L15 12l-3-3 2.7-2.7z"/>'),
    code: svg('<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13 5l-2 14"/>'),
    search: svg('<circle cx="11" cy="11" r="6"/><path d="M20 20l-3.5-3.5"/>'),
    play: svg('<path d="M8 5v14l11-7z" fill="currentColor" stroke="none"/>'),
    pause: svg('<rect x="6" y="5" width="4" height="14" fill="currentColor" stroke="none"/><rect x="14" y="5" width="4" height="14" fill="currentColor" stroke="none"/>'),
    prev: svg('<path d="M18 5L9 12l9 7M6 5v14"/>'),
    next: svg('<path d="M6 5l9 7-9 7M18 5v14"/>'),
    info: svg('<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 8h.01"/>'),
    download: svg('<path d="M12 3v12m0 0l-4-4m4 4l4-4M5 21h14"/>'),
    trash: svg('<path d="M4 7h16M9 7V5h6v2M6 7l1 14h10l1-14"/>'),
    shuffle: svg('<path d="M16 4h4v4M4 20L20 4M20 16v4h-4M15 15l5 5M4 4l5 5"/>'),
    volume: svg('<path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>'),
    file: svg('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>'),
    film: svg('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10 9.5v5l4.5-2.5-4.5-2.5z" fill="currentColor" stroke="none"/>'),
    arrow: svg('<path d="M5 12h14M13 6l6 6-6 6"/>')
  };

  const LANGUAGE_OBJECT = global.LANGUAGE_OBJECT || {};
  global.LANGUAGE_OBJECT = LANGUAGE_OBJECT;

  function getCookie(name) {
    const m = document.cookie.match("(^|;) ?" + name + "=([^;]*)(;|$)");
    return m ? decodeURIComponent(m[2]) : null;
  }
  function setCookie(name, value, days) {
    const d = new Date();
    d.setTime(d.getTime() + days * 86400000);
    let s = `${name}=${encodeURIComponent(value)};expires=${d.toUTCString()};path=/;SameSite=Lax`;
    if (location.protocol === "https:") s += ";Secure";
    document.cookie = s;
  }

  function mapLocale(raw) {
    if (!raw) return null;
    const primary = String(raw).toLowerCase().replace(/_/g, "-").split("-")[0];
    if (primary === "ko") return "kr";
    if (primary === "ja") return "jp";
    if (primary === "zh") return "cn";
    if (primary === "ru") return "ru";
    if (primary === "en") return "en";
    return null;
  }

  function inspectNavigator() {
    const list = [];
    try {
      if (Array.isArray(navigator.languages)) list.push.apply(list, navigator.languages);
    } catch (_) {}
    try {
      if (navigator.language) list.push(navigator.language);
    } catch (_) {}
    try {
      if (navigator.userLanguage) list.push(navigator.userLanguage);
    } catch (_) {}
    let strong = null;
    let hasEn = false;
    for (let i = 0; i < list.length; i++) {
      const mapped = mapLocale(list[i]);
      if (mapped === "en") hasEn = true;
      else if (mapped && !strong) strong = mapped;
    }
    return { strong, hasEn };
  }

  function mapCountry(code) {
    const c = String(code || "").toUpperCase();
    if (c === "KR") return "kr";
    if (c === "JP") return "jp";
    if (c === "CN" || c === "TW" || c === "HK" || c === "MO") return "cn";
    if (c === "RU") return "ru";
    if (c) return "en";
    return null;
  }

  async function detectFromIP() {
    const sources = [
      ["https://get.geojs.io/v1/ip/country.json", function (d) { return d && d.country; }],
      ["https://ipapi.co/json/", function (d) { return d && d.country_code; }],
      ["https://ipwho.is/", function (d) { return d && d.country_code; }]
    ];
    for (let i = 0; i < sources.length; i++) {
      const ctrl = new AbortController();
      const timer = setTimeout(function () { ctrl.abort(); }, 1600);
      try {
        const res = await fetch(sources[i][0], { signal: ctrl.signal, credentials: "omit" });
        if (!res.ok) continue;
        const lang = mapCountry(sources[i][1](await res.json()));
        if (lang) return lang;
      } catch (_) {
      } finally {
        clearTimeout(timer);
      }
    }
    return null;
  }

  let guessedLang = null;
  /** 주소의 ?lang= 값(kr·en·jp·cn·ru 또는 ko·ja·zh). 저장된 언어보다 먼저 쓴다. */
  let urlLang = (() => {
    const v = new URLSearchParams(location.search).get("lang");
    return LANGS.includes(v) ? v : mapLocale(v);
  })();

  function bootstrapLang() {
    if (getCookie(COOKIE)) return;
    if (urlLang) {
      setCookie(COOKIE, urlLang, 31);
      return;
    }
    const nav = inspectNavigator();
    if (nav.strong) {
      guessedLang = nav.strong;
      langCache = null;
      setCookie(COOKIE, nav.strong, 31);
      return;
    }
    guessedLang = nav.hasEn ? "en" : "kr";
    langCache = null;
    detectFromIP().then(function (ipLang) {
      if (getCookie(COOKIE)) return;
      const lang = ipLang || guessedLang || "kr";
      guessedLang = lang;
      langCache = null;
      setCookie(COOKIE, lang, 31);
      applyI18n();
      document.dispatchEvent(new CustomEvent("gbd:lang", { detail: lang }));
    });
  }

  /** 쿠키 파싱 결과를 캐시해 t()·pick() 반복 호출 비용을 줄인다. */
  let langCache = null;
  let langCookie = null;
  function getLang() {
    if (urlLang) return urlLang;
    const raw = document.cookie;
    if (langCache && raw === langCookie) return langCache;
    const v = getCookie(COOKIE);
    langCookie = raw;
    langCache = LANGS.includes(v) ? v : guessedLang && LANGS.includes(guessedLang) ? guessedLang : "kr";
    return langCache;
  }
  function t(key) {
    const row = I18N[key];
    if (!row) return key;
    return row[getLang()] || row.en || key;
  }
  function pick(obj) {
    if (obj == null) return "";
    if (typeof obj === "string") return obj;
    return obj[getLang()] || obj.en || "";
  }

  /** 사이트 언어 코드를 BCP 47 태그로 바꾼다(html lang용). */
  const HTML_LANG = { kr: "ko", jp: "ja", cn: "zh" };

  /** data-i18n·.lang·.lang-src 요소를 한 번의 DOM 탐색으로 현재 언어로 갱신한다. */
  function applyI18n(root) {
    const lang = getLang();
    global.NOW_LANG = lang;
    document.documentElement.lang = HTML_LANG[lang] || lang;
    const nodes = (root || document).querySelectorAll("[data-i18n], [data-i18n-label], .lang, .lang-src");
    for (let i = 0; i < nodes.length; i++) {
      const el = nodes[i];
      const label = el.getAttribute("data-i18n-label");
      if (label !== null) el.setAttribute("aria-label", t(label));
      const key = el.getAttribute("data-i18n");
      if (key !== null) {
        const text = t(key);
        if (el.textContent !== text) el.textContent = text;
        continue;
      }
      const bag = LANGUAGE_OBJECT[el.dataset.langVar];
      const row = bag && bag[el.dataset.lang];
      if (!row) continue;
      if (el.classList.contains("lang")) el.innerHTML = row[lang];
      else el.src = row[lang];
    }
    paintLangBtn();
    document.querySelectorAll(".lang-option").forEach((b) => {
      const on = b.getAttribute("data-lang") === lang;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", String(on));
    });
  }

  function setLang(next) {
    if (!LANGS.includes(next)) return;
    if (urlLang) {
      urlLang = null;
      const url = new URL(location.href);
      url.searchParams.delete("lang");
      history.replaceState(history.state, "", url);
    }
    setCookie(COOKIE, next, 31);
    applyI18n();
    document.dispatchEvent(new CustomEvent("gbd:lang", { detail: next }));
  }

  function getBase() {
    const segs = location.pathname.split("/").filter(Boolean);
    const last = segs[segs.length - 1] || "";
    const depth = last.includes(".") ? Math.max(0, segs.length - 1) : segs.length;
    return depth > 0 ? "../".repeat(depth) : "./";
  }

  function href(page) {
    return getBase() + page.replace(/^\.\//, "");
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "\u0026amp;")
      .replace(/</g, "\u0026lt;")
      .replace(/>/g, "\u0026gt;")
      .replace(/"/g, "\u0026quot;");
  }

  function safeHtml(html) {
    const t = document.createElement("template");
    t.innerHTML = String(html || "");
    t.content.querySelectorAll("*").forEach((el) => {
      if (!["UL", "OL", "LI", "BR", "B", "STRONG", "EM", "SPAN", "P"].includes(el.tagName)) {
        el.replaceWith(...el.childNodes);
        return;
      }
      [...el.attributes].forEach((a) => {
        if (a.name === "style" && el.tagName === "UL") return;
        el.removeAttribute(a.name);
      });
    });
    return t.innerHTML;
  }

  /** 같은 프레임 안의 반복 호출을 한 번으로 합친다(검색 입력 등). */
  function perFrame(fn) {
    let queued = false;
    return function () {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        fn();
      });
    };
  }

  const loadedScripts = new Map();
  function loadScript(src) {
    if (loadedScripts.has(src)) return loadedScripts.get(src);
    const p = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = src;
      s.async = false;
      s.onload = () => resolve();
      s.onerror = () => reject(new Error("Failed to load " + src));
      document.head.appendChild(s);
    });
    loadedScripts.set(src, p);
    return p;
  }

  function currentPage() {
    return document.body.getAttribute("data-page") || "home";
  }

  function buildMenu() {
    const overlay = document.createElement("div");
    overlay.className = "overlay";
    overlay.id = "menuOverlay";
    overlay.innerHTML = `<div class="menu-panel" role="dialog" data-i18n-label="menu">
      <ul class="menu-list">
        <li><a data-nav="home" href="${href("index.html")}">${ICON.home}<span data-i18n="home"></span></a></li>
        <li><a data-nav="cartoon" href="${href("cartoon.html")}">${ICON.book}<span data-i18n="cartoon"></span></a></li>
        <li><a data-nav="music" href="${href("music.html")}">${ICON.music}<span data-i18n="music"></span></a></li>
        <li><a data-nav="service" href="${href("service.html")}">${ICON.wrench}<span data-i18n="service"></span></a></li>
        <li><a data-nav="program" href="${href("program.html")}">${ICON.code}<span data-i18n="program"></span></a></li>
        <li class="menu-text"><a id="menuText" href="/llms.txt" type="text/markdown">${ICON.file}<span data-i18n="textVersion"></span></a></li>
      </ul>
    </div>`;
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) closeOverlays();
    });
    document.body.appendChild(overlay);
    const page = currentPage();
    overlay.querySelectorAll("[data-nav]").forEach((a) => {
      if (a.getAttribute("data-nav") === page) {
        a.classList.add("is-active");
        a.setAttribute("aria-current", "page");
      }
    });
  }

  function flagUrl(code) {
    return "/resources/img/header/lang/" + code + ".png";
  }

  function paintLangBtn() {
    const langBtn = document.getElementById("langBtn");
    if (!langBtn) return;
    const lang = getLang();
    let img = langBtn.querySelector("img.lang-flag");
    if (!img) {
      langBtn.replaceChildren();
      img = document.createElement("img");
      img.className = "lang-flag";
      img.alt = "";
      img.width = 28;
      img.height = 28;
      const sr = document.createElement("span");
      sr.className = "sr-only";
      sr.setAttribute("data-i18n", "language");
      langBtn.append(img, sr);
    }
    img.src = flagUrl(lang);
    langBtn.setAttribute("aria-label", t("language"));
  }

  function buildLangMenu() {
    const overlay = document.createElement("div");
    overlay.className = "overlay";
    overlay.id = "langOverlay";
    const names = { en: "English", kr: "한국어", jp: "日本語", cn: "中文", ru: "Русский" };
    const items = LANGS.map((code) => {
      return `<button type="button" class="lang-option" data-lang="${code}">
        <img class="lang-flag" src="${flagUrl(code)}" alt="" width="20" height="20">
        <span class="lang-code">${code.toUpperCase()}</span>
        <span class="lang-name">${names[code]}</span>
      </button>`;
    }).join("");
    overlay.innerHTML = `<div class="lang-panel" role="group" data-i18n-label="language">${items}</div>`;
    overlay.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-lang]");
      if (btn) {
        setLang(btn.getAttribute("data-lang"));
        closeOverlays();
        document.getElementById("langBtn")?.focus();
      } else if (e.target === overlay) closeOverlays();
    });
    document.body.appendChild(overlay);
  }

  function closeOverlays() {
    document.querySelectorAll(".overlay.is-open").forEach((el) => el.classList.remove("is-open"));
    document.getElementById("menuBtn")?.setAttribute("aria-expanded", "false");
    document.getElementById("langBtn")?.setAttribute("aria-expanded", "false");
  }

  /** 메뉴의 텍스트 버전 링크를 지금 화면의 .md 주소로 맞춘다. 현재 언어 전용 파일이 있으면 그것을 쓴다. */
  function syncTextLink() {
    const md = 'link[rel="alternate"][type="text/markdown"]';
    const link = document.querySelector(`${md}[hreflang="${document.documentElement.lang}"]`) || document.querySelector(md);
    if (link) document.getElementById("menuText").href = link.href;
  }

  function toggleOverlay(id, btn) {
    const el = document.getElementById(id);
    const open = !el.classList.contains("is-open");
    closeOverlays();
    if (open) {
      syncTextLink();
      el.classList.add("is-open");
      btn.setAttribute("aria-expanded", "true");
      (el.querySelector(".is-active") || el.querySelector("a, button")).focus({ preventScroll: true });
    }
  }

  /** 개별 도구 페이지에 서비스 목록으로 돌아가는 링크를 붙인다. */
  function mountToolBack() {
    if (!/^\/service\/./.test(location.pathname)) return;
    const a = document.createElement("a");
    a.className = "tool-back";
    a.href = "/service.html";
    a.innerHTML = ICON.back + `<span data-i18n="toolList"></span>`;
    const main = document.querySelector("main");
    if (main) main.before(a);
  }

  /** Esc로 닫으면 연 버튼으로 포커스를 돌려주고, 포커스가 패널을 벗어나면 닫는다. */
  function bindOverlayKeys() {
    document.addEventListener("keydown", (e) => {
      const open = e.key === "Escape" && document.querySelector(".overlay.is-open");
      if (!open) return;
      e.preventDefault();
      closeOverlays();
      document.getElementById(open.id === "langOverlay" ? "langBtn" : "menuBtn")?.focus();
    });
    document.addEventListener("focusout", (e) => {
      const from = e.target.closest(".overlay.is-open");
      if (from && e.relatedTarget && !from.contains(e.relatedTarget)) closeOverlays();
    });
  }

  /** 열린 대화 상자 안에서 Tab 포커스가 순환하도록 한다. */
  function bindFocusTrap() {
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Tab") return;
      const box = document.querySelector(".chat-modal-panel, .modal:not([hidden]) .modal-sheet");
      if (!box) return;
      const items = [...box.querySelectorAll("a[href], button:not(:disabled), input, select, textarea")].filter((el) => el.offsetParent);
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      const now = document.activeElement;
      if (!box.contains(now) || now === (e.shiftKey ? first : last)) {
        e.preventDefault();
        (e.shiftKey ? last : first).focus();
      }
    });
  }

  function mountChrome() {
    document.documentElement.classList.add("has-js");
    bootstrapLang();
    global.NOW_LANG = getLang();

    const menuBtn = document.getElementById("menuBtn");
    const langBtn = document.getElementById("langBtn");
    if (menuBtn) {
      menuBtn.innerHTML = ICON.menu + `<span class="sr-only" data-i18n="menu"></span>`;
      menuBtn.addEventListener("click", () => toggleOverlay("menuOverlay", menuBtn));
    }
    if (langBtn) {
      paintLangBtn();
      langBtn.addEventListener("click", () => toggleOverlay("langOverlay", langBtn));
    }
    buildMenu();
    buildLangMenu();
    mountToolBack();
    applyI18n();
    bindOverlayKeys();
    bindFocusTrap();
    installPreviewBridge();
  }

  function installPreviewBridge() {
    if (window.parent === window) return;
    const CHANNEL = "grok-preview-bridge";
    const ancestor =
      typeof location.ancestorOrigins !== "undefined" && location.ancestorOrigins.length > 0
        ? location.ancestorOrigins[0]
        : null;
    let parentOrigin = null;
    try {
      if (document.referrer) parentOrigin = new URL(document.referrer).origin;
    } catch (_) {}
    if (ancestor) parentOrigin = ancestor;
    if (!parentOrigin) return;

    const post = (msg) => window.parent.postMessage(msg, parentOrigin);
    const report = () =>
      post({
        channel: CHANNEL,
        version: 1,
        type: "location",
        path: location.pathname || "/",
        search: location.search,
        hash: location.hash
      });
    const routes = ["/", "/index.html", "/cartoon.html", "/music.html", "/service.html", "/program.html"];
    const announce = () => {
      report();
      post({ channel: CHANNEL, version: 1, type: "routes", paths: routes });
      post({ channel: CHANNEL, version: 1, type: "ready" });
    };
    window.addEventListener("message", (event) => {
      if (event.source !== window.parent || event.origin !== parentOrigin) return;
      const data = event.data;
      if (!data || data.channel !== CHANNEL || data.version !== 1) return;
      if (data.type === "hello") announce();
      if (data.type === "navigate" && typeof data.path === "string" && data.path.startsWith("/")) {
        location.assign(data.path);
      }
      if (data.type === "history" && (data.delta === -1 || data.delta === 1)) {
        history.go(data.delta);
      }
    });
    announce();
  }

  global.GBD = {
    LANGS,
    I18N,
    ICON,
    t,
    pick,
    getLang,
    setLang,
    applyI18n,
    getBase,
    href,
    escapeHtml,
    safeHtml,
    loadScript,
    perFrame,
    mountChrome,
    closeOverlays,
    currentPage,
    flagUrl
  };
  global.NOW_LANG = getLang();
  global.loadLanguage = () => applyI18n();
  global.getCookie = getCookie;
  global.setCookie = setCookie;

  document.addEventListener("DOMContentLoaded", mountChrome);
})(window);
