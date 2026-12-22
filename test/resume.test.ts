import assert from 'node:assert/strict';
import test from 'node:test';
import { resume } from '../src/data/resume.ts';
import { repoFileExists } from './helpers.ts';

test('profile fields are non-empty', () => {
  for (const value of [resume.name, resume.title, resume.location]) {
    assert.ok(
      typeof value === 'string' && value.trim().length > 0,
      'profile field must be a non-empty string',
    );
  }
});

test('contact links are well-formed and external links are flagged', () => {
  assert.ok(resume.contact.length > 0, 'at least one contact link');
  for (const link of resume.contact) {
    assert.ok(link.label.trim().length > 0, 'contact label must be non-empty');
    if (link.href.startsWith('mailto:')) {
      assert.match(link.href, /^mailto:[^@\s]+@[^@\s]+\.[^@\s]+$/);
    } else {
      assert.match(link.href, /^https:\/\//, `contact href ${link.href}`);
      assert.equal(
        link.external,
        true,
        `${link.href} must be flagged external so it renders with rel="noopener noreferrer"`,
      );
    }
  }
});

test('section ids are unique and url-safe', () => {
  const ids = Object.values(resume.sections).map((section) => section.id);
  assert.equal(new Set(ids).size, ids.length, 'duplicate section ids');
  for (const id of ids) {
    assert.match(id, /^[a-z][a-z0-9-]*$/, `unsafe section id ${id}`);
  }
});

test('experience entries are complete', () => {
  const entries = resume.sections.experience.entries;
  assert.ok(entries.length > 0, 'at least one experience entry');
  for (const entry of entries) {
    assert.ok(entry.role.trim(), 'role must be non-empty');
    assert.ok(entry.company.trim(), 'company must be non-empty');
    assert.ok(entry.period.trim(), 'period must be non-empty');
    assert.ok(entry.highlights.length > 0, `${entry.role} has no highlights`);
    for (const highlight of entry.highlights) {
      assert.ok(highlight.trim().length > 0, 'highlight must be non-empty');
    }
  }
});

test('skill groups and education entries are complete', () => {
  for (const group of resume.sections.skills.groups) {
    assert.ok(group.name.trim(), 'skill group name must be non-empty');
    assert.ok(group.skills.trim(), 'skill group skills must be non-empty');
  }
  for (const entry of resume.sections.education.entries) {
    assert.ok(entry.degree.trim(), 'degree must be non-empty');
    assert.ok(entry.institution.trim(), 'institution must be non-empty');
    assert.ok(entry.period.trim(), 'period must be non-empty');
  }
});

test('link entries have consistent flags and resolvable targets', () => {
  const entries = [
    ...resume.sections.writing.entries,
    ...resume.sections.projects.entries,
  ];
  assert.ok(entries.length > 0, 'at least one writing/project link');
  for (const entry of entries) {
    assert.ok(entry.title.trim(), 'link title must be non-empty');
    assert.ok(entry.description.trim(), 'link description must be non-empty');
    if (entry.external) {
      assert.match(entry.url, /^https:\/\//, `${entry.title} external url`);
    } else {
      assert.ok(entry.url.startsWith('/'), `${entry.title} internal url`);
      const pageFile = `src/pages${entry.url}.astro`;
      const indexFile = `src/pages${entry.url}/index.astro`;
      assert.ok(
        repoFileExists(pageFile) || repoFileExists(indexFile),
        `no page found for internal link ${entry.url} (looked for ${pageFile} and ${indexFile})`,
      );
    }
  }
});
