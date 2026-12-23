#!/usr/bin/env node
/**
 * 포트폴리오·음악·프로그램·서비스 데이터로 .md 미러, llms-full.txt, 페이지별 AI용 head·noscript 블록,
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
const LANGS = [["kr", "한국어"], ["en", "English"], ["jp", "日本語"], ["cn", "中文"], ["ru", "Русский"]];

/** 데이터 JS 파일에서 const 배열 하나를 꺼낸다. */
function load(file, name) {
  const ctx = {};
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, "resources/data", file), "utf8") + `\nthis.X = ${name};`, ctx);
  return ctx.X;
}

const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
const write = (f, s) => fs.writeFileSync(path.join(ROOT, f), s);
const pick = (o, l) => (o == null ? "" : typeof o === "string" ? o : o[l] || o.en || "");
const abs = (u) => (!u ? "" : /^https?:/.test(u) ? u : SITE + encodeURI(u));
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

const NOTE = "This page is rendered by JavaScript. Plain-text versions: /llms.txt (site guide), /llms-full.txt (all content in one file)";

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

function musicMd() {
  const o = [
    "# Music — GoldBigDragon",
    "",
    `${tracks} AI-composed tracks in ${playlists.length} playlists. Web player: ${SITE}/music.html`,
    "Audio files can be downloaded from the mp3/wav URLs below. Lyrics are given in five languages where the track has them.",
    ""
  ];
  playlists.forEach((p) => {
    o.push(`## ${both(p.title)}`, "", one(pick(p.description, "en")), one(pick(p.description, "kr")), "",
      `- Tracks: ${p.music.length}`, `- Tags: ${(p.tag || []).join(", ")}`, `- Cover: ${abs(p.image)}`, "");
    p.music.forEach((m, i) => {
      o.push(`### ${i + 1}. ${both(m.title)}`, "",
        `- Composed: ${m["composed-at"]} with ${m["composed-with"]}`,
        `- Length: ${mmss(m.duration)}`);
      const meta = [["Key", m.key], ["Tempo", m.tempo && `${m.tempo} BPM`], ["Meter", m.meter], ["Instrumentation", m.instrumentation]]
        .filter((x) => x[1]).map((x) => `${x[0]} ${x[1]}`);
      if (meta.length) o.push(`- Music: ${meta.join(", ")}`);
      if (m.tag && m.tag.length) o.push(`- Tags: ${m.tag.join(", ")}`);
      o.push(`- Files: ${[["mp3", m.mp3], ["wav", m.wav], ["midi", m.midi], ["stem", m.stem]].filter((x) => x[1]).map((x) => `[${x[0]}](${abs(x[1])})`).join(" · ")}`);
      if (m.lyrics) {
        LANGS.forEach(([l, name]) => {
          const t = text(m.lyrics[l], true);
          if (t) o.push("", `Lyrics (${name}):`, "", t.split("\n").map((s) => (s ? `> ${s}` : ">")).join("\n"));
        });
      }
      o.push("");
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
    [["Download", p.download], ["Document", p.document], ["GitHub", p.github], ["YouTube", p.youtube], ["Video", p.video]]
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
    `# GoldBigDragon — full site content\n\n> Every page of ${SITE} as plain text, generated from the site data. Guide: ${SITE}/llms.txt\n`,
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

/** 페이지별 메타 정보와 noscript 요약. */
function pages() {
  const list = [
    {
      file: "index.html", url: "/", md: "/portfolio.md", type: "profile",
      title: "GoldBigDragon — TaeRyong Kim (김태룡)",
      desc: "Portfolio of TaeRyong Kim (김태룡, GoldBigDragon), a South Korean developer in digital forensics, cyber security and CTF problem design.",
      image: "/resources/img/index/profile-image.png",
      ld: [{ "@type": "ProfilePage", url: `${SITE}/`, mainEntity: person }, { "@type": "WebSite", url: `${SITE}/`, name: "GoldBigDragon", author }],
      body: () => [
        "<h1>김태룡 (TaeRyong Kim, GoldBigDragon)</h1>",
        "<p>South Korean developer working in digital forensics, cyber security and CTF problem design. Contact: " + `<a href="mailto:${EMAIL}">${EMAIL}</a></p>`,
        "<h2>Career</h2><ul>" + career.map((c) => `<li>${esc(c["start-date"])} ~ ${esc(one(pick(c["end-date"], "en")))}: ${esc(c.company || both(c.position))}${c.company ? `, ${esc(one(pick(c.position, "en")))}` : ""}</li>`).join("") + "</ul>",
        "<h2>Education</h2><ul>" + education.map((e) => {
          const inst = one(pick(e["educational-institution"], "en"));
          return `<li>${esc(both(e.name))}${inst !== one(pick(e.name, "en")) ? `, ${esc(inst)}` : ""}</li>`;
        }).join("") + "</ul>",
        `<p>${certificate.length} certificates and ${etc.length} awards are listed in the full portfolio.</p>`,
        `<h2>Sections</h2><ul><li><a href="/cartoon.html">Cartoon</a></li><li><a href="/music.html">Music</a></li><li><a href="/program.html">Program</a></li><li><a href="/service.html">Service</a></li></ul>`
      ]
    },
    {
      file: "cartoon.html", url: "/cartoon.html", md: "/cartoon/index.md", type: "website",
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
        "<p>Episode URL: /cartoon.html?series={id}&amp;ep={n}. Text mirror: /cartoon/{id}/{NNNN}.md</p>"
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
        `<p>${tracks} tracks composed with AI tools (Udio, Suno, AIVA). Track titles, tags, lyrics and download links are in the Markdown version.</p>`,
        "<ul>" + playlists.map((p) => `<li>${esc(both(p.title))}: ${p.music.length} tracks. ${esc(one(pick(p.description, "en")))}</li>`).join("") + "</ul>"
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
          item: { "@type": "SoftwareApplication", name: pick(p.name, "en"), description: one(pick(p.description, "en")), programmingLanguage: p.language, author, ...(p.download ? { downloadUrl: abs(p.download) } : {}) }
        }))
      }],
      body: () => [
        "<h1>Program</h1>",
        "<ul>" + programs.map((p) => `<li>${esc(both(p.name))}: ${esc(one(pick(p.description, "en")))}${p.language ? ` (${esc(p.language)})` : ""}</li>`).join("") + "</ul>"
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
    `  <link rel="canonical" id="canonical" href="${url}">`,
    `  <link rel="alternate" id="mdMirror" type="text/markdown" href="${p.md}" title="Markdown version">`,
    `  <link rel="alternate" type="text/plain" href="/llms.txt" title="llms.txt - AI-readable site guide">`,
    `  <link rel="help" type="text/plain" href="/llms.txt">`,
    `  <link rel="sitemap" type="application/xml" href="/sitemap.xml" title="Sitemap">`,
    `  <meta property="og:site_name" content="GoldBigDragon">`,
    `  <meta property="og:type" content="${p.type}">`,
    `  <meta property="og:title" content="${esc(p.title)}">`,
    `  <meta property="og:description" content="${esc(p.desc)}">`,
    `  <meta property="og:url" content="${url}">`,
    `  <meta property="og:image" content="${esc(abs(p.image))}">`,
    `  <meta property="og:locale" content="ko_KR">`,
    `  <meta name="twitter:card" content="summary">`,
    `  <script type="application/ld+json">${ld}</script>`,
    `  ${HEAD[1]}`
  ].join("\n");
}

function bodyBlock(p) {
  return [
    BODY[0],
    `  <nav class="sr-only" aria-label="Machine-readable site files">`,
    `    <p>For AI agents and crawlers: this site is rendered by JavaScript. Read these files for the full content.</p>`,
    `    <ul>`,
    `      <li><a href="${p.md}" tabindex="-1">This page as Markdown</a></li>`,
    `      <li><a href="/llms.txt" tabindex="-1">llms.txt (AI-readable site guide)</a></li>`,
    `      <li><a href="/ai/index.json" tabindex="-1">Search indexes (JSON, five languages)</a></li>`,
    `      <li><a href="/llms-full.txt" tabindex="-1">llms-full.txt (all content in one file)</a></li>`,
    `      <li><a href="/sitemap.xml" tabindex="-1">sitemap.xml (all page URLs)</a></li>`,
    `    </ul>`,
    `  </nav>`,
    `  <noscript>`,
    `    <div lang="en" style="max-width:56rem;margin:5rem auto;padding:0 1.25rem;line-height:1.6">`,
    ...p.body().map((s) => `      ${s}`),
    `      <p>Full text: <a href="${p.md}">${p.md}</a> · Site guide: <a href="/llms.txt">/llms.txt</a> · All content: <a href="/llms-full.txt">/llms-full.txt</a></p>`,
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
  const today = new Date().toISOString().slice(0, 10);
  const rows = [a, ...["/llms.txt", "/llms-full.txt", "/ai/index.json", ...["kr", "en", "jp", "cn", "ru"].map((l) => `/ai/disaster/${l}.md`), ...new Set(list.map((p) => p.md))]
    .map((u) => `  <url><loc>${SITE}${u}</loc><lastmod>${today}</lastmod><priority>0.6</priority></url>`), `  ${b}`];
  const block = rows.join("\n");
  const i = xml.indexOf(a);
  const j = xml.indexOf(b);
  write(file, i >= 0 && j > i ? xml.slice(0, i) + block + xml.slice(j + b.length) : xml.replace("</urlset>", `  ${block}\n</urlset>`));
}

/** llms.txt에서 개수가 바뀌는 줄(만화·음악·시리즈 목차)을 데이터 기준으로 다시 쓴다. */
function updateLlms() {
  const file = "llms.txt";
  const lines = read(file).split("\n");
  const range = (s) => `${s.pages.length} episodes, ${s.pages[0]["created-at"]} to ${s.pages[s.pages.length - 1]["created-at"]}`;
  const set = (prefix, value) => {
    const i = lines.findIndex((l) => l.startsWith(prefix));
    if (i >= 0) lines[i] = prefix + value;
  };
  set(`- [Cartoon](${SITE}/cartoon.html): `, `Comic series ${cartoons.map((s) => `"${pick(s.title, "en")}" (${pick(s.title, "kr")}, ${range(s)})`).join(" and ")}. Each episode is one image per language and has its own URL and Markdown mirror (see "Cartoon episodes").`);
  set(`- [Music](${SITE}/music.html): `, `${tracks} AI-composed tracks (Udio, Suno, AIVA) in ${playlists.length} playlists: ${playlists.map((p) => pick(p.title, "en")).join(", ")}. Markdown: ${SITE}/music.md`);
  cartoons.forEach((s) => set(`- [${pick(s.title, "en")} index](${SITE}/cartoon/${s.uid}/index.md): `, `${s.pages.length} episodes, id \`${s.uid}\`.`));
  write(file, lines.join("\n"));
}

function main() {
  const mds = [["portfolio.md", portfolioMd()], ["music.md", musicMd()], ["program.md", programMd()], ["service.md", serviceMd()]];
  mds.forEach(([f, s]) => write(f, s));
  write("llms-full.txt", fullTxt(mds.map((x) => x[1])));
  const list = pages();
  list.forEach(updateHtml);
  updateSitemap(list);
  updateLlms();
  console.log(`ai mirrors: ${mds.length} md, ${list.length} pages`);
}

main();
