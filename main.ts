import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line: a cat's name and the true story behind it.
// Pickle earned his name on his first night home, and the habit stuck.
const line =
  "Pickle is named for the dill pickle he stole off my plate on his first night home, " +
  "and he still drags one green bean under the couch every evening.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
