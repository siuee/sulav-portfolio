// Visitor counter: total views + people on the site right now.
// Storage: Upstash Redis (add the "Upstash for Redis" integration in Vercel; it sets the env vars below).
const REST_URL = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const REST_TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

const SITE = "sulav-portfolio";
const VIEWS_KEY = `${SITE}:views`;
const LIVE_KEY = `${SITE}:live`;
const LIVE_WINDOW_MS = 45_000; // a visitor counts as "live" for 45s after their last heartbeat

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (!REST_URL || !REST_TOKEN) return res.status(503).json({ error: "Counter storage is not configured" });

  let body = req.body;
  if (typeof body === "string") {
    try { body = JSON.parse(body); } catch { body = {}; }
  }
  body = body && typeof body === "object" ? body : {};

  const sid = req.method === "POST" ? String(body.sid || "").replace(/[^\w-]/g, "").slice(0, 64) : "";
  const now = Date.now();
  const commands = [];
  if (sid) {
    if (body.first === true) commands.push(["INCR", VIEWS_KEY]); // once per browser session
    commands.push(["ZADD", LIVE_KEY, now, sid]);
  }
  commands.push(["ZREMRANGEBYSCORE", LIVE_KEY, 0, now - LIVE_WINDOW_MS]);
  commands.push(["ZCARD", LIVE_KEY]);
  commands.push(["GET", VIEWS_KEY]);

  try {
    const r = await fetch(`${REST_URL}/pipeline`, {
      method: "POST",
      headers: { Authorization: `Bearer ${REST_TOKEN}`, "Content-Type": "application/json" },
      body: JSON.stringify(commands),
    });
    if (!r.ok) return res.status(502).json({ error: "Counter storage error" });
    const out = await r.json();
    const live = Number(out[out.length - 2]?.result) || 0;
    const total = Number(out[out.length - 1]?.result) || 0;
    return res.status(200).json({ total, live });
  } catch {
    return res.status(502).json({ error: "Counter storage unreachable" });
  }
}
