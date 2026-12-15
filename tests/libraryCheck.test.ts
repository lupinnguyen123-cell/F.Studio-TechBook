import test from 'node:test';
import assert from 'node:assert/strict';
import { checkLibrary } from '../src/lib/libraryCheck';
import { VISIBLE_BRANDS } from '../src/constants';

const item = (id: string, symptom: string, keywords = ['a', 'b', 'c'], extra: object = {}) => ({
  id,
  device: 'iPhone',
  symptom,
  diagnosis: 'x',
  solution: 'y',
  keywords,
  ...extra,
});

test('mục hợp lệ → không có vấn đề', () => {
  const r = checkLibrary([item('lib-1', 'Mất True Tone'), item('lib-2', 'Không sạc được')]);
  assert.equal(r.total, 2);
  assert.deepEqual(r.issues, []);
});

test('bắt trùng mã, tiêu đề gần trùng, thiếu nội dung, dưới 3 từ khóa', () => {
  const r = checkLibrary([
    item('lib-1', 'iPhone mất True Tone!'),
    item('lib-1', 'Khác hẳn'),
    item('lib-3', 'iphone  MẤT true tone'),
    item('lib-4', 'Ít từ khóa', ['a', 'b']),
    item('lib-5', 'Thiếu cách làm', ['a', 'b', 'c'], { solution: '  ' }),
  ]);
  const kinds = r.issues.map((i) => `${i.kind}:${i.ids.join('+')}`).sort();
  assert.deepEqual(kinds, [
    'duplicate-id:lib-1',
    'few-keywords:lib-4',
    'missing-field:lib-5',
    'near-duplicate:lib-1+lib-3',
  ]);
  for (const i of r.issues) assert.ok(i.message.length > 0);
});

test('thư viện thật hiện tại: không có lỗi nặng (trùng mã / thiếu nội dung)', () => {
  const all = VISIBLE_BRANDS.flatMap((b) => b.library ?? []);
  const r = checkLibrary(all);
  assert.ok(r.total > 200);
  assert.deepEqual(r.issues.filter((i) => i.kind === 'duplicate-id' || i.kind === 'missing-field'), []);
});
