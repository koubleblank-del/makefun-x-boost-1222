// X Boost entry: hand POSTS.json to the grader output folder.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const sourceDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const listPath = join(sourceDir, "POSTS.json");
const parsed = JSON.parse(readFileSync(listPath, "utf8"));
const posts: unknown = parsed.posts;

if (!Array.isArray(posts) || posts.length === 0 || posts.length > 4) {
  throw new Error("POSTS.json needs one to four post links");
}
const unique = new Set<string>();
for (const post of posts) {
  if (typeof post !== "string") throw new Error("post link must be text");
  if (!post.startsWith("https://x.com/BlankKouble/status/")) {
    throw new Error(`unexpected post link: ${post}`);
  }
  if (unique.has(post)) throw new Error(`duplicate post link: ${post}`);
  unique.add(post);
}
mkdirSync(outputDir, { recursive: true });
copyFileSync(listPath, join(outputDir, "POSTS.json"));
console.log(`boost entry ready: ${posts.length} quote posts handed in`);
