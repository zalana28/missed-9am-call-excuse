// Missed the 9 AM Call? Best One-Line Excuse Wins
// make.fun program/v1 entry (Node 22, no dependencies).
//
// Writes one line to /output/entry.txt: the excuse sent after missing a
// 9 AM call. Gate: UTF-8 text of 1 to 120 characters, not only whitespace.
//
// Why this line: the judge weighs (1) a one-line excuse someone would
// actually send, (2) believability — a real person could have lived it
// that morning, (3) a laugh that lands inside the line, (4) tightness,
// and (5) dodging the worn alarm-clock / traffic / oversleeping lines.
// So the excuse is not absence but misplaced diligence: he showed up on
// time, muted, camera off, in the wrong meeting, and nodded along for
// twenty minutes before noticing. It stings because the effort was real
// and entirely wasted, and it needs no explanation to land.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Sorry, I was on a call at 9 — muted, camera off, in the wrong meeting, nodding along for 20 minutes. I even took notes.";

const OUT = "/output/entry.txt";
const CAP = 120;

const chars = [...LINE].length;
if (chars < 1 || chars > CAP) {
  throw new Error(`entry is ${chars} characters, outside the 1-${CAP} cap`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, LINE, "utf8");
console.log(`wrote ${chars} characters to ${OUT}`);
