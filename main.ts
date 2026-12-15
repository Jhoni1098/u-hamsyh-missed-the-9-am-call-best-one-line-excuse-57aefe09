// One-line excuse for a missed 9 AM call.
// Gate: UTF-8 text, 1-120 characters, not only white space, single line.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// "safe return" carries the ransom joke; "laundry" (not "laundry basket")
// keeps the tightened line inside the 120-character gate.
const entry =
  "Sorry I missed the 9 AM call - my toddler hid my phone in the laundry and demanded two crackers for its safe return.";

function validate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 120) {
    throw new Error(`entry must be 1-120 characters, got ${chars}`);
  }
  if (text.trim().length === 0) throw new Error("entry is only white space");
  if (/[\r\n]/.test(text)) throw new Error("entry must be a single line");
  if (!text.includes("9 AM call")) throw new Error("entry must name the missed call");
  // Judge criterion 5: dodge the worn standards entirely.
  for (const worn of ["alarm", "traffic", "overslept", "oversleeping"]) {
    if (text.toLowerCase().includes(worn)) {
      throw new Error(`entry uses worn standard: ${worn}`);
    }
  }
}

validate(entry);

const out = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, entry, "utf8");
console.log(`wrote ${[...entry].length} chars to ${out}: ${entry}`);
