(function () {
  "use strict";

  Object.assign(GBD.I18N, {
    cxEyebrow: { en: "Webtoon", kr: "웹툰", jp: "ウェブトゥーン", cn: "网络漫画", ru: "Веб-комикс" },
    cxNewest: { en: "Newest", kr: "최신순", jp: "新しい順", cn: "最新", ru: "Сначала новые" },
    cxOldest: { en: "Oldest", kr: "1화부터", jp: "第1話から", cn: "从第1话", ru: "С первого" },
    cxFirst: { en: "Read from Ep. 1", kr: "첫 화 보기", jp: "第1話を読む", cn: "从第1话看", ru: "Читать с начала" },
    cxLatest: { en: "Latest episode", kr: "최신화 보기", jp: "最新話を読む", cn: "看最新一话", ru: "Последний выпуск" },
    cxResume: { en: "Continue", kr: "이어 보기", jp: "続きを読む", cn: "继续阅读", ru: "Продолжить" },
    cxPrev: { en: "Previous", kr: "이전화", jp: "前の話", cn: "上一话", ru: "Предыдущий" },
    cxNext: { en: "Next", kr: "다음화", jp: "次の話", cn: "下一话", ru: "Следующий" },
    cxList: { en: "Episode list", kr: "목록", jp: "一覧", cn: "目录", ru: "Список" },
    cxCount: { en: "{n} episodes", kr: "총 {n}화", jp: "全{n}話", cn: "共{n}话", ru: "Выпусков: {n}" },
    cxEp: { en: "Ep. {n}", kr: "{n}화", jp: "第{n}話", cn: "第{n}话", ru: "Вып. {n}" },
    cxText: { en: "Text version (.md)", kr: "텍스트 버전(.md)", jp: "テキスト版(.md)", cn: "文本版(.md)", ru: "Текстовая версия (.md)" },
    cxLast: { en: "Last update {d}", kr: "최근 업데이트 {d}", jp: "最終更新 {d}", cn: "最近更新 {d}", ru: "Обновлено {d}" }
  });

  const $ = (id) => document.getElementById(id);
  const fmt = (key, map) => GBD.t(key).replace(/\{(\w)\}/g, (_, k) => map[k]);
  const STORE = "gbd:cx:";
  const state = { series: -1, ep: -1, sort: "desc", query: "", listKey: "" };
  let preload = null;

  function img(uid, file) {
    return `/resources/img/cartoon/${uid}/${GBD.getLang()}/${file}`;
  }
  function seriesUrl(uid) {
    return `?series=${encodeURIComponent(uid)}`;
  }
  function epUrl(uid, n) {
    return `${seriesUrl(uid)}&ep=${n + 1}`;
  }
  function mirrorUrl(uid, n) {
    return `/cartoon/${encodeURIComponent(uid)}/${String(n + 1).padStart(4, "0")}.md`;
  }
  function lastRead(uid) {
    try {
      const v = parseInt(localStorage.getItem(STORE + uid), 10);
      return Number.isInteger(v) ? v : -1;
    } catch (_) {
      return -1;
    }
  }
  function saveRead(uid, n) {
    try { localStorage.setItem(STORE + uid, String(n)); } catch (_) {}
  }

  /** "?series=uid&ep=12" 주소를 {series, ep}로 해석한다. */
  function parseRoute() {
    const q = new URLSearchParams(location.search);
    const uid = q.get("series");
    const num = q.get("ep");
    if (!uid) return { series: -1, ep: -1 };
    const series = CARTOON_LIST.findIndex((s) => s.uid === uid);
    if (series < 0) return { series: -1, ep: -1 };
    const n = parseInt(num, 10);
    const max = CARTOON_LIST[series].pages.length;
    return { series, ep: Number.isInteger(n) ? Math.min(max, Math.max(1, n)) - 1 : -1 };
  }

  function show(view) {
    ["viewShelf", "viewSeries", "viewReader"].forEach((id) => { $(id).hidden = id !== view; });
    document.body.classList.toggle("is-reading", view === "viewReader");
  }

  function link(cls, href, text) {
    const a = document.createElement("a");
    a.className = cls;
    a.href = href;
    a.textContent = text;
    return a;
  }

  function renderShelf() {
    const frag = document.createDocumentFragment();
    CARTOON_LIST.forEach((s) => {
      const pages = s.pages;
      const a = document.createElement("a");
      a.className = "cx-card";
      a.href = seriesUrl(s.uid);
      const cover = document.createElement("img");
      cover.src = img(s.uid, "cover.png");
      cover.alt = "";
      cover.loading = "lazy";
      cover.width = 300;
      cover.height = 400;
      const body = document.createElement("div");
      body.className = "cx-card-body";
      const h = document.createElement("h2");
      h.textContent = GBD.pick(s.title);
      const meta = document.createElement("p");
      meta.textContent = `${fmt("cxCount", { n: pages.length })} · ${GBD.pick(s.translating)}`;
      const latest = document.createElement("p");
      latest.className = "cx-card-latest";
      const last = pages[pages.length - 1];
      latest.textContent = `${fmt("cxEp", { n: pages.length })} ${GBD.pick(last.title)}`;
      body.append(h, meta, latest);
      a.append(cover, body);
      frag.appendChild(a);
    });
    $("shelf").replaceChildren(frag);
  }

  function renderSeries() {
    const s = CARTOON_LIST[state.series];
    const pages = s.pages;
    $("seriesCover").src = img(s.uid, "cover.png");
    $("seriesTitle").textContent = GBD.pick(s.title);
    $("seriesStatus").textContent = GBD.pick(s.translating);
    $("seriesMeta").textContent = `${fmt("cxCount", { n: pages.length })} · ${fmt("cxLast", { d: pages[pages.length - 1]["created-at"] || "" })}`;
    const actions = [link("btn primary", epUrl(s.uid, 0), GBD.t("cxFirst")), link("btn", epUrl(s.uid, pages.length - 1), GBD.t("cxLatest"))];
    const resume = lastRead(s.uid);
    if (resume > 0 && resume < pages.length - 1) {
      actions.unshift(link("btn primary", epUrl(s.uid, resume), `${GBD.t("cxResume")} · ${fmt("cxEp", { n: resume + 1 })}`));
      actions[1].className = "btn";
    }
    $("seriesActions").replaceChildren(...actions);
    renderEpisodes();
  }

  function renderEpisodes() {
    const s = CARTOON_LIST[state.series];
    const lang = GBD.getLang();
    const key = `${s.uid}|${lang}|${state.sort}|${state.query}`;
    if (key === state.listKey) return;
    state.listKey = key;
    const q = state.query.toLowerCase();
    const resume = lastRead(s.uid);
    const frag = document.createDocumentFragment();
    const n = s.pages.length;
    for (let k = 0; k < n; k++) {
      const i = state.sort === "desc" ? n - 1 - k : k;
      const p = s.pages[i];
      const title = GBD.pick(p.title);
      if (q && !title.toLowerCase().includes(q) && String(i + 1) !== q) continue;
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = epUrl(s.uid, i);
      if (i === resume) a.className = "is-read";
      const num = document.createElement("span");
      num.className = "cx-ep-num";
      num.textContent = String(i + 1).padStart(3, "0");
      const t = document.createElement("span");
      t.className = "cx-ep-title";
      t.textContent = title;
      const d = document.createElement("time");
      d.textContent = p["created-at"] || "";
      a.append(num, t, d);
      li.appendChild(a);
      frag.appendChild(li);
    }
    if (!frag.childNodes.length) {
      const li = document.createElement("li");
      li.className = "empty";
      li.textContent = GBD.t("empty");
      frag.appendChild(li);
    }
    $("episodeList").replaceChildren(frag);
  }

  function setStep(el, href, label) {
    el.textContent = label;
    if (href) {
      el.href = href;
      el.removeAttribute("aria-disabled");
    } else {
      el.removeAttribute("href");
      el.setAttribute("aria-disabled", "true");
    }
  }

  function renderReader() {
    const s = CARTOON_LIST[state.series];
    const max = s.pages.length;
    const i = state.ep;
    const p = s.pages[i];
    const title = GBD.pick(p.title);
    const seriesTitle = GBD.pick(s.title);
    $("readerSeries").textContent = `${seriesTitle} · ${fmt("cxEp", { n: i + 1 })}`;
    $("readerTitle").textContent = title;
    $("readerCount").textContent = `${i + 1} / ${max}`;
    $("readerDate").textContent = p["created-at"] || "";
    $("readerBack").href = seriesUrl(s.uid);
    $("readerBack").setAttribute("aria-label", GBD.t("cxList"));
    const image = $("pageImage");
    image.src = img(s.uid, p.img);
    image.alt = `${fmt("cxEp", { n: i + 1 })} ${title}`;
    $("stage").style.background = p["background-color"] || "";
    const desc = p.description ? GBD.pick(p.description) : "";
    $("pageDesc").hidden = !desc;
    $("pageDesc").textContent = desc;
    const range = $("epRange");
    range.max = String(max);
    range.value = String(i + 1);
    range.setAttribute("aria-label", GBD.t("page"));
    setStep($("prevEp"), i > 0 ? epUrl(s.uid, i - 1) : "", GBD.t("cxPrev"));
    setStep($("nextEp"), i < max - 1 ? epUrl(s.uid, i + 1) : "", GBD.t("cxNext"));
    $("zonePrev").setAttribute("aria-label", GBD.t("cxPrev"));
    $("zoneNext").setAttribute("aria-label", GBD.t("cxNext"));
    document.title = `${title} — ${seriesTitle} — GoldBigDragon`;
    saveRead(s.uid, i);
    if (i < max - 1) {
      preload = preload || new Image();
      preload.src = img(s.uid, s.pages[i + 1].img);
    }
  }

  function route() {
    const r = parseRoute();
    const changedView = r.series !== state.series || (r.ep < 0) !== (state.ep < 0);
    state.series = r.series;
    state.ep = r.ep;
    if (r.series < 0) {
      document.title = "GoldBigDragon — Cartoon";
      show("viewShelf");
      renderShelf();
    } else if (r.ep < 0) {
      document.title = `${GBD.pick(CARTOON_LIST[r.series].title)} — GoldBigDragon`;
      show("viewSeries");
      renderSeries();
    } else {
      show("viewReader");
      renderReader();
    }
    syncMirror();
    window.scrollTo(0, 0);
    if (changedView) {
      const h = document.querySelector(".cx-view:not([hidden]) h1");
      if (h) {
        h.tabIndex = -1;
        h.focus({ preventScroll: true });
      }
    }
  }

  /** 주소를 바꾸고 화면을 갱신한다. 뷰어 안 이동은 기록을 쌓지 않는다. */
  function go(url, replace) {
    const next = new URL(url, location.href);
    if (next.href !== location.href) history[replace ? "replaceState" : "pushState"](null, "", next);
    route();
  }

  function syncMirror() {
    let el = document.getElementById("mdMirror");
    if (state.ep < 0) {
      if (el) el.remove();
      return;
    }
    if (!el) {
      el = document.createElement("link");
      el.id = "mdMirror";
      el.rel = "alternate";
      el.type = "text/markdown";
      document.head.appendChild(el);
    }
    el.href = mirrorUrl(CARTOON_LIST[state.series].uid, state.ep);
    $("mdLink").href = el.href;
  }

  function step(delta) {
    if (state.series < 0 || state.ep < 0) return;
    const n = state.ep + delta;
    if (n < 0 || n >= CARTOON_LIST[state.series].pages.length) return;
    go(epUrl(CARTOON_LIST[state.series].uid, n), true);
  }

  document.addEventListener("DOMContentLoaded", () => {
    $("readerBack").innerHTML = GBD.ICON.back;
    $("seriesBack").insertAdjacentHTML("afterbegin", GBD.ICON.back);
    $("episodeSearch").insertAdjacentHTML("beforebegin", GBD.ICON.search);
    $("episodeSearch").placeholder = GBD.t("search");

    window.addEventListener("popstate", route);
    $("cxApp").addEventListener("click", (e) => {
      const a = e.target.closest("a[href]");
      if (!a || e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      const url = new URL(a.href, location.href);
      if (url.pathname !== location.pathname) return;
      e.preventDefault();
      go(url.href, a.id === "prevEp" || a.id === "nextEp");
    });
    $("episodeSearch").addEventListener("input", (e) => {
      state.query = e.target.value.trim();
      renderEpisodes();
    });
    document.querySelectorAll("[data-sort]").forEach((b) => {
      b.addEventListener("click", () => {
        state.sort = b.dataset.sort;
        document.querySelectorAll("[data-sort]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
        renderEpisodes();
      });
    });
    $("zonePrev").addEventListener("click", () => step(-1));
    $("zoneNext").addEventListener("click", () => step(1));
    $("epRange").addEventListener("input", (e) => {
      $("readerCount").textContent = `${e.target.value} / ${e.target.max}`;
    });
    $("epRange").addEventListener("change", (e) => {
      go(epUrl(CARTOON_LIST[state.series].uid, parseInt(e.target.value, 10) - 1), true);
    });
    document.addEventListener("keydown", (e) => {
      if (state.ep < 0 || e.altKey || e.ctrlKey || e.metaKey) return;
      if (["INPUT", "SELECT", "TEXTAREA"].includes(document.activeElement.tagName)) return;
      if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
      else if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
      else if (e.key === "Escape" && !document.querySelector(".overlay.is-open")) {
        go(seriesUrl(CARTOON_LIST[state.series].uid));
      }
    });
    document.addEventListener("gbd:lang", () => {
      state.listKey = "";
      $("episodeSearch").placeholder = GBD.t("search");
      route();
    });
    const legacy = /^#([^/]+)(?:\/(\d+))?$/.exec(location.hash);
    if (legacy) {
      const uid = decodeURIComponent(legacy[1]);
      history.replaceState(null, "", legacy[2] ? epUrl(uid, legacy[2] - 1) : seriesUrl(uid));
    }
    route();
  });
})();
