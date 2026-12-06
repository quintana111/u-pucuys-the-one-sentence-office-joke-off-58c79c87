// Entry contract: writes one 121-byte sentence to entry.txt (no trailing
// newline). Output path: MAKEFUN_OUTPUT_DIR -> argv[2] -> /output/entry.txt.
import { existsSync, mkdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY =
  "The all-hands meeting ran so long that I mentally promoted the intern to CEO and demoted my manager to snack coordinator.";

function outputPath(): string {
  const envDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (envDir) return join(envDir, "entry.txt");
  const arg = process.argv[2];
  if (arg) {
    if (existsSync(arg) && statSync(arg).isDirectory()) {
      return join(arg, "entry.txt");
    }
    return arg;
  }
  return "/output/entry.txt";
}

function main(): void {
  const outPath = outputPath();
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, ENTRY, "utf8");
}

main();
