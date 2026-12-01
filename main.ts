import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line pitching Solana to someone who has never used the network.
// Fresh angle vs entry 1 (payment speed): throughput / scale —
// thousands of transactions a second, so a whole crowd can use the
// network at once without waiting. No coin, no price, no promised return.
const LINE =
  "Solana handles thousands of transactions a second, so a whole stadium of fans can tap in at once and nobody waits in line.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// The line must be 1-200 characters of non-whitespace UTF-8 text.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${LINE.length} characters, must be 1-200`);
}

mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE, "utf8");
try {
  chmodSync(outFile, 0o644);
} catch {
  // File permissions are best-effort; never fail the run over chmod,
  // and never chmod the output directory itself.
}
