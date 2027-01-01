import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const data = JSON.parse(
  readFileSync(new URL("../app/portfolio.json", import.meta.url)),
);
const ids = new Set(data.projects.map((p) => p.id));
assert.equal(ids.size, data.projects.length);
for (const project of data.projects) {
  assert.match(project.id, /^[a-z0-9-]+$/);
  for (const key of [
    "title",
    "status",
    "tech",
    "summary",
    "category",
    "architecture",
    "application",
    "contribution",
    "example",
    "result",
  ]) {
    assert(project[key]?.length, project.id + " missing " + key);
  }
}
for (const id of [
  ...data.education.flatMap((e) => e.links),
  ...data.skills.flatMap((g) => g.links),
  ...data.pillars.map((p) => p[2]),
  ...data.experience.map((e) => e.link),
  ...data.ideas.map((e) => e[2]).filter(Boolean),
])
  assert(ids.has(id), id);
for (const asset of Object.values(data.assets))
  assert(readFileSync(new URL("../public" + asset, import.meta.url)).length);
console.log(
  "Valid:",
  ids.size,
  "projects,",
  data.skills.length,
  "skill groups",
);
