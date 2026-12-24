// One-line excuse entry: the router drops the call because it claims both
// bands were busy at once. The joke turns the technical dual-band split
// (2.4 GHz and 5 GHz) into a social one: the words travelled on the slow
// band while the passive aggression took the fast lane, so the router had
// to hang up before the two streams collided.

import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join, resolve } from "node:path";

const EXCUSE_LINE =
  "Sorry, your call was using both bands: 2.4 GHz for words and 5 GHz for passive aggression.";

const NEWLINE = String.fromCharCode(10);
const MAX_LINE_LENGTH = 160;

function validateLine(candidate: string): void {
  if (candidate.trim().length < 1) {
    throw new Error("entry line must not be only white space");
  }
  if (candidate.length < 1 || candidate.length > MAX_LINE_LENGTH) {
    throw new Error(
      "entry line length " + candidate.length + " is outside 1-" + MAX_LINE_LENGTH,
    );
  }
  for (const ch of candidate) {
    const code = ch.codePointAt(0) as number;
    const isControl = (code < 32 && code !== 10) || code === 127;
    if (isControl) {
      throw new Error("entry line contains a control character (code " + code + ")");
    }
    if (code === 10 || code === 13) {
      throw new Error("entry must be a single line without internal line breaks");
    }
  }
}

function resolveOutputDir(): string {
  const botDir = process.env.MAKEFUN_BOT_DIR ?? process.cwd();
  const requested = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
  if (isAbsolute(requested)) {
    return requested;
  }
  return resolve(botDir, requested);
}

function main(): void {
  validateLine(EXCUSE_LINE);
  const outputDir = resolveOutputDir();
  mkdirSync(outputDir, { recursive: true });
  const target = join(outputDir, "entry.txt");
  writeFileSync(target, EXCUSE_LINE + NEWLINE, "utf8");
}

main();
