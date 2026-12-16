import test from "node:test";
import assert from "node:assert/strict";
import { buildMap } from "./export.mjs";

const row = { id: "01", slug: "kb-squat", implementsNeeded: 1, equipment: ["Kettlebell"] };
const link = { id: row.id, slug: row.slug, recipe: "exercises/goblet-squat.json" };
const recipe = () => ({ eml: "1.1", id: "goblet-squat", equipment: [{ kind: "kettlebell" }] });

test("preserves string IDs, omits unmatched rows and emits only exporter fields", () => {
  assert.deepEqual(buildMap([row, { ...row, id: "1" }], [link], recipe), {
    format: "eml-web-map-v1", entries: [{ exercise_id: "01", recipe: link.recipe }],
  });
});

test("rejects ambiguous identities, stale mappings and differing weights", () => {
  assert.throws(() => buildMap([row, row], [link], recipe), /Duplicate/);
  assert.throws(() => buildMap([row], [link, link], recipe), /duplicate/);
  for (const patch of [{ id: 1 }, { slug: "other" }, { recipe: "../file.json" },
                       { recipe: "exercises/other.json" }]) {
    assert.throws(() => buildMap([row], [{ ...link, ...patch }], recipe));
  }
  for (const patch of [{ implementsNeeded: 2 }, { equipment: ["Dumbbell"] }]) {
    assert.throws(() => buildMap([{ ...row, ...patch }], [link], recipe), /weight/);
  }
});
