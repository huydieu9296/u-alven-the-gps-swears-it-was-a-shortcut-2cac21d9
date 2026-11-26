import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The GPS's excuse, in its own voice: smug, defensive, blaming the map.
// One line of plain text, 144 characters, no setup, no dialogue tags.
// The joke turns on a fresh, specific detail — a road that ends at a lake
// because the map swore a bridge was still there — and closes by blaming
// the map, the GPS's oldest defence. The em dash keeps it one breath;
// the line reads cleanly aloud, smug to the last word.
const ENTRY =
  "That wasn't a wrong turn, it was a shortcut — the road just ends at a lake, and the map swore the bridge was still there. Blame the map, not me.";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryPath = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(entryPath, ENTRY + "\n", "utf8");

console.log(`Wrote ${entryPath} (${ENTRY.length} characters)`);
console.log(`Repo root: ${here}`);
