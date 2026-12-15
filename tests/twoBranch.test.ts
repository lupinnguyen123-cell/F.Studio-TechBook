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

test('analyze luôn hỏi AI (15/12/2026): mô tả khớp chắc mục thư viện vẫn không trả mục thư viện', async () => {
  const { analyzeWithGemini } = await import('../src/server/geminiAnalysis');
  const r = await analyzeWithGemini('', { brandId: 'Apple', errorDescription: 'iphone báo sos mất sóng' });
  // Đi vào nhánh AI; key rỗng nên báo chưa cấu hình.
  assert.ok(!r.ok && r.status === 503);
});

test('tư liệu cho AI có chẩn đoán + cách xử lý của mục thư viện, mục dài bị cắt', async () => {
  const { buildReferenceText } = await import('../src/server/geminiAnalysis');
  const { BRANDS } = await import('../src/constants');
  const item = (BRANDS[0].library ?? []).find((i) => i.id === 'lib-a24')!;
  const text = buildReferenceText([item]);
  assert.ok(text.includes('lib-a24'));
  assert.ok(text.includes(item.diagnosis.slice(0, 20).replace(/\s+/g, ' ').trim().slice(0, 10)));
  const long = buildReferenceText([{ ...item, diagnosis: 'x'.repeat(5000), solution: 'y'.repeat(5000) }]);
  assert.ok(long.length < 1000, String(long.length));
  assert.equal(buildReferenceText([]), '(không có)');
});

test('analyze: câu mơ hồ không bị ép vào mục thư viện', async () => {
  const { findStrongLibraryMatch } = await import('../src/lib/searchLibrary');
  const { BRANDS } = await import('../src/constants');
  const lib = BRANDS[0].library ?? [];
  for (const q of ['máy bị lỗi', 'khách hỏi giá iphone 17', 'iphone nóng', 'app ngân hàng bị văng']) {
    assert.equal(findStrongLibraryMatch(q, lib), null, q);
  }
});

test('bỏ hẳn nhãn "Chưa duyệt" (chốt 07/12/2026, PR #2): AI không có nhãn, chỉ thư viện có "Đã duyệt"', async () => {
  const { ReviewBadge } = await import('../src/components/ResultTrust');
  assert.equal(ReviewBadge({ source: 'ai' }), null);
  assert.ok(JSON.stringify(ReviewBadge({ source: 'library' })).includes('Đã duyệt'));
  const { buildFeedbackBatch } = await import('../src/lib/feedbackBatch');
  const batch = buildFeedbackBatch([{ id: '1', timestamp: 0, brandId: 'Apple', description: 'x', source: 'ai', result: 'r', outcome: 'resolved' }]);
  assert.ok(!JSON.stringify(batch).includes('Chưa duyệt'));
});
