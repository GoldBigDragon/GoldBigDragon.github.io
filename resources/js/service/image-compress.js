(function (global) {
  "use strict";

  var LEVEL = {
    0: { merge: 0, colors: 0, jpeg: 0.95, webp: 0.92, maxSide: 0, bgTol: 18 },
    1: { merge: 4, colors: 256, jpeg: 0.88, webp: 0.86, maxSide: 0, bgTol: 22 },
    2: { merge: 8, colors: 256, jpeg: 0.82, webp: 0.80, maxSide: 0, bgTol: 30 },
    3: { merge: 12, colors: 128, jpeg: 0.74, webp: 0.72, maxSide: 2560, bgTol: 36 },
    4: { merge: 16, colors: 64, jpeg: 0.64, webp: 0.62, maxSide: 1800, bgTol: 42 },
    5: { merge: 32, colors: 32, jpeg: 0.50, webp: 0.48, maxSide: 1280, bgTol: 50 }
  };

  /** 0~255 값을 threshold 단위로 반올림한 결과표(픽셀마다 나눗셈을 하지 않도록) */
  function stepTable(t) {
    var lut = new Uint8Array(256);
    for (var v = 0; v < 256; v++) {
      var q = Math.round(v / t) * t;
      lut[v] = q < 0 ? 0 : q > 255 ? 255 : q;
    }
    return lut;
  }

  function mergeAdjacent(data, threshold) {
    if (!threshold || threshold <= 1) return;
    var lut = stepTable(threshold);
    for (var i = 0, n = data.length; i < n; i += 4) {
      data[i] = lut[data[i]];
      data[i + 1] = lut[data[i + 1]];
      data[i + 2] = lut[data[i + 2]];
    }
  }

  /** 상자 구간의 최대 폭 채널과 그 폭을 계산(상자를 만들 때 한 번만) */
  function makeBox(pixels, start, end) {
    var r0 = 255, g0 = 255, b0 = 255, r1 = 0, g1 = 0, b1 = 0;
    for (var i = start; i < end; i++) {
      var p = pixels[i];
      var r = p & 255, g = (p >>> 8) & 255, b = (p >>> 16) & 255;
      if (r < r0) r0 = r;
      if (g < g0) g0 = g;
      if (b < b0) b0 = b;
      if (r > r1) r1 = r;
      if (g > g1) g1 = g;
      if (b > b1) b1 = b;
    }
    var rr = r1 - r0, rg = g1 - g0, rb = b1 - b0;
    var ch = 0;
    if (rg >= rr && rg >= rb) ch = 1;
    else if (rb >= rr && rb >= rg) ch = 2;
    return { s: start, e: end, ch: ch, range: Math.max(rr, rg, rb) };
  }

  function averageColor(pixels, start, end) {
    var r = 0, g = 0, b = 0, n = end - start || 1;
    for (var i = start; i < end; i++) {
      var p = pixels[i];
      r += p & 255;
      g += (p >>> 8) & 255;
      b += (p >>> 16) & 255;
    }
    return [Math.round(r / n), Math.round(g / n), Math.round(b / n)];
  }

  /** 한 채널 값 기준 안정 계수 정렬(O(n), 비교 정렬보다 빠름) */
  function sortRange(pixels, tmp, start, end, ch) {
    var shift = ch * 8;
    var count = new Uint32Array(257);
    var i;
    for (i = start; i < end; i++) count[((pixels[i] >>> shift) & 255) + 1]++;
    for (i = 1; i < 257; i++) count[i] += count[i - 1];
    for (i = start; i < end; i++) {
      var p = pixels[i];
      tmp[count[(p >>> shift) & 255]++] = p;
    }
    pixels.set(tmp.subarray(0, end - start), start);
  }

  function buildPalette(data, maxColors) {
    var n = data.length / 4;
    var step = n > 80000 ? Math.ceil(n / 80000) : 1;
    var samples = new Uint32Array(Math.ceil(n / step));
    var len = 0;
    for (var i = 0; i < data.length; i += 4 * step) {
      if (data[i + 3] < 8) continue;
      samples[len++] = data[i] | (data[i + 1] << 8) | (data[i + 2] << 16);
    }
    if (!len) return [[0, 0, 0]];
    samples = samples.subarray(0, len);
    var tmp = new Uint32Array(len);
    var boxes = [makeBox(samples, 0, len)];
    while (boxes.length < maxColors) {
      var bi = 0, br = -1;
      for (var b = 0; b < boxes.length; b++) {
        var box = boxes[b];
        if (box.e - box.s <= 1) continue;
        if (box.range > br) {
          br = box.range;
          bi = b;
        }
      }
      if (br <= 0) break;
      var cur = boxes[bi];
      sortRange(samples, tmp, cur.s, cur.e, cur.ch);
      var mid = cur.s + ((cur.e - cur.s) >> 1);
      if (mid <= cur.s || mid >= cur.e) break;
      boxes.splice(bi, 1, makeBox(samples, cur.s, mid), makeBox(samples, mid, cur.e));
    }
    return boxes.map(function (box) { return averageColor(samples, box.s, box.e); });
  }

  function applyPalette(data, palette) {
    var cache = new Int16Array(32768).fill(-1);
    var pn = palette.length;
    var flat = new Int32Array(pn * 3);
    for (var c = 0; c < pn; c++) {
      flat[c * 3] = palette[c][0];
      flat[c * 3 + 1] = palette[c][1];
      flat[c * 3 + 2] = palette[c][2];
    }
    for (var i = 0, n = data.length; i < n; i += 4) {
      if (data[i + 3] < 8) continue;
      var r = data[i], g = data[i + 1], b = data[i + 2];
      var key = ((r >> 3) << 10) | ((g >> 3) << 5) | (b >> 3);
      var idx = cache[key];
      if (idx < 0) {
        var best = 0, bd = 1e9;
        for (var p = 0, o = 0; p < pn; p++, o += 3) {
          var pr = flat[o] - r;
          var pg = flat[o + 1] - g;
          var pb = flat[o + 2] - b;
          var d = pr * pr + pg * pg + pb * pb;
          if (d < bd) { bd = d; best = p; }
        }
        idx = best;
        cache[key] = idx;
      }
      idx *= 3;
      data[i] = flat[idx];
      data[i + 1] = flat[idx + 1];
      data[i + 2] = flat[idx + 2];
    }
  }

  function estimateBg(data, w, h) {
    var p = Math.max(1, Math.min(5, (w >> 1), (h >> 1)));
    var counts = Object.create(null);
    function sample(x0, y0) {
      for (var y = y0; y < y0 + p; y++) {
        for (var x = x0; x < x0 + p; x++) {
          var i = (y * w + x) * 4;
          var key = (data[i] << 16) | (data[i + 1] << 8) | data[i + 2];
          counts[key] = (counts[key] || 0) + 1;
        }
      }
    }
    sample(0, 0);
    sample(w - p, 0);
    sample(0, h - p);
    sample(w - p, h - p);
    var best = 0, color = 0xffffff;
    for (var k in counts) {
      if (counts[k] > best) {
        best = counts[k];
        color = Number(k);
      }
    }
    return [(color >> 16) & 255, (color >> 8) & 255, color & 255];
  }

  /** 가장자리와 이어진 배경색 영역을 투명(JPEG는 흰색)으로 지움. 각 픽셀은 큐에 한 번만 들어감 */
  function removeBackground(data, w, h, isJpeg, tol) {
    var bg = estimateBg(data, w, h);
    var br = bg[0], bgc = bg[1], bb = bg[2];
    var visited = new Uint8Array(w * h);
    var q = new Int32Array(w * h);
    var qh = 0, qt = 0;
    function push(idx) {
      if (visited[idx]) return;
      var i = idx * 4;
      if (Math.abs(data[i] - br) > tol || Math.abs(data[i + 1] - bgc) > tol || Math.abs(data[i + 2] - bb) > tol) return;
      visited[idx] = 1;
      q[qt++] = idx;
    }
    for (var x = 0; x < w; x++) { push(x); push((h - 1) * w + x); }
    for (var y = 0; y < h; y++) { push(y * w); push(y * w + w - 1); }
    while (qh < qt) {
      var idx = q[qh++];
      var xx = idx % w;
      if (xx > 0) push(idx - 1);
      if (xx < w - 1) push(idx + 1);
      if (idx >= w) push(idx - w);
      if (idx < (h - 1) * w) push(idx + w);
    }
    for (var k = 0; k < qt; k++) {
      var pi = q[k] * 4;
      if (isJpeg) {
        data[pi] = 255;
        data[pi + 1] = 255;
        data[pi + 2] = 255;
        data[pi + 3] = 255;
      } else {
        data[pi + 3] = 0;
      }
    }
  }

  function fitSize(w, h, maxW, maxH) {
    if (!maxW && !maxH) return [w, h];
    maxW = maxW || w;
    maxH = maxH || h;
    if (w <= maxW && h <= maxH) return [w, h];
    var r = Math.min(maxW / w, maxH / h);
    return [Math.max(1, Math.round(w * r)), Math.max(1, Math.round(h * r))];
  }

  function canvasToBlob(canvas, mime, quality) {
    return new Promise(function (resolve) {
      canvas.toBlob(function (blob) { resolve(blob); }, mime, quality);
    });
  }

  /** PNG 이미지 목록을 하나의 ICO 파일로 묶음 */
  function pngToIco(list) {
    var count = list.length;
    var total = 6 + count * 16;
    list.forEach(function (it) { total += it.data.length; });
    var out = new Uint8Array(total);
    var view = new DataView(out.buffer);
    view.setUint16(2, 1, true);
    view.setUint16(4, count, true);
    var offset = 6 + count * 16;
    list.forEach(function (it, i) {
      var e = 6 + i * 16;
      out[e] = it.w >= 256 ? 0 : it.w;
      out[e + 1] = it.h >= 256 ? 0 : it.h;
      view.setUint16(e + 4, 1, true);
      view.setUint16(e + 6, 32, true);
      view.setUint32(e + 8, it.data.length, true);
      view.setUint32(e + 12, offset, true);
      out.set(it.data, offset);
      offset += it.data.length;
    });
    return new Blob([out], { type: "image/x-icon" });
  }

  /** 원본 캔버스를 정사각형 아이콘 크기별 PNG로 렌더링 */
  async function iconSet(src, sizes) {
    var list = [];
    for (var i = 0; i < sizes.length; i++) {
      var s = sizes[i];
      var c = document.createElement("canvas");
      c.width = s;
      c.height = s;
      var ctx = c.getContext("2d");
      var r = Math.min(s / src.width, s / src.height);
      var dw = Math.max(1, Math.round(src.width * r));
      var dh = Math.max(1, Math.round(src.height * r));
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(src, (s - dw) >> 1, (s - dh) >> 1, dw, dh);
      var png = await canvasToBlob(c, "image/png");
      list.push({ data: new Uint8Array(await png.arrayBuffer()), w: s, h: s });
      c.width = c.height = 0;
    }
    return list;
  }

  async function loadBitmap(file) {
    if (typeof createImageBitmap === "function") {
      try {
        return await createImageBitmap(file, { imageOrientation: "from-image" });
      } catch (_) {
        try { return await createImageBitmap(file); } catch (__) {}
      }
    }
    return new Promise(function (resolve, reject) {
      var url = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () {
        URL.revokeObjectURL(url);
        resolve(img);
      };
      img.onerror = function () {
        URL.revokeObjectURL(url);
        reject(new Error("Failed to load image"));
      };
      img.src = url;
    });
  }

  async function compressFile(file, opts) {
    opts = opts || {};
    var format = (opts.format || "png").toLowerCase();
    if (format === "jpg") format = "jpeg";
    var level = LEVEL[opts.level] || LEVEL[0];
    var bitmap = await loadBitmap(file);
    var srcW = bitmap.width;
    var srcH = bitmap.height;
    var w, h;
    if (opts.sizeMode === "absolute") {
      var boxW = Math.max(1, Math.min(8192, parseInt(opts.width, 10) || srcW));
      var boxH = Math.max(1, Math.min(8192, parseInt(opts.height, 10) || srcH));
      if (opts.keepRatio) {
        var ratio = Math.min(boxW / srcW, boxH / srcH);
        w = Math.max(1, Math.round(srcW * ratio));
        h = Math.max(1, Math.round(srcH * ratio));
      } else {
        w = boxW;
        h = boxH;
      }
    } else {
      var pct = Math.max(1, Math.min(100, Number(opts.percent) || 100)) / 100;
      w = Math.max(1, Math.round(srcW * pct));
      h = Math.max(1, Math.round(srcH * pct));
    }
    if (format === "ico" && !opts.icoMulti) {
      var fitted = fitSize(w, h, 256, 256);
      w = fitted[0];
      h = fitted[1];
    } else if (level.maxSide) {
      var capped = fitSize(w, h, level.maxSide, level.maxSide);
      w = capped[0];
      h = capped[1];
    }

    var canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    var ctx = canvas.getContext("2d", { alpha: true, willReadFrequently: true });
    var isJpeg = format === "jpeg";
    if (isJpeg) {
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, w, h);
    }
    ctx.drawImage(bitmap, 0, 0, w, h);
    if (bitmap.close) try { bitmap.close(); } catch (_) {}

    var imageData = ctx.getImageData(0, 0, w, h);
    var data = imageData.data;

    if (opts.removeBg) removeBackground(data, w, h, isJpeg, level.bgTol);
    if (opts.level > 0 && level.merge) mergeAdjacent(data, level.merge);
    if (opts.level > 0 && level.colors) {
      var palette = buildPalette(data, level.colors);
      applyPalette(data, palette);
    }
    ctx.putImageData(imageData, 0, 0);

    var blob;
    if (format === "ico" && opts.icoMulti) {
      blob = pngToIco(await iconSet(canvas, [16, 24, 32, 48, 64, 128, 256]));
    } else if (format === "ico") {
      var png = await canvasToBlob(canvas, "image/png");
      blob = pngToIco([{ data: new Uint8Array(await png.arrayBuffer()), w: w, h: h }]);
    } else if (format === "jpeg") {
      blob = await canvasToBlob(canvas, "image/jpeg", level.jpeg);
    } else if (format === "webp") {
      blob = await canvasToBlob(canvas, "image/webp", level.webp);
    } else {
      blob = await canvasToBlob(canvas, "image/png");
    }

    canvas.width = canvas.height = 0;
    var ext = format === "jpeg" ? "jpg" : format;
    var base = file.name.replace(/\.[^/.]+$/, "");
    var name = base + "." + ext;
    var skipped = false;
    var sameFamily = (file.type === "image/" + format) ||
      (format === "jpeg" && (file.type === "image/jpeg" || file.type === "image/jpg")) ||
      (format === "ico" && (file.type === "image/x-icon" || file.type === "image/vnd.microsoft.icon"));
    if (opts.skipIfLarger !== false && !opts.removeBg && w === srcW && h === srcH && sameFamily && blob && blob.size >= file.size) {
      blob = file;
      name = file.name;
      skipped = true;
    }
    return {
      blob: blob,
      name: name,
      original: file.size,
      result: blob.size,
      skipped: skipped,
      width: format === "ico" && opts.icoMulti ? 0 : w,
      height: format === "ico" && opts.icoMulti ? 0 : h
    };
  }

  var CRC_TABLE = (function () {
    var t = new Uint32Array(256);
    for (var n = 0; n < 256; n++) {
      var c = n;
      for (var k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
      t[n] = c >>> 0;
    }
    return t;
  })();

  function crc32(buf) {
    var crc = 0xffffffff;
    for (var i = 0; i < buf.length; i++) crc = CRC_TABLE[(crc ^ buf[i]) & 255] ^ (crc >>> 8);
    return (crc ^ 0xffffffff) >>> 0;
  }

  /** 무압축 ZIP을 만든다. 파일 데이터는 복사하지 않고 Blob 조각으로 이어 붙인다. */
  function zipStore(files) {
    var encoder = new TextEncoder();
    var parts = [];
    var centrals = [];
    var offset = 0;
    var centralSize = 0;
    for (var i = 0; i < files.length; i++) {
      var name = encoder.encode(files[i].name);
      var data = files[i].data;
      var crc = crc32(data);
      var local = new Uint8Array(30 + name.length);
      var lv = new DataView(local.buffer);
      lv.setUint32(0, 0x04034b50, true);
      lv.setUint16(4, 20, true);
      lv.setUint16(6, 0x0800, true);
      lv.setUint32(14, crc, true);
      lv.setUint32(18, data.length, true);
      lv.setUint32(22, data.length, true);
      lv.setUint16(26, name.length, true);
      local.set(name, 30);
      var central = new Uint8Array(46 + name.length);
      var cv = new DataView(central.buffer);
      cv.setUint32(0, 0x02014b50, true);
      cv.setUint16(4, 20, true);
      cv.setUint16(6, 20, true);
      cv.setUint16(8, 0x0800, true);
      cv.setUint32(16, crc, true);
      cv.setUint32(20, data.length, true);
      cv.setUint32(24, data.length, true);
      cv.setUint16(28, name.length, true);
      cv.setUint32(42, offset, true);
      central.set(name, 46);
      parts.push(local, data);
      centrals.push(central);
      offset += local.length + data.length;
      centralSize += central.length;
    }
    var end = new Uint8Array(22);
    var ev = new DataView(end.buffer);
    ev.setUint32(0, 0x06054b50, true);
    ev.setUint16(8, files.length, true);
    ev.setUint16(10, files.length, true);
    ev.setUint32(12, centralSize, true);
    ev.setUint32(16, offset, true);
    return new Blob(parts.concat(centrals, [end]), { type: "application/zip" });
  }

  global.GBDCompress = {
    LEVEL: LEVEL,
    compressFile: compressFile,
    zipStore: zipStore
  };
})(window);
