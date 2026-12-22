// Your Houseplant Writes Your Performance Review.
// Flat appraisal vocabulary turned on the owner: strong at acquiring
// plants, weak at watering them, and somehow the plant is the one
// flagged when the leaves yellow.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Exceeds expectations at acquiring plants; needs improvement at watering the ones he has — twice this quarter, once by accident — yet somehow I'm the one flagged for yellowing.";

const LIMIT = 200;
// The gate counts the trailing newline, so measure the file we write.
if (line.length + 1 > LIMIT) {
  throw new Error(`Review is ${line.length + 1} characters with its newline; the limit is ${LIMIT}.`);
}
if (line.includes("\n")) {
  throw new Error("Review must stay on exactly one line.");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, `${line}\n`, "utf8");
console.log(line);
