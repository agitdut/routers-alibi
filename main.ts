// The Router's Alibi — one funny line from a WiFi router that dropped the
// connection at the worst possible moment.
// SPDX-License-Identifier: MIT
//
// Writes the line to /output/entry.txt (the grader's output path), falling
// back to ./entry.txt when /output is not writable. Deterministic: no
// network, no randomness, no environment secrets, no input files.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The line (107 characters, UTF-8, one line, no trailing newline in the
// file beyond the single line itself):
//   The router did not fail — it intervened. Mid-call with the boss, it
//   heard "let's circle back" and dropped the connection as an act of
//   mercy, then took the credit for it.
const LINE =
  "Sorry — I overheard your boss say 'let's circle back' and dropped the call to save us both. You're welcome.";

function main(): void {
  if (LINE.length < 1 || LINE.length > 140) {
    throw new Error(`line is ${LINE.length} chars, must be 1-140`);
  }
  if (LINE.trim() !== LINE || LINE.includes("\n")) {
    throw new Error("line must be a single non-blank line");
  }
  const candidates = ["/output/entry.txt", join(process.cwd(), "entry.txt")];
  let lastError: unknown = null;
  for (const target of candidates) {
    try {
      mkdirSync(dirname(target), { recursive: true });
      writeFileSync(target, LINE, "utf8");
      console.log(`wrote ${LINE.length} chars to ${target}`);
      return;
    } catch (err) {
      lastError = err;
    }
  }
  throw lastError;
}

main();
