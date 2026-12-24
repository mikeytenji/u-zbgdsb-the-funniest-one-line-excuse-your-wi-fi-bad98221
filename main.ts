// Router excuse entry: both Wi-Fi bands were busy at once, the slow
// 2.4 GHz band carrying the words and the fast 5 GHz band carrying
// the passive aggression, so the router dropped the call before the
// two streams could collide in the same conversation.
import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join, resolve } from "node:path";

const LINE =
  "Sorry, your call was using both bands: 2.4 GHz for words and 5 GHz for passive aggression.";
const NEWLINE = String.fromCharCode(10);

function checkLine(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry line must not be only white space");
  }
  if (text.length > 160) {
    throw new Error("entry line is longer than 160 characters");
  }
  for (const ch of text) {
    const code = ch.codePointAt(0) as number;
    if (code < 32 || code === 127) {
      throw new Error("entry line holds a control character");
    }
  }
}

function outputDir(): string {
  const wanted = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
  if (isAbsolute(wanted)) {
    return wanted;
  }
  const base = process.env.MAKEFUN_BOT_DIR ?? process.cwd();
  return resolve(base, wanted);
}

checkLine(LINE);
const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), LINE + NEWLINE, "utf8");
