// One Sentence That Fixes Coding Agents
// Writes a single paste-ready system prompt line for AI coding agents
// to /output/entry.txt. The line targets the broken verification loop:
// agents that edit code without first proving the bug with a failing
// test, then declare the work done without running the full suite.

import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "Before changing any code, write a test that fails for exactly the bug, run it, quote the failure, then make the smallest change that turns it green and run the full suite before saying done.";

// The competition gate refuses any text over 200 characters, so refuse
// to write an invalid entry instead of silently producing one.
if ([...SENTENCE].length > 200) {
  throw new Error(
    `sentence is ${[...SENTENCE].length} characters, over the 200-character cap`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE + "\n", "utf8");
