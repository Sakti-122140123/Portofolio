// Data untuk halaman /pantau. POST: masuk, GET: daftar kunjungan, DELETE: keluar.
import { hasRedis, redis } from "../server/redis.js";
import { createCookie, ipOf, isSignedIn, passwordMatches } from "../server/visits.js";

const PAGE = 50;
const TRIES = 8; // percobaan kata sandi per 15 menit untuk satu IP
const reply = (body, status = 200, headers = {}) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });

const guard = (handler) => async (request) => {
  if (!hasRedis() || !process.env.PANTAU_PASSWORD) return reply({ error: "setup" }, 503);
  return handler(request);
};

export const POST = guard(async (request) => {
  const key = `login:${ipOf(request)}`;
  const [tries] = await redis(["INCR", key], ["EXPIRE", key, 900, "NX"]);
  if (tries > TRIES) return reply({ error: "limit" }, 429);
  const { password } = await request.json().catch(() => ({}));
  if (!passwordMatches(password)) return reply({ error: "password" }, 401);
  await redis(["DEL", key]);
  return reply({ ok: true }, 200, { "Set-Cookie": createCookie() });
});

export const GET = guard(async (request) => {
  if (!isSignedIn(request)) return reply({ error: "login" }, 401);
  const skip = Math.max(Number.parseInt(new URL(request.url).searchParams.get("skip"), 10) || 0, 0);
  const midnight = new Date(Date.now() + 7 * 3600e3).setUTCHours(0, 0, 0, 0) - 7 * 3600e3; // tengah malam WIB
  const [ids, total, today, week] = await redis(
    ["ZREVRANGE", "visits", skip, skip + PAGE - 1],
    ["ZCARD", "visits"],
    ["ZCOUNT", "visits", midnight, "+inf"],
    ["ZCOUNT", "visits", Date.now() - 7 * 86400e3, "+inf"],
  );
  const rows = ids.length
    ? await redis(...ids.flatMap((id) => [["HGETALL", `visit:${id}`], ["LRANGE", `visit:${id}:opened`, 0, -1]]))
    : [];
  const visits = ids.map((id, i) => {
    const flat = rows[i * 2];
    const visit = { id, opened: rows[i * 2 + 1].map((item) => JSON.parse(item)) };
    for (let k = 0; k < flat.length; k += 2) visit[flat[k]] = flat[k + 1];
    return visit;
  });
  return reply({ visits, total, today, week });
});

export const DELETE = () =>
  reply({ ok: true }, 200, { "Set-Cookie": "pantau=; Path=/api/pantau; Max-Age=0; HttpOnly; Secure; SameSite=Strict" });
