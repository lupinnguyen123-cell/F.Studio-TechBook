import type { KnowledgeItem } from '../types';

export type LibraryIssueKind = 'duplicate-id' | 'near-duplicate' | 'missing-field' | 'few-keywords';

export interface LibraryIssue {
  kind: LibraryIssueKind;
  ids: string[];
  message: string;
}

/** Ít hơn số này thì AI và ô tìm kiếm khó khớp đúng mục. */
export const MIN_KEYWORDS = 3;

/** Chuẩn hoá tiêu đề để bắt mục gần trùng: thường hoá, bỏ dấu câu, gộp khoảng trắng. */
function normTitle(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFC')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Rà thư viện lỗi (chạy mỗi khi mở trang tình trạng — thư viện chỉ đổi khi deploy).
 *  Không coi mục khuôn cũ (chưa theo SOP) là lỗi: 234/246 mục Apple vẫn khuôn cũ. */
export function checkLibrary(items: KnowledgeItem[]): { total: number; issues: LibraryIssue[] } {
  const issues: LibraryIssue[] = [];

  const byId = new Map<string, number>();
  for (const i of items) byId.set(i.id, (byId.get(i.id) ?? 0) + 1);
  for (const [id, n] of byId) {
    if (n > 1) issues.push({ kind: 'duplicate-id', ids: [id], message: `Mã ${id} bị dùng cho ${n} mục.` });
  }

  const byTitle = new Map<string, string[]>();
  for (const i of items) {
    const key = normTitle(i.symptom);
    if (key) byTitle.set(key, [...(byTitle.get(key) ?? []), i.id]);
  }
  for (const ids of byTitle.values()) {
    const unique = [...new Set(ids)];
    if (unique.length > 1) {
      issues.push({ kind: 'near-duplicate', ids: unique.sort(), message: `Tiêu đề gần trùng nhau: ${unique.join(', ')}.` });
    }
  }

  for (const i of items) {
    const missing = (['device', 'symptom', 'solution'] as const).filter((f) => !String(i[f] ?? '').trim());
    if (missing.length) {
      issues.push({ kind: 'missing-field', ids: [i.id], message: `${i.id} thiếu nội dung: ${missing.join(', ')}.` });
    }
    const kw = (i.keywords ?? []).filter((k) => k.trim());
    if (kw.length < MIN_KEYWORDS) {
      issues.push({
        kind: 'few-keywords',
        ids: [i.id],
        message: `${i.id} chỉ có ${kw.length} từ khóa (nên có ít nhất ${MIN_KEYWORDS}) — khó tìm thấy.`,
      });
    }
  }

  return { total: items.length, issues };
}
