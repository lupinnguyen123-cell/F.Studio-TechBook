import test from 'node:test';
import assert from 'node:assert/strict';
import { BRANDS } from '../src/constants';
import { parseSop, parseBlocks, STEP_GROUP_REGEX } from '../src/lib/solutionText';

const ulCount = (text: string) =>
  parseBlocks(text).reduce((n, b) => n + (b.type === 'ul' || b.type === 'ol' ? b.items.length : 0), 0);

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
    assert.ok(ulCount(sop.quickCheck) >= 3, `${id}: kiểm tra nhanh`);
    assert.ok(ulCount(sop.doNot) >= 4, `${id}: không được làm`);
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

// Batch 1 (07/12/2026): 6 mục đầu tiên theo khuôn SOP, giữ nguyên ID.
const BATCH1 = ['lib-a241', 'lib-a239', 'lib-a240', 'lib-a242', 'lib-a243', 'lib-a4'];

test('batch 1: 6 mục đủ 6 phần SOP, có nhóm "Bước N —"; bảng quyết định đọc được', () => {
  for (const id of BATCH1) {
    const sop = parseSop(get(id).solution);
    assert.ok(sop, id);
    assert.ok(sop.steps.filter((s) => STEP_GROUP_REGEX.test(s)).length >= 3, `${id}: thiếu nhóm Bước`);
    assert.ok(sop.ifStill.length >= 1 && sop.escalate && sop.doNot && sop.say, id);
  }
  for (const id of ['lib-a241', 'lib-a239', 'lib-a242']) {
    const table = parseBlocks(parseSop(get(id).solution)!.quickCheck).find((b) => b.type === 'table');
    assert.ok(table && table.type === 'table' && table.rows.length >= 2, `${id}: thiếu bảng`);
  }
});

test('batch 1: quy tắc đã chốt còn nguyên', () => {
  assert.ok(get('lib-a239').solution.includes('18001127'));
  assert.ok(get('lib-a240').solution.includes('luôn giữ tối thiểu 30% dung lượng trống. Dung lượng trống dưới 25GB thường cập nhật lỗi'));
  assert.ok(get('lib-a242').solution.includes('Không ép kính riêng tại shop'));
  assert.ok(get('lib-a241').solution.includes('Không hứa khôi phục được 100% dữ liệu'));
});
