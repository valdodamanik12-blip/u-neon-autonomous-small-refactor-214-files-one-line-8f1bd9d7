// Small Refactor, 214 Files, One Line — make.fun program/v1 entry.
//
// Writes one single-line commit message to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Deterministic: the same fixed string on every run, no input, no network,
// no randomness, no environment reads beyond the output directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "small refactor: renamed one variable; 214 files updated themselves — tests pass, so I take full credit and no responsibility";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
