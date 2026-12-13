import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_LENGTH = 199;

const entry =
  "★☆☆☆☆ He has died to the same spike pit 47 times, hoards 200 health potions he refuses to drink, and calls it 'strategy.' Would not respawn for him again.";

function validateEntry(text: string): void {
  if (text.length === 0) {
    throw new Error("Entry must not be empty.");
  }
  if (text.length > MAX_LENGTH) {
    throw new Error(
      `Entry is ${text.length} characters, exceeding the ${MAX_LENGTH}-character limit.`,
    );
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Entry must be a single line.");
  }
  if (!/[★☆]/.test(text)) {
    throw new Error("Entry must carry star-rating energy.");
  }
  if (text.trim() !== text) {
    throw new Error("Entry must not have leading or trailing whitespace.");
  }
}

validateEntry(entry);

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, entry, "utf8");

console.log(entry);
console.log(`Characters: ${entry.length}/${MAX_LENGTH}`);
