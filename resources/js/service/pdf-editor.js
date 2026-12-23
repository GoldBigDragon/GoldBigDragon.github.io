(function () {
  "use strict";

  var THUMB_W = 220;
  var sources = Object.create(null);
  var pages = [];
  var seq = 0;
  var busy = false;
  var observer = null;
  var thumbChain = Promise.resolve();

  function L(key) {
    var bag = (window.LANGUAGE_OBJECT || {}).PDF_EDITOR_LANG;
    var lang = GBD.getLang();
    return (bag && bag[key] && (bag[key][lang] || bag[key].en)) || key;
  }

  function toast(msg) {
    if (typeof showToast === "function") showToast(msg);
  }

  function $(id) {
    return document.getElementById(id);
  }

  function refresh() {
    var empty = !pages.length;
    $("loading").hidden = !busy;
    $("exportPdf").disabled = busy || empty;
    $("exportPng").disabled = busy || empty;
    $("pageCount").textContent = empty ? "" : L("pages").replace("{n}", String(pages.length));
  }

  function setBusy(on) {
    busy = on;
    refresh();
  }

  /** 소스별 pdf.js 문서를 한 번만 열어 재사용 */
  function getDoc(src) {
    if (!src.doc) {
      src.doc = pdfjsLib.getDocument({ data: src.bytes.slice() }).promise;
    }
    return src.doc;
  }

  function isPdf(file) {
    return file.type === "application/pdf" || /\.pdf$/i.test(file.name);
  }

  function isImage(file) {
    return /^image\//.test(file.type) || /\.(png|jpe?g|webp|gif|bmp)$/i.test(file.name);
  }

  async function addPdf(file) {
    var src = {
      id: ++seq,
      name: file.name,
      kind: "pdf",
      bytes: new Uint8Array(await file.arrayBuffer()),
      doc: null
    };
    sources[src.id] = src;
    var doc = await getDoc(src);
    src.restricted = Boolean(await doc.getPermissions());
    if (src.restricted) toast(file.name + ": " + L("restricted"));
    for (var i = 1; i <= doc.numPages; i++) {
      var page = await doc.getPage(i);
      var vp = page.getViewport({ scale: 1 });
      addPage({ src: src, num: i, rot: 0, w: vp.width, h: vp.height, base: page.rotate || 0 });
    }
  }

  /** 이미지를 PDF 페이지로 넣기 위해 JPEG/PNG 바이트로 정규화 */
  async function addImage(file) {
    var bitmap = await createImageBitmap(file);
    var w = bitmap.width;
    var h = bitmap.height;
    var mime = file.type === "image/jpeg" || /\.jpe?g$/i.test(file.name) ? "image/jpeg" :
      file.type === "image/png" || /\.png$/i.test(file.name) ? "image/png" : "";
    var bytes;
    if (mime) {
      bytes = new Uint8Array(await file.arrayBuffer());
    } else {
      var c = document.createElement("canvas");
      c.width = w;
      c.height = h;
      c.getContext("2d").drawImage(bitmap, 0, 0);
      var blob = await new Promise(function (res) { c.toBlob(res, "image/png"); });
      bytes = new Uint8Array(await blob.arrayBuffer());
      mime = "image/png";
      c.width = c.height = 0;
    }
    if (bitmap.close) bitmap.close();
    var src = { id: ++seq, name: file.name, kind: "image", bytes: bytes, mime: mime, w: w, h: h };
    sources[src.id] = src;
    addPage({ src: src, num: 1, rot: 0, w: w, h: h, base: 0 });
  }

  function addPage(item) {
    item.id = ++seq;
    pages.push(item);
    $("pdfContainer").appendChild(makeCard(item));
  }

  function iconBtn(action, label, text) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "pdf-act";
    b.dataset.act = action;
    b.setAttribute("aria-label", L(label));
    b.title = L(label);
    b.textContent = text;
    return b;
  }

  function makeCard(item) {
    var card = document.createElement("article");
    card.className = "pdf-card";
    card.draggable = true;
    card.dataset.pageId = String(item.id);
    var frame = document.createElement("div");
    frame.className = "pdf-thumb";
    var canvas = document.createElement("canvas");
    sizeCanvas(canvas, item);
    frame.appendChild(canvas);
    var cap = document.createElement("div");
    cap.className = "pdf-cap";
    var label = document.createElement("span");
    label.className = "pdf-label";
    label.textContent = item.src.name.replace(/\.[^.]+$/, "") + (item.src.kind === "pdf" ? " · " + item.num : "");
    var acts = document.createElement("div");
    acts.className = "pdf-acts";
    acts.append(
      iconBtn("left", "move_left", "‹"),
      iconBtn("right", "move_right", "›"),
      iconBtn("rotate", "rotate", "↻"),
      iconBtn("delete", "delete", "×")
    );
    cap.append(label, acts);
    card.append(frame, cap);
    if (observer) observer.observe(card);
    else queueThumb(item, canvas);
    return card;
  }

  function totalRot(item) {
    return (item.base + item.rot) % 360;
  }

  function sizeCanvas(canvas, item) {
    var turned = (item.rot % 180) !== 0;
    var w = turned ? item.h : item.w;
    var h = turned ? item.w : item.h;
    canvas.width = THUMB_W;
    canvas.height = Math.max(1, Math.round(THUMB_W * h / w));
  }

  function queueThumb(item, canvas) {
    thumbChain = thumbChain.then(function () {
      if (!canvas.isConnected) return;
      return drawItem(item, canvas, THUMB_W).catch(function () {});
    });
  }

  /** 페이지(또는 이미지)를 회전을 반영해 지정 폭의 캔버스에 렌더링 */
  async function drawItem(item, canvas, width) {
    if (item.src.kind === "pdf") {
      var doc = await getDoc(item.src);
      var page = await doc.getPage(item.num);
      var base = page.getViewport({ scale: 1, rotation: totalRot(item) });
      var vp = page.getViewport({ scale: width / base.width, rotation: totalRot(item) });
      canvas.width = Math.round(vp.width);
      canvas.height = Math.round(vp.height);
      await page.render({ canvasContext: canvas.getContext("2d"), viewport: vp }).promise;
      return;
    }
    var turned = (item.rot % 180) !== 0;
    var full = turned ? item.src.h : item.src.w;
    var k = Math.min(1, width / full);
    var bmp = await createImageBitmap(new Blob([item.src.bytes], { type: item.src.mime }), k < 1 ? {
      resizeWidth: Math.max(1, Math.round(item.src.w * k)),
      resizeHeight: Math.max(1, Math.round(item.src.h * k)),
      resizeQuality: "high"
    } : undefined);
    var scale = width / (turned ? bmp.height : bmp.width);
    canvas.width = Math.round((turned ? bmp.height : bmp.width) * scale);
    canvas.height = Math.round((turned ? bmp.width : bmp.height) * scale);
    var ctx = canvas.getContext("2d");
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.rotate(item.rot * Math.PI / 180);
    ctx.drawImage(bmp, -bmp.width * scale / 2, -bmp.height * scale / 2, bmp.width * scale, bmp.height * scale);
    if (bmp.close) bmp.close();
  }

  function findIndex(id) {
    for (var i = 0; i < pages.length; i++) if (pages[i].id === id) return i;
    return -1;
  }

  function dropSourceIfUnused(src) {
    for (var i = 0; i < pages.length; i++) if (pages[i].src === src) return;
    if (src.doc) src.doc.then(function (d) { d.destroy(); }).catch(function () {});
    delete sources[src.id];
  }

  function onAction(e) {
    var btn = e.target.closest("[data-act]");
    if (!btn || busy) return;
    var card = btn.closest(".pdf-card");
    var idx = findIndex(parseInt(card.dataset.pageId, 10));
    if (idx < 0) return;
    var item = pages[idx];
    var act = btn.dataset.act;
    if (act === "delete") {
      pages.splice(idx, 1);
      if (observer) observer.unobserve(card);
      card.remove();
      dropSourceIfUnused(item.src);
    } else if (act === "rotate") {
      item.rot = (item.rot + 90) % 360;
      var canvas = card.querySelector("canvas");
      sizeCanvas(canvas, item);
      queueThumb(item, canvas);
    } else if (act === "left" && idx > 0) {
      pages.splice(idx, 1);
      pages.splice(idx - 1, 0, item);
      card.parentNode.insertBefore(card, card.previousElementSibling);
      btn.focus();
    } else if (act === "right" && idx < pages.length - 1) {
      pages.splice(idx, 1);
      pages.splice(idx + 1, 0, item);
      card.parentNode.insertBefore(card.nextElementSibling, card);
      btn.focus();
    }
    refresh();
  }

  function syncOrder() {
    var byId = Object.create(null);
    pages.forEach(function (p) { byId[p.id] = p; });
    var next = [];
    $("pdfContainer").querySelectorAll(".pdf-card").forEach(function (card) {
      var p = byId[card.dataset.pageId];
      if (p) next.push(p);
    });
    if (next.length === pages.length) pages = next;
  }

  function bindReorder(grid) {
    var dragging = null;
    grid.addEventListener("dragstart", function (e) {
      dragging = e.target.closest(".pdf-card");
      if (!dragging) return;
      e.dataTransfer.effectAllowed = "move";
      e.dataTransfer.setData("text/plain", dragging.dataset.pageId);
      dragging.classList.add("dragging");
    });
    grid.addEventListener("dragend", function () {
      if (!dragging) return;
      dragging.classList.remove("dragging");
      dragging = null;
      syncOrder();
    });
    grid.addEventListener("dragover", function (e) {
      if (!dragging) return;
      e.preventDefault();
      var over = e.target.closest(".pdf-card");
      if (!over || over === dragging) return;
      var box = over.getBoundingClientRect();
      var ref = e.clientX < box.left + box.width / 2 ? over : over.nextSibling;
      if (ref !== dragging && dragging.nextSibling !== ref) grid.insertBefore(dragging, ref);
    });
    grid.addEventListener("drop", function (e) {
      if (dragging) e.preventDefault();
    });
  }

  async function handleFiles(fileList) {
    var files = Array.from(fileList || []);
    if (!files.length) return;
    if (typeof pdfjsLib === "undefined") {
      toast("PDF.js is not available.");
      return;
    }
    setBusy(true);
    for (var i = 0; i < files.length; i++) {
      var f = files[i];
      try {
        if (isPdf(f)) await addPdf(f);
        else if (isImage(f)) await addImage(f);
        else toast(f.name + " — " + L("unsupported"));
      } catch (err) {
        toast(f.name + ": " + (err && err.name === "PasswordException" ? L("encrypted") : (err.message || err)));
      }
    }
    setBusy(false);
  }

  function downloadBlob(blob, name) {
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name;
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
  }

  function baseName() {
    var first = pages[0] && pages[0].src.name.replace(/\.[^.]+$/, "");
    return (first || "document") + "_edited";
  }

  async function exportPDF() {
    if (!pages.length || typeof PDFLib === "undefined") return;
    var locked = pages.find(function (p) { return p.src.restricted; });
    if (locked) {
      toast(locked.src.name + ": " + L("restricted"));
      return;
    }
    setBusy(true);
    try {
      var out = await PDFLib.PDFDocument.create();
      var loaded = Object.create(null);
      for (var i = 0; i < pages.length; i++) {
        var item = pages[i];
        var src = item.src;
        if (src.kind === "pdf") {
          if (!loaded[src.id]) loaded[src.id] = await PDFLib.PDFDocument.load(src.bytes);
          var copied = (await out.copyPages(loaded[src.id], [item.num - 1]))[0];
          if (item.rot) copied.setRotation(PDFLib.degrees((copied.getRotation().angle + item.rot) % 360));
          out.addPage(copied);
        } else {
          if (!loaded[src.id]) {
            loaded[src.id] = src.mime === "image/jpeg" ? await out.embedJpg(src.bytes) : await out.embedPng(src.bytes);
          }
          var pw = src.w * 0.75;
          var ph = src.h * 0.75;
          var pg = out.addPage([pw, ph]);
          pg.drawImage(loaded[src.id], { x: 0, y: 0, width: pw, height: ph });
          if (item.rot) pg.setRotation(PDFLib.degrees(item.rot));
        }
      }
      var bytes = await out.save();
      downloadBlob(new Blob([bytes], { type: "application/pdf" }), baseName() + ".pdf");
    } catch (err) {
      toast(/encrypted/i.test(err && err.message) ? L("restricted") : err.message || String(err));
    }
    setBusy(false);
  }

  async function exportPNG() {
    if (!pages.length) return;
    setBusy(true);
    try {
      var files = [];
      var canvas = document.createElement("canvas");
      for (var i = 0; i < pages.length; i++) {
        var item = pages[i];
        var width = item.src.kind === "pdf" ? Math.round(((item.rot % 180) ? item.h : item.w) * 2) : ((item.rot % 180) ? item.src.h : item.src.w);
        await drawItem(item, canvas, Math.min(width, 6000));
        var blob = await new Promise(function (res) { canvas.toBlob(res, "image/png"); });
        files.push({
          name: "page_" + String(i + 1).padStart(3, "0") + ".png",
          data: new Uint8Array(await blob.arrayBuffer())
        });
      }
      canvas.width = canvas.height = 0;
      downloadBlob(GBDCompress.zipStore(files), baseName() + "_png.zip");
    } catch (err) {
      toast(err.message || String(err));
    }
    setBusy(false);
  }

  function clearAll() {
    Object.keys(sources).forEach(function (k) {
      var d = sources[k].doc;
      if (d) d.then(function (doc) { doc.destroy(); }).catch(function () {});
    });
    sources = Object.create(null);
    pages = [];
    if (observer) observer.disconnect();
    $("pdfContainer").replaceChildren();
    $("pdfInput").value = "";
    refresh();
  }

  document.addEventListener("DOMContentLoaded", function () {
    if (typeof pdfjsLib !== "undefined") {
      pdfjsLib.GlobalWorkerOptions.workerSrc = "/resources/vendor/pdf.2.10.377.worker.min.js";
    }
    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          observer.unobserve(en.target);
          var idx = findIndex(parseInt(en.target.dataset.pageId, 10));
          if (idx >= 0) queueThumb(pages[idx], en.target.querySelector("canvas"));
        });
      }, { rootMargin: "400px 0px" });
    }
    var drop = $("dropZone");
    var input = $("pdfInput");
    var grid = $("pdfContainer");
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
    grid.addEventListener("click", onAction);
    bindReorder(grid);
    $("resetButton").addEventListener("click", clearAll);
    $("exportPdf").addEventListener("click", exportPDF);
    $("exportPng").addEventListener("click", exportPNG);
    document.addEventListener("gbd:lang", refresh);
    refresh();
  });
})();
