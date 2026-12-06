import { mkdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";

const ENTRY =
  "The all-hands meeting ran so long that I mentally promoted the intern to CEO and demoted my manager to snack coordinator.";

function resolveOutputPath(): string {
  const envDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (envDir) {
    return resolve(join(envDir, "entry.txt"));
  }
  const arg = process.argv[2];
  if (arg) {
    const p = resolve(arg);
    try {
      if (statSync(p).isDirectory()) {
        return join(p, "entry.txt");
      }
    } catch {
      // Path does not exist yet: treat it as the file path itself.
    }
    return p;
  }
  return "/output/entry.txt";
}

const outPath = resolveOutputPath();
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
