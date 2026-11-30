import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const FORTUNE = "The screen can wait; the moment in front of you cannot.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, FORTUNE, "utf8");
try {
  chmodSync(outFile, 0o644);
} catch {
  // Best effort only: file permissions must not fail the run.
}
