import type { KnowledgeItem, MatchResponse } from '../types';

export type MatchOutcome = { kind: 'library'; item: KnowledgeItem; items: KnowledgeItem[] } | { kind: 'ai' };

/** Sau bước AI đối chiếu thư viện (/api/match):
 *  - Mục số 1 khớp CAO → mở thẳng nguyên văn mục đã duyệt.
 *  - Còn lại (khớp vừa/thấp, không khớp, id lạ) → tự chuyển sang hỏi AI, không hiện bảng
 *    gợi ý bắt nhân viên tự đối chiếu (Trung chốt 15/12/2026: bước đó thừa). */
export function decideMatchOutcome(res: MatchResponse, library: KnowledgeItem[]): MatchOutcome {
  if (res.verdict === 'none' || res.matches[0]?.confidence !== 'high') return { kind: 'ai' };
  // Chỉ giữ mục khớp CAO trong danh sách hiển thị — gợi ý khớp vừa/thấp là bước thừa.
  const items = res.matches
    .filter((m) => m.confidence === 'high')
    .map((m) => library.find((i) => i.id === m.id))
    .filter((i): i is KnowledgeItem => Boolean(i));
  if (!items[0] || items[0].id !== res.matches[0].id) return { kind: 'ai' };
  return { kind: 'library', item: items[0], items };
}
