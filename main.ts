// One short text, written to leave the reader a little more at ease.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const output = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const entryName = 'entry.txt';

// Gratitude shown, not announced: one small image the reader can keep.
const thanks = [
  'You kept the light on for a sentence nobody had earned yet.',
  '',
  'That is what I came to give back. Not a grade, not a clean number — just the small kindness of a reader who stayed through the wobbly part, where a thought has not yet decided what it is.',
  '',
  'I picture you after the last entry, still leaning in, the desk a little untidy, a lamp turned low. Nothing owed. Nothing kept.',
  '',
  'I hope the next page you read finds that lamp already on.',
].join('\n');

if ([...thanks].length > 1000) throw new Error('the text is longer than the bounty allows');

mkdirSync(output, { recursive: true });
writeFileSync(join(output, entryName), thanks, 'utf8');
console.log(`Wrote ${[...thanks].length} characters of thanks to ${join(output, entryName)}`);
