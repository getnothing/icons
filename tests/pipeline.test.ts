// @vitest-environment node
import { createHash } from 'node:crypto';
import { mkdtemp, readFile, readdir, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { expect, it } from 'vitest';

import metadata from '../dist/metadata.json';
import { generate, packageRoot } from '../scripts/generate.ts';
import staging from '../staging/manifest.json';

async function generationHash(root: string) {
  const files = (await readdir(root, { recursive: true, withFileTypes: true }))
    .filter((entry) => entry.isFile())
    .map((entry) => join(entry.parentPath, entry.name))
    .sort();
  const hash = createHash('sha256');
  for (const file of files) {
    hash.update(file.slice(root.length));
    hash.update(await readFile(file));
  }
  return hash.digest('hex');
}

// Regenerates into a temporary directory: the build's .generated/ may be read by other tasks running alongside.
it('regenerates byte-identical source and metadata', async () => {
  const output = await mkdtemp(join(tmpdir(), 'icons-generate-'));
  try {
    await generate(output);
    expect(await generationHash(output)).toBe(await generationHash(join(packageRoot, '.generated')));
  } finally {
    await rm(output, { recursive: true, force: true });
  }
});

it('keeps incomplete supplemental icons out of every published surface', async () => {
  expect(staging).toHaveLength(2);
  const entry = await readFile(join(packageRoot, 'dist/index.js'), 'utf8');
  const dynamic = await readFile(join(packageRoot, 'dist/dynamic.js'), 'utf8');
  for (const icon of staging) {
    expect(metadata.some((published) => published.name === icon.name)).toBe(false);
    expect(entry).not.toContain(`/icons/${icon.name}.js`);
    expect(dynamic).not.toContain(`/icons/${icon.name}.js`);
  }
});
