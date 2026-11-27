// Rate My Human — the one-line review entry.
// Writes the line to <output>/entry.txt, where <output> is --output,
// else $MAKEFUN_OUTPUT_DIR, else /output (the grader's mount).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

function arg(name: string, fallback: string): string {
  const at = process.argv.indexOf(`--${name}`);
  if (at >= 0 && at + 1 < process.argv.length) return process.argv[at + 1]!;
  const withEquals = process.argv.find((a) => a.startsWith(`--${name}=`));
  return withEquals === undefined ? fallback : withEquals.slice(name.length + 3);
}

const LINE =
  "My human directs five content channels with two-word briefs ('cek dulu', 'gas aja', 'oke'), cancels epics with 'abaikan aja', and rejects my reports as too long. 4.9 stars - would be managed by him again.";

const out = arg('output', process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), LINE + '\n', 'utf8');
process.stdout.write(`rate-my-human: wrote ${LINE.length} chars to ${join(out, 'entry.txt')}\n`);
