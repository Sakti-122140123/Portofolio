// Deck memilih sertifikat dengan namanya; nama yang tidak cocok lagi akan hilang tanpa galat.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { certificates } from "../src/data/certificates.js";
import { toPhoto } from "../src/lib/certificates.js";

const names = new Set(certificates.map((c) => c.name));

test("sertifikat yang dipilih deck masih ada", () => {
  for (const deck of ["DeckWebdev", "DeckQa", "DeckJp"]) {
    const source = readFileSync(`src/components/deck/${deck}.jsx`, "utf8");
    const list = source.match(/CertIds = \[([\s\S]*?)\];/)[1];
    const chosen = [...list.matchAll(/"([^"]+)"/g)].map((m) => m[1]);
    assert.ok(chosen.length > 0);
    for (const name of chosen) assert.ok(names.has(name), `${deck}: ${name}`);
  }
});

test("nama unik dan setiap sertifikat punya foto", () => {
  assert.equal(names.size, certificates.length);
  for (const { name } of certificates) assert.ok(existsSync(`public${toPhoto(name)}`), name);
});
