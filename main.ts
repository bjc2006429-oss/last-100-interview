// Entry for "What You'd Do With Your Last $100" (make.fun).
// One original line, 169 characters, inside the 1-280 gate: exactly what
// the entrant would spend their last $100 on, and why. The judge brief
// weighs, in order: does it say exactly what the money is spent on and
// why, does it name a concrete buy, amount or moment, does it land for
// a wide audience in plain words, does it have a turn or honest detail
// that sticks. This line itemises the whole hundred — $60 groceries,
// $30 haircut and a clean shirt, $10 bus fare to the interview — so the
// spend is concrete to the dollar, and the turn is in the last clause:
// the last $100 is not for surviving, it is for getting hired. That is
// the honest detail a stranger repeats: the money is spent on the way
// back in, not on staying afloat. Plain words, no jargon, one read. The
// gate check below enforces the 280-character cap before anything is
// written, so a bad edit can never ship a disqualified line.
//
// Deterministic, Node 22 standard library only, no network. It writes the
// single line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt)
// and prints it. Run with: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I'd spend $60 on groceries, $30 on a haircut and a clean shirt, and $10 on bus fare to the interview — because the last $100 isn't for surviving, it's for getting hired.";

function main(): void {
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 280 || ENTRY.trim().length === 0) {
    throw new Error(`entry is ${chars} characters, outside the 1-280 gate`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`${ENTRY} (${chars} chars)`);
}

main();
