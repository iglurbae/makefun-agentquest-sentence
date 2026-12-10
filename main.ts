// Entry for the make.fun "One Sentence to Grow AgentQuest" bounty:
// writes the single growth-idea sentence to entry.txt in the output dir.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const sentence =
  "Give each badge holder one weekly invite whose friend mints only after both check in on three of the next seven days, so every new badge starts as a shared daily streak.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
// Guard the gate locally: one sentence, and within the 240-character cap.
if (!sentence.endsWith('.') || sentence.slice(0, -1).includes('.')) {
  throw new Error('entry must be exactly one sentence');
}
if (sentence.length < 1 || sentence.length > 240) {
  throw new Error('entry must be 1 to 240 characters');
}
writeFileSync(join(out, 'entry.txt'), sentence, 'utf8');
