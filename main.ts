// Missed the 9 AM Call? Best One-Line Excuse Wins — tier-check revision.
// His frozen nod attended the whole call. It agreed to Saturday.
// Beats: Dana's quoted question, the nod answering for 40 minutes,
// the toast he was actually making, and the Saturday callback —
// he accepts the shift his frozen face volunteered him for.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Sorry, Dana asked 'Saturday?' at 9:02; my frozen nod said yes for 40 minutes. I was making toast. See you Saturday.";

// Gate guard: the sealed scorer wants UTF-8 text of 1 to 120 characters,
// not only white space, on a single line. Fail loudly rather than ship
// an invalid entry. Counted by code point, matching the gate.
const charCount = [...entry].length;
if (charCount < 1 || charCount > 120 || entry.trim().length === 0) {
  throw new Error(`entry must be 1-120 non-blank characters, got ${charCount}`);
}
if (entry.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
