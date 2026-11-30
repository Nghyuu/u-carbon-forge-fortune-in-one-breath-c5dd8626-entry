import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { join } from "node:path";

const FIRST_CLAUSE = "The screen can wait;";
const SECOND_CLAUSE = "the moment in front of you cannot.";
const LINE = `${FIRST_CLAUSE} ${SECOND_CLAUSE}`;

function writeEntry(text: string): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }
  mkdirSync(outDir, { recursive: true });
  const outFile = join(outDir, "entry.txt");
  writeFileSync(outFile, text, "utf8");
  try {
    chmodSync(outFile, 0o644);
  } catch {
    // Ignore chmod failures; the file content is already written.
  }
}

writeEntry(LINE);
