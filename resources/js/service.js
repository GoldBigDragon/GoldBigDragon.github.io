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
    sxCount: { en: "{n} tools", kr: "도구 {n}개", jp: "ツール {n}件", cn: "{n} 个工具", ru: "Инструментов: {n}" }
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
    document.addEventListener("gbd:lang", () => {
      input.placeholder = GBD.t("search");
      renderTags();
      render();
    });
    renderTags();
    render();
  });
})();
