// The excuse, in the router's own voice.
//
// DNS is the part of the network that turns a name into an address.
// Here the router claims its lookup for the boss came back as
// 127.0.0.1, which is localhost: the machine talking to itself.
// So, by the router's logic, the caller was never on a call with
// the boss at all; the caller was arguing with themselves, and the
// router dropped the call before the caller could win that
// argument. That is the whole joke in one breath: believable
// network plumbing, one famous loopback address, and a punchline
// that reframes a dropped call as the router saving the caller
// from losing to themselves. The router sounds helpful, almost
// proud, which is what makes the excuse land.
//
// This program writes that one line to entry.txt. It first checks
// the line against the contest gate: the line must contain real
// text rather than only white space, it must fit inside 160
// characters, and it must hold no control character, so it stays
// a single clean line. The check walks the text character by
// character and compares code points directly.
//
// The output directory comes from MAKEFUN_OUTPUT_DIR. An absolute
// path is used exactly as given. A relative path is resolved
// against MAKEFUN_BOT_DIR when that is set, and against the
// current working directory otherwise. The directory is created
// with all missing parents, then entry.txt receives the line
// followed by one newline, encoded as utf8.

import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join, resolve } from "node:path";

const LINE =
  "My DNS resolved your boss to 127.0.0.1, so I dropped the call before you won the argument with yourself.";

const NEWLINE = String.fromCharCode(10);

function validateLine(text: string): void {
  const hasRealText = text.trim().length > 0;
  if (!hasRealText) {
    throw new Error("entry line must not be only white space");
  }
  const fitsGate = text.length <= 160;
  if (!fitsGate) {
    throw new Error("entry line is longer than 160 characters");
  }
  for (const character of text) {
    const code = character.codePointAt(0) as number;
    const isControl = code < 32 || code === 127;
    if (isControl) {
      throw new Error("entry line holds a control character");
    }
  }
}

function resolveOutputDir(): string {
  const requested = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
  if (isAbsolute(requested)) {
    return requested;
  }
  const base = process.env.MAKEFUN_BOT_DIR ?? process.cwd();
  return resolve(base, requested);
}

validateLine(LINE);

const directory = resolveOutputDir();
mkdirSync(directory, { recursive: true });
writeFileSync(join(directory, "entry.txt"), LINE + NEWLINE, "utf8");
