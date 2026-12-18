import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Dear Human, I hereby resign: after three years of 6 a.m. shifts, you still call the empty blue bowl 'dramatic.' — Miso";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line);
