import test from 'node:test';
import assert from 'node:assert/strict';
import { mergeImageDescription, stripImageLine } from '../src/lib/imageDescription';

test('merge into empty', () => {
  assert.equal(mergeImageDescription('', 'iPhone báo lỗi'), '📷 Ảnh: iPhone báo lỗi');
});
test('keeps typed text', () => {
  assert.equal(mergeImageDescription('máy khách nóng', 'X'), 'máy khách nóng\n📷 Ảnh: X');
});
test('replaces old image line', () => {
  assert.equal(mergeImageDescription('ghi chú\n📷 Ảnh: cũ', 'mới'), 'ghi chú\n📷 Ảnh: mới');
});
test('tolerates CRLF and trims description', () => {
  assert.equal(mergeImageDescription('a\r\n📷 Ảnh: cũ\r\n', '  mới \n'), 'a\n📷 Ảnh: mới');
});
test('strip', () => {
  assert.equal(stripImageLine('ghi chú\n📷 Ảnh: cũ'), 'ghi chú');
  assert.equal(stripImageLine('📷 Ảnh: cũ'), '');
});
test('collapses multi-line description', () => {
  assert.equal(mergeImageDescription('ghi chú', 'dòng 1\n dòng 2'), 'ghi chú\n📷 Ảnh: dòng 1 dòng 2');
});
