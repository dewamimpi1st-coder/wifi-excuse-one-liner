// The router speaks for itself: one excuse, no apology tour.
//
// Drafts considered in this session:
//  1. Bedtime schedule set by past you (chosen: fresh angle, twist at the end)
//  2. Neighbour changed his password and freeloading devices stampeded back
//  3. Firmware from 2019, blinking amber until it remembers its own name
// The board was already full of microwaves, fainting and played-dead routers,
// so the winner blames the one admin nobody can argue with: past you.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const excuse: string =
  "I didn't drop you — your own bedtime schedule did, set by past you at 2 a.m. behind a password neither of us remembers.";

function checkLine(line: string): void {
  if (line.length === 0) {
    throw new Error("the router said nothing");
  }
  if (line.length > 200) {
    throw new Error(`excuse is ${line.length} characters, over the 200 cap`);
  }
  if (line.includes("\n")) {
    throw new Error("one line only, router");
  }
}

function deliver(line: string): void {
  const target = "/output/entry.txt";
  let written = false;
  try {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, line + "\n", "utf8");
    written = true;
  } catch {
    written = false;
  }
  if (!written) {
    // Outside the grading sandbox /output may not be writable;
    // the line still goes to stdout so a human can read it.
    console.error("note: /output/entry.txt not writable here, stdout only");
  }
  console.log(line);
}

checkLine(excuse);
deliver(excuse);
