import { KnowledgeItem } from '../types';

const MIN_SCORE = 2;

/** Số ứng viên lớp 1 của luồng hỏi AI. Dùng CHUNG cho client (quyết định có gọi
 *  /api/match hay chuyển thẳng /api/analyze) và server (tập ứng viên gửi Gemini) —
 *  để 2 bên luôn ra cùng một tập. */
export const MATCH_CANDIDATE_LIMIT = 10;

// Common Vietnamese function words carry no diagnostic signal and would otherwise
// dilute scoring toward whichever entry happens to reuse them most.
const STOPWORDS = new Set([
  'la', 'va', 'co', 'khong', 'duoc', 'bi', 'da', 'se', 'cho', 'voi', 'cac', 'nhung',
  'nay', 'do', 'rat', 'con', 'nhu', 'de', 'ma', 'thi', 'ra', 'vao', 'len', 'xuong',
  'mot', 'khi', 'gi', 'sao', 'lam', 'cua', 'tren', 'duoi', 'hay', 'neu', 'thoi',
  'cung', 'ca', 'nen', 'phai', 'roi', 'sau', 'truoc', 'tu', 'the', 'nao', 'ai',
]);

/** Chuẩn hóa để so khớp: bỏ hoa/thường và dấu tiếng Việt. Export để nơi khác
 *  (vd: lọc theo tên hãng ở App.tsx) dùng chung đúng một quy tắc chuẩn hóa. */
export function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/đ/g, 'd') // đ is its own Unicode letter, not d + a combining mark, so NFD won't touch it
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, ''); // strip Vietnamese diacritics for looser matching
}

function rawWords(text: string): string[] {
  return normalize(text).split(/[^a-z0-9]+/).filter(Boolean);
}

function tokenize(text: string): string[] {
  return rawWords(text).filter((t) => t.length >= 2 && !STOPWORDS.has(t));
}

/** Từ đơn + các cặp từ liền nhau ghép lại ("Face ID" → face, id, faceid). Nhờ cặp ghép,
 *  nhân viên gõ liền "faceid"/"truetone" vẫn khớp mục viết rời "Face ID"/"True Tone". */
function tokenSet(text: string): Set<string> {
  const words = rawWords(text);
  const set = new Set(words.filter((t) => t.length >= 2 && !STOPWORDS.has(t)));
  for (let i = 0; i + 1 < words.length; i++) {
    if (!STOPWORDS.has(words[i]) && !STOPWORDS.has(words[i + 1])) set.add(words[i] + words[i + 1]);
  }
  return set;
}

interface ItemTokens {
  keyword: Set<string>;
  symptom: Set<string>;
  /** Chẩn đoán — dùng cả để chấm điểm lẫn để xét "đủ từ". */
  diagnosis: Set<string>;
  /** Hướng dẫn xử lý — CHỈ dùng chấm điểm, không dùng xét "đủ từ": gần như mục nào cũng
   *  có đoạn nhắc chung "Apple ID/iCloud… mất dữ liệu", xét vào thì gõ "icloud" ra 123 mục. */
  solution: Set<string>;
  device: Set<string>;
}

const tokenCache = new WeakMap<KnowledgeItem, ItemTokens>();

function itemTokens(item: KnowledgeItem): ItemTokens {
  let cached = tokenCache.get(item);
  if (!cached) {
    const keyword = new Set<string>();
    for (const k of item.keywords) for (const t of tokenSet(k)) keyword.add(t);
    cached = {
      keyword,
      symptom: tokenSet(item.symptom),
      diagnosis: tokenSet(item.diagnosis),
      solution: tokenSet(item.solution),
      device: tokenSet(item.device || ''),
    };
    tokenCache.set(item, cached);
  }
  return cached;
}

function weightOf(token: string, t: ItemTokens): number {
  if (t.keyword.has(token)) return 3;
  if (t.symptom.has(token)) return 2;
  if (t.diagnosis.has(token) || t.solution.has(token)) return 1;
  return 0;
}

interface QueryParts {
  tokens: string[];
  /** Cặp từ liền nhau trong câu gõ, ghép lại ("air drop" → airdrop). */
  pairs: { a: string; b: string; joined: string }[];
}

function parseQuery(query: string): QueryParts {
  const words = rawWords(query);
  const tokens = [...new Set(words.filter((t) => t.length >= 2 && !STOPWORDS.has(t)))];
  const pairs: QueryParts['pairs'] = [];
  for (let i = 0; i + 1 < words.length; i++) {
    // Không ghép từ đệm ("khong"+"vao" → "khongvao" từng đẩy nhầm mục Wi-Fi lên đầu khi gõ "sac khong vao").
    if (STOPWORDS.has(words[i]) || STOPWORDS.has(words[i + 1])) continue;
    pairs.push({ a: words[i], b: words[i + 1], joined: words[i] + words[i + 1] });
  }
  return { tokens, pairs };
}

/**
 * Scores a query against a library entry using weighted token overlap:
 * keyword hits count most since they're curated, symptom next, diagnosis/solution least.
 * Query tokens are deduplicated first so a word repeated in the input (e.g. "nghe...nghe")
 * can't inflate the score just by appearing twice. Falls back gracefully to 0 for entries
 * that share no tokens with the query.
 *
 * Gõ rời nhưng thư viện viết liền ("air drop" ↔ AirDrop): cặp ghép chỉ được tính khi CẢ
 * HAI từ của cặp đều không tự khớp — tránh cộng điểm 2 lần cho mục viết rời "Face ID" — và
 * tính gấp đôi vì nó thay cho 2 từ.
 */
function scoreItem(query: QueryParts, item: KnowledgeItem): number {
  if (query.tokens.length === 0 && query.pairs.length === 0) return 0;
  const t = itemTokens(item);

  let score = 0;
  const matched = new Set<string>();
  for (const token of query.tokens) {
    const w = weightOf(token, t);
    if (w > 0) {
      score += w;
      matched.add(token);
    }
  }
  for (const { a, b, joined } of query.pairs) {
    if (matched.has(a) || matched.has(b)) continue;
    score += 2 * weightOf(joined, t);
  }

  // Small bonus when the whole query appears as a substring (exact phrase match).
  const normalizedQuery = normalize(query.tokens.join(' '));
  if (normalizedQuery.length >= 4 && normalize(item.symptom).includes(normalizedQuery)) {
    score += 2;
  }

  return score;
}

export function findLibraryMatches<T extends KnowledgeItem>(query: string, items: T[], limit = 3): T[] {
  const parsed = parseQuery(query);
  if (parsed.tokens.length === 0 && parsed.pairs.length === 0) return [];

  return items
    .map((item) => ({ item, score: scoreItem(parsed, item) }))
    .filter(({ score }) => score >= MIN_SCORE)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ item }) => item);
}

/** Mục có chứa đủ MỌI từ đã gõ không (tính cả tên thiết bị và chữ gõ liền/rời). */
function coversAll(query: QueryParts, item: KnowledgeItem): boolean {
  const t = itemTokens(item);
  const has = (tok: string) => t.keyword.has(tok) || t.symptom.has(tok) || t.diagnosis.has(tok) || t.device.has(tok);
  const covered = new Set(query.tokens.filter(has));
  for (const { a, b, joined } of query.pairs) {
    if (has(joined)) {
      covered.add(a);
      covered.add(b);
    }
  }
  return query.tokens.every((tok) => covered.has(tok));
}

/**
 * Lọc cho trang Thư viện: chỉ giữ mục chứa đủ mọi từ đã gõ, xếp theo điểm. Trước đây
 * dùng thẳng findLibraryMatches (chỉ cần khớp 1–2 từ) nên gõ "iphone mat nguon" ra
 * 155/277 mục. Nếu không mục nào đủ từ (gõ sai/thừa một từ) thì quay về kết quả chấm
 * điểm để nhân viên vẫn có gợi ý.
 */
export function filterLibrary<T extends KnowledgeItem>(query: string, items: T[]): T[] {
  const parsed = parseQuery(query);
  if (parsed.tokens.length === 0 && parsed.pairs.length === 0) return [];
  const scored = items
    .map((item) => ({ item, score: scoreItem(parsed, item) }))
    .sort((a, b) => b.score - a.score);
  const strict = scored.filter(({ item }) => coversAll(parsed, item)).map(({ item }) => item);
  if (strict.length > 0) return strict;
  return scored.filter(({ score }) => score >= MIN_SCORE).map(({ item }) => item);
}

/** Điểm + "đủ từ" của các mục tốt nhất — dùng để xét khớp chắc ở server (/api/analyze). */
export function rankLibrary<T extends KnowledgeItem>(query: string, items: T[], limit = 3): { item: T; score: number; coversAll: boolean }[] {
  const parsed = parseQuery(query);
  if (parsed.tokens.length === 0 && parsed.pairs.length === 0) return [];
  return items
    .map((item) => ({ item, score: scoreItem(parsed, item), coversAll: coversAll(parsed, item) }))
    .filter(({ score }) => score >= MIN_SCORE)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}

// Ngưỡng "khớp chắc" chỉ bằng tìm trên máy (không AI). Đo 07/12/2026 trên thư viện Apple:
// câu mơ hồ ("máy bị lỗi", "khách hỏi giá iphone 17") cũng đạt 7–12 điểm nên phải đòi cả
// đủ từ + cách biệt với mục thứ 2. Cố tình chặt: lọt ít ca, nhưng ca lọt thì chắc đúng.
export const STRONG_MATCH_MIN_SCORE = 10;
export const STRONG_MATCH_MIN_MARGIN = 3;

/** Mục thư viện khớp chắc (bỏ qua các id đã được đối chiếu/loại ở bước trước), hoặc null. */
export function findStrongLibraryMatch<T extends KnowledgeItem>(query: string, items: T[], exclude: Set<string> = new Set()): T | null {
  const ranked = rankLibrary(query, items.filter((i) => !exclude.has(i.id)), 2);
  const [top, second] = ranked;
  if (!top || !top.coversAll || top.score < STRONG_MATCH_MIN_SCORE) return null;
  if (second && top.score - second.score < STRONG_MATCH_MIN_MARGIN) return null;
  return top.item;
}
