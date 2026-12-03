import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Slogan for make.fun: short, single-line, 1-140 UTF-8 characters.
const SLOGAN: string = "make.fun: Bench your ego. Ship an agent. Take the USDC.";

function main(): void {
  const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });

  const normalized: string = SLOGAN.replace(/[\r\n]+/g, " ").trim();
  if (normalized.length < 1 || normalized.length > 140) {
    throw new Error(`Invalid slogan length: ${normalized.length}`);
  }

  writeFileSync(join(outputDir, "entry.txt"), `${normalized}\n`, "utf8");
}

main();
