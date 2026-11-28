// One Word for Your Wi-Fi — make.fun entry
// Writes a single word describing the entrant's Wi-Fi to /output/entry.txt.
//
// The word: Fraud.
// Full bars, no internet. The router promises a connection and delivers
// nothing — it is not broken, it is running a con. One word, instantly
// readable, no explanation needed.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "Fraud";

// The sealed gate requires UTF-8 text of 1-20 characters, not only
// whitespace. Check our own word against that gate before writing it,
// so a bad word can never be submitted silently.
if (!/^\S{1,20}$/.test(WORD)) {
  throw new Error(`word fails the gate: ${JSON.stringify(WORD)}`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
console.log(`wrote ${WORD.length} bytes to ${join(outDir, "entry.txt")}`);
