import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const [cSource, sceneSource, seedMapSource] = await Promise.all([
  readFile(resolve(root, "map.c"), "utf8"),
  readFile(resolve(root, "web/src/components/raycast-scene.tsx"), "utf8"),
  readFile(resolve(root, "web/game/default_map.txt"), "utf8"),
]);

const cMapBlock = cSource.match(/int\s+world_map\s*\[[^;]+?=\s*\{([\s\S]*?)\n\};/);
assert.ok(cMapBlock, "Could not locate the C world_map initializer.");

const cRows = [...cMapBlock[1].matchAll(/\{([^{}]+)\}/g)].map(([, row]) =>
  [...row.matchAll(/\d+/g)].map(([value]) => Number(value)).join(""),
);

const tsMapBlock = sceneSource.match(/const MAP = \[([\s\S]*?)\n\];/);
assert.ok(tsMapBlock, "Could not locate the browser MAP initializer.");
const browserRows = [...tsMapBlock[1].matchAll(/^\s*"([01]+)"\s*,?\s*$/gm)].map(([, row]) => row);

assert.equal(cRows.length, 24, "The C world map should contain 24 rows.");
assert.equal(browserRows.length, cRows.length, "The browser map must have the same number of rows as C.");
cRows.forEach((row, index) => assert.equal(row.length, 24, `C map row ${index + 1} should have 24 cells.`));
const transposedRows = Array.from({ length: 24 }, (_, y) =>
  Array.from({ length: 24 }, (_, x) => cRows[x][y]).join(""),
);
transposedRows.forEach((row, index) => {
  assert.equal(browserRows[index], row, `Browser map row ${index + 1} differs from the transposed C world_map.`);
});
const seedLines = seedMapSource.trim().split(/\r?\n/);
assert.equal(seedLines[0], "24 24", "The WebAssembly seed map must be 24 × 24.");
const seedRows = seedLines.slice(1).map((row) => row.trim().split(/\s+/).join(""));
assert.equal(seedRows.length, 24, "The WebAssembly seed map must contain 24 rows.");
transposedRows.forEach((row, index) => {
  assert.equal(seedRows[index], row, `The WebAssembly seed map row ${index + 1} differs from the transposed C world_map.`);
});
assert.equal(cRows[22][12], "0", "The original C player spawn at (22, 12) must be an empty cell.");
assert.equal(browserRows[12][22], "0", "The browser player spawn at (22, 12) must be an empty cell.");

console.log("✓ Browser preview and WebAssembly seed map match the 24 × 24 world_map in map.c, including X/Y indexing.");
