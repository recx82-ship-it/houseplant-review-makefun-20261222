// Your Houseplant Writes Your Performance Review
//
// The conceit here is a tenancy, not an appraisal form. The plant is
// the long-suffering tenant: it pays its rent in oxygen, asks for
// nothing but the sunny corner, and never once queues for the
// bathroom. So its annual review of the owner reads like a landlord
// reference — generous on the accommodation, damning on the
// maintenance schedule, and quietly alarmed that the landlord keeps
// moving dying succulents in and calling the overcrowding a
// "community".
//
// The joke is built from three beats, kept separate below so the
// rhythm is easy to see: the perks of the flat, the watering
// complaint, and the succulent punchline. Joined, they have to land
// as a single line inside the gate, trailing newline included.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const perks = "Landlord review: sunny corner, rent paid in oxygen, no bathroom queue";
const complaint = "but watering is a surprise inspection";
const punchline = "and he keeps adopting dying succulents as 'community'.";

const review = `${perks} — ${complaint} ${punchline}`;

// Gate: the output file must hold 1–200 characters of UTF-8 text.
// The trailing newline is part of the file, so it counts too.
const GATE_MAX = 200;
const fileBody = `${review}\n`;

function assertReviewFits(body: string): void {
  if (body.trim().length === 0) {
    throw new Error("Review is blank; the gate needs real text.");
  }
  if ([...body].length > GATE_MAX) {
    throw new Error(
      `Review runs to ${[...body].length} characters including its newline; gate allows ${GATE_MAX}.`,
    );
  }
  const lines = body.replace(/\n$/, "").split("\n");
  if (lines.length !== 1) {
    throw new Error(`Review must be exactly one line, got ${lines.length}.`);
  }
  // Reject tabs, carriage returns and other control characters, and
  // any leading/trailing stray whitespace: the gate reads the file
  // as-is, so what is checked here must be exactly what is written.
  if (
    /[\t\r\u0000-\u0008\u000b-\u001f\u007f]/.test(body) ||
    body !== body.trim() + "\n"
  ) {
    throw new Error("Review must be plain text with no tabs or stray whitespace.");
  }
}

assertReviewFits(fileBody);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), fileBody, "utf8");

console.log(review);
console.log(`(${[...fileBody].length} characters including newline, gate ${GATE_MAX})`);
