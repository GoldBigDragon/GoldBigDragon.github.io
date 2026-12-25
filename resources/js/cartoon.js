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
    cxLast: { en: "Last update {d}", kr: "최근 업데이트 {d}", jp: "最終更新 {d}", cn: "最近更新 {d}", ru: "Обновлено {d}" },
    cxListen: { en: "Listen", kr: "듣기", jp: "読み上げ", cn: "朗读", ru: "Слушать" },
    cxStop: { en: "Stop", kr: "정지", jp: "停止", cn: "停止", ru: "Стоп" },
    cxScript: { en: "Scene description & dialogue", kr: "장면 설명·대사", jp: "場面説明・セリフ", cn: "场景说明与台词", ru: "Описание и реплики" }
  });

  const $ = (id) => document.getElementById(id);
  const fmt = (key, map) => GBD.t(key).replace(/\{(\w)\}/g, (_, k) => map[k]);
  const STORE = "gbd:cx:";
  const state = { series: -1, ep: -1, sort: "desc", query: "", listKey: "", token: 0 };
  const VOICE = { kr: "ko-KR", en: "en-US", jp: "ja-JP", cn: "zh-CN", ru: "ru-RU" };
  const TTS = "speechSynthesis" in window;
  /** 화별 대본 요청 캐시(uid/파일 → Promise). */
  const scripts = new Map();
  const SCRIPT_CACHE = 16;
  let preload = null;
  /** 화자 이름표(id → kind·name·short) 요청. */
  let speakers = null;
  let ttsParts = [];
  let speech = null;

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
  /** 화별 대본(장면 설명·대사·주석)을 내려받는다. 최근 SCRIPT_CACHE화만 메모리에 둔다. */
  function loadScript(uid, file) {
    const key = `${uid}/${file.replace(/\.[^.]+$/, "")}`;
    let p = scripts.get(key);
    if (p) scripts.delete(key);
    else {
      p = fetch(`/resources/data/cartoon/script/${key}.json`)
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null);
      if (scripts.size >= SCRIPT_CACHE) scripts.delete(scripts.keys().next().value);
    }
    scripts.set(key, p);
    return p;
  }

  function loadSpeakers() {
    if (!speakers) speakers = fetch("/resources/data/cartoon/speakers.json").then((r) => (r.ok ? r.json() : {})).catch(() => ({}));
    return speakers;
  }

  /** 원본 그림에서 취소선이 그어진 글자(~~글자~~)를 <s>로 바꾼 노드 목록. */
  function strike(t) {
    const p = t.split(/(~+)/);
    const out = [];
    for (let i = 0; i < p.length; i++) {
      if (p[i] === "~~" && p[i + 2] === "~~") {
        const s = document.createElement("s");
        s.textContent = p[i + 1];
        out.push(s);
        i += 2;
      } else out.push(p[i]);
    }
    return out;
  }

  /** 음성으로 읽을 대사. 화면 글자·효과음은 빼고, 화자가 바뀔 때만 이름을 붙이며 두 번째부터는 줄인 이름을 쓴다. */
  function spokenLines(lines, names, lang) {
    const seen = new Set();
    const out = [];
    let prev = "";
    lines.forEach((x) => {
      const s = names[x.who];
      if (s && (s.kind === "text" || s.kind === "sfx")) return;
      const named = s && s.kind === "speech" && x.who !== prev;
      out.push(named ? `${((seen.has(x.who) && s.short) || s.name)[lang]}: ${x[lang]}` : x[lang]);
      seen.add(x.who);
      prev = x.who;
    });
    return out;
  }

  function stopSpeech() {
    if (TTS && speech) speechSynthesis.cancel();
    speech = null;
    $("ttsBtn").textContent = GBD.t("cxListen");
    $("ttsBtn").setAttribute("aria-pressed", "false");
  }

  /** 문장 단위로 나눠 읽는다(긴 발화가 중간에 끊기는 브라우저 대응). */
  function speak(texts, lang) {
    stopSpeech();
    const voices = speechSynthesis.getVoices();
    const code = VOICE[lang] || "en-US";
    const voice = voices.find((v) => v.lang === code) || voices.find((v) => v.lang.startsWith(code.slice(0, 2)));
    const parts = texts.flatMap((t) => t.match(/[^.!?。！？]+[.!?。！？]*["”」』»]?\s*/g) || [t]);
    const id = speech = {};
    parts.forEach((t, k) => {
      const u = new SpeechSynthesisUtterance(t.replace(/~~/g, "").trim());
      u.lang = code;
      if (voice) u.voice = voice;
      if (k === parts.length - 1) u.onend = u.onerror = () => { if (speech === id) stopSpeech(); };
      speechSynthesis.speak(u);
    });
    $("ttsBtn").textContent = GBD.t("cxStop");
    $("ttsBtn").setAttribute("aria-pressed", "true");
  }

  /** 대본을 대체 텍스트·설명 패널·읽어 주기 버튼에 반영한다. */
  function applyScript(sc, names, label) {
    const lang = GBD.getLang();
    const desc = sc && sc.desc ? sc.desc[lang] || sc.desc.en || "" : "";
    $("pageImage").alt = desc ? `${label}. ${desc}` : label;
    $("ttsBtn").hidden = !TTS || !desc;
    const lines = ((sc && sc.lines) || []).filter((x) => x[lang]);
    ttsParts = desc ? [`${label}. ${desc}`, ...spokenLines(lines, names, lang)] : [];
    const box = $("pageScript");
    box.hidden = !desc;
    if (!desc) return;
    const body = document.createDocumentFragment();
    const p = document.createElement("p");
    p.textContent = desc;
    body.appendChild(p);
    if (lines.length) {
      const ol = document.createElement("ol");
      lines.forEach((x) => {
        const li = document.createElement("li");
        const s = names[x.who];
        if (s) {
          const who = document.createElement(s.kind === "speech" ? "b" : "i");
          who.textContent = s.kind === "speech" ? `${s.name[lang]}:` : `(${s.name[lang]})`;
          li.append(who, " ");
        }
        li.append(...strike(x[lang]));
        ol.appendChild(li);
      });
      body.appendChild(ol);
    }
    ((sc.notes && sc.notes[lang]) || []).forEach((t) => {
      const n = document.createElement("p");
      n.className = "cx-note";
      n.textContent = `※ ${t}`;
      body.appendChild(n);
    });
    $("scriptBody").replaceChildren(body);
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

  /** 검색용 소문자 제목을 화·언어별로 한 번만 만든다. */
  function lower(p, lang, title) {
    if (p._lowLang !== lang) {
      p._lowLang = lang;
      p._low = title.toLowerCase();
    }
    return p._low;
  }

  function renderEpisodes() {
    if (state.series < 0) return;
    const s = CARTOON_LIST[state.series];
    const lang = GBD.getLang();
    const key = `${s.uid}|${lang}|${state.sort}|${state.query}`;
    if (key === state.listKey) return;
    state.listKey = key;
    const q = state.query.toLowerCase();
    const num = /^(?:ep\.?|вып\.?|第)?\s*0*(\d+)\s*[화話话]?$/.exec(q);
    const wanted = num ? num[1] : "";
    const resume = lastRead(s.uid);
    const frag = document.createDocumentFragment();
    const n = s.pages.length;
    for (let k = 0; k < n; k++) {
      const i = state.sort === "desc" ? n - 1 - k : k;
      const p = s.pages[i];
      const title = GBD.pick(p.title);
      if (q && !lower(p, lang, title).includes(q) && String(i + 1) !== wanted) continue;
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
    const label = `${fmt("cxEp", { n: i + 1 })} ${title}`;
    image.src = img(s.uid, p.img);
    image.alt = label;
    stopSpeech();
    $("ttsBtn").hidden = true;
    $("pageScript").hidden = true;
    const token = ++state.token;
    Promise.all([loadScript(s.uid, p.img), loadSpeakers()]).then(([sc, names]) => { if (token === state.token) applyScript(sc, names, label); });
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
    if (r.ep < 0) stopSpeech();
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

  /** 현재 시리즈·화에 맞춰 canonical 주소와 .md 미러 링크를 갱신한다. 화의 대표 주소는 정적 페이지다. */
  function syncMirror() {
    const uid = state.series >= 0 ? encodeURIComponent(CARTOON_LIST[state.series].uid) : "";
    const md = state.ep >= 0 ? mirrorUrl(CARTOON_LIST[state.series].uid, state.ep) : uid ? `/cartoon/${uid}/index.md` : "/cartoon/index.md";
    const page = state.ep >= 0 ? md.replace(/\.md$/, ".html") : `/cartoon.html${uid ? `?series=${uid}` : ""}`;
    headLink("mdMirror", "alternate", md).type = "text/markdown";
    headLink("canonical", "canonical", `https://goldbigdragon.github.io${page}`);
    if (state.ep >= 0) $("mdLink").href = md;
  }

  function headLink(id, rel, href) {
    let el = document.getElementById(id);
    if (!el) {
      el = document.createElement("link");
      el.id = id;
      el.rel = rel;
      document.head.appendChild(el);
    }
    el.href = href;
    return el;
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
    const renderEpisodesSoon = GBD.perFrame(renderEpisodes);
    $("episodeSearch").addEventListener("input", (e) => {
      state.query = e.target.value.trim();
      renderEpisodesSoon();
    });
    document.querySelectorAll("[data-sort]").forEach((b) => {
      b.addEventListener("click", () => {
        state.sort = b.dataset.sort;
        document.querySelectorAll("[data-sort]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
        renderEpisodes();
      });
    });
    $("ttsBtn").addEventListener("click", () => {
      if (speech) stopSpeech();
      else speak(ttsParts, GBD.getLang());
    });
    window.addEventListener("pagehide", stopSpeech);
    $("zonePrev").addEventListener("click", () => step(-1));
    $("zoneNext").addEventListener("click", () => step(1));
    $("epRange").addEventListener("input", (e) => {
      $("readerCount").textContent = `${e.target.value} / ${e.target.max}`;
    });
    $("epRange").addEventListener("change", (e) => {
      go(epUrl(CARTOON_LIST[state.series].uid, parseInt(e.target.value, 10) - 1), true);
    });
    document.addEventListener("keydown", (e) => {
      if (state.ep < 0 || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
      if (["INPUT", "SELECT", "TEXTAREA"].includes(document.activeElement.tagName)) return;
      if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
      else if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
      else if (e.key === "Escape") {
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
