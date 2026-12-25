(function () {
  "use strict";

  Object.assign(GBD.I18N, {
    sxEyebrow: { en: "Toolbox", kr: "도구함", jp: "ツールボックス", cn: "工具箱", ru: "Инструменты" },
    sxLead: {
      en: "Small tools that run in your web browser. No installation needed.",
      kr: "웹 브라우저에서 바로 쓰는 도구 모음입니다. 설치가 필요 없습니다.",
      jp: "ウェブブラウザですぐ使えるツール集です。インストールは不要です。",
      cn: "可直接在浏览器中使用的工具，无需安装。",
      ru: "Небольшие инструменты, работающие прямо в браузере. Установка не нужна."
    },
    sxAll: { en: "All", kr: "전체", jp: "すべて", cn: "全部", ru: "Все" },
    sxOpen: { en: "Open", kr: "열기", jp: "開く", cn: "打开", ru: "Открыть" },
    sxCount: { en: "{n} tools", kr: "도구 {n}개", jp: "ツール {n}件", cn: "{n} 个工具", ru: "Инструментов: {n}" },
    sxAiTitle: { en: "Use with AI", kr: "AI에서 사용하기", jp: "AIで使う", cn: "在 AI 中使用", ru: "Использование с ИИ" },
    sxAiLead: {
      en: "Enter this line in Claude Code. Claude can then search this site and run the hash, EXIF, image and PDF tools.",
      kr: "Claude Code에 아래 한 줄을 입력하면, Claude가 이 사이트를 검색하고 해시·EXIF·이미지·PDF 도구를 실행할 수 있습니다.",
      jp: "Claude Codeに次の1行を入力すると、Claudeがこのサイトを検索し、ハッシュ・EXIF・画像・PDFのツールを実行できます。",
      cn: "在 Claude Code 中输入以下命令后，Claude 就能搜索本站，并运行哈希、EXIF、图片和 PDF 工具。",
      ru: "Введите эту строку в Claude Code. После этого Claude сможет искать по сайту и запускать инструменты для хэшей, EXIF, изображений и PDF."
    },
    sxAiNote: {
      en: "Files are processed on your computer and are not uploaded to this site. Python 3 is required.",
      kr: "파일은 내 컴퓨터에서 처리되며 이 사이트로 전송되지 않습니다. Python 3가 필요합니다.",
      jp: "ファイルはお使いのパソコンで処理され、このサイトには送信されません。Python 3が必要です。",
      cn: "文件在您的电脑上处理，不会上传到本站。需要 Python 3。",
      ru: "Файлы обрабатываются на вашем компьютере и не отправляются на этот сайт. Требуется Python 3."
    },
    sxAiOld: {
      en: "Before Claude Code 2.1.275, enter these two lines in order:",
      kr: "Claude Code 2.1.275 이전 버전에서는 다음 두 줄을 차례로 입력하세요.",
      jp: "Claude Code 2.1.275より前のバージョンでは、次の2行を順に入力してください。",
      cn: "Claude Code 2.1.275 之前的版本，请依次输入以下两行：",
      ru: "В Claude Code до версии 2.1.275 введите по очереди две строки:"
    },
    sxAiCopy: { en: "Copy", kr: "복사", jp: "コピー", cn: "复制", ru: "Копировать" },
    sxAiCopied: { en: "Copied", kr: "복사됨", jp: "コピーしました", cn: "已复制", ru: "Скопировано" },
    sxAiZip: { en: "Download plugin ZIP", kr: "플러그인 ZIP 받기", jp: "プラグインZIPをダウンロード", cn: "下载插件 ZIP", ru: "Скачать ZIP плагина" },
    sxAiSkills: { en: "Skill ZIP for other AI tools (SKILL.md)", kr: "다른 AI 도구용 스킬 ZIP(SKILL.md)", jp: "他のAIツール用スキルZIP（SKILL.md）", cn: "其他 AI 工具用技能 ZIP（SKILL.md）", ru: "ZIP навыков для других ИИ (SKILL.md)" },
    sxAiIndex: { en: "Search index for AI (JSON)", kr: "AI용 검색 색인(JSON)", jp: "AI用検索インデックス（JSON）", cn: "AI 搜索索引（JSON）", ru: "Поисковый индекс для ИИ (JSON)" }
  });

  const $ = (id) => document.getElementById(id);
  const state = { tag: "", query: "" };
  const TAGS = (() => {
    const freq = new Map();
    SERVICE_LIST.forEach((s) => (s.tag || []).forEach((t) => freq.set(t, (freq.get(t) || 0) + 1)));
    return [...freq].filter(([, n]) => n > 1).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([t]) => t);
  })();

  function chip(label, value) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "filter-chip";
    b.dataset.tag = value;
    b.textContent = label;
    b.setAttribute("aria-pressed", String(state.tag === value));
    return b;
  }

  function renderTags() {
    $("tagBar").replaceChildren(chip(GBD.t("sxAll"), ""), ...TAGS.map((t) => chip("#" + t, t)));
  }

  /** 언어별 검색 대상 문자열을 한 번만 만들어 둔다. */
  const hayCache = new Map();
  function hay(s) {
    const lang = GBD.getLang();
    let row = hayCache.get(s);
    if (!row || row.lang !== lang) {
      row = { lang, text: `${GBD.pick(s.name)}\n${GBD.pick(s.description)}`.toLowerCase() };
      hayCache.set(s, row);
    }
    return row.text;
  }

  function matches(s) {
    if (state.tag && !(s.tag || []).includes(state.tag)) return false;
    const q = state.query;
    if (!q) return true;
    return hay(s).includes(q) || (s.tag || []).some((t) => t.includes(q));
  }

  function render() {
    const list = SERVICE_LIST.filter(matches);
    const frag = document.createDocumentFragment();
    list.forEach((s) => {
      const a = document.createElement("a");
      a.className = "sx-tile";
      a.href = s.url;
      const icon = document.createElement("span");
      icon.className = "sx-icon";
      const img = document.createElement("img");
      img.src = s.icon;
      img.alt = "";
      img.width = 56;
      img.height = 56;
      img.loading = "lazy";
      icon.appendChild(img);
      const h = document.createElement("h2");
      h.textContent = GBD.pick(s.name);
      const p = document.createElement("p");
      p.textContent = GBD.pick(s.description);
      const foot = document.createElement("span");
      foot.className = "sx-foot";
      const tags = document.createElement("span");
      tags.className = "sx-tile-tags";
      tags.textContent = (s.tag || []).slice(0, 3).map((t) => "#" + t).join(" ");
      const open = document.createElement("span");
      open.className = "sx-open";
      open.innerHTML = `<span>${GBD.escapeHtml(GBD.t("sxOpen"))}</span>${GBD.ICON.arrow}`;
      foot.append(tags, open);
      a.append(icon, h, p, foot);
      frag.appendChild(a);
    });
    if (!list.length) {
      const e = document.createElement("p");
      e.className = "empty";
      e.textContent = GBD.t("empty");
      frag.appendChild(e);
    }
    $("grid").replaceChildren(frag);
    $("resultCount").textContent = GBD.t("sxCount").replace("{n}", list.length);
  }

  document.addEventListener("DOMContentLoaded", () => {
    const input = $("searchInput");
    input.insertAdjacentHTML("beforebegin", GBD.ICON.search);
    input.placeholder = GBD.t("search");
    const renderSoon = GBD.perFrame(render);
    input.addEventListener("input", () => {
      state.query = input.value.trim().toLowerCase();
      renderSoon();
    });
    $("tagBar").addEventListener("click", (e) => {
      const b = e.target.closest("[data-tag]");
      if (!b) return;
      state.tag = state.tag === b.dataset.tag ? "" : b.dataset.tag;
      $("tagBar").querySelectorAll("[data-tag]").forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.tag === state.tag)));
      render();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "/" && !e.target.closest("input, textarea, select")) {
        e.preventDefault();
        input.focus();
      }
    });
    $("aiCopy").addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText($("aiCommand").textContent);
        $("aiCopy").textContent = GBD.t("sxAiCopied");
        setTimeout(() => { $("aiCopy").textContent = GBD.t("sxAiCopy"); }, 1600);
      } catch (_) {
        getSelection().selectAllChildren($("aiCommand"));
      }
    });
    document.addEventListener("gbd:lang", () => {
      input.placeholder = GBD.t("search");
      renderTags();
      render();
    });
    renderTags();
    render();
  });
})();
