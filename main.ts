// One-Line Recipe for the Perfect Bowl of Ramen (make.fun program/v1 text entry).
// Writes the single-sentence recipe to entry.txt in the output directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe =
  "Simmer pork bones and ginger 2 hours, whisk in miso-sesame tare and chili oil, cook fresh noodles 90 seconds, top with chashu, a 6½-minute egg and scallions — then swirl in black garlic oil last.";

// Gate guard: the sealed scorer accepts 1 to 200 characters, one line only.
const charCount = [...recipe].length;
if (charCount < 1 || charCount > 200 || recipe.includes("\n")) {
  throw new Error(`recipe must be one line of 1-200 characters, got ${charCount}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
