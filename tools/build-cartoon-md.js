#!/usr/bin/env node
/**
 * 만화 데이터(cartoon_list.js)와 대본(script/*.json)으로 화별 .md 미러와 sitemap.xml 만화 구간을 생성한다.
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
const mdUrl = (uid, n) => `${SITE}/cartoon/${encodeURIComponent(uid)}/${num(n)}.md`;
const imgUrl = (uid, l, file) => `${SITE}/resources/img/cartoon/${encodeURIComponent(uid)}/${l}/${encodeURIComponent(file)}`;
/** 화별 대본(설명·대사·주석)을 읽는다. 없으면 null. */
function loadScript(uid, file) {
  const f = path.join(SCRIPT, uid, file.replace(/\.[^.]+$/, "") + ".json");
  return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, "utf8")) : null;
}

const esc = (s) => String(s).replace(/([\[\]|])/g, "\\$1").replace(/\r?\n/g, " ");

function episodeMd(series, i) {
  const uid = series.uid;
  const p = series.pages[i];
  const n = i + 1;
  const total = series.pages.length;
  const sc = loadScript(uid, p.img);
  const out = [
    "---",
    `series: ${uid}`,
    `episode: ${n}`,
    `title: ${JSON.stringify(pick(p.title, "en"))}`,
    `date: ${p["created-at"] || ""}`,
    `url: ${webUrl(uid, n)}`,
    "---",
    "",
    `# ${esc(pick(series.title, "kr"))} ${n}화 — ${esc(pick(p.title, "kr"))}`,
    "",
    `- Series: ${esc(pick(series.title, "en"))} (${esc(pick(series.title, "kr"))}), episode ${n} of ${total}`,
    `- Published: ${p["created-at"] || "-"}`,
    AI_NOTE,
    `- Web: ${webUrl(uid, n)}`,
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
    out.push("", "## Dialogue", "");
    LANGS.forEach(([l, name]) => {
      out.push(`### ${name}`, "");
      sc.lines.forEach((x) => { if (x[l]) out.push(`- ${x[l]}`); });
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
    `- Web: ${SITE}/cartoon.html?series=${encodeURIComponent(uid)}`,
    `- Cover: ${imgUrl(uid, "kr", "cover.png")}`,
    "",
    "| # | Date | 제목 (kr) | Title (en) | Text |",
    "| --- | --- | --- | --- | --- |"
  ];
  pages.forEach((p, i) => {
    out.push(`| ${i + 1} | ${p["created-at"] || ""} | [${esc(pick(p.title, "kr"))}](${webUrl(uid, i + 1)}) | ${esc(pick(p.title, "en"))} | [md](./${num(i + 1)}.md) |`);
  });
  return out.join("\n") + "\n";
}

function rootMd(list) {
  const out = [
    "# GoldBigDragon Cartoon",
    "",
    "Text mirrors of every comic episode on https://goldbigdragon.github.io/cartoon.html.",
    "Each episode has a web URL `cartoon.html?series={id}&ep={n}` and a Markdown mirror `/cartoon/{id}/{NNNN}.md`.",
    "",
    "| Series | Id | Episodes | Index |",
    "| --- | --- | --- | --- |"
  ];
  list.forEach((s) => {
    out.push(`| ${esc(pick(s.title, "kr"))} / ${esc(pick(s.title, "en"))} | ${s.uid} | ${s.pages.length} | [index](./${encodeURIComponent(s.uid)}/index.md) |`);
  });
  return out.join("\n") + "\n";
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
      rows.push(`  <url><loc>${webUrl(s.uid, i + 1).replace(/&/g, "&amp;")}</loc><lastmod>${p["created-at"]}</lastmod><priority>0.5</priority></url>`);
      rows.push(`  <url><loc>${mdUrl(s.uid, i + 1)}</loc><lastmod>${p["created-at"]}</lastmod><priority>0.5</priority></url>`);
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
    s.pages.forEach((_, i) => {
      fs.writeFileSync(path.join(dir, `${num(i + 1)}.md`), episodeMd(s, i));
      count++;
    });
  });
  updateSitemap(list);
  console.log(`cartoon mirrors: ${count} episodes, ${list.length} series`);
}

main();
