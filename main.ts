import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

process.umask(0o022);

const call =
  "Bitcoin reclaims $52,000 within 48 hours: a 19% weekly washout has exhausted sellers, and spot bids are already defending the $46,000 break.";

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, call + "\n", "utf8");
chmodSync(outFile, 0o644);
