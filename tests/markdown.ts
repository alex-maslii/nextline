import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const read = (name: string) => readFileSync(join(process.cwd(), 'workflow', name), 'utf8');

const cells = (line: string) =>
  line
    .trim()
    .replace(/^\||\|$/g, '')
    .split('|')
    .map((c) => c.trim());

/** Approved strings by key, without section 12, which waits for the direction. */
export function approvedCopy(): Map<string, string> {
  const [before] = read('copy.md').split(/^## 12\./m);
  const rows = before!
    .split('\n')
    .filter((line) => /^\| [a-z][\w.-]+ \| S\d/.test(line))
    .map(cells);
  return new Map(rows.map(([key, , text]) => [key!, text!]));
}

/** IDs in the "States to build" section. */
export function statesToBuild(): string[] {
  const section = read('state-matrix.md').split('## States to build')[1]!.split('\n## ')[0]!;
  return [...section.matchAll(/^\| (S\d+) \|/gm)].map((m) => m[1]!);
}
