#!/usr/bin/env node
/**
 * 만화 데이터(cartoon_list.js)와 대본(script/*.json)으로 화별 정적 HTML, .md 미러(5개 언어 묶음·언어별),
 * 시리즈별 언어 묶음(all.md), 새 화 피드(feed.xml), sitemap.xml 만화 구간을 생성한다.
 * 사용법: 저장소 루트에서 `node tools/build-cartoon-md.js`
 */
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.resolve(__dirname, "..");
const SITE = "https://goldbigdragon.github.io";
const OUT = path.join(ROOT, "cartoon");
const SCRIPT = path.join(ROOT, "resources/data/cartoon/script");
const LANGS = [
  ["kr", "한국어"],
  ["en", "English"],
  ["jp", "日本語"],
  ["cn", "中文"],
  ["ru", "Русский"]
];

/** 피드에 담는 최근 화 수 */
const FEED_SIZE = 30;

/** 언어별 html lang 값과 정적 페이지 문구 */
const LABEL = {
  kr: { tag: "ko", ep: (n) => `${n}화`, date: "공개일", desc: "장면 설명", lines: "대사", prev: "이전화", next: "다음화", list: "목록", viewer: "뷰어로 보기", ai: "" },
  en: { tag: "en", ep: (n) => `Ep. ${n}`, date: "Published", desc: "Scene description", lines: "Dialogue", prev: "Previous", next: "Next", list: "Episode list", viewer: "Open in viewer", ai: "This comic was translated with AI, so some meaning may not come across fully." },
  jp: { tag: "ja", ep: (n) => `第${n}話`, date: "公開日", desc: "場面説明", lines: "セリフ", prev: "前の話", next: "次の話", list: "一覧", viewer: "ビューアで見る", ai: "AIで翻訳しているため、意味が正しく伝わらない場合があります。" },
  cn: { tag: "zh", ep: (n) => `第${n}话`, date: "发布日期", desc: "场景说明", lines: "台词", prev: "上一话", next: "下一话", list: "目录", viewer: "在阅读器中查看", ai: "本漫画由AI翻译，可能无法完整传达原意。" },
  ru: { tag: "ru", ep: (n) => `Вып. ${n}`, date: "Дата", desc: "Описание сцены", lines: "Реплики", prev: "Предыдущий", next: "Следующий", list: "Список", viewer: "Открыть в просмотрщике", ai: "Комикс переведён с помощью ИИ, поэтому смысл может передаваться не полностью." }
};

/** 화자 표시 읽는 법. */
const SPEAKER_NOTE = "Each line starts with its speaker. (On-screen text), (Narration) and (Sound effect) mark lines nobody speaks. Developer A, B... and Person A, B... are characters without a fixed name, lettered in order of appearance within one episode. ~~Text~~ is struck through in the drawing: the author crossed it out, usually as a joke or a dropped item, so do not read it as a statement of fact.";
/** en/jp/cn/ru 번역이 AI 번역임을 알리는 안내 줄. */
const AI_NOTE = "- Translation note: The original is Korean (kr). The en, jp, cn and ru versions were translated with AI, so some meaning may not come across fully.";

function loadList() {
  const src = fs.readFileSync(path.join(ROOT, "resources/data/cartoon/cartoon_list.js"), "utf8");
  const ctx = {};
  vm.runInNewContext(src + "\nthis.CARTOON_LIST = CARTOON_LIST;", ctx);
  return ctx.CARTOON_LIST;
}

const pick = (o, l) => (o == null ? "" : typeof o === "string" ? o : o[l] || o.en || "");
const num = (n) => String(n).padStart(4, "0");
const webUrl = (uid, n) => `${SITE}/cartoon.html?series=${encodeURIComponent(uid)}&ep=${n}`;
const htmlUrl = (uid, n) => `${SITE}/cartoon/${encodeURIComponent(uid)}/${num(n)}.html`;
const mdUrl = (uid, n) => `${SITE}/cartoon/${encodeURIComponent(uid)}/${num(n)}.md`;
const imgUrl = (uid, l, file) => `${SITE}/resources/img/cartoon/${encodeURIComponent(uid)}/${l}/${encodeURIComponent(file)}`;
/** 화별 대본(설명·대사·주석)을 읽는다. 없으면 null. */
function loadScript(uid, file) {
  const f = path.join(SCRIPT, uid, file.replace(/\.[^.]+$/, "") + ".json");
  return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, "utf8")) : null;
}

/** 화자 이름표(id → kind·name·short). */
const SPEAKERS = JSON.parse(fs.readFileSync(path.join(ROOT, "resources/data/cartoon/speakers.json"), "utf8"));

/** 대사 앞에 붙이는 화자 표시. 말하는 인물은 "이름:", 화면 글자·해설·효과음은 "(구분)". */
function speaker(x, l) {
  const s = SPEAKERS[x.who];
  if (!s) return "";
  return s.kind === "speech" ? `${s.name[l]}:` : `(${s.name[l]})`;
}
/** 원본 그림에서 취소선이 그어진 글자(~~글자~~). 말끝을 늘이는 물결표와 구분한다. */
const STRIKE = /(?<!~)~~(?!~)([^~]+)~~(?!~)/;
const mdText = (s) => (STRIKE.test(s) ? s : s.replace(/~{2,}/g, (m) => "\\~".repeat(m.length)));
const htmlText = (s) => html(s).replace(new RegExp(STRIKE, "g"), "<s>$1</s>");
const mdLine = (x, l) => `- ${x.who ? `${speaker(x, l)} ` : ""}${mdText(x[l])}`;
function htmlLine(x, l) {
  const who = html(speaker(x, l));
  if (!who) return htmlText(x[l]);
  const tag = SPEAKERS[x.who].kind === "speech" ? "b" : "i";
  return `<${tag}>${who}</${tag}> ${htmlText(x[l])}`;
}

const html = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
/** 달력에 있는 날짜일 때만 sitemap lastmod를 만든다. */
function lastmod(d) {
  const t = new Date(`${d}T00:00:00Z`);
  return !isNaN(t) && t.toISOString().slice(0, 10) === d ? `<lastmod>${d}</lastmod>` : "";
}
const esc = (s) => String(s).replace(/([\[\]|])/g, "\\$1").replace(/\r?\n/g, " ");

function episodeMd(series, i, sc) {
  const uid = series.uid;
  const p = series.pages[i];
  const n = i + 1;
  const total = series.pages.length;
  const out = [
    "---",
    `series: ${uid}`,
    `episode: ${n}`,
    `title: ${JSON.stringify(pick(p.title, "en"))}`,
    `date: ${p["created-at"] || ""}`,
    `url: ${htmlUrl(uid, n)}`,
    "---",
    "",
    `# ${esc(pick(series.title, "kr"))} ${n}화 — ${esc(pick(p.title, "kr"))}`,
    "",
    `- Series: ${esc(pick(series.title, "en"))} (${esc(pick(series.title, "kr"))}), episode ${n} of ${total}`,
    `- Published: ${p["created-at"] || "-"}`,
    AI_NOTE,
    `- Web page: ${htmlUrl(uid, n)}`,
    `- Interactive viewer: ${webUrl(uid, n)}`,
    `- One language only: ${LANGS.map(([l, name]) => `[${name}](./${l}/${num(n)}.md)`).join(" · ")}`,
    sc
      ? `- Format: one comic image per language. Scene descriptions and the full dialogue in five languages are below; machine-readable data: ${SITE}/resources/data/cartoon/script/${encodeURIComponent(uid)}/${encodeURIComponent(p.img.replace(/\.[^.]+$/, ""))}.json`
      : `- Format: one comic image per language. The image itself carries the story; titles are listed below.`
  ];
  const nav = [];
  if (i > 0) nav.push(`[← ${n - 1}](./${num(n - 1)}.md)`);
  nav.push("[Index](./index.md)");
  if (n < total) nav.push(`[${n + 1} →](./${num(n + 1)}.md)`);
  out.push(`- Navigation: ${nav.join(" · ")}`, "", "## Titles", "", "| Language | Title |", "| --- | --- |");
  LANGS.forEach(([l, name]) => out.push(`| ${name} (${l}) | ${esc(pick(p.title, l))} |`));
  if (sc && sc.desc) {
    out.push("", "## Scene description", "");
    LANGS.forEach(([l, name]) => {
      if (sc.desc[l]) out.push(`### ${name}`, "", sc.desc[l].trim(), "");
    });
  }
  if (sc && sc.lines && sc.lines.length) {
    out.push("", "## Dialogue", "", SPEAKER_NOTE, "");
    LANGS.forEach(([l, name]) => {
      out.push(`### ${name}`, "");
      sc.lines.forEach((x) => { if (x[l]) out.push(mdLine(x, l)); });
      const notes = sc.notes && sc.notes[l];
      if (notes) notes.forEach((x) => out.push("", `※ ${x}`));
      out.push("");
    });
  }
  if (p.description) {
    out.push("", "## Description", "");
    LANGS.forEach(([l, name]) => {
      const d = pick(p.description, l);
      if (d) out.push(`### ${name}`, "", d.trim(), "");
    });
  }
  out.push("", "## Images", "");
  LANGS.forEach(([l, name]) => out.push(`- ${name}: ![${esc(pick(p.title, l))}](${imgUrl(uid, l, p.img)})`));
  return out.join("\n") + "\n";
}

/** 한 언어의 제목·장면 설명·대사·주석. level은 제목 단계. */
function langBody(series, i, l, sc, level) {
  const p = series.pages[i];
  const L = LABEL[l];
  const out = [`${level} ${esc(pick(series.title, l))} ${L.ep(i + 1)} — ${esc(pick(p.title, l))}`, "", `- ${L.date}: ${p["created-at"] || "-"}`, `- URL: ${htmlUrl(series.uid, i + 1)}`];
  if (sc && sc.desc && sc.desc[l]) out.push("", `${L.desc}:`, "", sc.desc[l].trim());
  const lines = ((sc && sc.lines) || []).filter((x) => x[l]);
  if (lines.length) out.push("", `${L.lines}:`, "", ...lines.map((x) => mdLine(x, l)));
  ((sc && sc.notes && sc.notes[l]) || []).forEach((x) => out.push("", `※ ${x}`));
  return out.join("\n") + "\n";
}

function langMd(series, i, l, sc) {
  const n = i + 1;
  const nav = [];
  if (i > 0) nav.push(`[← ${n - 1}](./${num(n - 1)}.md)`);
  nav.push(`[${LANGS.map((x) => x[0]).join("/")}](../${num(n)}.md)`);
  if (n < series.pages.length) nav.push(`[${n + 1} →](./${num(n + 1)}.md)`);
  return `${langBody(series, i, l, sc, "#")}\n![${esc(pick(series.pages[i].title, l))}](${imgUrl(series.uid, l, series.pages[i].img)})\n\n${nav.join(" · ")}\n`;
}

/** PNG 머리글에서 크기를 읽어 그림이 뜰 때 화면이 밀리지 않게 한다. */
function imgSize(uid, l, file) {
  const f = path.join(ROOT, "resources/img/cartoon", uid, l, file);
  if (!fs.existsSync(f)) return "";
  const b = Buffer.alloc(24);
  const fd = fs.openSync(f, "r");
  fs.readSync(fd, b, 0, 24, 0);
  fs.closeSync(fd);
  return b.toString("latin1", 1, 4) === "PNG" ? ` width="${b.readUInt32BE(16)}" height="${b.readUInt32BE(20)}"` : "";
}

/** 화별 정적 HTML. JavaScript가 없으면 5개 언어가 모두 보이고, 있으면 core.js의 현재 언어만 보인다. */
function episodeHtml(series, i, sc) {
  const uid = series.uid;
  const p = series.pages[i];
  const n = i + 1;
  const total = series.pages.length;
  const u = encodeURIComponent(uid);
  const url = htmlUrl(uid, n);
  const title = `${pick(series.title, "kr")} ${n}화 — ${pick(p.title, "kr")}`;
  const desc = ((sc && sc.desc && sc.desc.kr) || title).trim().replace(/\s+/g, " ");
  const image = imgUrl(uid, "kr", p.img);
  const ld = JSON.stringify({
    "@context": "https://schema.org", "@type": "ComicIssue", name: pick(p.title, "kr"),
    alternateName: [...new Set(LANGS.slice(1).map(([l]) => pick(p.title, l)))], issueNumber: n, url, image, description: desc,
    ...(lastmod(p["created-at"]) ? { datePublished: p["created-at"] } : {}), inLanguage: LANGS.map(([l]) => LABEL[l].tag),
    isPartOf: { "@type": "ComicSeries", name: pick(series.title, "kr"), alternateName: pick(series.title, "en"), url: `${SITE}/cartoon.html?series=${u}` },
    author: { "@type": "Person", "@id": `${SITE}/#person`, name: "TaeRyong Kim", alternateName: ["김태룡", "GoldBigDragon"], url: `${SITE}/` }
  }).replace(/</g, "\\u003c");
  const out = [
    "<!DOCTYPE html>", '<html lang="ko">', "<head>", '  <meta charset="utf-8">',
    '  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">',
    '  <meta name="author" content="GoldBigDragon">',
    `  <meta name="description" content="${html(desc)}">`,
    '  <meta name="theme-color" content="#101011">',
    `  <title>${html(title)} | GoldBigDragon</title>`,
    '  <link rel="icon" href="/resources/img/favicon.ico">',
    '  <link rel="stylesheet" href="/resources/css/theme.css?v=9">',
    '  <link rel="stylesheet" href="/resources/css/pages/cartoon.css?v=6">',
    '  <link rel="stylesheet" href="/resources/css/pages/cartoon-episode.css?v=2">',
    `  <link rel="canonical" href="${url}">`,
    `  <link rel="alternate" type="text/markdown" href="/cartoon/${u}/${num(n)}.md" title="Markdown version (five languages)">`,
    ...LANGS.map(([l]) => `  <link rel="alternate" type="text/markdown" hreflang="${LABEL[l].tag}" href="/cartoon/${u}/${l}/${num(n)}.md">`),
    '  <link rel="describedby" type="text/plain" href="/llms.txt">'
  ];
  if (i > 0) out.push(`  <link rel="prev" href="./${num(n - 1)}.html">`);
  if (n < total) out.push(`  <link rel="next" href="./${num(n + 1)}.html">`);
  out.push(
    '  <meta property="og:site_name" content="GoldBigDragon">', '  <meta property="og:type" content="article">',
    `  <meta property="og:title" content="${html(title)}">`, `  <meta property="og:description" content="${html(desc)}">`,
    `  <meta property="og:url" content="${url}">`, `  <meta property="og:image" content="${image}">`,
    '  <meta property="og:locale" content="ko_KR">', '  <meta name="twitter:card" content="summary_large_image">',
    `  <script type="application/ld+json">${ld}</script>`, "</head>", '<body data-page="cartoon">',
    '  <button type="button" class="corner tl" id="menuBtn" aria-expanded="false"></button>',
    '  <button type="button" class="corner tr" id="langBtn" aria-expanded="false"></button>',
    '  <main class="page ce">'
  );
  LANGS.forEach(([l]) => {
    const L = LABEL[l];
    const t = html(pick(p.title, l));
    const lines = ((sc && sc.lines) || []).filter((x) => x[l]);
    out.push(
      `    <article class="ce-lang" lang="${L.tag}">`,
      `      <p class="eyebrow">${html(pick(series.title, l))} · ${L.ep(n)}${p["created-at"] ? ` · <time>${html(p["created-at"])}</time>` : ""}</p>`,
      `      <h1>${t}</h1>`,
      `      <figure class="cx-stage"><img src="/resources/img/cartoon/${u}/${l}/${encodeURIComponent(p.img)}" alt="${t}"${imgSize(uid, l, p.img)} loading="lazy" decoding="async"></figure>`
    );
    if (L.ai) out.push(`      <p class="cx-ai-note">${L.ai}</p>`);
    if (sc && sc.desc && sc.desc[l]) out.push(`      <h2>${L.desc}</h2>`, `      <p>${html(sc.desc[l].trim())}</p>`);
    if (lines.length) out.push(`      <h2>${L.lines}</h2>`, "      <ul>", ...lines.map((x) => `        <li>${htmlLine(x, l)}</li>`), "      </ul>");
    ((sc && sc.notes && sc.notes[l]) || []).forEach((x) => out.push(`      <p class="ce-note">※ ${html(x)}</p>`));
    out.push('      <nav class="ce-nav">');
    if (i > 0) out.push(`        <a class="btn" href="./${num(n - 1)}.html">${L.prev}</a>`);
    out.push(`        <a class="btn primary" href="/cartoon.html?series=${u}&amp;ep=${n}">${L.viewer}</a>`, `        <a class="btn" href="/cartoon.html?series=${u}">${L.list}</a>`);
    if (n < total) out.push(`        <a class="btn" href="./${num(n + 1)}.html">${L.next}</a>`);
    out.push("      </nav>", "    </article>");
  });
  out.push("  </main>", '  <script src="/resources/js/core.js?v=13"></script>', "</body>", "</html>");
  return out.join("\n") + "\n";
}

function seriesMd(series) {
  const uid = series.uid;
  const pages = series.pages;
  const out = [
    `# ${esc(pick(series.title, "kr"))} / ${esc(pick(series.title, "en"))}`,
    "",
    `- Series id: ${uid}`,
    `- Episodes: ${pages.length} (${pages[0]["created-at"]} to ${pages[pages.length - 1]["created-at"]})`,
    `- Translation status: ${LANGS.map(([l]) => `${l} ${esc(pick(series.translating, l))}`).join(", ")}`,
    AI_NOTE,
    `- Dialogue format: ${SPEAKER_NOTE}`,
    `- Web: ${SITE}/cartoon.html?series=${encodeURIComponent(uid)}`,
    `- Cover: ${imgUrl(uid, "kr", "cover.png")}`,
    `- Whole series in one file, one language: ${LANGS.map(([l, name]) => `[${name}](./${l}/all.md)`).join(" · ")}`,
    "",
    "| # | Date | 제목 (kr) | Title (en) | Text |",
    "| --- | --- | --- | --- | --- |"
  ];
  pages.forEach((p, i) => {
    out.push(`| ${i + 1} | ${p["created-at"] || ""} | [${esc(pick(p.title, "kr"))}](./${num(i + 1)}.html) | ${esc(pick(p.title, "en"))} | [md](./${num(i + 1)}.md) |`);
  });
  return out.join("\n") + "\n";
}

function rootMd(list) {
  const out = [
    "# GoldBigDragon Cartoon",
    "",
    "Text mirrors of every comic episode on https://goldbigdragon.github.io/cartoon.html.",
    "Each episode has a static page `/cartoon/{id}/{NNNN}.html`, a Markdown mirror in five languages `/cartoon/{id}/{NNNN}.md`, and one-language mirrors `/cartoon/{id}/{lang}/{NNNN}.md` (kr, en, jp, cn, ru).",
    "`/cartoon/{id}/{lang}/all.md` holds a whole series in one language.",
    "",
    "| Series | Id | Episodes | Index |",
    "| --- | --- | --- | --- |"
  ];
  list.forEach((s) => {
    out.push(`| ${esc(pick(s.title, "kr"))} / ${esc(pick(s.title, "en"))} | ${s.uid} | ${s.pages.length} | [index](./${encodeURIComponent(s.uid)}/index.md) |`);
  });
  return out.join("\n") + "\n";
}

/** 세 시리즈에서 최근에 공개한 화를 모아 Atom 피드를 만든다. */
function feedXml(list) {
  const rows = list.flatMap((s) => s.pages.map((p, i) => ({ s, p, n: i + 1, date: p["created-at"] })))
    .filter((x) => /^\d{4}-\d{2}-\d{2}$/.test(x.date))
    .sort((a, b) => (a.date === b.date ? b.n - a.n : a.date < b.date ? 1 : -1)).slice(0, FEED_SIZE);
  const time = (d) => `${d}T00:00:00+09:00`;
  const entries = rows.map(({ s, p, n, date }) => {
    const sc = loadScript(s.uid, p.img);
    const url = htmlUrl(s.uid, n);
    const body = `<p><img src="${imgUrl(s.uid, "kr", p.img)}" alt=""></p>`
      + ["kr", "en"].map((l) => (sc && sc.desc && sc.desc[l] ? `<p lang="${LABEL[l].tag}">${html(sc.desc[l])}</p>` : "")).join("");
    return [
      "  <entry>",
      `    <title>${html(`${pick(s.title, "kr")} ${n}화 — ${pick(p.title, "kr")} (${pick(p.title, "en")})`)}</title>`,
      `    <id>${url}</id>`,
      `    <link href="${url}"/>`,
      `    <published>${time(date)}</published>`,
      `    <updated>${time(date)}</updated>`,
      `    <category term="${html(s.uid)}" label="${html(pick(s.title, "kr"))}"/>`,
      `    <content type="html">${html(body)}</content>`,
      "  </entry>"
    ].join("\n");
  });
  return [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<feed xmlns="http://www.w3.org/2005/Atom" xml:lang="ko">`,
    `  <title>GoldBigDragon 만화 (Cartoon)</title>`,
    `  <id>${SITE}/cartoon/feed.xml</id>`,
    `  <link rel="self" type="application/atom+xml" href="${SITE}/cartoon/feed.xml"/>`,
    `  <link href="${SITE}/cartoon.html"/>`,
    `  <updated>${time(rows[0].date)}</updated>`,
    `  <author><name>GoldBigDragon</name><uri>${SITE}/</uri></author>`,
    ...entries,
    "</feed>"
  ].join("\n") + "\n";
}

function updateSitemap(list) {
  const file = path.join(ROOT, "sitemap.xml");
  if (!fs.existsSync(file)) return;
  const xml = fs.readFileSync(file, "utf8");
  const START = "<!-- cartoon:start -->";
  const END = "<!-- cartoon:end -->";
  const rows = [START];
  list.forEach((s) => {
    const last = s.pages[s.pages.length - 1]["created-at"];
    rows.push(`  <url><loc>${SITE}/cartoon.html?series=${encodeURIComponent(s.uid)}</loc><lastmod>${last}</lastmod><priority>0.7</priority></url>`);
    rows.push(`  <url><loc>${SITE}/cartoon/${encodeURIComponent(s.uid)}/index.md</loc><lastmod>${last}</lastmod><priority>0.6</priority></url>`);
    s.pages.forEach((p, i) => {
      rows.push(`  <url><loc>${htmlUrl(s.uid, i + 1)}</loc>${lastmod(p["created-at"])}<priority>0.5</priority></url>`);
      rows.push(`  <url><loc>${mdUrl(s.uid, i + 1)}</loc>${lastmod(p["created-at"])}<priority>0.5</priority></url>`);
    });
  });
  rows.push(`  ${END}`);
  const block = rows.join("\n");
  const a = xml.indexOf(START);
  const b = xml.indexOf(END);
  const next = a >= 0 && b > a
    ? xml.slice(0, a) + block + xml.slice(b + END.length)
    : xml.replace("</urlset>", `  ${block}\n</urlset>`);
  fs.writeFileSync(file, next);
}

function main() {
  const list = loadList();
  fs.mkdirSync(OUT, { recursive: true });
  fs.writeFileSync(path.join(OUT, "index.md"), rootMd(list));
  let count = 0;
  list.forEach((s) => {
    const dir = path.join(OUT, s.uid);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "index.md"), seriesMd(s));
    LANGS.forEach(([l]) => fs.mkdirSync(path.join(dir, l), { recursive: true }));
    const all = LANGS.map(([l]) => [`# ${esc(pick(s.title, l))}\n\n${s.pages.length} episodes (${l}). ${SITE}/cartoon/${encodeURIComponent(s.uid)}/index.md\n`]);
    s.pages.forEach((p, i) => {
      const sc = loadScript(s.uid, p.img);
      const name = num(i + 1);
      fs.writeFileSync(path.join(dir, `${name}.md`), episodeMd(s, i, sc));
      fs.writeFileSync(path.join(dir, `${name}.html`), episodeHtml(s, i, sc));
      LANGS.forEach(([l], k) => {
        fs.writeFileSync(path.join(dir, l, `${name}.md`), langMd(s, i, l, sc));
        all[k].push(langBody(s, i, l, sc, "##"));
      });
      count++;
    });
    LANGS.forEach(([l], k) => fs.writeFileSync(path.join(dir, l, "all.md"), all[k].join("\n")));
  });
  fs.writeFileSync(path.join(OUT, "feed.xml"), feedXml(list));
  updateSitemap(list);
  console.log(`cartoon mirrors: ${count} episodes, ${list.length} series`);
}

main();
