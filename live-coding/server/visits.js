// Aturan pencatatan kunjungan dan masuk admin; dipakai api/track.js dan api/pantau.js.
import { createHash, createHmac, timingSafeEqual } from "node:crypto";

export const KEEP = 90 * 24 * 60 * 60; // detik; sebutkan juga di README kalau diubah
const SESSION = 7 * 24 * 60 * 60;

export const ipOf = (request) => (request.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "tidak diketahui";

export const isBot = (agent) => !agent || /bot|crawl|spider|slurp|headless|lighthouse|preview|facebookexternalhit|curl|python/i.test(agent);

const firstMatch = (agent, rules) => rules.find(([pattern]) => pattern.test(agent))?.[1] ?? "Lainnya";

export function describeDevice(agent, model = "") {
  const system = firstMatch(agent, [
    [/iPhone/, "iPhone"], [/iPad/, "iPad"], [/Android/, "Android"], [/Windows/, "Windows"],
    [/CrOS/, "ChromeOS"], [/Mac OS X/, "Mac"], [/Linux/, "Linux"],
  ]);
  const browser = firstMatch(agent, [
    [/Instagram/, "Instagram"], [/FBAN|FBAV/, "Facebook"], [/LinkedInApp/, "LinkedIn"], [/Edg/, "Edge"], [/OPR|Opera/, "Opera"],
    [/SamsungBrowser/, "Samsung Internet"], [/Firefox|FxiOS/, "Firefox"], [/Chrome|CriOS/, "Chrome"], [/Safari/, "Safari"],
  ]);
  // Chrome menyamarkan model Android menjadi "K"; pakai yang dikirim browser kalau ada
  const named = model || agent.match(/Android [\d.]+; ([^;)]+?)(?: Build|\))/)?.[1] || "";
  return [named === "K" ? "" : named, system, browser].filter(Boolean).join(" · ");
}

const text = (value, limit) => (typeof value === "string" ? value.slice(0, limit) : "");

// data dari browser tidak dipercaya: bentuk dan ukurannya diperiksa di sini
export function readMessage(raw) {
  let body;
  try {
    body = JSON.parse(raw);
  } catch {
    return null;
  }
  if (!/^[0-9a-f-]{36}$/.test(body?.id) || !Array.isArray(body.opened)) return null;
  return {
    id: body.id,
    seconds: Math.min(Math.max(Math.round(Number(body.seconds)) || 0, 0), 60),
    opened: body.opened.slice(0, 20).map((item) => ({
      type: item?.type === "link" ? "link" : "page",
      label: text(item?.label, 120),
      url: /^https?:\/\//.test(item?.url) ? text(item.url, 300) : "",
    })),
    model: text(body.model, 60),
    screen: text(body.screen, 12),
    from: text(body.from, 300),
    ref: text(body.ref, 60),
  };
}

const sign = (until) => createHmac("sha256", process.env.PANTAU_PASSWORD).update(String(until)).digest("hex");
const digest = (value) => createHash("sha256").update(String(value)).digest();
const same = (a, b) => timingSafeEqual(digest(a), digest(b));

export const passwordMatches = (password) => same(password, process.env.PANTAU_PASSWORD);

export function createCookie(now = Date.now()) {
  const until = now + SESSION * 1000;
  return `pantau=${until}.${sign(until)}; Path=/api/pantau; Max-Age=${SESSION}; HttpOnly; Secure; SameSite=Strict`;
}

export function isSignedIn(request, now = Date.now()) {
  const [, until, signature] = (request.headers.get("cookie") ?? "").match(/(?:^|;\s*)pantau=(\d+)\.([0-9a-f]+)/) ?? [];
  return Boolean(until) && Number(until) > now && same(signature, sign(until));
}
