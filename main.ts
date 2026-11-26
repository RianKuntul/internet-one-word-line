// The Internet in One Word — entry for make.fun
// (u-ronigrv-the-internet-in-one-word-e388f33b).
// Writes exactly one word to $MAKEFUN_OUTPUT_DIR/entry.txt
// (or /output/entry.txt when unset). No trailing newline,
// no network, no randomness: a fixed string, deterministic.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// v2: "scrollhole" replaces "doomscroll" — a coined compound
// (scroll + rabbit hole): funnier and more surprising than the
// plain dictionary word, and it still names the whole internet's
// endless-scroll trap in one beat.
const word = "scrollhole";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), word, "utf8");
