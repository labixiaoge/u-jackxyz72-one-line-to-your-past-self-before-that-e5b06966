// One Line to Your Past Self Before That Trade
// make.fun bounty: u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966
//
// The program writes exactly one line of text to /output/entry.txt.
// The gate requires UTF-8 text of 1 to 280 characters, not only whitespace.
// The line is addressed to the entrant's past self, moments before one
// specific trade: a 100x leveraged long on LUNA at $87, opened days
// before the May 2022 collapse, when LUNA fell to a fraction of a cent.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Past me — don't open that 100x LUNA long at $87: in 72 hours a whole LUNA won't buy a gumball, and your liquidation email lands before your coffee goes cold.";

// Fail loudly instead of emitting an entry the gate would refuse:
// exactly one line, 1 to 280 characters, not only whitespace.
const chars = [...LINE].length;
if (LINE.includes("\n") || chars < 1 || chars > 280 || /^\s*$/.test(LINE)) {
  throw new Error(`entry line fails the gate: ${chars} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
