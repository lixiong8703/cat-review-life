// Entry for make.fun competition
// "Your Cat's One-Line Review of Your Life Choices"
// (u-azazex-your-cat-s-one-line-review-of-your-life-101bca70).
// Writes the cat's one-line review to entry.txt in the output directory
// (MAKEFUN_OUTPUT_DIR, default /output), with no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "He chases promotions like I chase the red dot, except I know mine is fake.";

function validate(line: string): void {
  if (line.includes("\n") || line.includes("\r")) {
    console.error("entry must be a single line");
    process.exit(1);
  }
  if (line.length < 1 || line.length > 199) {
    console.error(`entry must be 1-199 characters, got ${line.length}`);
    process.exit(1);
  }
  if (line.trim().length === 0) {
    console.error("entry must not be only whitespace");
    process.exit(1);
  }
}

function main(): void {
  validate(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
}

main();
