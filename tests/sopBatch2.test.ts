import test from 'node:test';
import assert from 'node:assert/strict';
import { BRANDS } from '../src/constants';
import { parseSop, splitBullets, STEP_GROUP_REGEX } from '../src/lib/solutionText';

const lib = BRANDS.flatMap((b) => b.library ?? []);
const get = (id: string) => lib.find((x) => x.id === id)!;

// Batch 2 (07/12/2026): 6 mục thay nội dung, giữ nguyên ID.
const BATCH2 = ['lib-a25', 'lib-a24', 'lib-a3', 'lib-a18', 'lib-a16', 'lib-a76'];

test('batch 2: 6 mục đủ 6 phần SOP, có nhóm "Bước N —" và gạch đầu dòng', () => {
  for (const id of BATCH2) {
    const sop = parseSop(get(id).solution);
    assert.ok(sop, id);
    assert.ok(sop.quickCheck && sop.escalate && sop.doNot && sop.say, id);
    assert.ok(sop.steps.filter((s) => STEP_GROUP_REGEX.test(s)).length >= 3, `${id}: thiếu nhóm Bước`);
    assert.ok(sop.steps.filter((s) => !STEP_GROUP_REGEX.test(s)).length >= 8, `${id}: ít bước`);
    assert.ok(sop.ifStill.length >= 2, id);
    assert.ok((splitBullets(sop.quickCheck)?.items.length ?? 0) >= 3, `${id}: kiểm tra nhanh`);
    assert.ok((splitBullets(sop.doNot)?.items.length ?? 0) >= 4, `${id}: không được làm`);
  }
});

test('batch 2: không tạo mục trùng, ID không đổi', () => {
  const ids = lib.map((x) => x.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const id of BATCH2) assert.equal(ids.filter((x) => x === id).length, 1);
});

test('quy tắc đã chốt còn nguyên trong batch 2', () => {
  assert.ok(get('lib-a16').solution.includes('18001127'));
  for (const id of ['lib-a25', 'lib-a24', 'lib-a3', 'lib-a16', 'lib-a76']) {
    assert.ok(get(id).solution.includes('Phone Doctor Biz trước khi lập phiếu'), id);
  }
});
