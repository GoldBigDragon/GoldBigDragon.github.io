#!/usr/bin/env node
/**
 * AI용 정적 검색 색인(ai/index)과 재난 안내 목록(ai/disaster), 플러그인 ZIP·카탈로그(ai/plugin, ai/marketplace.json)를 생성한다.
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
const KINDS = {
  cartoon: "Comic episodes with scene summaries",
  music: "Music tracks with tags",
  program: "Programs by the author",
  service: "Browser tools on this site",
  disaster: "Disaster action guides with cited sources (Survival Manager)"
};

const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8").replace(/^\uFEFF/, "").replace(/\r\n/g, "\n");
const num = (n) => String(n).padStart(4, "0");
const abs = (u) => (!u ? undefined : /^https?:/.test(u) ? u : SITE + encodeURI(u));
const pick = (o, l) => (o == null ? "" : typeof o === "string" ? o : o[l] || o.en || "");
const plain = (s) => String(s || "").replace(/<[^>]+>/g, " ").replace(/&nbsp;|\p{Extended_Pictographic}|\uFE0F/gu, " ").replace(/\s+/g, " ").trim();

function write(f, data) {
  const p = path.join(ROOT, f);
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
      url: `${SITE}/cartoon.html?series=${encodeURIComponent(s.uid)}&ep=${i + 1}`,
      text: [`${SITE}/cartoon/${encodeURIComponent(s.uid)}/${num(i + 1)}.md`]
    }));
  }));
  return out;
}

function musicItems() {
  const out = [];
  load("music/music_list.js", "PLAY_LIST").forEach((p, i) => p.music.forEach((m, j) => out.push((l) => ({
    id: `music/${i + 1}/${j + 1}`, title: plain(pick(m.title, l)), group: plain(pick(p.title, l)), tags: m.tag,
    date: m["composed-at"], url: `${SITE}/music.html`, text: [`${SITE}/music.md`], audio: abs(m.mp3 || m.wav)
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

/** 항목마다 한 줄로 적어 변경분 비교와 부분 읽기를 쉽게 한다. */
function writeIndex(kind, lang, items) {
  const head = JSON.stringify({ kind, lang, description: KINDS[kind], count: items.length }).slice(0, -1);
  write(`ai/index/${lang}/${kind}.json`, `${head},"items":[\n${items.map((x) => JSON.stringify(x)).join(",\n")}\n]}\n`);
}

function writeDisasterList(lang, items) {
  const groups = new Map();
  items.forEach((x) => groups.set(x.group, [...(groups.get(x.group) || []), x]));
  const out = [`# Survival Manager disaster guides (${lang})`, "",
    `${items.length} topics. Each document cites its sources at the end of its last part. Written mainly for South Korea: emergency numbers and shelters differ elsewhere. In an emergency, follow official instructions first.`, ""];
  groups.forEach((rows, name) => {
    out.push(`## ${name}`, "");
    rows.forEach((x) => out.push(`- ${x.title} (updated ${x.date}): ${x.text.map((u, i) => `[${x.text.length > 1 ? `part ${i + 1}` : "document"}](${u})`).join(", ")}`));
    out.push("");
  });
  write(`ai/disaster/${lang}.md`, out.join("\n"));
}

function buildIndex() {
  const src = { cartoon: cartoonItems(), music: musicItems(), program: programItems(), service: serviceItems(), disaster: disasterItems() };
  const indexes = [];
  LANGS.forEach((l) => Object.keys(KINDS).forEach((k) => {
    const items = src[k].map((f) => f(l));
    writeIndex(k, l, items);
    if (k === "disaster") writeDisasterList(l, items);
    indexes.push({ kind: k, lang: l, count: items.length, description: KINDS[k], url: `${SITE}/ai/index/${l}/${k}.json` });
  }));
  write("ai/index.json", JSON.stringify({
    site: SITE, guide: `${SITE}/llms.txt`,
    usage: "Pick an index by kind and lang, find an item by title, summary, headings or tags, then open its text URLs for the full content.",
    languages: { kr: "Korean (original)", en: "English", jp: "Japanese", cn: "Chinese", ru: "Russian" }, indexes
  }, null, 1) + "\n");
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

console.log(`ai index: ${buildIndex()} files, plugin: ${buildPlugin()}`);
