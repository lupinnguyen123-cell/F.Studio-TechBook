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
  assert.match(sop.quickCheck, /30 giây/);
  assert.ok(sop.steps.length >= 3);
  assert.ok(sop.ifStill.length >= 1);
  assert.match(sop.escalate, /Phone Doctor Biz/);
  assert.match(sop.escalate, /18001127/);
  assert.match(sop.doNot, /không hứa khôi phục dữ liệu 100%/);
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
