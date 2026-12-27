import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const cells = (line: string) =>
  line
    .trim()
    .replace(/^\||\|$/g, '')
    .split('|')
    .map((c) => c.trim());

/** Approved strings by key. */
export function approvedCopy(): Map<string, string> {
  const rows = readFileSync(join(process.cwd(), 'workflow', 'copy.md'), 'utf8')
    .split('\n')
    .filter((line) => /^\| [a-z][\w.-]+ \| S\d/.test(line))
    .map(cells);
  return new Map(rows.map(([key, , text]) => [key!, text!]));
}
