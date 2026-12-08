import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
const line = "Two stars: great light, but he drowns me, forgets me for a month, then drowns me again. I'd photosynthesize elsewhere if I had legs.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
