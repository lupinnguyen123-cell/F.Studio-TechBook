import test from 'node:test';
import assert from 'node:assert/strict';
import { decideMatchOutcome } from '../src/lib/matchDecision';
import type { KnowledgeItem, MatchResponse } from '../src/types';

const item = (id: string): KnowledgeItem => ({ id, device: 'Apple Watch', symptom: id, diagnosis: '', solution: '', keywords: [] });
const library = [item('lib-1'), item('lib-2'), item('lib-3')];
const res = (verdict: 'found' | 'none', matches: [string, 'high' | 'medium' | 'low'][]): MatchResponse => ({
  verdict,
  matches: matches.map(([id, confidence]) => ({ id, confidence, reason: '' })),
  source: 'library',
  candidateCount: 10,
});

test('khớp cao → mở thẳng mục số 1; danh sách chỉ giữ mục khớp cao (bỏ gợi ý khớp vừa/thấp)', () => {
  const o = decideMatchOutcome(res('found', [['lib-2', 'high'], ['lib-1', 'medium'], ['lib-3', 'high']]), library);
  assert.equal(o.kind, 'library');
  assert.equal(o.kind === 'library' && o.item.id, 'lib-2');
  assert.deepEqual(o.kind === 'library' && o.items.map((i) => i.id), ['lib-2', 'lib-3']);
});

test('Trung chốt 15/12/2026: khớp vừa/thấp → tự hỏi AI luôn, không hiện bảng gợi ý', () => {
  assert.deepEqual(decideMatchOutcome(res('found', [['lib-1', 'medium']]), library), { kind: 'ai' });
  assert.deepEqual(decideMatchOutcome(res('found', [['lib-1', 'low'], ['lib-2', 'low']]), library), { kind: 'ai' });
});

test('không khớp / không có mục / id lạ (lệch phiên bản) → hỏi AI', () => {
  assert.deepEqual(decideMatchOutcome(res('none', []), library), { kind: 'ai' });
  assert.deepEqual(decideMatchOutcome(res('found', []), library), { kind: 'ai' });
  assert.deepEqual(decideMatchOutcome(res('found', [['lib-khong-co', 'high']]), library), { kind: 'ai' });
});
