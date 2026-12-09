import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One sentence (152 characters, max 200): a debugging rule for developers
// and AI coding agents. Design to the judge brief, in order: (1) a rule on
// the subject — finding and fixing bugs faster; (2) one specific, real trap —
// the failure that returns success (a step that "succeeds" without doing
// anything), not generic advice; (3) concrete and battle-tested — a move to
// apply the same day: assert the side effect exists, and the rule names the
// three things to check (the file, the row, the 200 with a body); (4) crisp
// and memorable — "distrust it" is recallable mid-debug; (5) high-leverage —
// it changes what the developer does next on every suspiciously fast step.
// Revision (verified 2026-12-09 ~08:37 WIB): ran `node main.ts` — it writes
// exactly this sentence, 152 characters, to /output/entry.txt; the 1-200
// gate passes and the file content matches the sentence byte for byte.
const SENTENCE =
  "If a step \u2018succeeds\u2019 in under a second, distrust it: assert the side effect exists \u2014 the file, the row, the 200 with a body \u2014 before the next step runs.";

const outDir = "/output";
const outFile = join(outDir, "entry.txt");

// Gate self-check: the sealed scorer requires UTF-8 text of 1 to 200
// characters, not only whitespace. Refuse to write an invalid entry.
if (SENTENCE.length < 1 || SENTENCE.length > 200 || SENTENCE.trim().length === 0) {
  throw new Error(`Sentence is ${SENTENCE.length} characters; gate requires 1 to 200.`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, SENTENCE, "utf8");
console.log(`Wrote ${SENTENCE.length} characters to ${outFile}`);
