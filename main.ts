import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const entry = "Warning: Sleeps badly, then complains about being tired as if this were a surprise to everyone, including itself.";
mkdirSync(O, { recursive: true });
writeFileSync(O + '/entry.txt', entry);
// Gate read-back: sealed scorer requires 1-180 chars, at most 25 words, one line.
const back = readFileSync(O + '/entry.txt', 'utf8');
const words = back.split(' ').length;
if (back.length < 1 || back.length > 180 || words > 25 || back.includes('\n')) throw new Error('gate failed: ' + back.length + ' chars, ' + words + ' words');
