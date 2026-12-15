import test from 'node:test';
import assert from 'node:assert/strict';
import { buildAnalyzeSchema } from '../src/server/geminiAnalysis';

// Model rẻ (flash-lite) bỏ sót escalate/doNot khi các phần SOP là tùy chọn → 4/5 lượt
// trả lời bị báo "chưa đủ các phần bắt buộc" (đo thật 15/12/2026).
const SOP_FIELDS = ['quickCheck', 'steps', 'ifStill', 'escalate', 'doNot', 'say'];

test('lượt bắt buộc trả lời: khuôn đòi đủ answer và mọi phần SOP, không có câu hỏi', () => {
  const s: any = buildAnalyzeSchema(true);
  assert.ok(s.required.includes('answer'));
  assert.equal(s.properties.questions, undefined);
  for (const f of SOP_FIELDS) assert.ok(s.properties.answer.required.includes(f), f);
  assert.deepEqual(s.properties.answer.propertyOrdering, ['sources', ...SOP_FIELDS]);
});

test('lượt đầu: vẫn được hỏi lại, nhưng nếu có answer thì phải đủ phần SOP', () => {
  const s: any = buildAnalyzeSchema(false);
  assert.deepEqual(s.required, ['needMoreInfo']);
  assert.ok(s.properties.questions);
  for (const f of SOP_FIELDS) assert.ok(s.properties.answer.required.includes(f), f);
});
