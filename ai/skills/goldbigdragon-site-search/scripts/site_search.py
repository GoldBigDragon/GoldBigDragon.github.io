"""goldbigdragon.github.io의 정적 색인을 검색하고 문서를 읽는다."""
import argparse
import json
import re
import sys
import urllib.request
from concurrent.futures import ThreadPoolExecutor

SITE = "https://goldbigdragon.github.io"
KINDS = ("disaster", "cartoon", "music", "program", "service")
LANGS = ("kr", "en", "jp", "cn", "ru")
WEIGHTS = (("title", 8), ("tags", 4), ("group", 3), ("headings", 3), ("summary", 1))


def fetch(url):
    if not url.startswith(SITE + "/"):
        sys.exit("허용되지 않은 주소입니다: " + url)
    req = urllib.request.Request(url, headers={"User-Agent": "goldbigdragon-tools"})
    with urllib.request.urlopen(req, timeout=20) as res:
        return res.read().decode("utf-8-sig")


def load(kind, lang):
    return json.loads(fetch(f"{SITE}/ai/index/{lang}/{kind}.json"))["items"]


def score(item, words):
    """모든 검색어가 들어 있을 때만 필드별 가중치 합을 돌려준다."""
    fields = [(" ".join(v) if isinstance(v, list) else v or "").lower() for v in (item.get(k) for k, _ in WEIGHTS)]
    total = 0
    for word in words:
        hit = sum(w for text, (_, w) in zip(fields, WEIGHTS) if word in text)
        if not hit:
            return 0
        total += hit + (8 if fields[0] == word else 0)
    return total


def search(args):
    words = args.query.lower().split()
    if not words:
        sys.exit("검색어를 입력하세요.")
    kinds = [args.kind] if args.kind else KINDS
    with ThreadPoolExecutor(len(kinds)) as pool:
        items = [x for rows in pool.map(lambda k: load(k, args.lang), kinds) for x in rows]
    ranked = sorted(((score(x, words), x) for x in items), key=lambda p: -p[0])
    hits = [x for s, x in ranked if s]
    print(f"{len(hits)} results, showing {min(len(hits), args.limit)}")
    for x in hits[: args.limit]:
        print(f"\n[{x['id']}] {x['title']}" + (f" ({x['group']})" if x.get("group") else ""))
        print(f"  date: {x.get('date') or '-'}  url: {x['url']}")
        if x.get("summary"):
            print("  " + x["summary"][:300])
        if x.get("headings"):
            print("  headings: " + "; ".join(x["headings"])[:400])
        if x.get("pluginCommand"):
            print("  plugin command: files.py " + x["pluginCommand"])


def section(text, title):
    """여러 항목이 한 문서에 있을 때 제목이 맞는 구간만 고른다."""
    for part in re.split(r"(?m)^(?=#{2,3} )", text):
        if title and title in part.split("\n", 1)[0]:
            return part
    return text


def steps(text):
    """재난 문서 앞의 그림 설명 JSON을 읽기 쉬운 목록으로 바꾼다."""
    m = re.match(r"\s*---\s*\n(\s*\[.*?\])\s*\n---\s*\n", text, re.S)
    if not m:
        return text
    rows = json.loads(m.group(1))
    return "\n".join(f"- {r['title']}: {r['description']}" for r in rows) + "\n\n" + text[m.end():]


def read(args):
    kind = args.id.split("/")[0]
    if kind not in KINDS:
        sys.exit("id는 검색 결과의 대괄호 안 값을 그대로 쓰세요.")
    item = next((x for x in load(kind, args.lang) if x["id"].lower() == args.id.lower()), None)
    if not item:
        sys.exit("문서를 찾지 못했습니다: " + args.id)
    print(f"# {item['title']}\ndate: {item.get('date') or '-'}\nurl: {item['url']}")
    for url in item["text"]:
        text = fetch(url)
        if kind in ("music", "program", "service"):
            text = section(text, item["title"])
        print(f"\n<!-- {url} -->\n{steps(text)}")


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    sys.stderr.reconfigure(encoding="utf-8")
    ap = argparse.ArgumentParser()
    sub = ap.add_subparsers(dest="cmd", required=True)
    s = sub.add_parser("search")
    s.add_argument("query")
    s.add_argument("--kind", choices=KINDS)
    s.add_argument("--limit", type=int, default=8)
    r = sub.add_parser("read")
    r.add_argument("id")
    for p in (s, r):
        p.add_argument("--lang", choices=LANGS, default="kr")
    args = ap.parse_args()
    try:
        (search if args.cmd == "search" else read)(args)
    except OSError as e:
        sys.exit(f"사이트에 연결하지 못했습니다: {e}")


if __name__ == "__main__":
    main()
