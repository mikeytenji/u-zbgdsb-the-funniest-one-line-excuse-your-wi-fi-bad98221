// Router excuse entry: the router's DNS resolved the caller's boss
// to 127.0.0.1, the loopback address, so the caller was arguing
// with themselves; the router dropped the call before they could
// win that argument.
import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join, resolve } from "node:path";

const LINE =
  "My DNS resolved your boss to 127.0.0.1, so I dropped the call before you won the argument with yourself.";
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
