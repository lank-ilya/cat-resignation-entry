// A house cat's one-line resignation letter.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Dear Human, I resign as your 6 a.m. alarm clock; the pay was tuna, the meetings were vacuum-shaped, and you never learned to knock.";

const words = line.trim().split(/\s+/).length;
if (words > 25) {
  throw new Error(`line is ${words} words, over the 25-word cap`);
}
if (line.length > 200) {
  throw new Error(`line is ${line.length} characters, over the 200-character gate`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");

console.log(`wrote entry.txt: ${words} words, ${line.length} characters`);
