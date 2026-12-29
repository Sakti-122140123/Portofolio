// Setiap proyek butuh cerita STAR lengkap di kedua bahasa, dan hasilnya harus memuat angka.
import { test } from "node:test";
import assert from "node:assert/strict";
import projects from "../src/data/projects.js";
import projectStories from "../src/data/projectStories.js";

test("cerita STAR lengkap dan terukur", () => {
  for (const { id } of projects) {
    assert.ok(projectStories[id]?.length >= 3, id);
    for (const { en, id: indonesian } of projectStories[id]) {
      for (const story of [en, indonesian]) {
        assert.equal(story.filter(Boolean).length, 4, `${id}: ${story[1]}`);
        assert.match(story[0] + story[3], /\d/, `${id}: ${story[1]}`);
      }
    }
  }
});
