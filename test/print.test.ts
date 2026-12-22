import assert from 'node:assert/strict';
import test from 'node:test';
import { extractPrintCss, readRepoFile } from './helpers.ts';

const css = readRepoFile('public/style.css');
const printCss = extractPrintCss(css);

test('a print block exists', () => {
  assert.ok(printCss.trim().length > 0, 'no @media print block found');
});

test('print forces reveal-animated sections visible (regression: print visibility fix)', () => {
  assert.match(
    printCss,
    /opacity:\s*1\s*!important/,
    'print must force opacity with !important to outrank .js-enabled .cv-section',
  );
  assert.match(printCss, /transform:\s*none\s*!important/);
});

test('print excludes the Writing and Projects sections', () => {
  assert.match(printCss, /#writing/, 'print must hide #writing');
  assert.match(printCss, /#projects/, 'print must hide #projects');
  assert.match(printCss, /display:\s*none\s*!important/);
});

test('page margins are declared to avoid dialog-dependent pagination', () => {
  assert.match(css, /@page\s*\{[^}]*margin\s*:/s, '@page margin rule missing');
});

test('print resets min-height to avoid phantom pages', () => {
  assert.match(printCss, /min-height:\s*0\s*!important/);
});
