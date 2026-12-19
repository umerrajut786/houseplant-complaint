// Houseplant's One-Line Complaint — the text a houseplant sends after
// a week without water, at most 160 characters, written to
// /output/entry.txt. Brittle dignity, delivered by will and gossip.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry: string =
  "Day 7 without water: I've updated my will, the cactus inherits everything, and I've told the succulents you did this.";
const cap = 160;

if (entry.length > cap) {
  throw new Error(`Entry is ${entry.length} characters, over the ${cap}-character cap.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), `${entry}\n`);
// Echo the line so the run log shows exactly what was entered.
console.log(entry);
