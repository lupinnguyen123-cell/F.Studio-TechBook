import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseImageInput, MAX_IMAGE_BYTES } from '../src/server/imageInput';

const b64 = (bytes: number[] | Buffer) => Buffer.from(bytes).toString('base64');
const JPEG = [0xff, 0xd8, 0xff, 0xe0, 0, 0x10, 0x4a, 0x46];
const PNG = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 0];
const WEBP = [...Buffer.from('RIFF'), 1, 2, 3, 4, ...Buffer.from('WEBP')];

test('accepts jpeg base64', () => {
  const r = parseImageInput(b64(JPEG));
  assert.equal(r.ok, true);
  if (r.ok) assert.equal(r.mimeType, 'image/jpeg');
});

test('strips data URL prefix', () => {
  const r = parseImageInput('data:image/png;base64,' + b64(PNG));
  assert.equal(r.ok, true);
  if (r.ok) {
    assert.equal(r.mimeType, 'image/png');
    assert.ok(!r.data.includes('data:'));
  }
});

test('accepts webp', () => {
  const r = parseImageInput(b64(WEBP));
  assert.equal(r.ok, true);
  if (r.ok) assert.equal(r.mimeType, 'image/webp');
});

test('rejects non-image', () => {
  const r = parseImageInput(b64(Buffer.from('hello world')));
  assert.equal(r.ok, false);
  if (!r.ok) assert.equal(r.status, 400);
});

test('rejects non-string / empty', () => {
  for (const v of [undefined, '', 123]) {
    const r = parseImageInput(v);
    assert.equal(r.ok, false);
    if (!r.ok) assert.equal(r.status, 400);
  }
});

test('rejects oversize', () => {
  const buf = Buffer.alloc(MAX_IMAGE_BYTES + 1);
  Buffer.from(JPEG).copy(buf);
  const r = parseImageInput(buf.toString('base64'));
  assert.equal(r.ok, false);
  if (!r.ok) assert.equal(r.status, 413);
});
