/**
 * The Friday Ship Lie-Off — make.fun entry.
 *
 * Writes one line to /output/entry.txt: the most convincing lie a developer
 * tells themselves right before shipping on a Friday.
 *
 * The lie reframes the sin instead of denying it. Nobody ships on a Friday
 * because they think it is safe; they ship because they have already decided
 * the deploy belongs to next week, and the calendar is just early.
 */

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 140;

function buildEntry(): string {
  const denial = "It's not a Friday deploy";
  const reframe = "it's a Monday deploy that arrived early";
  return `${denial} — ${reframe}.`;
}

function validateEntry(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry must not be blank");
  }
  if (line.length > MAX_CHARS) {
    throw new Error(
      `entry is ${line.length} characters, over the ${MAX_CHARS} limit`,
    );
  }
}

function main(): void {
  const line = buildEntry();
  validateEntry(line);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, line, "utf8");
  // Read back what landed on disk: the gate scores the file, not the string.
  const onDisk = readFileSync(OUTPUT_PATH, "utf8");
  if (onDisk !== line) {
    throw new Error("entry on disk does not match the validated line");
  }
  console.log(`wrote ${line.length} chars to ${OUTPUT_PATH}`);
}

main();
