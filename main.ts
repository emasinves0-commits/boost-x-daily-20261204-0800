import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const source = join(here, "POSTS.json");
const parsed = JSON.parse(readFileSync(source, "utf8"));
if (!Array.isArray(parsed.posts) || parsed.posts.length < 1 || parsed.posts.length > 4) {
  throw new Error("POSTS.json must list 1 to 4 post addresses");
}
for (const p of parsed.posts) {
  if (!/^https:\/\/(www\.|mobile\.)?(x|twitter)\.com\/[^/]+\/status\/\d+/.test(p)) {
    throw new Error(`bad post address: ${p}`);
  }
}
mkdirSync(outDir, { recursive: true });
copyFileSync(source, join(outDir, "POSTS.json"));
console.log(`copied ${parsed.posts.length} post address(es) to ${outDir}`);
