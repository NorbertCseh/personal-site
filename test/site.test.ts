import assert from 'node:assert/strict';
import test from 'node:test';
import { resume } from '../src/data/resume.ts';
import { extractJsonLd, readRepoFile, repoFileExists } from './helpers.ts';

let cached: string | undefined;
function cvHtml(): string {
  if (cached === undefined) {
    assert.ok(
      repoFileExists('dist/index.html'),
      'dist/index.html missing — run `npm test` (it builds first) or `npm run build`',
    );
    cached = readRepoFile('dist/index.html');
  }
  return cached;
}

test('document head: lang, title, description, canonical', () => {
  const html = cvHtml();
  assert.match(html, /<html lang="en">/);
  const title = html.match(/<title>(.*?)<\/title>/s)?.[1];
  assert.ok(title?.includes(resume.name), 'title includes the name');
  assert.match(html, /<meta name="description" content="[^"]+">/);
  const canonical = html.match(/<link rel="canonical" href="([^"]+)">/)?.[1];
  assert.ok(canonical?.startsWith('https://'), 'canonical is absolute https');
});

test('social meta tags are complete', () => {
  const html = cvHtml();
  for (const prop of [
    'og:title',
    'og:description',
    'og:type',
    'og:url',
    'og:image',
    'og:image:width',
    'og:image:height',
    'og:image:alt',
  ]) {
    assert.ok(html.includes(`property="${prop}"`), `missing ${prop}`);
  }
  assert.match(html, /<meta name="twitter:card" content="[^"]+">/);
  assert.ok(
    html.includes('name="twitter:image:alt"'),
    'missing twitter:image:alt',
  );
});

test('JSON-LD ProfilePage is valid and complete', () => {
  const blocks = extractJsonLd(cvHtml());
  assert.equal(blocks.length, 1, 'exactly one JSON-LD block');
  const data = blocks[0];
  assert.equal(data['@type'], 'ProfilePage');
  const person = data.mainEntity;
  assert.equal(person['@type'], 'Person');
  assert.equal(person.name, resume.name);
  assert.ok(person.jobTitle, 'jobTitle present');
  assert.ok(
    Array.isArray(person.sameAs) && person.sameAs.length > 0,
    'sameAs present',
  );
});

test('landmarks: header and footer sit outside main', () => {
  const html = cvHtml();
  const header = html.indexOf('<header');
  const main = html.indexOf('<main');
  const mainEnd = html.indexOf('</main>');
  const footer = html.indexOf('<footer');
  assert.ok(header !== -1 && main !== -1 && footer !== -1, 'landmarks exist');
  assert.ok(header < main, 'header before main (banner landmark)');
  assert.ok(mainEnd < footer, 'footer after main (contentinfo landmark)');
});

test('skip link targets an existing focusable main', () => {
  const html = cvHtml();
  const href = html.match(/<a class="skip-link" href="#([^"]+)">/)?.[1];
  assert.ok(href, 'skip link present');
  assert.ok(html.includes(`id="${href}"`), `skip target #${href} exists`);
  assert.match(
    html,
    new RegExp(`<main id="${href}" tabindex="-1"`),
    'main is focusable via tabindex=-1',
  );
});

test('every section is labelled by its heading', () => {
  const html = cvHtml();
  const sectionCount = (html.match(/<section class="cv-section"/g) ?? [])
    .length;
  assert.ok(sectionCount > 0, 'sections exist');
  const labelled = [
    ...html.matchAll(/<section[^>]*aria-labelledby="([^"]+)"/g),
  ].map((m) => m[1]);
  assert.equal(
    labelled.length,
    sectionCount,
    'every section has aria-labelledby',
  );
  for (const id of labelled) {
    assert.ok(html.includes(`id="${id}"`), `heading id ${id} exists`);
  }
});

test('images have alt text and external links are noopener', () => {
  const html = cvHtml();
  const imgs = [...html.matchAll(/<img\b[^>]*>/g)].map((m) => m[0]);
  assert.ok(imgs.length > 0, 'images exist');
  for (const img of imgs) {
    assert.ok(/alt="[^"]*"/.test(img), `img missing alt: ${img}`);
  }
  const anchors = [...html.matchAll(/<a\b[^>]*>/g)].map((m) => m[0]);
  const external = anchors.filter((a) => a.includes('target="_blank"'));
  assert.ok(external.length > 0, 'expected some external links');
  for (const a of external) {
    assert.ok(
      a.includes('rel="noopener noreferrer"'),
      `external link missing noopener: ${a}`,
    );
  }
});

test('writing entries have built article pages with BlogPosting data', () => {
  for (const entry of resume.sections.writing.entries) {
    const pagePath = `dist${entry.url}/index.html`;
    assert.ok(repoFileExists(pagePath), `missing built page ${pagePath}`);
    const article = readRepoFile(pagePath);
    const blocks = extractJsonLd(article);
    assert.equal(blocks[0]?.['@type'], 'BlogPosting', `${entry.url} JSON-LD`);
    const canonical = article.match(
      /<link rel="canonical" href="([^"]+)">/,
    )?.[1];
    assert.ok(canonical?.endsWith(entry.url), `canonical matches ${entry.url}`);
    assert.ok(article.includes('class="back-link"'), 'back link to CV');
  }
});
