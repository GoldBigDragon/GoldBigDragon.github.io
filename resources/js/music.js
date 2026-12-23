(function () {
  "use strict";

  Object.assign(GBD.I18N, {
    mxLibrary: { en: "Library", kr: "라이브러리", jp: "ライブラリ", cn: "音乐库", ru: "Библиотека" },
    mxAll: { en: "All tracks", kr: "전체 곡", jp: "全曲", cn: "全部歌曲", ru: "Все треки" },
    mxShuffle: { en: "Shuffle", kr: "셔플 재생", jp: "シャッフル再生", cn: "随机播放", ru: "Перемешать" },
    mxPause: { en: "Pause", kr: "일시정지", jp: "一時停止", cn: "暂停", ru: "Пауза" },
    mxPrev: { en: "Previous track", kr: "이전 곡", jp: "前の曲", cn: "上一首", ru: "Предыдущий трек" },
    mxNext: { en: "Next track", kr: "다음 곡", jp: "次の曲", cn: "下一首", ru: "Следующий трек" },
    mxVolume: { en: "Volume", kr: "음량", jp: "音量", cn: "音量", ru: "Громкость" },
    mxSeek: { en: "Seek", kr: "재생 위치", jp: "再生位置", cn: "播放进度", ru: "Позиция" },
    mxIdle: { en: "Pick a track", kr: "곡을 선택하세요", jp: "曲を選んでください", cn: "请选择歌曲", ru: "Выберите трек" },
    mxError: { en: "This track could not be loaded.", kr: "곡을 불러오지 못했습니다.", jp: "曲を読み込めませんでした。", cn: "无法加载该歌曲。", ru: "Не удалось загрузить трек." },
    mxMeta: { en: "{n} tracks · {t}", kr: "{n}곡 · {t}", jp: "{n}曲 · {t}", cn: "{n}首 · {t}", ru: "Треков: {n} · {t}" }
  });

  const $ = (id) => document.getElementById(id);
  const TRACKS = [];
  const VOL_KEY = "gbd:mx:vol";
  const NOW_KEY = "gbd:mx:now";
  const state = { view: -1, query: "", visible: [], queue: [], cursor: -1, seeking: false };
  let audio = null;
  let lastFocus = null;

  function flatten() {
    PLAY_LIST.forEach((pl, pi) => {
      (pl.music || []).forEach((track) => {
        TRACKS.push(Object.assign({ playlistIndex: pi, playlistTitle: pl.title }, track));
      });
    });
  }

  function fmt(sec) {
    if (!isFinite(sec) || sec < 0) return "0:00";
    sec = Math.floor(sec);
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = String(sec % 60).padStart(2, "0");
    return h ? `${h}:${String(m).padStart(2, "0")}:${s}` : `${m}:${s}`;
  }
  function tr(key, map) {
    return GBD.t(key).replace(/\{(\w)\}/g, (_, k) => map[k]);
  }
  function current() {
    return state.cursor >= 0 ? state.queue[state.cursor] || null : null;
  }
  function viewTracks() {
    return state.view < 0 ? TRACKS : TRACKS.filter((t) => t.playlistIndex === state.view);
  }
  function toolUrl(name) {
    const row = typeof CREATED_WITH !== "undefined" ? CREATED_WITH[name] : null;
    return row ? row.profile || row.url || null : null;
  }

  function renderLibrary() {
    const frag = document.createDocumentFragment();
    const entries = [{ i: -1, title: GBD.t("mxAll"), count: TRACKS.length, image: "" }].concat(
      PLAY_LIST.map((pl, i) => ({ i, title: GBD.pick(pl.title), count: (pl.music || []).length, image: pl.image }))
    );
    entries.forEach((e) => {
      const li = document.createElement("li");
      const b = document.createElement("button");
      b.type = "button";
      b.className = "mx-lib-item";
      b.dataset.view = String(e.i);
      b.setAttribute("aria-current", String(e.i === state.view));
      if (e.image) {
        const img = document.createElement("img");
        img.src = e.image;
        img.alt = "";
        img.loading = "lazy";
        img.width = 44;
        img.height = 44;
        b.appendChild(img);
      } else {
        const ph = document.createElement("span");
        ph.className = "mx-lib-all";
        ph.innerHTML = GBD.ICON.music;
        b.appendChild(ph);
      }
      const text = document.createElement("span");
      text.className = "mx-lib-text";
      const name = document.createElement("strong");
      name.textContent = e.title;
      const count = document.createElement("small");
      count.textContent = String(e.count);
      text.append(name, count);
      b.appendChild(text);
      li.appendChild(b);
      frag.appendChild(li);
    });
    $("library").replaceChildren(frag);
  }

  function renderHero() {
    const list = viewTracks();
    const total = list.reduce((sum, t) => sum + (t.duration || 0), 0);
    const art = $("heroArt");
    art.replaceChildren();
    art.classList.toggle("is-mosaic", state.view < 0);
    const sources = state.view < 0 ? list.slice(0, 4).map((t) => t.image) : [PLAY_LIST[state.view].image];
    sources.forEach((src) => {
      const img = document.createElement("img");
      img.src = src || "";
      img.alt = "";
      art.appendChild(img);
    });
    $("heroKind").textContent = state.view < 0 ? GBD.t("mxLibrary") : GBD.t("playlist");
    $("heroTitle").textContent = state.view < 0 ? GBD.t("mxAll") : GBD.pick(PLAY_LIST[state.view].title);
    $("heroDesc").textContent = state.view < 0 ? "" : GBD.pick(PLAY_LIST[state.view].description);
    $("heroMeta").textContent = tr("mxMeta", { n: list.length, t: fmt(total) });
    $("playAll").innerHTML = GBD.ICON.play + `<span>${GBD.escapeHtml(GBD.t("play"))}</span>`;
    $("shuffleAll").setAttribute("aria-label", GBD.t("mxShuffle"));
    $("shuffleAll").title = GBD.t("mxShuffle");
  }

  /** 언어별 검색 대상 문자열을 곡마다 한 번만 만들어 둔다. */
  function hay(t) {
    const lang = GBD.getLang();
    if (t._hayLang !== lang) {
      t._hayLang = lang;
      t._hay = [GBD.pick(t.title), GBD.pick(t.playlistTitle), t["composed-with"] || ""].concat(t.tag || []).join("\n").toLowerCase();
    }
    return t._hay;
  }

  function matches(t, q) {
    if (!q) return true;
    return hay(t).includes(q);
  }

  function renderTracks() {
    const q = state.query.toLowerCase();
    state.visible = viewTracks().filter((t) => matches(t, q));
    const frag = document.createDocumentFragment();
    const now = current();
    state.visible.forEach((t, i) => {
      const row = document.createElement("div");
      row.className = "mx-row";
      row.setAttribute("role", "listitem");
      if (t === now) row.classList.add("is-playing");
      const play = document.createElement("button");
      play.type = "button";
      play.className = "mx-row-main";
      play.dataset.index = String(i);
      const num = document.createElement("span");
      num.className = "mx-num";
      num.textContent = String(i + 1);
      const img = document.createElement("img");
      img.src = t.image || "";
      img.alt = "";
      img.loading = "lazy";
      img.width = 44;
      img.height = 44;
      const text = document.createElement("span");
      text.className = "mx-row-text";
      const name = document.createElement("strong");
      name.textContent = GBD.pick(t.title);
      const sub = document.createElement("small");
      sub.textContent = state.view < 0 ? `${GBD.pick(t.playlistTitle)} · ${t["composed-with"] || ""}` : `${t["composed-with"] || ""} · ${t["composed-at"] || ""}`;
      text.append(name, sub);
      const tags = document.createElement("span");
      tags.className = "mx-row-tags";
      tags.textContent = (t.tag || []).slice(0, 3).join(" · ");
      const dur = document.createElement("span");
      dur.className = "mx-dur";
      dur.textContent = fmt(t.duration);
      play.append(num, img, text, tags, dur);
      const info = document.createElement("button");
      info.type = "button";
      info.className = "mx-row-info";
      info.dataset.info = String(i);
      info.setAttribute("aria-label", `${GBD.t("details")}: ${GBD.pick(t.title)}`);
      info.innerHTML = GBD.ICON.info;
      row.append(play, info);
      frag.appendChild(row);
    });
    if (!state.visible.length) {
      const p = document.createElement("p");
      p.className = "empty";
      p.textContent = GBD.t("empty");
      frag.appendChild(p);
    }
    $("tracks").replaceChildren(frag);
  }

  function paintPlaying() {
    const now = current();
    const rows = $("tracks").children;
    for (let i = 0; i < rows.length; i++) {
      rows[i].classList.toggle("is-playing", state.visible[i] === now);
    }
  }

  function setView(v, push) {
    state.view = v;
    state.query = "";
    $("trackSearch").value = "";
    if (push) history.pushState(null, "", v < 0 ? "#all" : `#pl-${v}`);
    document.querySelectorAll(".mx-lib-item").forEach((b) => b.setAttribute("aria-current", String(b.dataset.view === String(v))));
    renderHero();
    renderTracks();
  }

  function paintPlayBtn() {
    const playing = audio && !audio.paused;
    $("playBtn").innerHTML = playing ? GBD.ICON.pause : GBD.ICON.play;
    $("playBtn").setAttribute("aria-label", GBD.t(playing ? "mxPause" : "play"));
    document.body.classList.toggle("is-playing", Boolean(playing));
  }

  function paintNow() {
    const t = current();
    $("nowTitle").textContent = t ? GBD.pick(t.title) : GBD.t("mxIdle");
    $("nowSub").textContent = t ? GBD.pick(t.playlistTitle) : "";
    $("nowArt").src = t ? t.image || "" : "/resources/img/music/none.png";
    $("infoBtn").disabled = !t;
    if (t && "mediaSession" in navigator && typeof MediaMetadata !== "undefined") {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: GBD.pick(t.title),
        artist: "GoldBigDragon",
        album: GBD.pick(t.playlistTitle),
        artwork: t.image ? [{ src: new URL(t.image, location.href).href }] : []
      });
    }
  }

  /** 큐의 index번째 곡을 단일 audio 요소로 재생한다. */
  function playAt(index) {
    const n = state.queue.length;
    if (!n) return;
    state.cursor = ((index % n) + n) % n;
    const t = state.queue[state.cursor];
    audio.src = t.mp3;
    $("seek").max = String(t.duration || 0);
    $("seek").value = "0";
    $("curTime").textContent = "0:00";
    $("durTime").textContent = fmt(t.duration);
    paintNow();
    paintPlaying();
    audio.play().catch(paintPlayBtn);
  }

  /** 새로고침에 대비해 재생 목록·곡·위치를 탭 단위로 저장한다. */
  function saveSession() {
    if (state.cursor < 0) return;
    try {
      sessionStorage.setItem(NOW_KEY, JSON.stringify({
        queue: state.queue.map((t) => TRACKS.indexOf(t)), cursor: state.cursor, at: Math.floor(audio.currentTime)
      }));
    } catch (_) {}
  }

  /** 저장된 곡을 멈춘 상태로 되살린다. */
  function restoreSession() {
    let s = null;
    try { s = JSON.parse(sessionStorage.getItem(NOW_KEY)); } catch (_) {}
    if (!s || !Array.isArray(s.queue) || !s.queue.every((i) => TRACKS[i]) || !s.queue[s.cursor] && s.queue[s.cursor] !== 0) return;
    state.queue = s.queue.map((i) => TRACKS[i]);
    state.cursor = s.cursor;
    const t = current();
    audio.src = t.mp3;
    audio.currentTime = s.at || 0;
    $("seek").max = String(t.duration || 0);
    $("seek").value = String(s.at || 0);
    $("curTime").textContent = fmt(s.at || 0);
    $("durTime").textContent = fmt(t.duration);
  }

  function playList(list, start, shuffle) {
    if (!list.length) return;
    state.queue = list.slice();
    if (shuffle) {
      for (let i = state.queue.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [state.queue[i], state.queue[j]] = [state.queue[j], state.queue[i]];
      }
    }
    playAt(start);
  }

  function toggle() {
    if (!audio.src) {
      playList(state.visible, 0);
      return;
    }
    if (audio.paused) audio.play().catch(paintPlayBtn);
    else audio.pause();
  }

  function openDetails(track) {
    $("modalTitle").textContent = GBD.pick(track.title);
    const box = document.createElement("div");
    box.className = "detail mx-detail";
    if (track.image) {
      const img = document.createElement("img");
      img.className = "mx-detail-art";
      img.src = track.image;
      img.alt = "";
      box.appendChild(img);
    }
    const add = (k, v, opt) => {
      if (!v) return;
      const row = document.createElement("div");
      row.className = "kv";
      const key = document.createElement("div");
      key.className = "k";
      key.textContent = k;
      const val = document.createElement("div");
      val.className = "v";
      if (opt === "html") val.innerHTML = GBD.safeHtml(v);
      else if (opt) {
        const a = document.createElement("a");
        a.href = opt;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.textContent = v;
        val.appendChild(a);
      } else val.textContent = v;
      row.append(key, val);
      box.appendChild(row);
    };
    add(GBD.t("playlist"), GBD.pick(track.playlistTitle));
    add(GBD.t("composedAt"), track["composed-at"]);
    add(GBD.t("composedWith"), track["composed-with"], toolUrl(track["composed-with"]));
    add(GBD.t("instrumentation"), track.instrumentation);
    add(GBD.t("key"), track.key);
    add(GBD.t("tempo"), track.tempo);
    add(GBD.t("meter"), track.meter);
    add(GBD.t("duration"), fmt(track.duration));
    add(GBD.t("tag"), (track.tag || []).join(", "));
    if (track.lyrics) add(GBD.t("lyrics"), GBD.pick(track.lyrics), "html");
    const dl = document.createElement("div");
    dl.className = "mx-downloads";
    [["mp3", "MP3"], ["wav", "WAV"], ["midi", "MIDI"], ["stem", "STEM"]].forEach(([key, label]) => {
      if (!track[key]) return;
      const a = document.createElement("a");
      a.className = "btn";
      a.href = track[key];
      a.setAttribute("download", "");
      a.innerHTML = GBD.ICON.download;
      a.append(label);
      dl.appendChild(a);
    });
    box.appendChild(dl);
    $("modalBody").replaceChildren(box);
    lastFocus = document.activeElement;
    $("modal").hidden = false;
    document.body.style.overflow = "hidden";
    $("modalClose").focus();
  }

  function closeModal() {
    if ($("modal").hidden) return;
    $("modal").hidden = true;
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }

  function paintStatic() {
    $("prevBtn").setAttribute("aria-label", GBD.t("mxPrev"));
    $("nextBtn").setAttribute("aria-label", GBD.t("mxNext"));
    $("infoBtn").setAttribute("aria-label", GBD.t("details"));
    $("seek").setAttribute("aria-label", GBD.t("mxSeek"));
    $("volume").setAttribute("aria-label", GBD.t("mxVolume"));
    $("modalClose").setAttribute("aria-label", GBD.t("close"));
    $("trackSearch").placeholder = GBD.t("search");
    paintPlayBtn();
    paintNow();
  }

  function viewFromHash() {
    const m = /^#pl-(\d+)$/.exec(location.hash);
    const v = m ? parseInt(m[1], 10) : -1;
    return v >= 0 && v < PLAY_LIST.length ? v : -1;
  }

  document.addEventListener("DOMContentLoaded", () => {
    flatten();
    audio = $("audio");
    $("prevBtn").innerHTML = GBD.ICON.prev;
    $("nextBtn").innerHTML = GBD.ICON.next;
    $("infoBtn").innerHTML = GBD.ICON.info;
    $("shuffleAll").innerHTML = GBD.ICON.shuffle;
    $("modalClose").innerHTML = GBD.ICON.close;
    $("volIcon").innerHTML = GBD.ICON.volume;
    $("trackSearch").insertAdjacentHTML("beforebegin", GBD.ICON.search);

    try {
      const v = parseFloat(localStorage.getItem(VOL_KEY));
      if (v >= 0 && v <= 1) audio.volume = $("volume").value = v;
    } catch (_) {}

    audio.addEventListener("play", paintPlayBtn);
    audio.addEventListener("pause", paintPlayBtn);
    audio.addEventListener("error", () => {
      paintPlayBtn();
      $("nowSub").textContent = GBD.t("mxError");
    });
    audio.addEventListener("ended", () => playAt(state.cursor + 1));
    audio.addEventListener("loadedmetadata", () => {
      $("seek").max = String(Math.floor(audio.duration) || 0);
      $("durTime").textContent = fmt(audio.duration);
    });
    const seek = $("seek");
    const curTime = $("curTime");
    let shownSec = -1;
    audio.addEventListener("timeupdate", () => {
      const sec = Math.floor(audio.currentTime);
      if (state.seeking || sec === shownSec) return;
      shownSec = sec;
      seek.value = String(sec);
      curTime.textContent = fmt(sec);
    });
    audio.addEventListener("emptied", () => { shownSec = -1; });

    $("seek").addEventListener("input", (e) => {
      state.seeking = true;
      $("curTime").textContent = fmt(+e.target.value);
    });
    $("seek").addEventListener("change", (e) => {
      if (audio.src) audio.currentTime = +e.target.value;
      state.seeking = false;
      shownSec = -1;
    });
    $("volume").addEventListener("input", (e) => {
      audio.volume = +e.target.value;
    });
    $("volume").addEventListener("change", (e) => {
      try { localStorage.setItem(VOL_KEY, e.target.value); } catch (_) {}
    });

    $("library").addEventListener("click", (e) => {
      const b = e.target.closest("[data-view]");
      const v = b ? parseInt(b.dataset.view, 10) : state.view;
      if (v !== state.view) setView(v, true);
    });
    $("tracks").addEventListener("click", (e) => {
      const info = e.target.closest("[data-info]");
      if (info) {
        openDetails(state.visible[+info.dataset.info]);
        return;
      }
      const row = e.target.closest("[data-index]");
      if (!row) return;
      const t = state.visible[+row.dataset.index];
      if (t === current()) toggle();
      else playList(state.visible, +row.dataset.index);
    });
    const renderTracksSoon = GBD.perFrame(renderTracks);
    $("trackSearch").addEventListener("input", (e) => {
      state.query = e.target.value.trim();
      renderTracksSoon();
    });
    $("playAll").addEventListener("click", () => playList(state.visible, 0));
    $("shuffleAll").addEventListener("click", () => playList(state.visible, 0, true));
    $("playBtn").addEventListener("click", toggle);
    $("prevBtn").addEventListener("click", () => {
      if (audio.currentTime > 3) audio.currentTime = 0;
      else playAt(state.cursor - 1);
    });
    $("nextBtn").addEventListener("click", () => playAt(state.cursor + 1));
    $("infoBtn").addEventListener("click", () => current() && openDetails(current()));
    $("modalClose").addEventListener("click", closeModal);
    $("modalBackdrop").addEventListener("click", closeModal);

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !e.defaultPrevented) closeModal();
      if (e.key !== " " || !$("modal").hidden || e.target.closest("input, textarea, select, button, a")) return;
      e.preventDefault();
      toggle();
    });
    if ("mediaSession" in navigator) {
      const ms = navigator.mediaSession;
      ms.setActionHandler("play", toggle);
      ms.setActionHandler("pause", toggle);
      ms.setActionHandler("previoustrack", () => playAt(state.cursor - 1));
      ms.setActionHandler("nexttrack", () => playAt(state.cursor + 1));
    }
    window.addEventListener("hashchange", () => setView(viewFromHash(), false));
    document.addEventListener("gbd:lang", () => {
      renderLibrary();
      renderHero();
      renderTracks();
      paintStatic();
    });

    window.addEventListener("pagehide", saveSession);
    restoreSession();
    state.view = viewFromHash();
    renderLibrary();
    setView(state.view, false);
    paintStatic();
  });
})();
