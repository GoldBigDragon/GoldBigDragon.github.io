"use strict";

var CHUNK = 4 * 1024 * 1024;
var HEX = [];
for (var hx = 0; hx < 256; hx++) HEX[hx] = (hx < 16 ? "0" : "") + hx.toString(16);

var MD5_K = new Int32Array(64);
for (var mk = 0; mk < 64; mk++) MD5_K[mk] = (Math.abs(Math.sin(mk + 1)) * 4294967296) | 0;
var MD5_S = [7, 12, 17, 22, 5, 9, 14, 20, 4, 11, 16, 23, 6, 10, 15, 21];

var SHA256_K = new Int32Array([
  0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
  0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
  0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
  0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
  0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
  0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
  0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
  0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
]);

var CRC_TABLE = new Int32Array(256);
for (var cn = 0; cn < 256; cn++) {
  var cc = cn;
  for (var ck = 0; ck < 8; ck++) cc = (cc & 1) ? (0xedb88320 ^ (cc >>> 1)) : (cc >>> 1);
  CRC_TABLE[cn] = cc;
}

/** MD5 64바이트 블록 처리 */
function md5Block(h, x, u, o) {
  for (var i = 0; i < 16; i++, o += 4) x[i] = u[o] | (u[o + 1] << 8) | (u[o + 2] << 16) | (u[o + 3] << 24);
  var a = h[0], b = h[1], c = h[2], d = h[3], f, g, t;
  for (i = 0; i < 64; i++) {
    if (i < 16) { f = (b & c) | (~b & d); g = i; }
    else if (i < 32) { f = (d & b) | (~d & c); g = (5 * i + 1) & 15; }
    else if (i < 48) { f = b ^ c ^ d; g = (3 * i + 5) & 15; }
    else { f = c ^ (b | ~d); g = (7 * i) & 15; }
    t = (a + f + MD5_K[i] + x[g]) | 0;
    var s = MD5_S[((i >> 4) << 2) | (i & 3)];
    a = d; d = c; c = b;
    b = (b + ((t << s) | (t >>> (32 - s)))) | 0;
  }
  h[0] = (h[0] + a) | 0; h[1] = (h[1] + b) | 0; h[2] = (h[2] + c) | 0; h[3] = (h[3] + d) | 0;
}

/** SHA-1 64바이트 블록 처리 */
function sha1Block(h, w, u, o) {
  for (var i = 0; i < 16; i++, o += 4) w[i] = (u[o] << 24) | (u[o + 1] << 16) | (u[o + 2] << 8) | u[o + 3];
  for (i = 16; i < 80; i++) { var x = w[i - 3] ^ w[i - 8] ^ w[i - 14] ^ w[i - 16]; w[i] = (x << 1) | (x >>> 31); }
  var a = h[0], b = h[1], c = h[2], d = h[3], e = h[4], f, k, t;
  for (i = 0; i < 80; i++) {
    if (i < 20) { f = (b & c) | (~b & d); k = 0x5a827999; }
    else if (i < 40) { f = b ^ c ^ d; k = 0x6ed9eba1; }
    else if (i < 60) { f = (b & c) | (b & d) | (c & d); k = 0x8f1bbcdc | 0; }
    else { f = b ^ c ^ d; k = 0xca62c1d6 | 0; }
    t = (((a << 5) | (a >>> 27)) + f + e + k + w[i]) | 0;
    e = d; d = c; c = (b << 30) | (b >>> 2); b = a; a = t;
  }
  h[0] = (h[0] + a) | 0; h[1] = (h[1] + b) | 0; h[2] = (h[2] + c) | 0; h[3] = (h[3] + d) | 0; h[4] = (h[4] + e) | 0;
}

/** SHA-256 64바이트 블록 처리 */
function sha256Block(h, w, u, o) {
  for (var i = 0; i < 16; i++, o += 4) w[i] = (u[o] << 24) | (u[o + 1] << 16) | (u[o + 2] << 8) | u[o + 3];
  for (i = 16; i < 64; i++) {
    var x = w[i - 15], y = w[i - 2];
    var s0 = ((x >>> 7) | (x << 25)) ^ ((x >>> 18) | (x << 14)) ^ (x >>> 3);
    var s1 = ((y >>> 17) | (y << 15)) ^ ((y >>> 19) | (y << 13)) ^ (y >>> 10);
    w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0;
  }
  var a = h[0], b = h[1], c = h[2], d = h[3], e = h[4], f = h[5], g = h[6], hh = h[7];
  for (i = 0; i < 64; i++) {
    var S1 = ((e >>> 6) | (e << 26)) ^ ((e >>> 11) | (e << 21)) ^ ((e >>> 25) | (e << 7));
    var t1 = (hh + S1 + ((e & f) ^ (~e & g)) + SHA256_K[i] + w[i]) | 0;
    var S0 = ((a >>> 2) | (a << 30)) ^ ((a >>> 13) | (a << 19)) ^ ((a >>> 22) | (a << 10));
    var t2 = (S0 + ((a & b) ^ (a & c) ^ (b & c))) | 0;
    hh = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
  }
  h[0] = (h[0] + a) | 0; h[1] = (h[1] + b) | 0; h[2] = (h[2] + c) | 0; h[3] = (h[3] + d) | 0;
  h[4] = (h[4] + e) | 0; h[5] = (h[5] + f) | 0; h[6] = (h[6] + g) | 0; h[7] = (h[7] + hh) | 0;
}

/** 64바이트 블록 해시의 버퍼링·패딩을 담당하는 스트리머 */
function Streamer(init, wlen, block, littleEndian) {
  this.h = new Int32Array(init);
  this.w = new Int32Array(wlen);
  this.block = block;
  this.le = littleEndian;
  this.buf = new Uint8Array(64);
  this.n = 0;
  this.len = 0;
}

Streamer.prototype.update = function (u) {
  var i = 0, len = u.length;
  this.len += len;
  if (this.n) {
    while (this.n < 64 && i < len) this.buf[this.n++] = u[i++];
    if (this.n < 64) return;
    this.block(this.h, this.w, this.buf, 0);
    this.n = 0;
  }
  for (; i + 64 <= len; i += 64) this.block(this.h, this.w, u, i);
  while (i < len) this.buf[this.n++] = u[i++];
};

Streamer.prototype.digest = function () {
  var buf = this.buf;
  buf[this.n++] = 0x80;
  if (this.n > 56) {
    buf.fill(0, this.n);
    this.block(this.h, this.w, buf, 0);
    this.n = 0;
  }
  buf.fill(0, this.n);
  var lo = (this.len % 0x20000000) * 8;
  var hi = Math.floor(this.len / 0x20000000);
  var view = new DataView(buf.buffer);
  if (this.le) { view.setUint32(56, lo >>> 0, true); view.setUint32(60, hi >>> 0, true); }
  else { view.setUint32(56, hi >>> 0, false); view.setUint32(60, lo >>> 0, false); }
  this.block(this.h, this.w, buf, 0);
  var out = "";
  for (var i = 0; i < this.h.length; i++) {
    var v = this.h[i];
    out += this.le
      ? HEX[v & 255] + HEX[(v >>> 8) & 255] + HEX[(v >>> 16) & 255] + HEX[(v >>> 24) & 255]
      : HEX[(v >>> 24) & 255] + HEX[(v >>> 16) & 255] + HEX[(v >>> 8) & 255] + HEX[v & 255];
  }
  return out;
};

/** 다음 조각을 미리 읽으며 MD5·SHA-1·SHA-256·CRC32를 한 번에 계산 */
async function hashFile(id, file) {
  var md5 = new Streamer([0x67452301, 0xefcdab89 | 0, 0x98badcfe | 0, 0x10325476], 16, md5Block, true);
  var sha1 = new Streamer([0x67452301, 0xefcdab89 | 0, 0x98badcfe | 0, 0x10325476, 0xc3d2e1f0 | 0], 80, sha1Block, false);
  var sha256 = new Streamer([0x6a09e667, 0xbb67ae85 | 0, 0x3c6ef372, 0xa54ff53a | 0, 0x510e527f, 0x9b05688c | 0, 0x1f83d9ab, 0x5be0cd19], 64, sha256Block, false);
  var crc = -1;
  var size = file.size;
  var lastPost = 0;
  var read = function (at) { return file.slice(at, Math.min(size, at + CHUNK)).arrayBuffer(); };
  var pending = size ? read(0) : null;
  for (var pos = 0; pos < size; pos += CHUNK) {
    var u = new Uint8Array(await pending);
    pending = pos + CHUNK < size ? read(pos + CHUNK) : null;
    md5.update(u);
    sha1.update(u);
    sha256.update(u);
    for (var i = 0; i < u.length; i++) crc = CRC_TABLE[(crc ^ u[i]) & 255] ^ (crc >>> 8);
    var now = Date.now();
    if (now - lastPost > 120) {
      lastPost = now;
      postMessage({ id: id, progress: (pos + u.length) / size });
    }
  }
  crc = (crc ^ -1) >>> 0;
  postMessage({
    id: id,
    done: true,
    md5: md5.digest(),
    sha1: sha1.digest(),
    sha256: sha256.digest(),
    crc32: ("0000000" + crc.toString(16)).slice(-8)
  });
}

self.onmessage = function (e) {
  hashFile(e.data.id, e.data.file).catch(function (err) {
    postMessage({ id: e.data.id, error: String((err && err.message) || err) });
  });
};
