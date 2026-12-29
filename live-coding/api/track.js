// Menerima catatan kunjungan dari src/lib/track.js.
import { hasRedis, redis } from "../server/redis.js";
import { describeDevice, ipOf, isBot, KEEP, readMessage } from "../server/visits.js";

const LIMIT = 40; // pesan per menit untuk satu IP
const done = (status = 204) => new Response(null, { status });

export async function POST(request) {
  const { headers } = request;
  const agent = headers.get("user-agent") ?? "";
  if (!hasRedis() || isBot(agent)) return done();
  // hanya dari situs ini sendiri
  const origin = headers.get("origin");
  if (!origin || URL.parse(origin)?.host !== headers.get("host")) return done(403);

  const raw = await request.text();
  const message = raw.length <= 12000 && readMessage(raw);
  if (!message) return done(400);

  const ip = ipOf(request);
  const [count] = await redis(["INCR", `rate:${ip}`], ["EXPIRE", `rate:${ip}`, 60, "NX"]);
  if (count > LIMIT) return done(429);

  const now = Date.now();
  const visit = `visit:${message.id}`;
  const place = (name) => decodeURIComponent(headers.get(`x-vercel-ip-${name}`) ?? "");
  const fields = { ip, city: place("city"), region: place("country-region"), country: place("country"), last: now };
  // rincian ini hanya dikirim pada pesan pertama tiap halaman
  if (message.screen) Object.assign(fields, { device: describeDevice(agent, message.model), screen: message.screen });

  const commands = [
    ["HSETNX", visit, "start", now],
    ["HSET", visit, ...Object.entries(fields).flat()],
    ["HINCRBY", visit, "seconds", message.seconds],
    ["ZADD", "visits", now, message.id],
    ["ZREMRANGEBYSCORE", "visits", 0, now - KEEP * 1000],
  ];
  if (message.from) commands.push(["HSETNX", visit, "from", message.from]);
  if (message.ref) commands.push(["HSETNX", visit, "ref", message.ref]);
  if (message.opened.length) {
    commands.push(
      ["RPUSH", `${visit}:opened`, ...message.opened.map((item) => JSON.stringify({ ...item, at: now }))],
      ["LTRIM", `${visit}:opened`, -200, -1],
      ["EXPIRE", `${visit}:opened`, KEEP],
    );
  }
  await redis(...commands, ["EXPIRE", visit, KEEP]);
  return done();
}
