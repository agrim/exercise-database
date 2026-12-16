// SPDX-License-Identifier: MIT
// Local example only. No catalog sync changes, downloads or media fields.
import { readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const read = (file) => JSON.parse(readFileSync(file, "utf8"));

export function buildMap(exercises, links, readRecipe) {
  const byId = new Map(exercises.map((row) => [row.id, row]));
  if (byId.size !== exercises.length) throw new Error("Duplicate MoveKit ID");
  const seen = new Set();
  const entries = [];
  for (const { id, slug, recipe } of links) {
    if (typeof id !== "string" || seen.has(id)) throw new Error("Invalid or duplicate link ID");
    seen.add(id);
    const row = byId.get(id);
    if (!row || row.slug !== slug) throw new Error(`Missing or reassigned ID ${id}`);
    const match = /^(?:exercises|integrations\/movekit\/recipes)\/([a-z0-9-]+)\.json$/.exec(recipe);
    if (!match) throw new Error(`Unexpected recipe path for ${id}`);
    const doc = readRecipe(recipe);
    if (doc.id !== match[1] || doc.eml !== "1.1") throw new Error(`Wrong recipe for ${id}`);
    const weights = doc.equipment.filter(({ kind }) => ["dumbbell", "kettlebell"].includes(kind));
    if (weights.length !== (row.implementsNeeded ?? 0) ||
        weights.some(({ kind }) => !row.equipment.some((name) => name.toLowerCase() === kind))) {
      throw new Error(`Review weight type and count for ${id}`);
    }
    entries.push({ exercise_id: id, recipe });
  }
  return { format: "eml-web-map-v1", entries };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = process.argv[2];
  if (!root) throw new Error("Usage: node examples/eml/export.mjs PATH_TO_EML");
  const db = read(new URL("../../data/exercises.json", import.meta.url));
  const links = read(join(root, "integrations/movekit/crosswalk.json"));
  const result = buildMap(db.exercises, links.entries, (path) => read(join(root, path)));
  console.error(`${result.entries.length} of ${db.exercises.length} IDs mapped`);
  console.log(JSON.stringify(result, null, 2));
}
