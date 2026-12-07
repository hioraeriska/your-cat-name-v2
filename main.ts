import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const opening =
  "Pickle is named for the dill pickle he stole off my plate on his first night home,";

const closing =
  " and he still drags one green bean under the couch every evening.";

writeFileSync(join(outDir, "entry.txt"), opening + closing, "utf8");
