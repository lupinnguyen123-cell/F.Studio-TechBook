import test from 'node:test';
import assert from 'node:assert/strict';
import { parseSop, extractScriptMain, isSopSolution } from '../src/lib/solutionText';
import { BRANDS } from '../src/constants';

const all = BRANDS.flatMap((b) => b.library ?? []);
const byId = (id: string) => {
  const it = all.find((x) => x.id === id);
  assert.ok(it, `thiếu ${id}`);
  return it;
};

test('mục SOP tách đủ 6 phần, bước đánh số tách thành mảng', () => {
  const sop = parseSop(byId('lib-a25').solution);
  assert.ok(sop);
  assert.match(sop.quickCheck, /sao lưu/);
  assert.ok(sop.steps.length >= 3);
  assert.ok(sop.ifStill.length >= 1);
  assert.match(sop.escalate, /Phone Doctor Biz trước khi lập phiếu bảo hành/);
  assert.match(sop.doNot, /Không bấm Khôi phục \/ Restore/);
  assert.ok(!sop.say.startsWith('"'));
});

test('mục khuôn cũ không bị nhận là SOP', () => {
  assert.equal(isSopSolution(byId('lib-a1').solution), false);
});

test('extractScriptMain cắt câu nhắc backup ở cả 2 khuôn', () => {
  for (const id of ['lib-a4', 'lib-a24']) {
    const main = extractScriptMain(byId(id).solution);
    assert.ok(main);
    assert.ok(!main.includes('Anh/chị nhớ giúp em backup dữ liệu'), id);
  }
});

test('splitNumbered: dòng "Bước N — …" là phần tử riêng, đánh số lại trong nhóm', async () => {
  const { splitNumbered, parseBlocks } = await import('../src/lib/solutionText');
  assert.deepEqual(splitNumbered('Bước 1 — A\n1. a1\n2. a2\nBước 2 — B\n1. b1'), ['Bước 1 — A', 'a1', 'a2', 'Bước 2 — B', 'b1']);
  assert.deepEqual(parseBlocks('- x\n- y'), [{ type: 'ul', items: ['x', 'y'] }]);
  assert.deepEqual(parseBlocks('đoạn thường'), [{ type: 'p', text: 'đoạn thường' }]);
  assert.deepEqual(parseBlocks('Chốt:\n| A | B |\n|---|---|\n| 1 | 2 |\n1. m\n2. n'), [
    { type: 'p', text: 'Chốt:' },
    { type: 'table', header: ['A', 'B'], rows: [['1', '2']] },
    { type: 'ol', items: ['m', 'n'] },
  ]);
});
