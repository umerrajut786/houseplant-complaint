// A formal complaint, dictated by a very dry houseplant.
// Estate planning has, regrettably, been updated accordingly.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
// Giving a houseplant a complaint turns silent neglect into a voice.
// The joke works because plants cannot file grievances about watering.
// Keeping it within the cap preserves the feel of a petty formal note.
// Overexplaining the plant's feelings would wilt the punchline.
// The output should sound prim, wounded, and faintly bureaucratic.
// That contrast between leafy passivity and paperwork is the humour.
// A single tidy complaint says more than a whole botanical memoir.

const complaint = [
  "Day 7 without water: I've updated my will, the cactus inherits everything, and I've told the succulents you did this.",
].join(" ");

const targetDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(targetDir, { recursive: true });
writeFileSync(join(targetDir, "entry.txt"), complaint + "\n", "utf8");
console.log(complaint);
