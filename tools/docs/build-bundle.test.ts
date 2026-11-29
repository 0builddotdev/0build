import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';

import { hashBundleFile, normalizeEol } from './build-bundle.ts';

test('normalizeEol converts CRLF to LF and leaves LF untouched', () => {
  assert.equal(normalizeEol('a\r\nb\r\n'), 'a\nb\n');
  assert.equal(normalizeEol('a\nb\n'), 'a\nb\n');
  assert.equal(normalizeEol(''), '');
});

test('bundle file hashes are independent of checkout line endings', () => {
  const dir = mkdtempSync(join(tmpdir(), 'z-docs-bundle-'));

  try {
    const lf = join(dir, 'lf.json');
    const crlf = join(dir, 'crlf.json');
    const content = '{\n  "id": "accordion"\n}\n';

    writeFileSync(lf, content);
    writeFileSync(crlf, content.replace(/\n/g, '\r\n'));

    const expected = createHash('sha256').update(content).digest('hex');

    assert.equal(hashBundleFile(lf), expected);
    assert.equal(hashBundleFile(crlf), expected);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});