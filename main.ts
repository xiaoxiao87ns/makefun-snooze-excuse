import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The funniest one-line excuse for hitting snooze.
// Specific and human: nobody snoozes because they are "tired" in the
// abstract — they snooze because the dream finally got good and waking
// up feels like being spoiled before the ending.
const excuse =
  "I stayed in bed because my dreams finally had a plot worth finishing and daylight was going to ruin the ending.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse + "\n", "utf8");
