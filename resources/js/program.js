(function () {
  "use strict";

  Object.assign(GBD.I18N, {
    pxEyebrow: { en: "Releases", kr: "릴리스", jp: "リリース", cn: "发布", ru: "Релизы" },
    pxLead: {
      en: "{n} programs built from {a} to {b}, newest first.",
      kr: "{a}년부터 {b}년까지 만든 프로그램 {n}개를 최근 업데이트 순으로 정리했습니다.",
      jp: "{a}年から{b}年までに作ったプログラム{n}件を更新順に並べました。",
      cn: "按更新时间排列 {a} 年至 {b} 年开发的 {n} 个程序。",
      ru: "Программ: {n}, созданы в {a}–{b} гг., сначала новые."
    },
    pxAll: { en: "All", kr: "전체", jp: "すべて", cn: "全部", ru: "Все" },
    pxSince: { en: "First release", kr: "최초 공개", jp: "初公開", cn: "首次发布", ru: "Первый выпуск" }
  });

  const $ = (id) => document.getElementById(id);
  const state = { lang: "", query: "" };
  const family = (s) => String(s || "").trim().split(/\s+/)[0].toLowerCase();
  const LIST = PROGRAM_LIST.slice().sort((a, b) => String(b["updated-at"]).localeCompare(String(a["updated-at"])));
  const FAMILIES = [...new Set(LIST.map((p) => family(p.language)).filter(Boolean))];

  function langChip(label, value) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "filter-chip";
    b.dataset.lang = value;
    b.textContent = label;
    b.setAttribute("aria-pressed", String(state.lang === value));
    return b;
  }

  function renderControls() {
    const label = (f) => f.charAt(0).toUpperCase() + f.slice(1);
    $("langBar").replaceChildren(langChip(GBD.t("pxAll"), ""), ...FAMILIES.map((f) => langChip(label(f), f)));
    const years = LIST.map((p) => String(p["created-at"]).slice(0, 4)).sort();
    $("pxLead").textContent = GBD.t("pxLead")
      .replace("{n}", LIST.length)
      .replace("{a}", years[0])
      .replace("{b}", String(LIST[0]["updated-at"]).slice(0, 4));
    $("searchInput").placeholder = GBD.t("search");
  }

  /** 언어별 검색 대상 문자열을 한 번만 만들어 둔다. */
  const hayCache = new Map();
  function hay(p) {
    const lang = GBD.getLang();
    let row = hayCache.get(p);
    if (!row || row.lang !== lang) {
      row = { lang, text: [GBD.pick(p.name), GBD.pick(p.description), p.language || ""].join("\n").toLowerCase() };
      hayCache.set(p, row);
    }
    return row.text;
  }

  function matches(p) {
    if (state.lang && family(p.language) !== state.lang) return false;
    const q = state.query;
    if (!q) return true;
    return hay(p).includes(q) || (p.tag || []).some((t) => t.toLowerCase().includes(q));
  }

  function action(href, label, icon, primary) {
    const a = document.createElement("a");
    a.className = primary ? "btn primary" : "btn";
    a.href = href;
    if (/^https?:/.test(href)) {
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    }
    a.innerHTML = icon;
    a.append(label);
    return a;
  }

  function entry(p) {
    const art = document.createElement("article");
    art.className = "px-entry";
    const icon = document.createElement("img");
    icon.className = "px-icon";
    icon.src = p.icon;
    icon.alt = "";
    icon.width = 64;
    icon.height = 64;
    icon.loading = "lazy";
    const body = document.createElement("div");
    body.className = "px-body";
    const top = document.createElement("div");
    top.className = "px-top";
    const h = document.createElement("h3");
    h.textContent = GBD.pick(p.name);
    const lang = document.createElement("span");
    lang.className = "px-lang";
    lang.textContent = p.language || "";
    top.append(h, lang);
    const desc = document.createElement("p");
    desc.className = "px-desc";
    desc.textContent = GBD.pick(p.description);
    const meta = document.createElement("p");
    meta.className = "px-meta";
    meta.textContent = `${GBD.t("pxSince")} ${p["created-at"] || "-"} · ${GBD.t("updated")} ${p["updated-at"] || "-"}`;
    const tags = document.createElement("p");
    tags.className = "px-tags";
    tags.textContent = (p.tag || []).map((t) => "#" + t).join(" ");
    const acts = document.createElement("div");
    acts.className = "px-actions";
    if (p.download) acts.appendChild(action(p.download, GBD.t("download"), GBD.ICON.download, true));
    if (p.document) acts.appendChild(action(p.document, GBD.t("document"), GBD.ICON.file));
    if (p.github) acts.appendChild(action(p.github, "GitHub", GBD.ICON.github));
    if (p.youtube) acts.appendChild(action(p.youtube, "YouTube", GBD.ICON.youtube));
    if (p.video) acts.appendChild(action(p.video, GBD.t("video"), GBD.ICON.film));
    body.append(top, desc, meta, tags, acts);
    art.append(icon, body);
    return art;
  }

  function render() {
    const frag = document.createDocumentFragment();
    let year = "";
    let group = null;
    let items = null;
    LIST.filter(matches).forEach((p) => {
      const y = String(p["updated-at"] || "").slice(0, 4);
      if (y !== year) {
        year = y;
        group = document.createElement("section");
        group.className = "px-year";
        const label = document.createElement("h2");
        label.className = "px-year-label";
        label.textContent = y;
        items = document.createElement("div");
        items.className = "px-items";
        group.append(label, items);
        frag.appendChild(group);
      }
      items.appendChild(entry(p));
    });
    if (!frag.childNodes.length) {
      const e = document.createElement("p");
      e.className = "empty";
      e.textContent = GBD.t("empty");
      frag.appendChild(e);
    }
    $("timeline").replaceChildren(frag);
  }

  document.addEventListener("DOMContentLoaded", () => {
    const input = $("searchInput");
    input.insertAdjacentHTML("beforebegin", GBD.ICON.search);
    const renderSoon = GBD.perFrame(render);
    input.addEventListener("input", () => {
      state.query = input.value.trim().toLowerCase();
      renderSoon();
    });
    $("langBar").addEventListener("click", (e) => {
      const b = e.target.closest("[data-lang]");
      if (!b) return;
      state.lang = b.dataset.lang;
      $("langBar").querySelectorAll("[data-lang]").forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.lang === state.lang)));
      render();
    });
    document.addEventListener("gbd:lang", () => {
      renderControls();
      render();
    });
    renderControls();
    render();
  });
})();
