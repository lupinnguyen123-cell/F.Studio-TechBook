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

// ---- Nhiều ảnh (Phần 4): tối đa 5 ảnh, gửi cùng lúc ----
import { parseImageInputs, MAX_IMAGES, MAX_TOTAL_IMAGE_BYTES } from '../src/server/imageInput';

test('nhiều ảnh: nhận đủ 5 ảnh, giữ đúng thứ tự và loại ảnh', () => {
  const r = parseImageInputs([b64(JPEG), b64(PNG), b64(WEBP), b64(JPEG), b64(PNG)]);
  assert.equal(r.ok, true);
  if (r.ok) {
    assert.equal(r.images.length, MAX_IMAGES);
    assert.deepEqual(r.images.map((i) => i.mimeType), ['image/jpeg', 'image/png', 'image/webp', 'image/jpeg', 'image/png']);
  }
});

test('nhiều ảnh: quá 5 ảnh → 400', () => {
  const r = parseImageInputs(Array(MAX_IMAGES + 1).fill(b64(JPEG)));
  assert.equal(r.ok, false);
  if (!r.ok) assert.equal(r.status, 400);
});

test('nhiều ảnh: 1 ảnh hỏng → từ chối cả lượt', () => {
  const r = parseImageInputs([b64(JPEG), b64(Buffer.from('hello world'))]);
  assert.equal(r.ok, false);
});

test('nhiều ảnh: tổng dung lượng vượt giới hạn → 413', () => {
  const big = Buffer.alloc(Math.floor(MAX_TOTAL_IMAGE_BYTES / 3) + 1024);
  Buffer.from(JPEG).copy(big);
  const r = parseImageInputs(Array(4).fill(big.toString('base64')));
  assert.equal(r.ok, false);
  if (!r.ok) assert.equal(r.status, 413);
});

test('nhiều ảnh: vẫn nhận kiểu cũ 1 ảnh (image), không ảnh → mảng rỗng', () => {
  const legacy = parseImageInputs(undefined, b64(JPEG));
  assert.ok(legacy.ok && legacy.images.length === 1);
  const none = parseImageInputs(undefined, undefined);
  assert.ok(none.ok && none.images.length === 0);
  assert.equal(parseImageInputs('khong-phai-mang').ok, false);
});
