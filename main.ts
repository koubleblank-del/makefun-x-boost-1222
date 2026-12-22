// A working entry for a make.fun boost-posts bounty (Node 22, standard library only): it copies POSTS.json from the
// repository root to /output/POSTS.json and exits 0, which is all the program has to do. The entry is the posts
// themselves: posts of your own on X, all from one account, each quoting or replying directly to a different one of
// make.fun's newest posts on x.com/makefunai, make.fun or @makefunai and your play code in each one's own words; the
// house reads POSTS.json from the repository, and their reposts, quotes and likes from X. Nothing this program writes is scored.
//
// The POSTS.json this starter ships holds a placeholder address, so the house refuses it as it stands, before grading.
// Replace it with your posts' addresses before you submit.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

// Our own guard before handing in: the list must name 1 to 4 distinct X post
// addresses, so a placeholder or a duplicated link fails loudly here instead
// of silently at grading time.
function checkPostList(dir: string): void {
  const parsed = JSON.parse(readFileSync(join(dir, 'POSTS.json'), 'utf8')) as { posts?: unknown };
  const posts = parsed.posts;
  if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
    throw new Error('POSTS.json must list between 1 and 4 posts');
  }
  const seen = new Set<string>();
  for (const post of posts) {
    if (typeof post !== 'string' || !/^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/.test(post)) {
      throw new Error(`not an X post address: ${String(post)}`);
    }
    if (seen.has(post)) throw new Error(`duplicate post in list: ${post}`);
    seen.add(post);
  }
  console.log(`handing in ${posts.length} boost post(s)`);
}

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  checkPostList(BOT_DIR);
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
