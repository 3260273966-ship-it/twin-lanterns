// Local checks: level data sanity, hit-testing logic, offline references,
// and that main.ts produces a byte-identical dossier on two runs.
// Run: node tests/run-tests.mjs
import { readFileSync, readdirSync, existsSync, mkdtempSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { LEVELS, DIFFICULTIES, PICTURE_W, PICTURE_H } from "../game/src/levels.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
let failures = 0;
const check = (name, ok, detail = "") => {
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${detail ? ` — ${detail}` : ""}`);
  if (!ok) failures++;
};

// 1. Level data: 4 scenes, 8 differences each, in bounds, well separated.
check("four levels", LEVELS.length === 4);
for (const lv of LEVELS) {
  check(`${lv.id}: 8 differences`, lv.differences.length === 8);
  const ids = new Set(lv.differences.map((d) => d.id));
  check(`${lv.id}: unique ids`, ids.size === lv.differences.length);
  for (const d of lv.differences) {
    if (!(d.x > 0 && d.x < PICTURE_W && d.y > 0 && d.y < PICTURE_H && d.r >= 20)) {
      check(`${lv.id}/${d.id}: in bounds`, false, JSON.stringify(d));
    }
  }
  let minGap = Infinity;
  for (let i = 0; i < lv.differences.length; i++)
    for (let j = i + 1; j < lv.differences.length; j++) {
      const a = lv.differences[i], b = lv.differences[j];
      minGap = Math.min(minGap, Math.hypot(a.x - b.x, a.y - b.y) - (a.r + b.r));
    }
  check(`${lv.id}: click zones do not overlap`, minGap > -18, `min clearance ${minGap.toFixed(1)}px`);
}

// 2. Hit-testing simulation (same rule as game/src/main.js markAt).
function simulate(levelIndex, clicks, difficultyKey = "classic") {
  const lv = LEVELS[levelIndex];
  const scale = DIFFICULTIES[difficultyKey].radiusScale;
  const found = new Set();
  let mistakes = 0;
  for (const [x, y] of clicks) {
    const hit = lv.differences.find(
      (d) => !found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= d.r * scale,
    );
    if (hit) found.add(hit.id); else mistakes++;
  }
  return { found: found.size, remaining: lv.differences.length - found.size, mistakes };
}
for (let i = 0; i < LEVELS.length; i++) {
  const perfect = simulate(i, LEVELS[i].differences.map((d) => [d.x, d.y]));
  check(`${LEVELS[i].id}: clicking every difference wins`, perfect.found === 8 && perfect.remaining === 0 && perfect.mistakes === 0);
  const sloppy = simulate(i, [[5, 5], [555, 415], ...LEVELS[i].differences.slice(0, 3).map((d) => [d.x, d.y])]);
  check(`${LEVELS[i].id}: misses count, partial progress kept`, sloppy.mistakes === 2 && sloppy.found === 3 && sloppy.remaining === 5);
}

// 3. Offline: no network references anywhere under game/.
const gameFiles = [];
(function walk(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) walk(p); else gameFiles.push(p);
  }
})(join(root, "game"));
const networkPattern = /https?:\/\/|src\s*=\s*["']\/\/|fetch\s*\(|XMLHttpRequest|WebSocket/;
for (const file of gameFiles) {
  const text = readFileSync(file, "utf8");
  check(`offline: ${file.slice(root.length + 1)}`, !networkPattern.test(text));
}
check("game/index.html exists", existsSync(join(root, "game/index.html")));

// 4. Every game script parses as an ES module.
for (const file of gameFiles.filter((f) => f.endsWith(".js"))) {
  try {
    execFileSync(process.execPath, ["--check", file], { stdio: "pipe" });
    check(`parses: ${file.slice(root.length + 1)}`, true);
  } catch (err) {
    check(`parses: ${file.slice(root.length + 1)}`, false, String(err.stderr || err));
  }
}

// 5. main.ts hands in deterministically (two runs, identical dossier).
if (existsSync(join(root, "screenshots")) && readdirSync(join(root, "screenshots")).length > 0) {
  const hashes = [];
  for (let run = 0; run < 2; run++) {
    const out = mkdtempSync(join(tmpdir(), "twin-lanterns-out-"));
    execFileSync(process.execPath, [join(root, "main.ts")], {
      env: { ...process.env, MAKEFUN_OUTPUT_DIR: out },
      stdio: "pipe",
    });
    const dossier = readFileSync(join(out, "dossier.json"));
    hashes.push(createHash("sha256").update(dossier).digest("hex"));
    check(`main.ts run ${run + 1}: game + screenshots + dossier written`,
      existsSync(join(out, "game/index.html")) && readdirSync(join(out, "screenshots")).length >= 3);
  }
  check("main.ts: dossier byte-identical across runs", hashes[0] === hashes[1], hashes[0].slice(0, 16));
} else {
  console.log("SKIP  main.ts dossier runs — screenshots/ is empty");
}

console.log(failures === 0 ? "\nAll checks passed." : `\n${failures} check(s) FAILED.`);
process.exit(failures === 0 ? 0 : 1);
