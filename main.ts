// mfnakmal-progjoke: one original programmer one-liner for make.fun's
// "The One-Liner Room: Funniest Programmer Joke" bounty.
//
// The program prints the line and writes the exact same line, with no
// trailing newline, to /output/entry.txt. Standard library only, no
// network access, no files read — the line is a constant in this file.
//
// The joke: a bug gets talked into the release notes. The twist lands in
// the last five words, and every word before them is setup a programmer
// recognises from their own week. One line, no trailing newline in the
// output file, so the gate sees exactly the joke and nothing else.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I told QA the bug was a feature. Now it's in the release notes.";

function main(): number {
  if (LINE.length < 1 || LINE.length > 140) {
    console.error(`error: line is ${LINE.length} chars, must be 1-140`);
    return 1;
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LINE, "utf8");
  console.log(LINE);
  return 0;
}

process.exit(main());
