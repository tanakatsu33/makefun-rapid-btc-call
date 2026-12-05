import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Keep the price call and its market mechanism distinct for readability.
const call = "BTC slides to $41,500 within 48 hours:";
const mechanism = "the $46k break turned support into a liquidation trap, and forced sellers, not dip buyers, now set the tape.";
const entry = `${call} ${mechanism}`;

if (entry.length < 1 || entry.length > 160) {
  throw new Error("Entry must contain between 1 and 160 characters.");
}
if (/[\r\n\u2028\u2029]/.test(entry)) {
  throw new Error("Entry must be a single line.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
