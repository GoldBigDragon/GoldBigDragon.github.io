---
name: file-tools
description: Process local files without uploading them. Hash files, view or remove photo EXIF and GPS metadata, convert or resize images, make multi-size ICO icons, merge, reorder, rotate or split PDFs, and export PDF pages as PNG. 해시 계산, EXIF 제거, 이미지 변환, ICO 생성, PDF 병합과 편집.
---

# File tools

All commands run on this computer. No file is uploaded. Use `python`, `python3` or `py`, whichever exists.

```bash
python "${CLAUDE_PLUGIN_ROOT}/scripts/files.py" hash FILE... [--expect HASH]
python "${CLAUDE_PLUGIN_ROOT}/scripts/files.py" exif FILE...
python "${CLAUDE_PLUGIN_ROOT}/scripts/files.py" strip FILE... [-o DIR]
python "${CLAUDE_PLUGIN_ROOT}/scripts/files.py" image FILE... --format png|jpeg|webp|ico [--percent 50 | --width W --height H] [--quality 85] [-o DIR]
python "${CLAUDE_PLUGIN_ROOT}/scripts/files.py" pdf-merge -o OUT.pdf INPUT...
python "${CLAUDE_PLUGIN_ROOT}/scripts/files.py" pdf-pages IN.pdf -o OUT.pdf [--pages 3,1-2] [--rotate 90]
python "${CLAUDE_PLUGIN_ROOT}/scripts/files.py" pdf-png IN.pdf [-o DIR] [--pages 1-3] [--dpi 150]
```

- `strip` writes `NAME_clean.EXT`. JPEG, PNG and WebP are cleaned without recompression, unless the photo is stored rotated.
- `image` keeps the aspect ratio. `ico` makes 16 to 256 px icons in one file.
- `pdf-merge` accepts PDFs and images. `pdf-pages` keeps only the listed pages, in the listed order. Leave a page out to delete it.

## Rules

- Existing files are never replaced unless `--force` is given. Add it only when the user agrees to overwrite.
- `hash` needs only Python. The other commands need packages, and the script names the missing one. Ask the user before installing it.
- Without Python, point the user to the browser versions at https://goldbigdragon.github.io/service.html, which also process files on the user's device.
- After `strip`, run `exif` on the result and report what remains.
