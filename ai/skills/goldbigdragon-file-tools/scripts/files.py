"""파일을 외부로 보내지 않고 해시, EXIF, 이미지, PDF 작업을 처리한다."""
import argparse
import hashlib
import importlib
import io
import struct
import sys
import zlib
from pathlib import Path

ICO_SIZES = [16, 24, 32, 48, 64, 128, 256]
PNG_DROP = {b"tEXt", b"zTXt", b"iTXt", b"eXIf", b"tIME"}
FORCE = False


def need(module, package):
    try:
        return importlib.import_module(module)
    except ImportError:
        sys.exit(f"{package} 패키지가 필요합니다: {sys.executable} -m pip install {package}")


def save(path, data):
    path = Path(path)
    if path.exists() and not FORCE:
        sys.exit(f"이미 있는 파일입니다(덮어쓰려면 --force): {path}")
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_bytes(data)
    print(f"{path} ({len(data):,} bytes)")


def target(src, out, suffix):
    src = Path(src)
    return (Path(out) if out else src.parent) / (src.stem + suffix)


def cmd_hash(a):
    want = "".join((a.expect or "").split()).lower()
    matched = False
    for name in a.files:
        algos = {k: hashlib.new(k) for k in ("md5", "sha1", "sha256")}
        crc = 0
        with open(name, "rb") as f:
            while chunk := f.read(1 << 20):
                crc = zlib.crc32(chunk, crc)
                for h in algos.values():
                    h.update(chunk)
        rows = {k: h.hexdigest() for k, h in algos.items()}
        rows["crc32"] = f"{crc:08x}"
        print(name)
        for k, v in rows.items():
            hit = v == want
            matched |= hit
            print(f"  {k}: {v}" + ("  MATCH" if hit else ""))
    if want and not matched:
        print("NO MATCH")
        sys.exit(1)


def open_image(name):
    image = need("PIL.Image", "pillow")
    try:
        return image.open(name)
    except image.UnidentifiedImageError:
        sys.exit(f"지원하지 않는 이미지입니다: {name}")


def cmd_exif(a):
    tags = need("PIL.ExifTags", "pillow")
    for name in a.files:
        with open_image(name) as im:
            exif = im.getexif()
            print(f"{name}: {im.format} {im.width}x{im.height}")
            rows = {**exif, **exif.get_ifd(0x8769)}
            for tag, v in rows.items():
                if tag not in (0x8769, 0x8825, 0x927C):
                    text = v.decode("latin-1", "replace") if isinstance(v, bytes) else str(v)
                    print(f"  {tags.TAGS.get(tag, hex(tag))}: {text.strip(chr(0))[:200]}")
            gps = exif.get_ifd(0x8825)
            if gps.get(2) and gps.get(4):
                pos = [sum(float(x) / 60 ** i for i, x in enumerate(gps[k])) * (-1 if gps.get(r) in ("S", "W") else 1) for k, r in ((2, 1), (4, 3))]
                print(f"  GPS: {pos[0]:.6f}, {pos[1]:.6f}")
            extra = [k for k in ("xmp", "photoshop", "comment", "XML:com.adobe.xmp") if im.info.get(k)]
            if extra:
                print("  other metadata: " + ", ".join(extra))
            if not (rows or gps or extra):
                print("  no metadata")


def strip_jpeg(b):
    """EXIF·XMP·IPTC·주석·MPF를 빼고, 끝 표식 뒤에 붙은 데이터(보조 사진·동영상)도 버린다."""
    out = [b[:2]]
    p = 2
    while p + 4 <= len(b):
        if b[p] != 0xFF:
            raise ValueError("JPEG 구조가 손상되었습니다")
        m = b[p + 1]
        if m == 0xFF:
            p += 1
            continue
        if m == 0xD9:
            break
        end = p + 2 + struct.unpack_from(">H", b, p + 2)[0]
        seg = b[p:end]
        if not (m in (0xE1, 0xED, 0xFE) or (m == 0xE2 and seg[4:8] == b"MPF\0")):
            out.append(seg)
        p = end
        if m == 0xDA:
            q = p
            while True:
                q = b.find(b"\xff", q)
                if q < 0 or q + 1 >= len(b):
                    q = len(b)
                    break
                if b[q + 1] == 0 or 0xD0 <= b[q + 1] <= 0xD7:
                    q += 2
                elif b[q + 1] == 0xFF:
                    q += 1
                else:
                    break
            out.append(b[p:q])
            p = q
    return b"".join(out) + b"\xff\xd9"


def strip_png(b):
    out = [b[:8]]
    p = 8
    while p + 12 <= len(b):
        end = p + 12 + struct.unpack_from(">I", b, p)[0]
        kind = b[p + 4:p + 8]
        if kind not in PNG_DROP:
            out.append(b[p:end])
        p = end
        if kind == b"IEND":
            break
    return b"".join(out)


def strip_webp(b):
    out = []
    p = 12
    while p + 8 <= len(b):
        size = struct.unpack_from("<I", b, p + 4)[0]
        end = min(len(b), p + 8 + size + size % 2)
        kind = b[p:p + 4]
        if kind not in (b"EXIF", b"XMP "):
            chunk = bytearray(b[p:end])
            if kind == b"VP8X":
                chunk[8] &= 0xF3
            out.append(bytes(chunk))
        p = end
    body = b"WEBP" + b"".join(out)
    return b"RIFF" + struct.pack("<I", len(body)) + body


def cmd_strip(a):
    ops = need("PIL.ImageOps", "pillow")
    strippers = {"JPEG": strip_jpeg, "MPO": strip_jpeg, "PNG": strip_png, "WEBP": strip_webp}
    for name in a.files:
        with open_image(name) as im:
            if im.format not in strippers:
                sys.exit(f"JPEG, PNG, WebP만 지원합니다: {name}")
            if im.getexif().get(0x0112, 1) == 1:
                data = strippers[im.format](Path(name).read_bytes())
            else:
                fmt = "JPEG" if im.format == "MPO" else im.format
                buf = io.BytesIO()
                fixed = ops.exif_transpose(im)
                fixed.info = {k: v for k, v in fixed.info.items() if k in ("transparency", "icc_profile")}
                fixed.getexif().clear()
                fixed.save(buf, fmt, quality=95, icc_profile=im.info.get("icc_profile"))
                data = buf.getvalue()
        save(target(name, a.out, "_clean" + Path(name).suffix), data)


def cmd_image(a):
    image = need("PIL.Image", "pillow")
    ops = need("PIL.ImageOps", "pillow")
    for name in a.files:
        with open_image(name) as src:
            im = ops.exif_transpose(src)
            if im.mode not in ("RGB", "RGBA", "L", "LA"):
                im = im.convert("RGBA" if "transparency" in im.info or im.mode == "PA" else "RGB")
        w, h = im.size
        ratio = a.percent / 100 if a.percent else min((a.width or 1e9) / w, (a.height or 1e9) / h) if a.width or a.height else 1
        if ratio <= 0:
            sys.exit("크기는 0보다 커야 합니다.")
        if ratio != 1:
            im = im.resize((max(1, round(w * ratio)), max(1, round(h * ratio))), image.LANCZOS)
        buf = io.BytesIO()
        if a.format == "ico":
            side = max(im.size)
            square = image.new("RGBA", (side, side), (0, 0, 0, 0))
            square.paste(im, ((side - im.width) // 2, (side - im.height) // 2))
            square.resize((256, 256), image.LANCZOS).save(buf, "ICO", sizes=[(s, s) for s in ICO_SIZES])
        elif a.format == "jpeg":
            if im.mode in ("RGBA", "LA"):
                rgba = im.convert("RGBA")
                im = image.new("RGB", im.size, "white")
                im.paste(rgba, mask=rgba.getchannel("A"))
            im.convert("RGB").save(buf, "JPEG", quality=a.quality, optimize=True)
        else:
            im.save(buf, a.format.upper(), **({"quality": a.quality} if a.format == "webp" else {"optimize": True}))
        save(target(name, a.out, "." + ("jpg" if a.format == "jpeg" else a.format)), buf.getvalue())


def pages(spec, total):
    if not spec:
        return list(range(total))
    out = []
    try:
        for part in spec.split(","):
            lo, _, hi = part.strip().partition("-")
            lo, hi = int(lo), int(hi or lo)
            if not (1 <= lo <= total and 1 <= hi <= total):
                raise ValueError
            step = 1 if hi >= lo else -1
            out.extend(range(lo - 1, hi - 1 + step, step))
    except ValueError:
        sys.exit(f"쪽 지정이 잘못되었습니다(전체 {total}쪽): {spec}")
    return out


def open_pdf(pypdf, src):
    reader = pypdf.PdfReader(src)
    if reader.is_encrypted and not reader.decrypt(""):
        sys.exit("암호가 걸린 PDF입니다.")
    return reader


def write_pdf(writer, out):
    buf = io.BytesIO()
    writer.write(buf)
    save(out, buf.getvalue())


def cmd_pdf_merge(a):
    pypdf = need("pypdf", "pypdf")
    writer = pypdf.PdfWriter()
    for name in a.files:
        src = name
        if Path(name).suffix.lower() != ".pdf":
            ops = need("PIL.ImageOps", "pillow")
            image = need("PIL.Image", "pillow")
            with open_image(name) as raw:
                rgba = ops.exif_transpose(raw).convert("RGBA")
            page = image.new("RGB", rgba.size, "white")
            page.paste(rgba, mask=rgba.getchannel("A"))
            src = io.BytesIO()
            page.save(src, "PDF", resolution=96, quality=92)
        for page in open_pdf(pypdf, src).pages:
            writer.add_page(page)
    write_pdf(writer, a.out)


def cmd_pdf_pages(a):
    pypdf = need("pypdf", "pypdf")
    reader = open_pdf(pypdf, a.file)
    writer = pypdf.PdfWriter()
    for i in pages(a.pages, len(reader.pages)):
        page = writer.add_page(reader.pages[i])
        if a.rotate:
            page.rotate(a.rotate)
    write_pdf(writer, a.out)


def cmd_pdf_png(a):
    pdfium = need("pypdfium2", "pypdfium2")
    need("PIL.Image", "pillow")
    doc = pdfium.PdfDocument(a.file)
    for i in pages(a.pages, len(doc)):
        buf = io.BytesIO()
        doc[i].render(scale=a.dpi / 72).to_pil().save(buf, "PNG")
        save(target(a.file, a.out, f"_p{i + 1:03d}.png"), buf.getvalue())


def main():
    global FORCE
    sys.stdout.reconfigure(encoding="utf-8")
    sys.stderr.reconfigure(encoding="utf-8")
    ap = argparse.ArgumentParser()
    sub = ap.add_subparsers(dest="cmd", required=True)

    def add(name, fn, many=True, out=None):
        p = sub.add_parser(name)
        p.add_argument("files" if many else "file", nargs="+" if many else None)
        if out is not None:
            p.add_argument("-o", "--out", required=out)
            p.add_argument("--force", action="store_true")
        p.set_defaults(fn=fn)
        return p

    add("hash", cmd_hash).add_argument("--expect")
    add("exif", cmd_exif)
    add("strip", cmd_strip, out=False)
    p = add("image", cmd_image, out=False)
    p.add_argument("--format", choices=("png", "jpeg", "webp", "ico"), required=True)
    p.add_argument("--percent", type=float)
    p.add_argument("--width", type=int)
    p.add_argument("--height", type=int)
    p.add_argument("--quality", type=int, default=85)
    add("pdf-merge", cmd_pdf_merge, out=True)
    p = add("pdf-pages", cmd_pdf_pages, many=False, out=True)
    p.add_argument("--pages")
    p.add_argument("--rotate", type=int, choices=(90, 180, 270))
    p = add("pdf-png", cmd_pdf_png, many=False, out=False)
    p.add_argument("--pages")
    p.add_argument("--dpi", type=int, default=150)
    args = ap.parse_args()
    FORCE = getattr(args, "force", False)
    try:
        args.fn(args)
    except (OSError, ValueError) as e:
        sys.exit(f"처리하지 못했습니다: {e}")


if __name__ == "__main__":
    main()
