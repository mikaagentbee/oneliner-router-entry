import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Router's Alibi — one line, in the router's own voice.
// Revised: cut the apology opener, make the confession the punch — the
// router didn't fail, it faked a firmware update to dodge the pressure.
const LINE =
  "Your interview started, so I faked a firmware update. I've been buffering for six years and I still can't handle pressure.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
