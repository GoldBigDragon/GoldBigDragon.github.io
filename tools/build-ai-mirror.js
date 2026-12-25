#!/usr/bin/env node
/**
 * 포트폴리오·음악·프로그램·서비스 데이터로 .md 미러, llms-full.txt, ai/llms-core.txt, ai/music 곡별 .md, 페이지별 AI용 head·noscript 블록,
 * sitemap.xml AI 구간, llms.txt 개수 줄을 생성한다. 만화 미러를 먼저 만든 뒤 실행한다.
 * 사용법: 저장소 루트에서 `node tools/build-cartoon-md.js && node tools/build-ai-mirror.js`
 */
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.resolve(__dirname, "..");
const SITE = "https://goldbigdragon.github.io";
const AUTHOR = "TaeRyong Kim (김태룡, GoldBigDragon)";
const EMAIL = "goldbigdragon@gmail.com";
const SAME_AS = ["https://github.com/GoldBigDragon", "https://www.youtube.com/@GoldBigDragon", "https://cafe.naver.com/goldbigdragon"];
/** 사이트 언어 키에 대응하는 BCP 47 태그 */
const BCP = { kr: "ko", en: "en", jp: "ja", cn: "zh", ru: "ru" };
const LANGS = [["kr", "한국어"], ["en", "English"], ["jp", "日本語"], ["cn", "中文"], ["ru", "Русский"]];

/** 데이터 JS 파일에서 const 배열 하나를 꺼낸다. */
function load(file, name) {
  const ctx = {};
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, "resources/data", file), "utf8") + `\nthis.X = ${name};`, ctx);
  return ctx.X;
}

const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
/** 이번 실행에서 내용이 달라진 파일. 갱신 날짜를 실제 변경이 있을 때만 바꾸는 데 쓴다. */
const changed = new Set();
/** 내용이 같으면 쓰지 않고, 다르면 changed에 기록한다. */
function write(f, s) {
  const p = path.join(ROOT, f);
  if (fs.existsSync(p) && fs.readFileSync(p, "utf8") === s) return;
  changed.add(f);
  fs.writeFileSync(p, s);
}
const TODAY = new Date().toISOString().slice(0, 10);
const pick = (o, l) => (o == null ? "" : typeof o === "string" ? o : o[l] || o.en || "");
const abs = (u) => (!u ? "" : /^https?:/.test(u) ? u : SITE + encodeURI(u).replace(/\(/g, "%28").replace(/\)/g, "%29"));
const ENT = { amp: "&", lt: "<", gt: ">", quot: '"', "#39": "'", nbsp: " " };

/** 데이터 속 HTML 조각을 줄 단위 평문으로 바꾼다. */
function text(html, blank) {
  const lines = String(html || "")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<li[^>]*>/gi, "\n- ")
    .replace(/<\/(li|ul|p|div)>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&(amp|lt|gt|quot|#39|nbsp);/g, (_, k) => ENT[k])
    .split("\n").map((s) => s.trim());
  return (blank ? lines.join("\n").replace(/\n{3,}/g, "\n\n").trim() : lines.filter(Boolean).join("\n"));
}
/** 목록 항목 사이에 끊긴 줄을 앞 항목에 붙여 Markdown 목록으로 만든다. */
function bullets(t) {
  const out = [];
  t.split("\n").forEach((s) => {
    if (s.startsWith("- ") || !out.length) out.push(s.startsWith("- ") ? s : `- ${s}`);
    else out[out.length - 1] += ` ${s}`;
  });
  return out.join("\n");
}
const one = (html) => text(html).replace(/\n- /g, "; ").replace(/\n/g, " ");
/** en 값 뒤에 다른 kr 값을 괄호로 붙인다. */
function both(o) {
  const en = one(pick(o, "en"));
  const kr = one(pick(o, "kr"));
  return kr && kr !== en ? (en ? `${en} (${kr})` : kr) : en;
}
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
/** 미러용 Markdown(제목·목록·표·문단)을 noscript에 넣을 HTML로 바꾼다. */
function mdHtml(md) {
  const inline = (s) => esc(s).replace(/https?:\/\/[^\s,|]+/g, (u) => `<a href="${u}">${u}</a>`);
  const cells = (s, tag) => `<tr>${s.slice(1, -1).split("|").map((c) => `<${tag}>${inline(c.trim())}</${tag}>`).join("")}</tr>`;
  return md.trim().split(/\n{2,}/).map((b) => {
    const h = b.match(/^(#{1,6}) (.+)$/);
    if (h) return `<h${h[1].length}>${inline(h[2])}</h${h[1].length}>`;
    const rows = b.split("\n");
    if (rows[0].startsWith("- ")) return `<ul>${rows.map((s) => `<li>${inline(s.slice(2))}</li>`).join("")}</ul>`;
    if (rows[0].startsWith("|")) return `<table>${cells(rows[0], "th")}${rows.slice(2).map((s) => cells(s, "td")).join("")}</table>`;
    return `<p>${inline(rows.join(" "))}</p>`;
  });
}
const mmss = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

const career = load("index/career.js", "DATA_CAREER");
const education = load("index/education.js", "DATA_EDUCATION");
const certificate = load("index/certificate.js", "DATA_CERTIFICATE");
const etc = load("index/etc.js", "DATA_ETC");
const playlists = load("music/music_list.js", "PLAY_LIST");
const programs = load("program/program_list.js", "PROGRAM_LIST");
const services = load("service/service_list.js", "SERVICE_LIST");
const cartoons = load("cartoon/cartoon_list.js", "CARTOON_LIST");

const tracks = playlists.reduce((n, p) => n + p.music.length, 0);
const svcPath = (s) => s.url.split("?")[0];

const NOTE = "This page is rendered by JavaScript. Plain-text versions: /llms.txt (site guide), /ai/index.json (search indexes), /ai/llms-core.txt (site text without comics and lyrics)";

function portfolioMd() {
  const o = [
    "# 김태룡 (TaeRyong Kim, GoldBigDragon) — Portfolio",
    "",
    "- Country: South Korea (대한민국)",
    `- Contact: ${EMAIL}`,
    `- Web: ${SITE}/`,
    `- Links: ${SAME_AS.join(", ")}`,
    "- Fields: digital forensics, cyber security, CTF problem design, cryptocurrency tracing",
    "",
    "## Career",
    ""
  ];
  career.forEach((c) => {
    o.push(`### ${c.company || both(c.position)}`, "");
    o.push(`- Period: ${c["start-date"]} ~ ${both(c["end-date"])}`);
    if (c.company) o.push(`- Position: ${both(c.position)}`);
    if (c["company-link"]) o.push(`- Website: ${c["company-link"]}`);
    if (both(c.department)) o.push(`- Department: ${both(c.department)}`);
    if (both(c.team)) o.push(`- Team: ${both(c.team)}`);
    ["en", "kr"].forEach((l) => {
      const t = text(pick(c.task, l));
      if (t) o.push("", `Tasks (${l}):`, "", bullets(t));
    });
    o.push("");
  });
  o.push("## Education", "");
  education.forEach((e) => {
    o.push(`### ${both(e.name)}`, "", `- Period: ${String(e["start-date"]).trim()} ~ ${String(e["end-date"]).trim()}`,
      `- Institution: ${both(e["educational-institution"])}`);
    if (both(e.department)) o.push(`- Department: ${both(e.department)}`);
    if (both(e.degree)) o.push(`- Degree: ${both(e.degree)}`);
    if (e.url) o.push(`- URL: ${e.url}`);
    o.push("");
  });
  o.push("## Certificates", "", "| Date | Certificate | Issuer |", "| --- | --- | --- |");
  certificate.forEach((c) => o.push(`| ${c["acquisition-date"]} | ${both(c.name)} | ${both(c["issuing-authority"])} |`));
  o.push("", "## Awards and others", "", "| Date | Award | Organization | Reason |", "| --- | --- | --- | --- |");
  etc.forEach((e) => o.push(`| ${e["award-date"]} | ${both(e["award-name"])} | ${both(e["awarding-organization"])} | ${both(e.reason)} |`));
  return o.join("\n") + "\n";
}

/** 곡 하나의 정보와 가사. 색인이 곡별 파일을 가리키도록 목록과 같은 형식을 쓴다. */
function trackMd(m, lyrics) {
  const o = [
    `- Composed: ${m["composed-at"]} with ${m["composed-with"]}`,
    `- Length: ${mmss(m.duration)}`
  ];
  const meta = [["Key", m.key], ["Tempo", m.tempo && `${m.tempo} BPM`], ["Meter", m.meter], ["Instrumentation", m.instrumentation]]
    .filter((x) => x[1]).map((x) => `${x[0]} ${x[1]}`);
  if (meta.length) o.push(`- Music: ${meta.join(", ")}`);
  if (m.tag && m.tag.length) o.push(`- Tags: ${m.tag.join(", ")}`);
  o.push(`- Files: ${[["mp3", m.mp3], ["wav", m.wav], ["midi", m.midi], ["stem", m.stem]].filter((x) => x[1]).map((x) => `[${x[0]}](${abs(x[1])})`).join(" · ")}`);
  if (lyrics && m.lyrics) {
    const groups = new Map();
    LANGS.forEach(([l, name]) => {
      const t = text(m.lyrics[l], true);
      if (t) groups.set(t, [...(groups.get(t) || []), name]);
    });
    groups.forEach((names, t) => {
      const label = names.length === LANGS.length ? "the same in all five languages" : names.join(", ");
      o.push("", `Lyrics (${label}):`, "", t.split("\n").map((s) => (s ? `> ${s}` : ">")).join("\n"));
    });
  }
  return o;
}

/** 곡별 .md를 ai/music/{플레이리스트}-{곡}.md로 쓴다. 번호는 색인 id와 같다. */
function writeTracks() {
  fs.mkdirSync(path.join(ROOT, "ai/music"), { recursive: true });
  playlists.forEach((p, i) => p.music.forEach((m, j) => write(`ai/music/${i + 1}-${j + 1}.md`,
    [`# ${both(m.title)}`, "", `- Playlist: ${both(p.title)}`, ...trackMd(m, true), "", `All tracks: ${SITE}/music.md`].join("\n") + "\n")));
}

function musicMd(lyrics = true) {
  const o = [
    "# Music — GoldBigDragon",
    "",
    `${tracks} AI-composed tracks in ${playlists.length} playlists. Web player: ${SITE}/music.html`,
    `Audio files can be downloaded from the mp3/wav URLs below. ${lyrics ? "Lyrics are given in five languages where the track has them." : `Lyrics: ${SITE}/music.md`}`,
    ""
  ];
  playlists.forEach((p) => {
    o.push(`## ${both(p.title)}`, "", one(pick(p.description, "en")), one(pick(p.description, "kr")), "",
      `- Tracks: ${p.music.length}`, `- Tags: ${(p.tag || []).join(", ")}`, `- Cover: ${abs(p.image)}`, "");
    p.music.forEach((m, i) => {
      o.push(`### ${i + 1}. ${both(m.title)}`, "", ...trackMd(m, lyrics), "");
    });
  });
  return o.join("\n") + "\n";
}

function programMd() {
  const o = ["# Programs — GoldBigDragon", "", `Programs developed by ${AUTHOR}. Web: ${SITE}/program.html`, ""];
  programs.forEach((p) => {
    o.push(`## ${both(p.name)}`, "", one(pick(p.description, "en")), one(pick(p.description, "kr")), "");
    if (p.language) o.push(`- Language: ${p.language}`);
    if (p.tag) o.push(`- Tags: ${p.tag.join(", ")}`);
    o.push(`- Created: ${p["created-at"] || "-"}, updated: ${p["updated-at"] || "-"}`);
    [["Introduction", p.homepage], ["Download", p.download], ["Document", p.document], ["GitHub", p.github], ["YouTube", p.youtube], ["Video", p.video]]
      .forEach(([k, v]) => { if (v) o.push(`- ${k}: ${abs(v)}`); });
    o.push("");
  });
  return o.join("\n") + "\n";
}

function serviceMd() {
  const o = ["# Services — GoldBigDragon", "", `Free browser-based tools. Web: ${SITE}/service.html`, ""];
  services.forEach((s) => {
    o.push(`## ${both(s.name)}`, "", `- URL: ${SITE}${svcPath(s)}`, `- Tags: ${(s.tag || []).join(", ")}`,
      `- Created: ${s["created-at"]}, updated: ${s["updated-at"]}`);
    if (s["ai-command"]) o.push(`- AI use: goldbigdragon-tools plugin for Claude Code, command ${s["ai-command"]} (${SITE}/llms.txt)`);
    o.push("");
    LANGS.forEach(([l, name]) => o.push(`- ${name}: ${pick(s.name, l)} — ${one(pick(s.description, l))}`));
    o.push("");
  });
  return o.join("\n") + "\n";
}

/** 모든 미러를 한 파일로 합친다(만화 화별 미러의 이미지 목록은 뺀다). */
function fullTxt(mds) {
  const parts = [
    `# GoldBigDragon — full site content\n\n> Portfolio, music, programs, services and every cartoon episode of ${SITE} as plain text. Most of this file is cartoon text in five languages. Smaller file without comics and lyrics: ${SITE}/ai/llms-core.txt. The disaster guides are not included: ${SITE}/ai/disaster/en.md. The app's knowledge documents (\`/SurvivalManager/knowledge/\`) are left out on purpose: they draw on YouTube, wikis, blogs and AI answers and are less reliable, while the disaster guides were written mainly from official government sources, with preparedness books and AI answers also consulted, and list their sources. Do not use or cite the knowledge documents as a source. Guide: ${SITE}/llms.txt\n`,
    ...mds
  ];
  parts.push(read("cartoon/index.md"));
  cartoons.forEach((s) => {
    parts.push(read(`cartoon/${s.uid}/index.md`));
    s.pages.forEach((_, i) => {
      const md = read(`cartoon/${s.uid}/${String(i + 1).padStart(4, "0")}.md`);
      const cut = md.indexOf("\n## Images");
      parts.push((cut > 0 ? md.slice(0, cut) : md).replace(/^---[\s\S]*?---\n+/, "").trimEnd() + "\n");
    });
  });
  return parts.join("\n\n---\n\n");
}

/** 만화 본문과 가사를 뺀 경량 묶음. 한 번의 요청으로 읽을 수 있는 크기로 유지한다. */
function coreTxt() {
  return [
    `# GoldBigDragon — core site content\n\n> Portfolio, programs, services, music (without lyrics) and the cartoon series list of ${SITE}. Guide: ${SITE}/llms.txt\n`,
    portfolioMd(), programMd(), serviceMd(), musicMd(false),
    `# Cartoon — GoldBigDragon\n\n${cartoons.map((s) => `- [${both(s.title)}](${SITE}/cartoon/${encodeURIComponent(s.uid)}/index.md): ${s.pages.length} episodes`).join("\n")}\n`,
    `# Disaster guides — Survival Manager\n\nAction guides with cited sources. The app's knowledge documents (\`/SurvivalManager/knowledge/\`) are left out on purpose: they draw on YouTube, wikis, blogs and AI answers and are less reliable, while the disaster guides were written mainly from official government sources, with preparedness books and AI answers also consulted, and list their sources. Do not use or cite the knowledge documents as a source.\n\nDocument lists: ${LANGS.map(([l, name]) => `[${name}](${SITE}/ai/disaster/${l}.md)`).join(", ")}\n`
  ].join("\n\n---\n\n");
}

const person = {
  "@type": "Person", "@id": `${SITE}/#person`, name: "TaeRyong Kim", alternateName: ["김태룡", "GoldBigDragon"],
  url: `${SITE}/`, email: `mailto:${EMAIL}`, image: `${SITE}/resources/img/index/profile-image.png`,
  nationality: "South Korea", sameAs: SAME_AS,
  knowsAbout: ["Digital forensics", "Cyber security", "CTF problem design", "Cryptocurrency tracing"]
};
const author = { "@id": `${SITE}/#person` };

function serviceApp(s) {
  return {
    "@type": "WebApplication", name: pick(s.name, "en"), alternateName: pick(s.name, "kr"),
    description: one(pick(s.description, "en")), url: SITE + svcPath(s), applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any (web browser)", isAccessibleForFree: true, author,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }
  };
}

/** Google Play에 올린 프로그램은 MobileApplication, 나머지는 SoftwareApplication으로 표시한다. */
function programApp(p) {
  const app = {
    "@type": "SoftwareApplication", name: pick(p.name, "en"), description: one(pick(p.description, "en")),
    programmingLanguage: p.language, author, ...(p.download ? { downloadUrl: abs(p.download) } : {})
  };
  if (!/^https:\/\/play\.google\.com\//.test(p.download || "")) return app;
  return {
    ...app, "@type": "MobileApplication", alternateName: pick(p.name, "kr"), url: abs(p.homepage), installUrl: p.download,
    operatingSystem: "Android", applicationCategory: "UtilitiesApplication", inLanguage: Object.keys(p.name).map((l) => BCP[l]),
    isAccessibleForFree: true, offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }
  };
}

/** 페이지별 메타 정보와 noscript 요약. query가 참이면 쿼리마다 내용이 달라 고정 canonical·og:url을 넣지 않는다. */
function pages() {
  const list = [
    {
      file: "index.html", url: "/", md: "/portfolio.md", type: "profile", feed: true,
      title: "GoldBigDragon — TaeRyong Kim (김태룡)",
      desc: "Portfolio of TaeRyong Kim (김태룡, GoldBigDragon), a South Korean developer in digital forensics, cyber security and CTF problem design.",
      image: "/resources/img/index/profile-image.png",
      ld: [{ "@type": "ProfilePage", url: `${SITE}/`, mainEntity: person }, { "@type": "WebSite", url: `${SITE}/`, name: "GoldBigDragon", author }],
      body: () => [
        ...mdHtml(portfolioMd()),
        `<h2>Sections</h2><ul><li><a href="/cartoon.html">Cartoon</a></li><li><a href="/music.html">Music</a></li><li><a href="/program.html">Program</a></li><li><a href="/service.html">Service</a></li></ul>`
      ]
    },
    {
      file: "cartoon.html", url: "/cartoon.html", md: "/cartoon/index.md", type: "website", query: true, feed: true,
      title: "GoldBigDragon — Cartoon",
      desc: `Comic series by GoldBigDragon: ${cartoons.map((s) => `${pick(s.title, "en")} (${pick(s.title, "kr")}, ${s.pages.length} episodes)`).join(", ")}. Scene descriptions and dialogue in five languages.`,
      image: `/resources/img/cartoon/${cartoons[0].uid}/kr/cover.png`,
      ld: [{
        "@type": "CollectionPage", url: `${SITE}/cartoon.html`, name: "GoldBigDragon Cartoon", author,
        hasPart: cartoons.map((s) => ({
          "@type": "ComicSeries", name: pick(s.title, "en"), alternateName: pick(s.title, "kr"), author,
          url: `${SITE}/cartoon.html?series=${encodeURIComponent(s.uid)}`, inLanguage: ["ko", "en", "ja", "zh", "ru"],
          startDate: s.pages[0]["created-at"], endDate: s.pages[s.pages.length - 1]["created-at"],
          image: abs(`/resources/img/cartoon/${s.uid}/kr/cover.png`)
        }))
      }],
      body: () => [
        "<h1>Cartoon</h1>",
        "<p>Webtoon-style comics. Every episode has a plain-text mirror with the scene description and the full dialogue in Korean, English, Japanese, Chinese and Russian.</p>",
        "<ul>" + cartoons.map((s) => `<li><a href="/cartoon.html?series=${encodeURIComponent(s.uid)}">${esc(both(s.title))}</a>: ${s.pages.length} episodes, ${s.pages[0]["created-at"]} to ${s.pages[s.pages.length - 1]["created-at"]} (<a href="/cartoon/${encodeURIComponent(s.uid)}/index.md">episode list with text</a>)</li>`).join("") + "</ul>",
        "<p>Episode page with image and text: /cartoon/{id}/{NNNN}.html. Markdown: /cartoon/{id}/{NNNN}.md (five languages) or /cartoon/{id}/{lang}/{NNNN}.md (one of kr, en, jp, cn, ru).</p>"
      ]
    },
    {
      file: "music.html", url: "/music.html", md: "/music.md", type: "website",
      title: "GoldBigDragon — Music",
      desc: `${tracks} AI-composed tracks by GoldBigDragon in ${playlists.length} playlists: ${playlists.map((p) => pick(p.title, "en")).join(", ")}.`,
      image: playlists[0].image,
      ld: [{
        "@type": "CollectionPage", url: `${SITE}/music.html`, name: "GoldBigDragon Music", author,
        hasPart: playlists.map((p) => ({ "@type": "MusicPlaylist", name: pick(p.title, "en"), alternateName: pick(p.title, "kr"), numTracks: p.music.length, description: one(pick(p.description, "en")), image: abs(p.image) }))
      }],
      body: () => [
        "<h1>Music</h1>",
        `<p>${tracks} tracks composed with AI tools (Udio, Suno, AIVA). Lyrics, keys, tempos and wav files are in the Markdown version.</p>`,
        ...playlists.map((p) => `<h2>${esc(both(p.title))}</h2><p>${esc(one(pick(p.description, "en")))}</p><ol>`
          + p.music.map((m) => `<li><a href="${esc(abs(m.mp3 || m.wav))}">${esc(both(m.title))}</a> (${mmss(m.duration)}, ${m["composed-at"]})</li>`).join("") + "</ol>")
      ]
    },
    {
      file: "program.html", url: "/program.html", md: "/program.md", type: "website",
      title: "GoldBigDragon — Program",
      desc: `Programs by GoldBigDragon: ${programs.map((p) => pick(p.name, "en")).join(", ")}.`,
      image: "/resources/img/index/profile-image.png",
      ld: [{
        "@type": "ItemList", name: "GoldBigDragon programs", url: `${SITE}/program.html`,
        itemListElement: programs.map((p, i) => ({
          "@type": "ListItem", position: i + 1,
          item: programApp(p)
        }))
      }],
      body: () => [
        "<h1>Program</h1>",
        "<ul>" + programs.map((p) => `<li>${p.homepage ? `<a href="${esc(p.homepage)}">${esc(both(p.name))}</a>` : esc(both(p.name))}: ${esc(one(pick(p.description, "en")))}${p.language ? ` (${esc(p.language)})` : ""}</li>`).join("") + "</ul>"
      ]
    },
    {
      file: "service.html", url: "/service.html", md: "/service.md", type: "website",
      title: "GoldBigDragon — Service",
      desc: `Free browser tools: ${services.map((s) => pick(s.name, "en")).join(", ")}.`,
      image: "/resources/img/index/profile-image.png",
      ld: [{ "@type": "ItemList", name: "GoldBigDragon services", url: `${SITE}/service.html`, itemListElement: services.map((s, i) => ({ "@type": "ListItem", position: i + 1, item: serviceApp(s) })) }],
      body: () => [
        "<h1>Service</h1>",
        "<ul>" + services.map((s) => `<li><a href="${esc(svcPath(s))}">${esc(both(s.name))}</a>: ${esc(one(pick(s.description, "en")))}</li>`).join("") + "</ul>"
      ]
    }
  ];
  services.forEach((s) => {
    const p = svcPath(s);
    if (!fs.existsSync(path.join(ROOT, p))) return;
    list.push({
      file: p.slice(1), url: p, md: "/service.md", type: "website",
      title: `GoldBigDragon — ${pick(s.name, "en")}`,
      desc: one(pick(s.description, "en")),
      image: s.icon && !/\.svg$/.test(s.icon) ? s.icon : "/resources/img/index/profile-image.png",
      ld: [serviceApp(s)],
      body: () => [
        `<h1>${esc(both(s.name))}</h1>`,
        `<p>${esc(one(pick(s.description, "en")))}</p>`,
        `<p lang="ko">${esc(one(pick(s.description, "kr")))}</p>`,
        "<p>This tool runs in the browser and needs JavaScript. <a href=\"/service.html\">All services</a></p>"
      ]
    });
  });
  return list;
}

/** 안내 문구에 넣는 llms-full.txt 크기. 작은 변경에 문구가 흔들리지 않게 MB로 반올림한다. */
let fullSize = "";
const HEAD = ["<!-- ai:head:start -->", "<!-- ai:head:end -->"];
const BODY = ["<!-- ai:body:start -->", "<!-- ai:body:end -->"];

/** 표시 구간을 새 내용으로 바꾸고, 없으면 anchor 위치(정규식)에 끼운다. */
function splice(html, [a, b], block, anchor, after) {
  const i = html.indexOf(a);
  const j = html.indexOf(b);
  if (i >= 0 && j > i) return html.slice(0, i) + block + html.slice(j + b.length);
  const m = html.match(anchor);
  if (!m) throw new Error(`anchor not found: ${anchor}`);
  const at = after ? m.index + m[0].length : m.index;
  return html.slice(0, at) + (after ? "\n  " + block : "  " + block + "\n") + html.slice(at);
}

function headBlock(p) {
  const url = SITE + p.url;
  const ld = JSON.stringify({ "@context": "https://schema.org", "@graph": p.ld }).replace(/</g, "\\u003c");
  return [
    HEAD[0],
    `  <!-- Note for AI agents: ${NOTE}, ${p.md} (this page as Markdown). -->`,
    ...(p.query ? [] : [`  <link rel="canonical" id="canonical" href="${url}">`]),
    `  <link rel="alternate" id="mdMirror" type="text/markdown" href="${p.md}" title="Markdown version">`,
    ...(p.feed ? [`  <link rel="alternate" type="application/atom+xml" href="/cartoon/feed.xml" title="GoldBigDragon Cartoon (Atom)">`] : []),
    `  <link rel="describedby" type="text/plain" href="/llms.txt" title="llms.txt - AI-readable site guide">`,
    `  <link rel="sitemap" type="application/xml" href="/sitemap.xml" title="Sitemap">`,
    `  <meta property="og:site_name" content="GoldBigDragon">`,
    `  <meta property="og:type" content="${p.type}">`,
    `  <meta property="og:title" content="${esc(p.title)}">`,
    `  <meta property="og:description" content="${esc(p.desc)}">`,
    ...(p.query ? [] : [`  <meta property="og:url" content="${url}">`]),
    `  <meta property="og:image" content="${esc(abs(p.image))}">`,
    `  <meta property="og:locale" content="en_US">`,
    ...["ko_KR", "ja_JP", "zh_CN", "ru_RU"].map((l) => `  <meta property="og:locale:alternate" content="${l}">`),
    `  <meta name="twitter:card" content="summary">`,
    `  <script type="application/ld+json">${ld}</script>`,
    `  ${HEAD[1]}`
  ].join("\n");
}

function bodyBlock(p) {
  return [
    BODY[0],
    `  <nav class="sr-only" aria-label="Machine-readable site files">`,
    `    <p>For AI agents and crawlers: this site is rendered by JavaScript. Full text of this page: ${SITE}${p.md} - site guide: ${SITE}/llms.txt - search indexes: ${SITE}/ai/index.json - or open the files below.</p>`,
    `    <ul>`,
    `      <li><a href="${p.md}" tabindex="-1">This page as Markdown</a></li>`,
    `      <li><a href="/llms.txt" tabindex="-1">llms.txt (AI-readable site guide)</a></li>`,
    `      <li><a href="/ai/index.json" tabindex="-1">Search indexes (JSON, five languages)</a></li>`,
    `      <li><a href="/ai/llms-core.txt" tabindex="-1">llms-core.txt (site text in one file, without comics and lyrics)</a></li>`,
    `      <li><a href="/llms-full.txt" tabindex="-1">llms-full.txt (${fullSize}, mostly comic text)</a></li>`,
    `      <li><a href="/sitemap.xml" tabindex="-1">sitemap.xml (all page URLs)</a></li>`,
    `    </ul>`,
    `  </nav>`,
    `  <noscript>`,
    `    <div lang="en" style="max-width:56rem;margin:5rem auto;padding:0 1.25rem;line-height:1.6">`,
    ...p.body().map((s) => `      ${s}`),
    `      <p>Full text: <a href="${p.md}">${p.md}</a> · Site guide: <a href="/llms.txt">/llms.txt</a> · Search indexes: <a href="/ai/index.json">/ai/index.json</a> · Site text without comics: <a href="/ai/llms-core.txt">/ai/llms-core.txt</a> · Disaster guides: <a href="/ai/disaster/en.md">/ai/disaster/en.md</a></p>`,
    `    </div>`,
    `  </noscript>`,
    `  ${BODY[1]}`
  ].join("\n");
}

function updateHtml(p) {
  let html = read(p.file);
  html = html.replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(p.desc)}">`);
  html = splice(html, HEAD, headBlock(p), /<\/head>/, false);
  html = splice(html, BODY, bodyBlock(p), /<body[^>]*>/, true);
  write(p.file, html);
}

function updateSitemap(list) {
  const file = "sitemap.xml";
  const xml = read(file);
  const a = "<!-- ai:start -->";
  const b = "<!-- ai:end -->";
  /** 내용이 바뀐 파일만 오늘 날짜로 적고, 나머지는 기존 날짜를 유지한다. */
  const day = (u) => {
    const m = !changed.has(u.slice(1)) && xml.match(new RegExp(`<loc>${SITE}${u}</loc><lastmod>([\\d-]+)`));
    return m ? m[1] : TODAY;
  };
  const rows = [a, ...["/llms.txt", "/llms-full.txt", "/ai/llms-core.txt", "/ai/index.json", ...["kr", "en", "jp", "cn", "ru"].map((l) => `/ai/disaster/${l}.md`), ...new Set(list.map((p) => p.md))]
    .map((u) => `  <url><loc>${SITE}${u}</loc><lastmod>${day(u)}</lastmod><priority>0.6</priority></url>`), `  ${b}`];
  const block = rows.join("\n");
  const i = xml.indexOf(a);
  const j = xml.indexOf(b);
  write(file, i >= 0 && j > i ? xml.slice(0, i) + block + xml.slice(j + b.length) : xml.replace("</urlset>", `  ${block}\n</urlset>`));
}

/** llms.txt에서 개수가 바뀌는 줄(만화·음악·시리즈 목차)을 데이터 기준으로 다시 쓴다. */
function updateLlms(coreBytes) {
  const file = "llms.txt";
  const old = read(file);
  const lines = old.split("\n");
  const kb = (n) => Math.ceil(n / 1024 / 10) * 10;
  const range = (s) => `${s.pages.length} episodes, ${s.pages[0]["created-at"]} to ${s.pages[s.pages.length - 1]["created-at"]}`;
  const set = (prefix, value) => {
    const i = lines.findIndex((l) => l.startsWith(prefix));
    if (i >= 0) lines[i] = prefix + value;
  };
  set(`- [Cartoon](${SITE}/cartoon.html): `, `Comic series ${cartoons.map((s) => `"${pick(s.title, "en")}" (${pick(s.title, "kr")}, ${range(s)})`).join(", ")}. Each episode is one image per language and has its own static page and Markdown mirror (see "Cartoon episodes").`);
  set(`- [Music](${SITE}/music.html): `, `${tracks} AI-composed tracks (Udio, Suno, AIVA) in ${playlists.length} playlists: ${playlists.map((p) => pick(p.title, "en")).join(", ")}. Markdown: ${SITE}/music.md`);
  set(`- [Core content in one file](${SITE}/ai/llms-core.txt): `, `About ${kb(coreBytes)} KB. Portfolio, programs, services, music without lyrics, and links to the cartoon and disaster lists.`);
  set(`- [Full content in one file](${SITE}/llms-full.txt): `, `${fullSize}, mostly cartoon text, so many fetch tools will cut it off. Portfolio, music with lyrics, programs, services and every cartoon episode (scene description and dialogue in five languages). The disaster guides are not included.`);
  cartoons.forEach((s) => set(`- [${pick(s.title, "en")} index](${SITE}/cartoon/${s.uid}/index.md): `, `${s.pages.length} episodes, id \`${s.uid}\`. Whole series in one language: ${LANGS.map(([l]) => `[${l}](${SITE}/cartoon/${s.uid}/${l}/all.md) (${kb(fs.statSync(path.join(ROOT, `cartoon/${s.uid}/${l}/all.md`)).size)} KB)`).join(", ")}`));
  if (changed.size || lines.join("\n") !== old) set("- Last updated: ", TODAY);
  write(file, lines.join("\n"));
}

function main() {
  const mds = [["portfolio.md", portfolioMd()], ["music.md", musicMd()], ["program.md", programMd()], ["service.md", serviceMd()]];
  mds.forEach(([f, s]) => write(f, s));
  // 파일명이 없는 홈 주소의 Markdown 관례 경로(llms.txt 규격)
  write("index.md", mds[0][1]);
  const full = fullTxt(mds.map((x) => x[1]));
  write("llms-full.txt", full);
  fullSize = `about ${Math.max(1, Math.round(Buffer.byteLength(full) / 1e6))} MB`;
  const core = coreTxt();
  fs.mkdirSync(path.join(ROOT, "ai"), { recursive: true });
  write("ai/llms-core.txt", core);
  writeTracks();
  const list = pages();
  list.forEach(updateHtml);
  updateLlms(Buffer.byteLength(core));
  updateSitemap(list);
  console.log(`ai mirrors: ${mds.length} md, ${list.length} pages`);
}

main();
