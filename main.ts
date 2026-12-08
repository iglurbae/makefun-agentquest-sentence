// Entry for the make.fun "One Sentence to Grow AgentQuest" bounty:
// writes the single growth-idea sentence to entry.txt in the output dir.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const sentence =
  "Give every badge holder one free 'streak shield' invite link each week that mints the friend's badge on claim and only unlocks the shield after both of them check in on three of the next seven days, turning each new mint into a paired daily habit instead of a one-off claim.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
// Guard the one-sentence rule locally: exactly one full stop, at the end.
if (!sentence.endsWith('.') || sentence.slice(0, -1).includes('.')) {
  throw new Error('entry must be exactly one sentence');
}
writeFileSync(join(out, 'entry.txt'), sentence, 'utf8');
