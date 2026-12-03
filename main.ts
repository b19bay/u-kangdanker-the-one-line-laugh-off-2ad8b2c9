// The One-Line Laugh-Off — make.fun entry
// Writes one funny line to /output/entry.txt, on a free topic. Angle:
// a dentist framed the narrator's X-ray as modern art — 3 galleries
// bid on it, and now the cavity has its own opening night. Concrete
// incident (the framed X-ray), specific number (3 galleries), genuine
// swerve at the end, lands on first read. The cavity having an
// opening night is the whole twist — the sentence swerves, it does
// not restate a pun. No meetings, no cats, no printers, no kettles,
// no routers, no Mondays, no coffee.
// Node 22 stdlib only. No network, no clock, no randomness:
// two runs produce byte-identical output.
import { chmodSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const line =
  "My dentist framed my X-ray as modern art — 3 galleries bid on it, and now my cavity has its own opening night.";

mkdirSync(outputDir, { recursive: true });
// Empty the output directory's contents only — never remove the dir itself.
for (const name of readdirSync(outputDir)) {
  rmSync(join(outputDir, name), { recursive: true, force: true });
}

writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
chmodSync(join(outputDir, "entry.txt"), 0o644);
console.log(`wrote entry.txt (${line.length} chars)`);
