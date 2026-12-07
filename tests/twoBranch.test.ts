import test from 'node:test';
import assert from 'node:assert/strict';
import { validateAnalyzePayload, MAX_CLARIFY_ROUNDS } from '../src/server/geminiAnalysis';
import { validateMatchPayload } from '../src/server/geminiMatch';
import { needsReview } from '../src/lib/feedbackBatch';
import { parseSop, extractSources, buildSopSolution } from '../src/lib/solutionText';
import type { FeedbackRecord } from '../src/hooks/useFeedback';

const fullAnswer = {
  sources: ['Thư viện lib-a24: iPhone báo SOS', 'Thư viện lib-a999: bịa', 'Apple Support: Nếu iPhone không có sóng'],
  quickCheck: 'Nhìn góc phải màn hình.',
  steps: ['Vào Cài đặt > Di động, bật dòng SIM.', 'Khởi động lại máy. Xem https://bịa.com'],
  ifStill: ['Đặt lại cài đặt mạng.'],
  escalate: 'Dừng khi đã thử SIM khác; chạy Phone Doctor Biz trước khi lập phiếu.',
  doNot: 'Không xóa eSIM của khách.',
  say: '"Dạ em kiểm tra trước nha anh/chị."',
};

test('nhánh 2: thiếu bối cảnh → hỏi lại tối đa 3 câu, không trả lời', () => {
  const r = validateAnalyzePayload({ needMoreInfo: true, questions: ['Máy gì?', 'iOS bao nhiêu?', 'Đã thử gì?', 'Thừa'] }, 0, new Set());
  assert.ok(!('error' in r) && r.kind === 'clarify');
  assert.equal(r.questions.length, 3);
  assert.equal(r.round, 1);
});

test('nhánh 2: hết lượt hỏi thì không được hỏi thêm', () => {
  const r = validateAnalyzePayload({ needMoreInfo: true, questions: ['Máy gì?'], answer: fullAnswer }, MAX_CLARIFY_ROUNDS, new Set(['lib-a24']));
  assert.ok(!('error' in r) && r.kind === 'answer');
});

test('nhánh 2: câu trả lời theo khuôn SOP, có nguồn, lọc id bịa và link', () => {
  const r = validateAnalyzePayload({ needMoreInfo: false, answer: fullAnswer }, 1, new Set(['lib-a24']));
  assert.ok(!('error' in r) && r.kind === 'answer');
  const sop = parseSop(r.result);
  assert.ok(sop, 'phải đúng khuôn SOP 6 phần');
  assert.equal(sop.steps.length, 2);
  assert.ok(!r.result.includes('http'));
  const sources = extractSources(r.result);
  assert.deepEqual(sources, ['Thư viện lib-a24: iPhone báo SOS', 'Apple Support: Nếu iPhone không có sóng']);
});

test('nhánh 2: thiếu bước / điểm dừng / điều cấm → báo lỗi, không trả nửa vời', () => {
  const r = validateAnalyzePayload({ needMoreInfo: false, answer: { ...fullAnswer, escalate: '' } }, 1, new Set());
  assert.ok('error' in r);
});

test('nhánh 1: match chỉ trả id + độ khớp, không có chữ AI viết lại', () => {
  const r = validateMatchPayload(
    { matches: [{ id: 'lib-a24', confidence: 'high', reason: 'khớp' }, { id: 'lib-bia', confidence: 'high', reason: '' }], script: 'AI viết lại' },
    new Set(['lib-a24'])
  );
  assert.equal(r.matches.length, 1);
  assert.ok(!('script' in r));
});

test('danh sách chờ duyệt: AI + Hết lỗi vào; AI + Không hết lỗi không vào', () => {
  const base: FeedbackRecord = { id: '1', timestamp: 0, brandId: 'Apple', description: 'x', source: 'ai', result: 'r', outcome: 'resolved' };
  assert.equal(needsReview(base), true);
  assert.equal(needsReview({ ...base, outcome: 'unresolved' }), false);
  assert.equal(needsReview({ ...base, source: 'library', outcome: 'unresolved' }), true);
  assert.equal(needsReview({ ...base, source: 'library', outcome: 'resolved' }), false);
});

test('buildSopSolution không kèm nguồn vẫn đọc được bằng parseSop', () => {
  const s = buildSopSolution({ quickCheck: 'a', steps: ['b'], ifStill: ['c'], escalate: 'd', doNot: 'e', say: 'f' });
  assert.ok(parseSop(s));
  assert.deepEqual(extractSources(s), []);
});
