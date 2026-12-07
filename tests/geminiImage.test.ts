import test from 'node:test';
import assert from 'node:assert/strict';
import { parseDescribeReply } from '../src/server/geminiImage';

test('JSON hợp lệ → mô tả', () => {
  const r = parseDescribeReply(JSON.stringify({ isDevice: true, description: ' iPhone báo lỗi ' }));
  assert.deepEqual(r, { ok: true, description: 'iPhone báo lỗi' });
});
test('isDevice false → 422', () => {
  const r = parseDescribeReply(JSON.stringify({ isDevice: false, description: 'ảnh mèo' }));
  assert.equal(r.ok, false);
  assert.equal(!r.ok && r.status, 422);
});
test('mô tả rỗng → 422', () => {
  const r = parseDescribeReply(JSON.stringify({ isDevice: true, description: '  ' }));
  assert.equal(!r.ok && r.status, 422);
});
test('JSON bị cắt/hỏng → 500', () => {
  const r = parseDescribeReply('{"isDevice": true, "description": "iPhone báo');
  assert.equal(!r.ok && r.status, 500);
  assert.equal(parseDescribeReply('').ok, false);
});
test('mô tả quá 500 ký tự → cắt còn 500', () => {
  const r = parseDescribeReply(JSON.stringify({ isDevice: true, description: 'a'.repeat(900) }));
  assert.equal(r.ok && r.description.length, 500);
});
