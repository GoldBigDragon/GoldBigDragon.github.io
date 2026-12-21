(function () {
  "use strict";

  var PREF_KEY = "gbd_imgconv";
  var format = "png";
  var sizeMode = "relative";
  var results = [];
  var busy = false;
  var queue = [];
  var batchDone = 0;
  var batchTotal = 0;
  var seq = 0;

  function L(key) {
    var bag = (window.LANGUAGE_OBJECT || {}).IMAGE_CONVERTER_LANG;
    var lang = GBD.getLang();
    return (bag && bag[key] && (bag[key][lang] || bag[key].en)) || key;
  }

  function toast(msg) {
    if (typeof showToast === "function") showToast(msg);
  }

  function $(id) {
    return document.getElementById(id);
  }

  function human(n) {
    if (n < 1024) return n + " B";
    var u = ["KB", "MB", "GB"];
    var i = -1;
    do { n /= 1024; i++; } while (n >= 1024 && i < u.length - 1);
    return n.toFixed(n >= 10 ? 1 : 2) + " " + u[i];
  }

  function savePrefs() {
    try {
      localStorage.setItem(PREF_KEY, JSON.stringify({
        format: format,
        sizeMode: sizeMode,
        percent: $("percentageInput").value,
        width: $("widthInput").value,
        height: $("heightInput").value,
        keepRatio: $("keepRatio").checked,
        level: $("compressStrength").value,
        removeBg: $("removeBg").checked,
        icoMulti: $("icoMulti").checked
      }));
    } catch (_) {}
  }

  function loadPrefs() {
    var p;
    try { p = JSON.parse(localStorage.getItem(PREF_KEY) || "null"); } catch (_) { p = null; }
    if (!p) return;
    if (p.percent) $("percentageInput").value = p.percent;
    if (p.width) $("widthInput").value = p.width;
    if (p.height) $("heightInput").value = p.height;
    if (p.level != null) $("compressStrength").value = p.level;
    $("keepRatio").checked = p.keepRatio !== false;
    $("removeBg").checked = Boolean(p.removeBg);
    $("icoMulti").checked = p.icoMulti !== false;
    if (p.format) setFormat(p.format);
    if (p.sizeMode) setSizeMode(p.sizeMode);
  }

  function setFormat(next) {
    format = next;
    document.querySelectorAll("#formatSeg [data-format]").forEach(function (btn) {
      var on = btn.getAttribute("data-format") === next;
      btn.classList.toggle("is-on", on);
      btn.setAttribute("aria-pressed", String(on));
    });
    $("icoOptions").hidden = next !== "ico";
  }

  function setSizeMode(next) {
    sizeMode = next;
    $("relativeSizeButton").classList.toggle("is-on", next === "relative");
    $("absoluteSizeButton").classList.toggle("is-on", next === "absolute");
    $("relativeSizeInputs").hidden = next !== "relative";
    $("absoluteSizeInputs").hidden = next !== "absolute";
  }

  /** 결과 한 건의 카드. 언어가 바뀔 때만 다시 만들어 이미지 재디코딩을 피한다. */
  function card(row) {
    var lang = GBD.getLang();
    if (row.card && row.cardLang === lang) return row.card;
    var card = document.createElement("article");
    card.className = "result-card";
    var img = row.card ? row.card.firstChild : document.createElement("img");
    if (!row.card) {
      img.src = row.url;
      img.alt = "";
      img.decoding = "async";
    }
    var meta = document.createElement("div");
    meta.className = "meta";
    var name = document.createElement("strong");
    name.textContent = row.name;
    var info = document.createElement("span");
    var saved = row.original - row.result;
    var pct = row.original ? Math.round((saved / row.original) * 100) : 0;
    info.textContent = row.skipped
      ? human(row.original) + " · " + L("skipped")
      : human(row.original) + " → " + human(row.result) + (saved > 0 ? " (−" + pct + "%)" : "") +
        (row.width ? " · " + row.width + "×" + row.height : "");
    meta.append(name, info);
    var dl = document.createElement("div");
    dl.className = "dl";
    var a = document.createElement("a");
    a.className = "btn primary";
    a.href = row.url;
    a.download = row.name;
    a.textContent = L("download");
    var rm = document.createElement("button");
    rm.type = "button";
    rm.className = "btn";
    rm.dataset.remove = String(row.id);
    rm.setAttribute("aria-label", L("remove"));
    rm.textContent = "×";
    dl.append(a, rm);
    card.append(img, meta, dl);
    row.card = card;
    row.cardLang = lang;
    return card;
  }

  function render() {
    var before = 0, after = 0;
    var cards = new Array(results.length);
    for (var i = 0; i < results.length; i++) {
      before += results[i].original;
      after += results[i].result;
      cards[i] = card(results[i]);
    }
    syncChildren($("downloadLinks"), cards);
    $("downloadAllButton").disabled = !results.length || busy;
    var sum = $("convertSummary");
    if (busy) {
      sum.textContent = L("converting").replace("{n}", String(batchDone + 1)).replace("{total}", String(batchTotal));
    } else if (results.length) {
      var diff = before - after;
      sum.textContent = L("total").replace("{n}", String(results.length)) + " · " + human(before) + " → " + human(after) +
        (diff > 0 && before ? " (−" + Math.round((diff / before) * 100) + "%)" : "");
    } else {
      sum.textContent = "";
    }
  }

  /** 바뀐 자식만 옮기거나 지워 목록 전체 재배치를 피한다. */
  function syncChildren(box, nodes) {
    for (var i = 0; i < nodes.length; i++) {
      if (box.children[i] !== nodes[i]) box.insertBefore(nodes[i], box.children[i] || null);
    }
    while (box.children.length > nodes.length) box.lastElementChild.remove();
  }

  function currentOpts() {
    return {
      format: format,
      sizeMode: sizeMode,
      percent: $("percentageInput").value,
      width: $("widthInput").value,
      height: $("heightInput").value,
      keepRatio: $("keepRatio").checked,
      level: parseInt($("compressStrength").value, 10) || 0,
      removeBg: $("removeBg").checked,
      icoMulti: $("icoMulti").checked,
      skipIfLarger: true
    };
  }

  function isImage(f) {
    return /^image\//.test(f.type) || /\.(png|jpe?g|gif|webp|ico|bmp|avif)$/i.test(f.name);
  }

  async function handleFiles(fileList) {
    var files = Array.from(fileList || []).filter(isImage);
    if (!files.length) {
      toast(L("unsupported"));
      return;
    }
    var opts = currentOpts();
    savePrefs();
    files.forEach(function (f) { queue.push({ file: f, opts: opts }); });
    batchTotal += files.length;
    if (busy) {
      render();
      return;
    }
    busy = true;
    render();
    while (queue.length) {
      var job = queue.shift();
      try {
        var out = await GBDCompress.compressFile(job.file, job.opts);
        results.push({
          id: ++seq,
          name: out.name,
          url: URL.createObjectURL(out.blob),
          blob: out.blob,
          original: out.original,
          result: out.result,
          skipped: out.skipped,
          width: out.width,
          height: out.height
        });
      } catch (err) {
        toast(job.file.name + ": " + (err.message || err));
      }
      batchDone++;
      busy = queue.length > 0;
      render();
    }
    busy = false;
    batchDone = batchTotal = 0;
    render();
  }

  function removeById(id) {
    var index = results.findIndex(function (r) { return r.id === id; });
    var row = results[index];
    if (!row) return;
    URL.revokeObjectURL(row.url);
    results.splice(index, 1);
    render();
  }

  function clearHistory() {
    results.forEach(function (r) { URL.revokeObjectURL(r.url); });
    results = [];
    $("imageInput").value = "";
    render();
  }

  /** 같은 이름이 겹치면 번호를 붙여 ZIP 항목명 충돌을 방지 */
  function uniqueName(name, used) {
    if (!used[name]) {
      used[name] = 1;
      return name;
    }
    var dot = name.lastIndexOf(".");
    var base = dot > 0 ? name.slice(0, dot) : name;
    var ext = dot > 0 ? name.slice(dot) : "";
    var n = used[name]++;
    var next = base + " (" + n + ")" + ext;
    used[next] = 1;
    return next;
  }

  async function downloadAll() {
    if (!results.length) return;
    var files = [];
    var used = Object.create(null);
    for (var i = 0; i < results.length; i++) {
      files.push({
        name: uniqueName(results[i].name, used),
        data: new Uint8Array(await results[i].blob.arrayBuffer())
      });
    }
    var a = document.createElement("a");
    a.href = URL.createObjectURL(GBDCompress.zipStore(files));
    a.download = "converted.zip";
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
  }

  document.addEventListener("DOMContentLoaded", function () {
    var drop = $("dropZone");
    var input = $("imageInput");
    drop.addEventListener("dragover", function (e) {
      e.preventDefault();
      drop.classList.add("is-over");
    });
    drop.addEventListener("dragleave", function () { drop.classList.remove("is-over"); });
    drop.addEventListener("drop", function (e) {
      e.preventDefault();
      drop.classList.remove("is-over");
      handleFiles(e.dataTransfer.files);
    });
    input.addEventListener("change", function () {
      handleFiles(input.files);
      input.value = "";
    });
    document.addEventListener("paste", function (e) {
      var t = e.target;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA")) return;
      var files = e.clipboardData && e.clipboardData.files;
      if (files && files.length) {
        e.preventDefault();
        handleFiles(files);
      }
    });
    $("formatSeg").addEventListener("click", function (e) {
      var btn = e.target.closest("[data-format]");
      if (!btn) return;
      setFormat(btn.getAttribute("data-format"));
      savePrefs();
    });
    $("relativeSizeButton").addEventListener("click", function () { setSizeMode("relative"); savePrefs(); });
    $("absoluteSizeButton").addEventListener("click", function () { setSizeMode("absolute"); savePrefs(); });
    document.querySelector(".tool-panel").addEventListener("change", savePrefs);
    $("downloadLinks").addEventListener("click", function (e) {
      var btn = e.target.closest("[data-remove]");
      if (btn) removeById(parseInt(btn.dataset.remove, 10));
    });
    $("clearHistoryButton").addEventListener("click", clearHistory);
    $("downloadAllButton").addEventListener("click", downloadAll);
    document.addEventListener("gbd:lang", render);
    loadPrefs();
    render();
  });
})();
