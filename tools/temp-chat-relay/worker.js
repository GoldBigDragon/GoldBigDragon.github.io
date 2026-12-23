/** 임시 채팅방 중계: 암호화된 메시지를 D1(binding DB)에 저장·조회 */
const ALLOWED_ORIGINS = ["https://goldbigdragon.github.io"];
const TOPIC_RE = /^gbd[a-f0-9]{40}$/;
const MAX_BODY = 48 * 1024;
const MAX_AGE = 259200000;
const RATE_MAX = 30;

function cors(origin) {
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin"
  };
}

function reply(status, data, origin) {
  return new Response(JSON.stringify(data), {
    status,
    headers: Object.assign({ "Content-Type": "application/json", "Cache-Control": "no-store" }, cors(origin))
  });
}

/** 참여자에게 보낼 IP는 앞 두 자리만 남긴다(전체 IP는 도배 제한용 열에만 저장) */
function maskIp(ip) {
  const sep = ip.includes(":") ? ":" : ".";
  return ip.split(sep).slice(0, 2).join(sep);
}

function maskBody(body) {
  return body.replace(/"ip":"([^"]*)"/, (_, ip) => `"ip":"${maskIp(ip)}"`);
}

/** 봉투(JSON)를 검사하고 서버 기준 시간·가린 IP로 다시 작성 */
function rebuild(text, ip, now) {
  let o;
  try { o = JSON.parse(text); } catch (_) { return null; }
  if (!o || typeof o.c !== "string" || o.c.length % 4 !== 0 || !/^[A-Za-z0-9+/]+=*$/.test(o.c)) return null;
  const want = Date.parse(o.expiresAt);
  const exp = Math.min(now + MAX_AGE, Math.max(now + 60000, want === want ? want : now + 86400000));
  return { exp, body: JSON.stringify({ c: o.c, ip: maskIp(ip), createdAt: new Date(now).toISOString(), expiresAt: new Date(exp).toISOString() }) };
}

async function post(env, ctx, topic, req, origin) {
  const text = await req.text();
  if (!text || text.length > MAX_BODY) return reply(400, { error: "body" }, origin);
  const ip = req.headers.get("CF-Connecting-IP") || "0.0.0.0";
  const now = Date.now();
  const env2 = rebuild(text, ip, now);
  if (!env2) return reply(400, { error: "body" }, origin);
  const recent = await env.DB.prepare("SELECT COUNT(*) AS n FROM msg WHERE ip = ? AND t > ?").bind(ip, now - 60000).first("n");
  if (recent >= RATE_MAX) return reply(429, { error: "rate" }, origin);
  const id = crypto.randomUUID().replace(/-/g, "").slice(0, 16);
  await env.DB.prepare("INSERT INTO msg (id, topic, t, exp, ip, body) VALUES (?, ?, ?, ?, ?, ?)")
    .bind(id, topic, now, env2.exp, ip, env2.body).run();
  if (Math.random() < 0.05) ctx.waitUntil(env.DB.prepare("DELETE FROM msg WHERE exp < ?").bind(now).run());
  return reply(200, { id, time: Math.floor(now / 1000), event: "message", message: env2.body }, origin);
}

async function list(env, topic, url, origin) {
  const now = Date.now();
  const limit = Math.min(50, Math.max(1, parseInt(url.searchParams.get("limit"), 10) || 20));
  const after = Date.parse(url.searchParams.get("after") || "");
  const before = Date.parse(url.searchParams.get("before") || "");
  let stmt;
  if (after === after) {
    stmt = env.DB.prepare("SELECT id, t, body FROM msg WHERE topic = ? AND exp > ? AND t > ? ORDER BY t ASC LIMIT ?").bind(topic, now, after, limit);
  } else if (before === before) {
    stmt = env.DB.prepare("SELECT id, t, body FROM msg WHERE topic = ? AND exp > ? AND t < ? ORDER BY t DESC LIMIT ?").bind(topic, now, before, limit);
  } else {
    stmt = env.DB.prepare("SELECT id, t, body FROM msg WHERE topic = ? AND exp > ? ORDER BY t DESC LIMIT ?").bind(topic, now, limit);
  }
  const rows = (await stmt.all()).results || [];
  if (!(after === after)) rows.reverse();
  return reply(200, { messages: rows.map((r) => ({ id: r.id, time: Math.floor(r.t / 1000), event: "message", message: maskBody(r.body) })) }, origin);
}

export default {
  async fetch(req, env, ctx) {
    const origin = req.headers.get("Origin") || "";
    const allowed = ALLOWED_ORIGINS.includes(origin) || /^http:\/\/localhost(:\d+)?$/.test(origin);
    if (!allowed) return new Response("forbidden", { status: 403 });
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors(origin) });
    const url = new URL(req.url);
    const topic = url.pathname.slice(1);
    if (!TOPIC_RE.test(topic)) return reply(400, { error: "topic" }, origin);
    try {
      if (req.method === "POST") return await post(env, ctx, topic, req, origin);
      if (req.method === "GET") return await list(env, topic, url, origin);
    } catch (_) {
      return reply(500, { error: "server" }, origin);
    }
    return reply(405, { error: "method" }, origin);
  }
};
