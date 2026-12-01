// Boost X daily entry: hands POSTS.json to the grader's output directory.
// The house reads POSTS.json from the repository itself; this program only
// copies the same file to /output so the run completes cleanly. It reads the
// copy back and refuses to exit 0 on a malformed list, so a bad POSTS.json
// fails loudly here instead of silently at grading time.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
const src = join(botDir, "POSTS.json");
const dst = join(outDir, "POSTS.json");
copyFileSync(src, dst);
const listed = JSON.parse(readFileSync(dst, "utf8"));
if (!Array.isArray(listed.posts) || listed.posts.length < 1 || listed.posts.length > 4) {
  throw new Error("POSTS.json must list 1 to 4 posts");
}
