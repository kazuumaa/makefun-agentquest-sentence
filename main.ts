// One Sentence to Grow AgentQuest
// Entry program: writes a single original growth idea for AgentQuest
// (more badge mints, more daily check-ins) to entry.txt.
//
// The sentence is one idea, carried through: daily check-ins mint a
// collectible fragment, and a full set of consecutive fragments fuses
// into a rare badge. The cause is visible to the player: every missed
// day delays a mint they are already working toward, so the loop pulls
// them back daily and mints a badge every week it completes.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Let each daily check-in mint a 'streak shard' badge fragment, and let seven shards from seven consecutive days fuse into a rare weekly badge on the player's profile, so every missed day visibly delays a mint players are working toward.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 240 characters,
// not only white space. Write exactly one line, with no trailing newline.
const text = SENTENCE.trim();
if (text.length < 1 || text.length > 240) {
  throw new Error(`sentence is ${text.length} characters, must be 1-240`);
}
if (text.includes("\n") || text.includes("\r")) {
  throw new Error("sentence must be a single line");
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, text, "utf8");

// Self-verify: read the file back and confirm it holds exactly the
// intended sentence, with no trailing newline added by the write.
const written = readFileSync(outPath, "utf8");
if (written !== text) {
  throw new Error("entry.txt does not match the intended sentence");
}
