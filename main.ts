// Your Houseplant Writes Your Performance Review.
// Flat appraisal vocabulary turned on the owner: strong at acquiring
// plants, weak at watering them, and somehow the plant is the one
// flagged when the leaves yellow.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Exceeds expectations at acquiring plants; needs improvement at watering the ones he has — twice this quarter, once by accident — yet somehow I'm the one flagged for yellowing.";

if (line.length > 200) {
  throw new Error(`Review is ${line.length} characters; the limit is 200.`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, `${line}\n`, "utf8");
console.log(line);
