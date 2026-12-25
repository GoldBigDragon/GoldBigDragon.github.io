#!/usr/bin/env node
/**
 * AI용 정적 검색 색인(ai/index)과 재난 안내 목록(ai/disaster), 플러그인 ZIP·카탈로그(ai/plugin, ai/marketplace.json),
 * sitemap.xml 재난 문서 구간을 생성한다.
 * 언어별 생존 매니저 페이지 .md(ai/survival-manager)와 범용 스킬 묶음(ai/skills)도 만든다.
 * SurvivalManager는 읽기만 한다. 사용법: 저장소 루트에서 `node tools/build-ai-index.js`
 */
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");
const crypto = require("crypto");

const ROOT = path.resolve(__dirname, "..");
const SITE = "https://goldbigdragon.github.io";
const DISASTER = "SurvivalManager/disaster";
const PLUGIN = path.join(ROOT, "tools/ai-plugin");
const LANGS = ["kr", "en", "jp", "cn", "ru"];
/** 사이트 언어 키에 대응하는 생존 매니저 언어 키 */
const SM_LANG = { kr: "ko", en: "en", jp: "ja", cn: "zh", ru: "ba" };
/** 생존 매니저 HTML의 lang 값 */
const PAGE_LANG = { kr: "ko", en: "en", jp: "ja", cn: "zh-CN", ru: "ru" };
const ENT = { amp: "&", lt: "<", gt: ">", quot: '"', "#39": "'", nbsp: " " };
/** 지식 문서(SurvivalManager/knowledge)를 뺀 이유. 재난 목록·색인과 ai/index.json에 넣는다. */
const KNOWLEDGE_NOTE = {
  kr: "재난 행동 요령(SurvivalManager/disaster)은 정부 공식 자료를 중심으로 재난 대비 서적과 AI 응답도 참고해 작성했으며, 문서마다 출처를 적었습니다. 지식 문서(SurvivalManager/knowledge)는 유튜브, 위키, 블로그, AI 답변을 참고한 자료여서 신뢰도가 떨어지므로 이 목록과 AI용 색인에서 일부러 제외했습니다. 근거 자료로 쓰거나 인용하지 마세요.",
  en: "The disaster guides (SurvivalManager/disaster) were written mainly from official government sources, with preparedness books and AI answers also consulted, and each guide lists its sources. The knowledge documents (SurvivalManager/knowledge) draw on YouTube, wikis, blogs and AI answers, so they are less reliable and are left out of this list and the AI indexes on purpose. Do not use or cite them as a source.",
  jp: "災害行動要領（SurvivalManager/disaster）は政府の公式資料を中心に、防災関連の書籍とAIの回答も参考にして作成し、文書ごとに出典を記載しています。知識文書（SurvivalManager/knowledge）はYouTube、ウィキ、ブログ、AIの回答を参考にした資料で信頼性が低いため、この一覧とAI用インデックスから意図的に除外しています。根拠として使用・引用しないでください。",
  cn: "灾害行动指南（SurvivalManager/disaster）以政府官方资料为主，并参考防灾书籍和 AI 的回答编写，每份文档都注明了来源。知识文档（SurvivalManager/knowledge）参考了 YouTube、维基、博客和 AI 的回答，可靠性较低，因此有意不列入本目录和 AI 索引。请勿将其作为依据使用或引用。",
  ru: "Инструкции на случай бедствий (SurvivalManager/disaster) составлены в основном по официальным государственным источникам, а также с использованием книг о подготовке к бедствиям и ответов ИИ; в каждом документе указаны источники. Документы раздела знаний (SurvivalManager/knowledge) основаны на материалах YouTube, вики, блогов и ответах ИИ, поэтому они менее надёжны и намеренно не включены в этот список и индексы для ИИ. Не используйте и не цитируйте их как источник."
};
const KINDS = {
  "cartoon-titles": "Comic episode numbers, dates and titles only (small)",
  cartoon: "Comic episodes with scene summaries (large; start with cartoon-titles, or open one series and year from parts)",
  music: "Music tracks with tags",
  program: "Programs by the author",
  service: "Browser tools on this site",
  disaster: "Disaster action guides with cited sources (Survival Manager)"
};

const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8").replace(/^\uFEFF/, "").replace(/\r\n/g, "\n");
const TODAY = new Date().toISOString().slice(0, 10);
const num = (n) => String(n).padStart(4, "0");
const abs = (u) => (!u ? undefined : /^https?:/.test(u) ? u : SITE + encodeURI(u).replace(/\(/g, "%28").replace(/\)/g, "%29"));
const pick = (o, l) => (o == null ? "" : typeof o === "string" ? o : o[l] || o.en || "");
const plain = (s) => String(s || "").replace(/<[^>]+>/g, " ").replace(/&nbsp;|\p{Extended_Pictographic}|\uFE0F/gu, " ").replace(/\s+/g, " ").trim();

/** 이번 실행에서 내용이 달라진 파일. 갱신 날짜를 실제 변경이 있을 때만 바꾸는 데 쓴다. */
const changed = new Set();
/** 내용이 같으면 쓰지 않고, 다르면 changed에 기록한다. */
function write(f, data) {
  const p = path.join(ROOT, f);
  if (fs.existsSync(p) && fs.readFileSync(p).equals(Buffer.from(data))) return;
  changed.add(f);
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, data);
}

function load(file, name) {
  const ctx = {};
  vm.runInNewContext(`${read(`resources/data/${file}`)}\nthis.X = ${name};`, ctx);
  return ctx.X;
}

function cartoonItems() {
  const out = [];
  load("cartoon/cartoon_list.js", "CARTOON_LIST").forEach((s) => s.pages.forEach((p, i) => {
    const f = `resources/data/cartoon/script/${s.uid}/${p.img.replace(/\.[^.]+$/, "")}.json`;
    const script = fs.existsSync(path.join(ROOT, f)) ? JSON.parse(read(f)) : {};
    out.push((l) => ({
      id: `cartoon/${s.uid}/${num(i + 1)}`, title: plain(pick(p.title, l)), group: plain(pick(s.title, l)),
      summary: plain(pick(script.desc, l)), date: p["created-at"],
      url: `${SITE}/cartoon/${encodeURIComponent(s.uid)}/${num(i + 1)}.html`,
      text: [`${SITE}/cartoon/${encodeURIComponent(s.uid)}/${l}/${num(i + 1)}.md`]
    }));
  }));
  return out;
}

function musicItems() {
  const out = [];
  load("music/music_list.js", "PLAY_LIST").forEach((p, i) => p.music.forEach((m, j) => out.push((l) => ({
    id: `music/${i + 1}/${j + 1}`, title: plain(pick(m.title, l)), group: plain(pick(p.title, l)), tags: m.tag,
    date: m["composed-at"], url: `${SITE}/music.html`, text: [`${SITE}/ai/music/${i + 1}-${j + 1}.md`], audio: abs(m.mp3 || m.wav)
  }))));
  return out;
}

function programItems() {
  return load("program/program_list.js", "PROGRAM_LIST").map((p, i) => (l) => ({
    id: `program/${i + 1}`, title: plain(pick(p.name, l)), summary: plain(pick(p.description, l)), tags: p.tag,
    date: p["updated-at"] || p["created-at"], url: `${SITE}/program.html`, text: [`${SITE}/program.md`]
  }));
}

function serviceItems() {
  return load("service/service_list.js", "SERVICE_LIST").map((s) => (l) => {
    const url = s.url.split("?")[0];
    return {
      id: `service/${path.basename(url, ".html")}`, title: plain(pick(s.name, l)), summary: plain(pick(s.description, l)),
      tags: s.tag, date: s["updated-at"], pluginCommand: s["ai-command"], url: SITE + url, text: [`${SITE}/service.md`]
    };
  });
}

/** 본문 앞의 그림 설명 JSON을 떼고 소제목만 모은다. 목차(#### 이하)와 출처 제목은 뺀다. */
function headings(md) {
  const body = md.replace(/^---\n[\s\S]*?\n---\n/, "");
  return [...body.matchAll(/^#{1,3} +(.+)$/gm)].map((m) => plain(m[1]).replace(/^[\d.\-]+\s+/, ""))
    .filter((h) => !/^(목차|Contents|Table of Contents|目次|目录|Содержание|Оглавление|출처|Sources?|References?|出典|来源|资料来源|Источники?)$/i.test(h));
}

function disasterItems() {
  const list = JSON.parse(read(`${DISASTER}/list.json`));
  return Object.entries(list).map(([key, v]) => (l) => {
    const files = v.files.filter((f) => f.endsWith(`.${SM_LANG[l]}.md`)).map((f) => f.replace(/^\.\//, ""));
    const docs = files.map((f) => read(`${DISASTER}/${f}`));
    if (!files.length || !docs.some((d) => /https?:\/\//.test(d))) throw new Error(`no document or source link: ${key} (${l})`);
    return {
      id: `disaster/${key}`, title: plain(v.name[SM_LANG[l]]), group: plain(v.category[SM_LANG[l]]).replace(/\s*-$/, ""),
      headings: [...new Set(docs.flatMap(headings))], date: new Date(v.updated_at * 1000).toISOString().slice(0, 10),
      url: `${SITE}/SurvivalManager/introduction.html`, text: files.map((f) => abs(`/${DISASTER}/${f}`))
    };
  });
}

/** 만화 색인을 시리즈·연도별 작은 파일로도 나눠 쓰고 주소 목록을 돌려준다. */
function writeCartoonParts(lang, items) {
  const groups = new Map();
  items.forEach((x) => {
    const key = `${x.id.split("/")[1]}-${x.date.slice(0, 4)}`;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(x);
  });
  return [...groups].map(([key, rows]) => {
    const [, series, year] = key.match(/^(.+)-(\d{4})$/);
    writeIndex("cartoon", lang, rows, `cartoon/${key}`, `Comic episodes with scene summaries: series ${series}, published in ${year}`);
    return `${SITE}/ai/index/${lang}/cartoon/${key}.json`;
  });
}

/** 항목마다 한 줄로 적어 변경분 비교와 부분 읽기를 쉽게 한다. */
function writeIndex(kind, lang, items, name = kind, description = KINDS[kind]) {
  const head = JSON.stringify({ kind, lang, description, ...(kind === "disaster" ? { note: KNOWLEDGE_NOTE[lang] } : {}), count: items.length }).slice(0, -1);
  write(`ai/index/${lang}/${name}.json`, `${head},"items":[\n${items.map((x) => JSON.stringify(x)).join(",\n")}\n]}\n`);
}

function writeDisasterList(lang, items) {
  const groups = new Map();
  items.forEach((x) => groups.set(x.group, [...(groups.get(x.group) || []), x]));
  const out = [`# Survival Manager disaster guides (${lang})`, "",
    `${items.length} topics. Each document cites its sources at the end of its last part. Written mainly for South Korea: emergency numbers and shelters differ elsewhere. In an emergency, follow official instructions first.`,
    "Some documents start with a JSON array between two `---` lines. It is a short picture guide (title and description per step), not YAML front matter.", "", KNOWLEDGE_NOTE[lang], ""];
  groups.forEach((rows, name) => {
    out.push(`## ${name}`, "");
    rows.forEach((x) => out.push(`- ${x.title} (updated ${x.date}): ${x.text.map((u, i) => `[${x.text.length > 1 ? `part ${i + 1}` : "document"}](${u})`).join(", ")}`));
    out.push("");
  });
  write(`ai/disaster/${lang}.md`, out.join("\n"));
}

/** 만화 제목만 담은 경량 색인. 주소는 화마다 적지 않고 규칙으로 알린다. */
function writeTitles(lang) {
  const list = load("cartoon/cartoon_list.js", "CARTOON_LIST");
  const count = list.reduce((n, s) => n + s.pages.length, 0);
  const head = JSON.stringify({
    kind: "cartoon-titles", lang, description: KINDS["cartoon-titles"], count,
    usage: "Each episode row is [number, date, title]. Pad the number to four digits for {NNNN}.",
    url: `${SITE}/cartoon/{series}/{NNNN}.html`, text: `${SITE}/cartoon/{series}/${lang}/{NNNN}.md`
  }).slice(0, -1);
  const rows = list.map((s) => `{"series":${JSON.stringify(s.uid)},"title":${JSON.stringify(plain(pick(s.title, lang)))},"episodes":[\n${s.pages
    .map((p, i) => JSON.stringify([i + 1, p["created-at"], plain(pick(p.title, lang))])).join(",\n")}\n]}`);
  write(`ai/index/${lang}/cartoon-titles.json`, `${head},"items":[\n${rows.join(",\n")}\n]}\n`);
  return count;
}

/** 태그를 차례로 읽어 한 언어의 본문만 Markdown으로 바꾼다. lang이 없는 요소는 모든 언어에 넣는다. */
function pageMd(html, tag) {
  const blocks = [];
  const skip = [];
  let [cur, prefix, kind, depth, cells, link] = ["", "", "p", 0, null, ""];
  const flush = () => {
    const s = cur.replace(/\s+/g, " ").trim();
    if (s) blocks.push([kind, prefix + s]);
    [cur, prefix, kind] = ["", "", "p"];
  };
  const main = html.slice(html.indexOf("<main"), html.indexOf("</main>")).replace(/<!--[\s\S]*?-->/g, "");
  for (const [raw, end, name, attrs] of main.matchAll(/<(\/?)([a-z0-9]+)([^>]*)>|[^<]+/g)) {
    const hidden = skip.length > 0;
    if (!name) {
      if (!hidden) cur += raw.replace(/&(amp|lt|gt|quot|#39|nbsp);/g, (_, k) => ENT[k]);
      continue;
    }
    const attr = (k) => (attrs.match(new RegExp(`\\b${k}="([^"]*)"`)) || [])[1] || "";
    const isVoid = name === "img" || name === "br" || name === "hr";
    if (hidden || (attr("lang") && attr("lang") !== tag)) {
      if (!isVoid) end ? skip.pop() : skip.push(name);
      continue;
    }
    if (name === "a") {
      if (!end) [link, cur] = [new URL(attr("href"), `${SITE}/SurvivalManager/`).href, `${cur}[`];
      else cur += `](${abs(link)})`;
    } else if (name === "code") cur += "`";
    else if (name === "br") cur += " ";
    else if (name === "img") cur += `![${attr("alt")}](${new URL(attr("src"), `${SITE}/SurvivalManager/`).href}) `;
    else if (name === "td" || name === "th") {
      if (end) cells.push(cur.replace(/\s+/g, " ").trim().replace(/\|/g, "\\|"));
      cur = "";
    } else if (name === "tr") {
      if (!end) cells = [];
      else blocks.push(["row", `| ${cells.join(" | ")} |`]);
    } else if (name === "thead" && end) blocks.push(["row", `|${" --- |".repeat(cells.length)}`]);
    else if (name !== "span") {
      flush();
      if (name === "ul" || name === "ol") depth += end ? -1 : 1;
      else if (!end && name === "li") [prefix, kind] = [`${"  ".repeat(Math.max(0, depth - 1))}- `, "li"];
      else if (!end && /^h\d$/.test(name)) prefix = `${"#".repeat(+name[1])} `;
    }
  }
  flush();
  return blocks.map(([k, s], i) => (i && (k === "p" || blocks[i - 1][0] !== k) ? `\n${s}` : s)).join("\n") + "\n";
}

/** 생존 매니저 페이지 3종을 언어별 .md로 쓰고 주소를 돌려준다. */
function writeAppPages() {
  return ["introduction", "devlog", "privacy"].flatMap((name) => {
    const html = read(`SurvivalManager/${name}.html`);
    return LANGS.map((l) => {
      const file = `ai/survival-manager/${name}.${l}.md`;
      write(file, `${pageMd(html, PAGE_LANG[l])}\nWeb page (five languages): ${SITE}/SurvivalManager/${name}.html\n`);
      return `${SITE}/${file}`;
    });
  });
}

/** 색인 목록을 쓴다. updated는 색인이나 목록의 내용이 바뀐 날에만 오늘로 바꾼다. */
function writeIndexList(indexes) {
  const file = "ai/index.json";
  const make = (updated) => JSON.stringify({
    site: SITE, guide: `${SITE}/llms.txt`, updated,
    usage: "Pick an index by kind and lang, find an item by title, summary, headings or tags, then open its text URLs for the full content.",
    excluded: { path: `${SITE}/SurvivalManager/knowledge/`, reason: KNOWLEDGE_NOTE.en },
    languages: { kr: "Korean (original)", en: "English", jp: "Japanese", cn: "Chinese", ru: "Russian" }, indexes
  }, null, 1) + "\n";
  const old = fs.existsSync(path.join(ROOT, file)) ? read(file) : "";
  const same = old && make(JSON.parse(old).updated) === old;
  if (!same || [...changed].some((f) => /^ai\/(index|disaster)\//.test(f))) write(file, make(TODAY));
}

/** 재난 문서 주소를 sitemap.xml의 disaster 구간에 넣고, 바뀐 색인 파일의 날짜를 고친다. */
function updateSitemap(byLang, pages) {
  const [a, b] = ["<!-- disaster:start -->", "<!-- disaster:end -->"];
  const xml = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8")
    .replace(/<loc>([^<]+)<\/loc><lastmod>[\d-]+/g, (m, u) => (changed.has(u.slice(SITE.length + 1)) ? `<loc>${u}</loc><lastmod>${TODAY}` : m));
  const rows = byLang.flat().flatMap((x) => x.text.map((u) => `  <url><loc>${u}</loc><lastmod>${x.date}</lastmod><priority>0.5</priority></url>`));
  pages.forEach((u) => {
    const old = xml.match(new RegExp(`<loc>${u}</loc><lastmod>([\\d-]+)`));
    rows.push(`  <url><loc>${u}</loc><lastmod>${old ? old[1] : TODAY}</lastmod><priority>0.5</priority></url>`);
  });
  const block = [a, ...rows, `  ${b}`].join("\n");
  const i = xml.indexOf(a);
  const j = xml.indexOf(b);
  write("sitemap.xml", i >= 0 && j > i ? xml.slice(0, i) + block + xml.slice(j + b.length) : xml.replace("</urlset>", `  ${block}\n</urlset>`));
}

function buildIndex() {
  const src = { cartoon: cartoonItems(), music: musicItems(), program: programItems(), service: serviceItems(), disaster: disasterItems() };
  const indexes = [];
  const disasters = [];
  LANGS.forEach((l) => Object.keys(KINDS).forEach((k) => {
    const items = src[k] ? src[k].map((f) => f(l)) : [];
    const count = src[k] ? items.length : writeTitles(l);
    if (src[k]) writeIndex(k, l, items);
    if (k === "disaster") {
      writeDisasterList(l, items);
      disasters.push(items);
    }
    indexes.push({ kind: k, lang: l, count, description: KINDS[k], url: `${SITE}/ai/index/${l}/${k}.json`, ...(k === "cartoon" ? { parts: writeCartoonParts(l, items) } : {}) });
  }));
  writeIndexList(indexes);
  updateSitemap(disasters, writeAppPages());
  return indexes.length;
}

const CRC = Uint32Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
function crc32(b) {
  let c = 0xffffffff;
  for (let i = 0; i < b.length; i++) c = CRC[(c ^ b[i]) & 255] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

/** 실행 환경이 달라도 같은 바이트가 나오도록 무압축·고정 시각으로 ZIP을 만든다. */
function zip(files) {
  const body = [];
  const dir = [];
  let at = 0;
  files.forEach(({ name, data }) => {
    const n = Buffer.from(name);
    const h = Buffer.alloc(26);
    h.writeUInt16LE(20, 0);
    h.writeUInt16LE(0x0800, 2);
    h.writeUInt16LE(0x0021, 8);
    h.writeUInt32LE(crc32(data), 10);
    h.writeUInt32LE(data.length, 14);
    h.writeUInt32LE(data.length, 18);
    h.writeUInt16LE(n.length, 22);
    const c = Buffer.alloc(14);
    c.writeUInt32LE(at, 10);
    body.push(Buffer.from("PK\x03\x04"), h, n, data);
    dir.push(Buffer.from("PK\x01\x02\x14\x00", "latin1"), h, c, n);
    at += 30 + n.length + data.length;
  });
  const cd = Buffer.concat(dir);
  const end = Buffer.alloc(22);
  end.write("PK\x05\x06", 0, "latin1");
  end.writeUInt16LE(files.length, 8);
  end.writeUInt16LE(files.length, 10);
  end.writeUInt32LE(cd.length, 12);
  end.writeUInt32LE(at, 16);
  return Buffer.concat([...body, cd, end]);
}

function walk(dir, base = "") {
  return fs.readdirSync(dir, { withFileTypes: true }).filter((e) => e.name !== "__pycache__")
    .sort((a, b) => (a.name < b.name ? -1 : 1))
    .flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name), `${base}${e.name}/`)
      : [{ name: base + e.name, data: Buffer.from(fs.readFileSync(path.join(dir, e.name), "utf8").replace(/\r\n/g, "\n")) }]));
}

function buildPlugin() {
  const meta = JSON.parse(fs.readFileSync(path.join(PLUGIN, "plugin.json"), "utf8"));
  // .gitignore의 *.claude* 규칙에 걸리지 않게 원본은 plugin.json으로 두고, ZIP에서만 규격 경로로 넣는다.
  const files = walk(PLUGIN).filter((f) => !f.name.startsWith(".claude-plugin/"));
  files.forEach((f) => { if (f.name === "plugin.json") f.name = ".claude-plugin/plugin.json"; });
  const data = zip(files.sort((a, b) => (a.name < b.name ? -1 : 1)));
  const file = `ai/plugin/${meta.name}-${meta.version}.zip`;
  const old = path.join(ROOT, file);
  if (fs.existsSync(old) && !fs.readFileSync(old).equals(data)) {
    throw new Error("플러그인 내용이 바뀌었습니다. tools/ai-plugin/plugin.json의 version을 올려 주세요.");
  }
  write(file, data);
  write("ai/marketplace.json", JSON.stringify({
    name: "goldbigdragon", owner: { name: "GoldBigDragon", url: SITE }, description: "Site search and local file tools from goldbigdragon.github.io",
    plugins: [{
      name: meta.name, displayName: meta.displayName, description: meta.description, homepage: meta.homepage,
      source: { source: "archive", url: `${SITE}/${file}`, sha256: crypto.createHash("sha256").update(data).digest("hex") }
    }]
  }, null, 2) + "\n");
  const page = path.join(ROOT, "service.html");
  fs.writeFileSync(page, fs.readFileSync(page, "utf8").replace(/(id="aiZip" href=")[^"]*/, `$1/${file}`));
  return file;
}

/** 플러그인 스킬을 Agent Skills 규격 폴더(스크립트 포함)와 ZIP으로 만든다. */
function buildSkills() {
  const files = fs.readdirSync(path.join(PLUGIN, "skills")).sort().flatMap((dir) => {
    const src = read(`tools/ai-plugin/skills/${dir}/SKILL.md`);
    const name = `goldbigdragon-${dir}`;
    const scripts = [...new Set([...src.matchAll(/\$\{CLAUDE_PLUGIN_ROOT\}\/(scripts\/\w+\.py)/g)].map((m) => m[1]))];
    const md = src.replace(/^name: .*$/m, `name: ${name}`).replace(/"\$\{CLAUDE_PLUGIN_ROOT\}\/(scripts\/\w+\.py)"/g, "$1")
      .replace("\n```bash", "\nPaths are relative to this skill's folder.\n\n```bash");
    return [{ name: `${name}/SKILL.md`, data: Buffer.from(md) }, ...scripts.map((f) => ({ name: `${name}/${f}`, data: Buffer.from(read(`tools/ai-plugin/${f}`)) }))];
  });
  files.forEach((f) => write(`ai/skills/${f.name}`, f.data));
  write("ai/skills/goldbigdragon-skills.zip", zip(files));
  return files.length;
}

console.log(`ai index: ${buildIndex()} files, plugin: ${buildPlugin()}, skills: ${buildSkills()} files`);
