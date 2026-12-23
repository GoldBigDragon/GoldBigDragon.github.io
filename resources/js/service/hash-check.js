(function () {
  "use strict";

  var ALGOS = [["MD5", "md5"], ["SHA-1", "sha1"], ["SHA-256", "sha256"], ["CRC32", "crc32"]];
  var LEN_ALGO = { 8: "crc32", 32: "md5", 40: "sha1", 64: "sha256" };
  var rows = [];
  var queue = [];
  var worker = null;
  var current = null;
  var seq = 0;
  var expected = "";

  function L(key) {
    var bag = (window.LANGUAGE_OBJECT || {}).HASH_CHECK_LANG;
    var lang = GBD.getLang();
    return (bag && bag[key] && (bag[key][lang] || bag[key].en)) || key;
  }

  function toast(msg) {
    if (typeof showToast === "function") showToast(msg);
  }

  function human(n) {
    if (n < 1024) return n + " B";
    var u = ["KB", "MB", "GB", "TB"];
    var i = -1;
    do { n /= 1024; i++; } while (n >= 1024 && i < u.length - 1);
    return n.toFixed(2) + " " + u[i];
  }

  /** 기대 해시 입력값을 정규화. "해시  파일명"과 "SHA256 (파일명) = 해시" 형식도 받는다. */
  function normalizeHash(v) {
    var s = String(v || "").trim().toLowerCase();
    var plain = s.replace(/^(md5|sha-?1|sha-?256|crc-?32)\s*[:=]?\s*/, "").replace(/[\s:-]/g, "");
    if (LEN_ALGO[plain.length] && /^[0-9a-f]+$/.test(plain)) return plain;
    var line = /^\\?([0-9a-f]+)\s+\*?\S/.exec(s) || /\)\s*=\s*([0-9a-f]+)$/.exec(s);
    return line && LEN_ALGO[line[1].length] ? line[1] : plain;
  }

  function getWorker() {
    if (worker) return worker;
    worker = new Worker("/resources/js/service/hash-worker.js?v=2");
    worker.onmessage = onWorker;
    worker.onerror = function (e) {
      if (current) {
        current.error = (e && e.message) || "error";
        finishCurrent();
      }
    };
    return worker;
  }

  function onWorker(e) {
    var m = e.data;
    if (!current || m.id !== current.id) return;
    if (m.error) {
      current.error = m.error;
    } else if (m.done) {
      current.md5 = m.md5;
      current.sha1 = m.sha1;
      current.sha256 = m.sha256;
      current.crc32 = m.crc32;
      current.progress = 1;
    } else {
      current.progress = m.progress;
      paintProgress(current);
      return;
    }
    finishCurrent();
  }

  function finishCurrent() {
    var row = current;
    current = null;
    if (row.error) toast(row.name + ": " + row.error);
    row.pending = false;
    row.file = null;
    render();
    next();
  }

  function next() {
    if (current || !queue.length) {
      document.getElementById("loading").hidden = !current;
      return;
    }
    current = queue.shift();
    document.getElementById("loading").hidden = false;
    getWorker().postMessage({ id: current.id, file: current.file });
  }

  function paintProgress(row) {
    var bar = document.querySelector('[data-row="' + row.id + '"] progress');
    if (bar) bar.value = row.progress;
  }

  function matchOf(row) {
    if (!expected || row.pending) return "";
    var algo = LEN_ALGO[expected.length];
    if (algo) return row[algo] === expected ? algo : "";
    return "";
  }

  function render() {
    var list = document.getElementById("downloadLinks");
    var frag = document.createDocumentFragment();
    var matched = 0;
    rows.forEach(function (row) {
      var card = document.createElement("article");
      card.className = "hash-card";
      card.dataset.row = String(row.id);
      var hit = matchOf(row);
      if (hit) {
        matched++;
        card.classList.add("is-match");
      } else if (expected && !row.pending) {
        card.classList.add("is-miss");
      }
      var h = document.createElement("h3");
      h.textContent = row.name;
      var size = document.createElement("div");
      size.className = "note";
      size.textContent = human(row.size);
      card.append(h, size);
      if (row.pending) {
        var bar = document.createElement("progress");
        bar.max = 1;
        bar.value = row.progress || 0;
        card.appendChild(bar);
        frag.appendChild(card);
        return;
      }
      if (row.error) {
        frag.appendChild(card);
        return;
      }
      ALGOS.forEach(function (pair) {
        var value = row[pair[1]];
        var line = document.createElement("div");
        line.className = "hash-row" + (hit === pair[1] ? " is-hit" : "");
        var k = document.createElement("div");
        k.className = "k";
        k.textContent = pair[0];
        var code = document.createElement("code");
        code.textContent = value;
        var copy = document.createElement("button");
        copy.type = "button";
        copy.className = "btn";
        copy.dataset.copy = value;
        copy.textContent = L("copy");
        line.append(k, code, copy);
        card.appendChild(line);
      });
      frag.appendChild(card);
    });
    list.replaceChildren(frag);
    var done = rows.some(function (r) { return !r.pending && !r.error; });
    document.getElementById("csvBtn").disabled = !done;
    document.getElementById("jsonBtn").disabled = !done;
    paintVerdict(matched);
  }

  function paintVerdict(matched) {
    var out = document.getElementById("verifyResult");
    out.className = "hash-verdict";
    if (!expected) {
      out.textContent = "";
      return;
    }
    var algo = LEN_ALGO[expected.length];
    if (!algo || !/^[0-9a-f]+$/.test(expected)) {
      out.textContent = L("verify_invalid");
      out.classList.add("is-miss");
      return;
    }
    var ready = rows.some(function (r) { return !r.pending; });
    if (!ready) {
      out.textContent = L("verify_wait");
      return;
    }
    out.textContent = (matched ? L("verify_ok") : L("verify_fail")).replace("{algo}", algo.toUpperCase().replace("SHA", "SHA-"));
    out.classList.add(matched ? "is-match" : "is-miss");
  }

  function handleFiles(fileList) {
    var files = Array.from(fileList || []);
    if (!files.length) return;
    files.forEach(function (file) {
      var row = { id: ++seq, name: file.name, size: file.size, file: file, pending: true, progress: 0 };
      rows.push(row);
      queue.push(row);
    });
    render();
    next();
  }

  function clearAll() {
    if (worker) {
      worker.terminate();
      worker = null;
    }
    queue = [];
    current = null;
    rows = [];
    document.getElementById("loading").hidden = true;
    render();
  }

  function download(name, text, type) {
    var a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([text], { type: type }));
    a.download = name;
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
  }

  function doneRows() {
    return rows.filter(function (r) { return !r.pending && !r.error; });
  }

  function downloadJSON() {
    var obj = doneRows().map(function (r) {
      return { name: r.name, size: r.size, MD5: r.md5, "SHA-1": r.sha1, "SHA-256": r.sha256, CRC32: r.crc32 };
    });
    download("hashes.json", JSON.stringify(obj, null, 2), "application/json");
  }

  function downloadCSV() {
    var csv = "\ufeffName,Size,MD5,SHA-1,SHA-256,CRC32\n";
    doneRows().forEach(function (r) {
      csv += '"' + r.name.replace(/"/g, '""') + '",' + r.size + "," + r.md5 + "," + r.sha1 + "," + r.sha256 + "," + r.crc32 + "\n";
    });
    download("hashes.csv", csv, "text/csv;charset=utf-8;");
  }

  document.addEventListener("DOMContentLoaded", function () {
    var drop = document.getElementById("dropZone");
    var input = document.getElementById("fileInput");
    var verify = document.getElementById("verifyInput");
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
    var renderSoon = GBD.perFrame(render);
    verify.addEventListener("input", function () {
      expected = normalizeHash(verify.value);
      renderSoon();
    });
    document.getElementById("downloadLinks").addEventListener("click", function (e) {
      var btn = e.target.closest("[data-copy]");
      if (!btn) return;
      navigator.clipboard.writeText(btn.dataset.copy).then(function () {
        toast(L("copied"));
      }).catch(function (err) { toast(String(err)); });
    });
    document.getElementById("clearHistoryButton").addEventListener("click", clearAll);
    document.getElementById("csvBtn").addEventListener("click", downloadCSV);
    document.getElementById("jsonBtn").addEventListener("click", downloadJSON);
    document.addEventListener("gbd:lang", render);
    render();
  });
})();
