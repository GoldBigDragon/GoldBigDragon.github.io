# GoldBigDragon Tools

A Claude Code plugin for https://goldbigdragon.github.io.

- **site-search**: finds and reads disaster action guides, comics, music, programs and browser tools in Korean, English, Japanese, Chinese and Russian. It downloads public files from goldbigdragon.github.io only.
- **file-tools**: hashes files, views and removes photo metadata, converts images, and edits PDFs. Files stay on your computer.

Setup: Python 3.8 or later. Image and PDF commands also need `pillow`, `pypdf` or `pypdfium2`; the script names the missing package.

Install in Claude Code:

    /plugin install goldbigdragon-tools --marketplace https://goldbigdragon.github.io/ai/marketplace.json
