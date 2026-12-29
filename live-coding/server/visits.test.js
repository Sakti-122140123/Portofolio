import assert from "node:assert/strict";
import { test } from "node:test";
import { createCookie, describeDevice, isBot, isSignedIn, passwordMatches, readMessage } from "./visits.js";

process.env.PANTAU_PASSWORD = "sandi-uji";
const withCookie = (cookie) => new Request("https://contoh.id/", { headers: { cookie } });
const id = "3f0c1a52-7c1e-4f0a-9a55-0d2f6f3f9b11";

test("perangkat dikenali dari user agent", () => {
  const android = "Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Mobile Safari/537.36";
  assert.equal(describeDevice(android, "SM-S918B"), "SM-S918B · Android · Chrome");
  assert.equal(describeDevice(android), "Android · Chrome");
  assert.equal(describeDevice("Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1"), "iPhone · Safari");
  assert.equal(describeDevice("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36 Edg/140.0.0.0"), "Windows · Edge");
  assert.ok(isBot("Googlebot/2.1") && isBot("") && !isBot(android));
});

test("pesan yang tidak wajar ditolak atau dibatasi", () => {
  assert.equal(readMessage("bukan json"), null);
  assert.equal(readMessage("null"), null);
  assert.equal(readMessage(JSON.stringify({ id: "x", opened: [] })), null);
  const message = readMessage(JSON.stringify({ id, seconds: 1e9, opened: [{ type: "aneh", label: "a".repeat(999), url: "javascript:alert(1)" }, null] }));
  assert.equal(message.seconds, 60);
  assert.deepEqual(message.opened[0], { type: "page", label: "a".repeat(120), url: "" });
  assert.equal(readMessage(JSON.stringify({ id, seconds: -5, opened: [] })).seconds, 0);
});

test("cookie admin hanya berlaku kalau asli dan belum kedaluwarsa", () => {
  const cookie = createCookie().split(";")[0];
  assert.ok(isSignedIn(withCookie(cookie)));
  assert.ok(!isSignedIn(withCookie("")));
  assert.ok(!isSignedIn(withCookie(cookie.replace(/=(\d)/, "=9$1"))));
  assert.ok(!isSignedIn(withCookie(cookie), Date.now() + 8 * 86400e3));
  assert.ok(passwordMatches("sandi-uji") && !passwordMatches("salah") && !passwordMatches(undefined));
  process.env.PANTAU_PASSWORD = "sandi-baru";
  assert.ok(!isSignedIn(withCookie(cookie)), "ganti kata sandi mengeluarkan semua sesi");
});
