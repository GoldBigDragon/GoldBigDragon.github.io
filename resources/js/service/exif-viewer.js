(function () {
  "use strict";

  var rows = [];
  var seq = 0;

  var TAGS = {
    0x0100: "ImageWidth", 0x0101: "ImageHeight", 0x010e: "ImageDescription", 0x010f: "Make",
    0x0110: "Model", 0x0112: "Orientation", 0x011a: "XResolution", 0x011b: "YResolution",
    0x0128: "ResolutionUnit", 0x0131: "Software", 0x0132: "DateTime", 0x013b: "Artist",
    0x0213: "YCbCrPositioning", 0x8298: "Copyright",
    0x829a: "ExposureTime", 0x829d: "FNumber", 0x8822: "ExposureProgram",
    0x8827: "ISOSpeedRatings", 0x9000: "ExifVersion", 0x9003: "DateTimeOriginal",
    0x9004: "DateTimeDigitized", 0x9010: "OffsetTime", 0x9011: "OffsetTimeOriginal",
    0x9101: "ComponentsConfiguration", 0x9102: "CompressedBitsPerPixel",
    0x9201: "ShutterSpeedValue", 0x9202: "ApertureValue", 0x9203: "BrightnessValue",
    0x9204: "ExposureBias", 0x9205: "MaxApertureValue", 0x9206: "SubjectDistance",
    0x9207: "MeteringMode", 0x9208: "LightSource", 0x9209: "Flash", 0x920a: "FocalLength",
    0xa001: "ColorSpace", 0xa002: "PixelXDimension", 0xa003: "PixelYDimension",
    0xa20e: "FocalPlaneXResolution", 0xa20f: "FocalPlaneYResolution",
    0xa210: "FocalPlaneResolutionUnit", 0xa217: "SensingMethod", 0xa300: "FileSource",
    0xa301: "SceneType", 0xa401: "CustomRendered", 0xa402: "ExposureMode",
    0xa403: "WhiteBalance", 0xa404: "DigitalZoomRation", 0xa405: "FocalLengthIn35mmFilm",
    0xa406: "SceneCaptureType", 0xa40c: "SubjectDistanceRange", 0xa420: "ImageUniqueID",
    0xa430: "CameraOwnerName", 0xa431: "BodySerialNumber", 0xa433: "LensMake", 0xa434: "LensModel"
  };

  var GPS_TAGS = {
    0x0000: "GPSVersionID", 0x0001: "GPSLatitudeRef", 0x0002: "GPSLatitude",
    0x0003: "GPSLongitudeRef", 0x0004: "GPSLongitude", 0x0005: "GPSAltitudeRef",
    0x0006: "GPSAltitude", 0x0007: "GPSTimeStamp", 0x000c: "GPSSpeedRef", 0x000d: "GPSSpeed",
    0x0010: "GPSImgDirectionRef", 0x0011: "GPSImgDirection", 0x0012: "GPSMapDatum",
    0x001d: "GPSDateStamp"
  };

  var CAMERA = ["Make", "Model", "LensModel", "DateTimeOriginal", "ExposureTime", "FNumber",
    "ISOSpeedRatings", "FocalLength", "FocalLengthIn35mmFilm", "Flash", "WhiteBalance",
    "ExposureMode", "MeteringMode", "Software", "Orientation", "PixelXDimension", "PixelYDimension"];

  var PRIVATE = ["BodySerialNumber", "CameraOwnerName", "Artist", "ImageUniqueID"];

  var ORIENT = { 1: "0°", 3: "180°", 6: "90° CW", 8: "90° CCW", 2: "Mirror", 4: "Mirror 180°", 5: "Mirror 90° CCW", 7: "Mirror 90° CW" };

  function L(key) {
    var bag = (window.LANGUAGE_OBJECT || {}).EXIF_VIEWER_LANG;
    var lang = GBD.getLang();
    if (bag && bag[key] && (bag[key][lang] || bag[key].en)) return bag[key][lang] || bag[key].en;
    if (bag && bag["exif-" + key] && (bag["exif-" + key][lang] || bag["exif-" + key].en)) {
      return bag["exif-" + key][lang] || bag["exif-" + key].en;
    }
    return key;
  }

  function toast(msg) {
    if (typeof showToast === "function") showToast(msg);
  }

  function ascii(view, offset, len) {
    var out = "";
    var end = Math.min(view.byteLength, offset + len);
    for (var i = offset; i < end; i++) {
      var c = view.getUint8(i);
      if (!c) break;
      out += String.fromCharCode(c);
    }
    return out.trim();
  }

  var UTF8 = new TextDecoder();

  function utf8(view, offset, len) {
    var end = Math.min(view.byteLength, offset + len);
    var bytes = new Uint8Array(view.buffer, view.byteOffset + offset, Math.max(0, end - offset));
    var z = bytes.indexOf(0);
    return UTF8.decode(z >= 0 ? bytes.subarray(0, z) : bytes).trim();
  }

  /** 표시용으로 주요 값에 단위·설명을 붙임 */
  function pretty(name, raw) {
    var n = parseFloat(raw);
    switch (name) {
      case "ExposureTime":
        return n > 0 && n < 1 ? "1/" + Math.round(1 / n) + " s" : raw + " s";
      case "FNumber":
        return "f/" + (Math.round(n * 10) / 10);
      case "FocalLength":
        return (Math.round(n * 10) / 10) + " mm";
      case "FocalLengthIn35mmFilm":
        return raw + " mm";
      case "Flash":
        return (n & 1 ? L("flash_on") : L("flash_off")) + " (" + raw + ")";
      case "Orientation":
        return (ORIENT[raw] || raw) + " (" + raw + ")";
      case "GPSAltitude":
        return (Math.round(n * 10) / 10) + " m";
      case "GPSTimeStamp":
        return String(raw).split(", ").map(function (v) { return String(Math.floor(v)).padStart(2, "0"); }).join(":") + " UTC";
      default:
        return raw;
    }
  }

  function readIFD(view, tiff, ifd, le, into, map, depth) {
    if (depth > 3 || ifd < tiff || ifd + 2 > view.byteLength) return;
    var count = view.getUint16(ifd, le);
    if (count > 512) return;
    for (var i = 0; i < count; i++) {
      var e = ifd + 2 + i * 12;
      if (e + 12 > view.byteLength) break;
      var tag = view.getUint16(e, le);
      var type = view.getUint16(e + 2, le);
      var n = view.getUint32(e + 4, le);
      var typeSize = [0, 1, 1, 2, 4, 8, 1, 1, 2, 4, 8, 4, 8][type] || 1;
      var valueOff = n * typeSize > 4 ? tiff + view.getUint32(e + 8, le) : e + 8;
      if (map === TAGS && (tag === 0x8769 || tag === 0x8825)) {
        readIFD(view, tiff, tiff + view.getUint32(valueOff, le), le, into, tag === 0x8825 ? GPS_TAGS : TAGS, depth + 1);
        continue;
      }
      var name = map[tag];
      if (!name) continue;
      var value = "";
      var parts = [];
      try {
        if (type === 2) value = utf8(view, valueOff, n);
        else if (type === 3) value = String(view.getUint16(valueOff, le));
        else if (type === 4) value = String(view.getUint32(valueOff, le));
        else if (type === 5 || type === 10) {
          for (var r = 0; r < Math.min(n, 3); r++) {
            var num = type === 5 ? view.getUint32(valueOff + r * 8, le) : view.getInt32(valueOff + r * 8, le);
            var den = type === 5 ? view.getUint32(valueOff + r * 8 + 4, le) : view.getInt32(valueOff + r * 8 + 4, le);
            parts.push(num / (den || 1));
          }
          if (name === "GPSLatitude" || name === "GPSLongitude") {
            value = (parts[0] + (parts[1] || 0) / 60 + (parts[2] || 0) / 3600).toFixed(6);
          } else if (parts.length === 1) {
            value = String(Number(parts[0].toPrecision(6)));
          } else value = parts.map(function (p) { return Math.round(p * 1000) / 1000; }).join(", ");
        } else if (type === 1 || type === 7) {
          var bytes = [];
          for (var b = 0; b < Math.min(n, 8); b++) bytes.push(view.getUint8(valueOff + b));
          value = name === "ExifVersion" ? String.fromCharCode.apply(null, bytes) : bytes.join(".");
        } else if (type === 9) {
          value = String(view.getInt32(valueOff, le));
        }
      } catch (_) { continue; }
      if (value) into[name] = value;
    }
  }

  function parseTiff(view, tiff) {
    if (tiff + 8 > view.byteLength) return {};
    var le = view.getUint16(tiff) === 0x4949;
    var tags = {};
    readIFD(view, tiff, tiff + view.getUint32(tiff + 4, le), le, tags, TAGS, 0);
    return tags;
  }

  function parseJpeg(view) {
    if (view.byteLength < 4 || view.getUint16(0) !== 0xffd8) return null;
    var offset = 2;
    while (offset < view.byteLength - 4) {
      if (view.getUint8(offset) !== 0xff) break;
      var marker = view.getUint8(offset + 1);
      var size = view.getUint16(offset + 2);
      if (marker === 0xe1 && ascii(view, offset + 4, 4) === "Exif") return parseTiff(view, offset + 10);
      if (marker === 0xda) break;
      offset += 2 + size;
    }
    return {};
  }

  function parsePng(view) {
    if (view.byteLength < 16 || view.getUint32(0) !== 0x89504e47) return null;
    var tags = {};
    var p = 8;
    while (p + 8 < view.byteLength) {
      var len = view.getUint32(p);
      var type = ascii(view, p + 4, 4);
      var d = p + 8;
      if (type === "IHDR") {
        tags.PixelXDimension = String(view.getUint32(d));
        tags.PixelYDimension = String(view.getUint32(d + 4));
      } else if (type === "eXIf") {
        Object.assign(tags, parseTiff(view, d));
      } else if (type === "tEXt" || type === "iTXt") {
        var raw = utf8(view, d, 79);
        if (raw) tags[raw] = type === "tEXt" ? utf8(view, d + raw.length + 1, len - raw.length - 1) : "(iTXt)";
      } else if (type === "IEND") break;
      p += 12 + len;
    }
    return tags;
  }

  function parseWebp(view) {
    if (view.byteLength < 16 || ascii(view, 0, 4) !== "RIFF" || ascii(view, 8, 4) !== "WEBP") return null;
    var p = 12;
    while (p + 8 < view.byteLength) {
      var type = ascii(view, p, 4);
      var size = view.getUint32(p + 4, true);
      if (type === "EXIF") {
        var t = p + 8;
        if (ascii(view, t, 4) === "Exif") t += 6;
        return parseTiff(view, t);
      }
      p += 8 + size + (size % 2);
    }
    return {};
  }

  function parseImage(buf) {
    var view = new DataView(buf);
    return parseJpeg(view) || parsePng(view) || parseWebp(view);
  }

  function gpsOf(tags) {
    var lat = parseFloat(tags.GPSLatitude);
    var lon = parseFloat(tags.GPSLongitude);
    if (!isFinite(lat) || !isFinite(lon) || (lat === 0 && lon === 0)) return null;
    if (/^S/i.test(tags.GPSLatitudeRef || "")) lat = -lat;
    if (/^W/i.test(tags.GPSLongitudeRef || "")) lon = -lon;
    return { lat: lat, lon: lon };
  }

  function groupTags(tags) {
    var camera = {};
    var gps = {};
    Object.keys(tags).forEach(function (k) {
      if (CAMERA.indexOf(k) !== -1) camera[k] = tags[k];
      if (k.indexOf("GPS") === 0) gps[k] = tags[k];
    });
    return { camera: camera, gps: gps, all: tags };
  }

  function kvRow(key, value, link) {
    var row = document.createElement("div");
    row.className = "kv";
    var kk = document.createElement("div");
    kk.className = "k";
    kk.textContent = L(key);
    var vv = document.createElement("div");
    vv.className = "v";
    value = pretty(key, value);
    if (link) {
      var a = document.createElement("a");
      a.href = link;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = value;
      vv.appendChild(a);
    } else vv.textContent = value;
    row.append(kk, vv);
    return row;
  }

  function kvList(obj, extra) {
    var keys = Object.keys(obj);
    var wrap = document.createElement("div");
    if (extra) wrap.appendChild(extra);
    if (!keys.length && !extra) {
      var p = document.createElement("p");
      p.className = "note exif-empty";
      p.textContent = "—";
      return p;
    }
    keys.forEach(function (k) { wrap.appendChild(kvRow(k, obj[k])); });
    return wrap;
  }

  function details(titleKey, obj, open, extra) {
    var d = document.createElement("details");
    d.className = "exif-group";
    if (open) d.open = true;
    var s = document.createElement("summary");
    s.textContent = L(titleKey) + " (" + Object.keys(obj).length + ")";
    d.append(s, kvList(obj, extra));
    return d;
  }

  function badge(text, cls) {
    var b = document.createElement("span");
    b.className = "exif-badge " + cls;
    b.textContent = text;
    return b;
  }

  /** 파일 한 건의 카드. 언어가 바뀔 때만 다시 만들고 미리보기 이미지는 재사용한다. */
  function cardOf(row) {
    var lang = GBD.getLang();
    if (row.card && row.cardLang === lang) return row.card;
    var card = document.createElement("article");
    card.className = "exif-card";
    var img = row.card ? row.card.firstChild : document.createElement("img");
    if (!row.card) {
      img.src = row.preview;
      img.alt = "";
      img.decoding = "async";
      img.loading = "lazy";
    }
    var body = document.createElement("div");
    body.className = "exif-groups";
    var h = document.createElement("h3");
    h.textContent = row.name;
    var flags = document.createElement("div");
    flags.className = "exif-flags";
    var groups = groupTags(row.tags);
    var gps = gpsOf(row.tags);
    var count = Object.keys(row.tags).length;
    if (gps) flags.appendChild(badge(L("has_gps"), "is-warn"));
    if (PRIVATE.some(function (k) { return row.tags[k]; })) flags.appendChild(badge(L("has_private"), "is-warn"));
    if (row.unreadable) flags.appendChild(badge(L("unreadable"), "is-warn"));
    else if (!count) flags.appendChild(badge(L("no_meta"), "is-ok"));
    var mapRow = null;
    if (gps) {
      var coord = gps.lat.toFixed(6) + ", " + gps.lon.toFixed(6);
      mapRow = kvRow("location", coord, "https://www.openstreetmap.org/?mlat=" + gps.lat + "&mlon=" + gps.lon + "#map=16/" + gps.lat + "/" + gps.lon);
    }
    var bar = document.createElement("div");
    bar.className = "exif-actions";
    var strip = document.createElement("button");
    strip.type = "button";
    strip.className = "btn";
    strip.dataset.strip = String(row.id);
    strip.textContent = L("strip");
    strip.disabled = row.broken;
    bar.appendChild(strip);
    body.append(
      h,
      flags,
      details("camera-info", groups.camera, true),
      details("gps-info", groups.gps, Boolean(gps), mapRow),
      details("all-info", groups.all, false),
      bar
    );
    card.append(img, body);
    row.card = card;
    row.cardLang = lang;
    return card;
  }

  function render() {
    var box = document.getElementById("downloadLinks");
    for (var i = 0; i < rows.length; i++) {
      var c = cardOf(rows[i]);
      if (box.children[i] !== c) box.insertBefore(c, box.children[i] || null);
    }
    while (box.children.length > rows.length) box.lastElementChild.remove();
    document.getElementById("downloadAllButton").disabled = !rows.length;
    document.getElementById("stripAllButton").disabled = !rows.length;
  }

  function concat(parts, total) {
    var out = new Uint8Array(total);
    var p = 0;
    parts.forEach(function (u) { out.set(u, p); p += u.length; });
    return out;
  }

  /** 압축 데이터 구간의 끝(다음 표식 위치)을 찾는다 */
  function scanEnd(u, p) {
    while ((p = u.indexOf(0xff, p)) >= 0 && p + 1 < u.length) {
      var m = u[p + 1];
      if (m === 0 || (m >= 0xd0 && m <= 0xd7)) p += 2;
      else if (m === 0xff) p += 1;
      else return p;
    }
    return u.length;
  }

  /** JPEG에서 EXIF·XMP·IPTC·주석·MPF와 끝 표식 뒤의 데이터(보조 사진·영상)를 재압축 없이 제거 */
  function stripJpeg(u) {
    var view = new DataView(u.buffer, u.byteOffset, u.byteLength);
    var parts = [u.subarray(0, 2)];
    var total = 2;
    var p = 2;
    function keep(from, to) {
      parts.push(u.subarray(from, to));
      total += to - from;
    }
    while (p + 4 <= u.length) {
      if (u[p] !== 0xff) throw new Error("Invalid JPEG");
      var m = u[p + 1];
      if (m === 0xff) {
        p += 1;
        continue;
      }
      if (m === 0xd9) break;
      var end = Math.min(u.length, p + 2 + view.getUint16(p + 2));
      var mpf = m === 0xe2 && view.getUint32(p + 4) === 0x4d504600;
      if (m !== 0xe1 && m !== 0xed && m !== 0xfe && !mpf) keep(p, end);
      p = end;
      if (m === 0xda) {
        end = scanEnd(u, p);
        keep(p, end);
        p = end;
      }
    }
    parts.push(new Uint8Array([0xff, 0xd9]));
    return concat(parts, total + 2);
  }

  /** PNG에서 텍스트·EXIF·시간 청크 제거 */
  function stripPng(u) {
    var view = new DataView(u.buffer, u.byteOffset, u.byteLength);
    var drop = { tEXt: 1, zTXt: 1, iTXt: 1, eXIf: 1, tIME: 1 };
    var parts = [u.subarray(0, 8)];
    var total = 8;
    var p = 8;
    while (p + 12 <= u.length) {
      var len = view.getUint32(p);
      var type = String.fromCharCode(u[p + 4], u[p + 5], u[p + 6], u[p + 7]);
      var end = p + 12 + len;
      if (!drop[type]) {
        parts.push(u.subarray(p, end));
        total += end - p;
      }
      p = end;
      if (type === "IEND") break;
    }
    return concat(parts, total);
  }

  /** WebP에서 EXIF·XMP 청크 제거 후 VP8X 플래그와 RIFF 크기 갱신 */
  function stripWebp(u) {
    var view = new DataView(u.buffer, u.byteOffset, u.byteLength);
    var parts = [new Uint8Array(u.subarray(0, 12))];
    var total = 12;
    var p = 12;
    while (p + 8 <= u.length) {
      var type = String.fromCharCode(u[p], u[p + 1], u[p + 2], u[p + 3]);
      var size = view.getUint32(p + 4, true);
      var end = Math.min(u.length, p + 8 + size + (size % 2));
      if (type !== "EXIF" && type !== "XMP ") {
        var chunk = u.subarray(p, end);
        if (type === "VP8X") {
          chunk = new Uint8Array(chunk);
          chunk[8] &= ~0x0c;
        }
        parts.push(chunk);
        total += end - p;
      }
      p = end;
    }
    new DataView(parts[0].buffer).setUint32(4, total - 8, true);
    return concat(parts, total);
  }

  function cleanName(name, ext) {
    var dot = name.lastIndexOf(".");
    var base = dot > 0 ? name.slice(0, dot) : name;
    return base + "_clean." + (ext || (dot > 0 ? name.slice(dot + 1) : "png"));
  }

  /** 메타데이터를 제거한 파일 생성. 회전 정보가 있으면 회전을 적용해 다시 저장 */
  async function stripFile(row) {
    var u = new Uint8Array(await row.file.arrayBuffer());
    var rotated = row.orient && row.orient !== 1;
    if (u[0] === 0xff && u[1] === 0xd8 && !rotated) {
      return { name: cleanName(row.name), blob: new Blob([stripJpeg(u)], { type: "image/jpeg" }) };
    }
    if (u[0] === 0x89 && u[1] === 0x50) {
      return { name: cleanName(row.name), blob: new Blob([stripPng(u)], { type: "image/png" }) };
    }
    if (u[0] === 0x52 && u[8] === 0x57 && !rotated) {
      return { name: cleanName(row.name), blob: new Blob([stripWebp(u)], { type: "image/webp" }) };
    }
    var jpeg = u[0] === 0xff && u[1] === 0xd8;
    var out = await GBDCompress.compressFile(row.file, {
      format: jpeg ? "jpeg" : "png",
      level: 0,
      sizeMode: "relative",
      percent: 100,
      skipIfLarger: false
    });
    return { name: cleanName(row.name, jpeg ? "jpg" : "png"), blob: out.blob };
  }

  function downloadBlob(blob, name) {
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name;
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
  }

  async function stripOne(id) {
    var row = rows.find(function (r) { return r.id === id; });
    if (!row) return;
    try {
      var out = await stripFile(row);
      downloadBlob(out.blob, out.name);
      toast(L("stripped"));
    } catch (err) {
      toast(row.name + ": " + L("strip_failed"));
    }
  }

  async function stripAll() {
    if (!rows.length) return;
    var btn = document.getElementById("stripAllButton");
    btn.disabled = true;
    var files = [];
    for (var i = 0; i < rows.length; i++) {
      if (rows[i].broken) {
        toast(rows[i].name + ": " + L("strip_failed"));
        continue;
      }
      try {
        var out = await stripFile(rows[i]);
        files.push({ name: out.name, data: new Uint8Array(await out.blob.arrayBuffer()) });
      } catch (err) {
        toast(rows[i].name + ": " + L("strip_failed"));
      }
    }
    if (files.length) downloadBlob(GBDCompress.zipStore(files), "clean_images.zip");
    btn.disabled = !rows.length;
  }

  /** 브라우저가 이미지로 열 수 있는 파일인지 확인한다. */
  function canLoad(url) {
    return new Promise(function (resolve) {
      var img = new Image();
      img.onload = function () { resolve(true); };
      img.onerror = function () { resolve(false); };
      img.src = url;
    });
  }

  async function handleFiles(fileList) {
    var files = Array.from(fileList || []).filter(function (f) {
      return /^image\//.test(f.type) || /\.(jpe?g|png|webp|tiff?|heic|avif)$/i.test(f.name);
    });
    if (!files.length) {
      toast(L("unsupported"));
      return;
    }
    for (var i = 0; i < files.length; i++) {
      try {
        var f = files[i];
        var isJpeg = f.type === "image/jpeg" || /\.jpe?g$/i.test(f.name);
        var head = await (isJpeg ? f.slice(0, Math.min(f.size, 1024 * 1024)) : f).arrayBuffer();
        var parsed = parseImage(head);
        var tags = parsed || {};
        var preview = URL.createObjectURL(f);
        var broken = !Object.keys(tags).length && !(await canLoad(preview));
        var unreadable = !parsed || broken;
        var orient = parseInt(tags.Orientation, 10) || 1;
        rows.push({
          id: ++seq,
          name: f.name,
          file: f,
          preview: preview,
          unreadable: unreadable,
          broken: broken,
          tags: tags,
          orient: orient,
          size: f.size,
          type: f.type
        });
      } catch (err) {
        toast(files[i].name + ": " + (err.message || err));
      }
    }
    render();
  }

  document.addEventListener("DOMContentLoaded", function () {
    var drop = document.getElementById("dropZone");
    var input = document.getElementById("imageInput");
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
    document.getElementById("downloadLinks").addEventListener("click", function (e) {
      var btn = e.target.closest("[data-strip]");
      if (btn) stripOne(parseInt(btn.dataset.strip, 10));
    });
    document.getElementById("clearHistoryButton").addEventListener("click", function () {
      rows.forEach(function (r) { URL.revokeObjectURL(r.preview); });
      rows = [];
      render();
    });
    document.getElementById("stripAllButton").addEventListener("click", stripAll);
    document.getElementById("downloadAllButton").addEventListener("click", function () {
      var payload = rows.map(function (r) {
        var gps = gpsOf(r.tags);
        return { name: r.name, size: r.size, type: r.type, location: gps, tags: r.tags };
      });
      downloadBlob(new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" }), "exif.json");
    });
    document.addEventListener("gbd:lang", render);
  });
})();
