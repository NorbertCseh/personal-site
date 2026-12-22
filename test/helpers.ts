import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

export const root = join(import.meta.dirname, '..');

export function readRepoFile(rel: string): string {
  return readFileSync(join(root, rel), 'utf8');
}

export function repoFileExists(rel: string): boolean {
  return existsSync(join(root, rel));
}

/** Concatenate the contents of every @media print block in a stylesheet. */
export function extractPrintCss(css: string): string {
  const blocks: string[] = [];
  let idx = css.indexOf('@media print');
  while (idx !== -1) {
    const open = css.indexOf('{', idx);
    let depth = 0;
    let end = -1;
    for (let i = open; i < css.length; i++) {
      if (css[i] === '{') depth++;
      else if (css[i] === '}') {
        depth--;
        if (depth === 0) {
          end = i;
          break;
        }
      }
    }
    if (end === -1) throw new Error('Unbalanced braces in @media print block');
    blocks.push(css.slice(open + 1, end));
    idx = css.indexOf('@media print', end);
  }
  return blocks.join('\n');
}

/** Parse every JSON-LD script block in built HTML. */
export function extractJsonLd(html: string): any[] {
  const matches = [
    ...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs),
  ];
  return matches.map((m) => JSON.parse(m[1]));
}
