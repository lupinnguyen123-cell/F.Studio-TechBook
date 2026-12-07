// Thuần TypeScript, KHÔNG import React — file này được cả UI (SolutionDisplay) lẫn
// server (geminiMatch, libraryAnswer) dùng chung.

// Câu đánh dấu cố định của đợt cập nhật T&C bàn giao TTBH (19/09/2026) — nếu chính
// sách đổi và cần sửa lại câu nhắc trong dữ liệu, PHẢI đổi đúng 2 hằng số này cùng lúc,
// nếu không phần tách khối phụ sẽ không nhận diện được câu nhắc mới.
export const SCRIPT_NOTE_MARKER = 'Anh/chị nhớ giúp em backup dữ liệu';
export const TTBH_NOTE_MARKER = 'Trước khi gửi máy: nhắc khách tự backup dữ liệu';

// ---------------------------------------------------------------------------
// KHUÔN SOP 6 PHẦN (chuẩn từ 12/2026). Mục nào không đủ 6 phần theo đúng thứ tự
// dưới đây thì coi là "chưa đạt SOP" (vẫn hiển thị theo khuôn cũ 5 phần).
// Phải khớp với SOP_REGEX trong scripts/library_sync.py và SOP_MARKERS trong
// scripts/check-sync.py.
// ---------------------------------------------------------------------------
export const SOP_MARKERS = {
  quickCheck: '⏱️ KIỂM TRA NHANH 30 GIÂY:',
  steps: '🛠️ CÁC BƯỚC LÀM:',
  ifStill: '🔁 NẾU VẪN LỖI:',
  escalate: '📦 DỪNG VÀ GỬI HÃNG:',
  doNot: '🚫 KHÔNG ĐƯỢC LÀM:',
  say: '💬 CÂU NÓI VỚI KHÁCH:',
} as const;

const SOP_REGEX =
  /⏱️ KIỂM TRA NHANH 30 GIÂY:\s*([\s\S]*?)\n\n🛠️ CÁC BƯỚC LÀM:\s*([\s\S]*?)\n\n🔁 NẾU VẪN LỖI:\s*([\s\S]*?)\n\n📦 DỪNG VÀ GỬI HÃNG:\s*([\s\S]*?)\n\n🚫 KHÔNG ĐƯỢC LÀM:\s*([\s\S]*?)\n\n💬 CÂU NÓI VỚI KHÁCH:\s*([\s\S]*)$/;

export interface SopSolution {
  quickCheck: string;
  steps: string[];
  ifStill: string[];
  escalate: string;
  doNot: string;
  say: string;
}

// Dòng tiêu đề nhóm bước trong phần "Các bước làm", ví dụ "Bước 1 — Sạc đúng cách trước".
// Giữ là 1 phần tử riêng trong mảng bước; giao diện hiện thành tiêu đề, đánh số lại từ 1.
export const STEP_GROUP_REGEX = /^Bước \d+ — /;

/** Tách đoạn có dạng "1. ...\n2. ..." thành mảng bước; đoạn không đánh số → 1 phần tử.
 *  Dòng "Bước N — …" tách thành phần tử riêng (tiêu đề nhóm). */
export function splitNumbered(raw: string): string[] {
  return raw
    .trim()
    .split(/\n(?=\d+\.\s|Bước \d+ — )/)
    .map((s) => s.replace(/^\d+\.\s*/, '').trim())
    .filter(Boolean);
}

function unquote(text: string): string {
  return text.trim().replace(/^"([\s\S]*)"$/, '$1');
}

export function parseSop(solution: string): SopSolution | null {
  const m = solution.match(SOP_REGEX);
  if (!m) return null;
  const [, quickCheck, steps, ifStill, escalate, doNot, say] = m;
  return {
    quickCheck: quickCheck.trim(),
    steps: splitNumbered(steps),
    ifStill: splitNumbered(ifStill),
    escalate: escalate.trim(),
    doNot: doNot.trim(),
    say: unquote(say),
  };
}

// Câu trả lời của AI (nhánh 2) có thêm khối nguồn tham chiếu ĐỨNG TRƯỚC
// khuôn SOP. SOP_REGEX không neo đầu chuỗi nên parseSop vẫn đọc được phần còn lại.
export const SOURCES_MARKER = '📚 NGUỒN THAM CHIẾU:';

/** Lấy danh sách nguồn tham chiếu (mỗi dòng "- ...") nếu có. */
export function extractSources(solution: string): string[] {
  const start = solution.indexOf(SOURCES_MARKER);
  if (start === -1) return [];
  const end = solution.indexOf(SOP_MARKERS.quickCheck, start);
  const block = solution.slice(start + SOURCES_MARKER.length, end === -1 ? undefined : end);
  return block
    .split('\n')
    .map((l) => l.replace(/^\s*-\s*/, '').trim())
    .filter(Boolean);
}

/** Dựng chuỗi lời giải đúng khuôn SOP 6 phần (kèm nguồn nếu có) — dùng cho câu trả lời
 *  AI, để hiển thị cùng 1 khuôn với thư viện. */
export function buildSopSolution(p: {
  sources?: string[];
  quickCheck: string;
  steps: string[];
  ifStill: string[];
  escalate: string;
  doNot: string;
  say: string;
}): string {
  const numbered = (xs: string[]) => xs.map((s, i) => `${i + 1}. ${s.trim()}`).join('\n');
  const parts = [
    `${SOP_MARKERS.quickCheck} ${p.quickCheck.trim()}`,
    `${SOP_MARKERS.steps}\n${numbered(p.steps)}`,
    `${SOP_MARKERS.ifStill}\n${numbered(p.ifStill)}`,
    `${SOP_MARKERS.escalate} ${p.escalate.trim()}`,
    `${SOP_MARKERS.doNot} ${p.doNot.trim()}`,
    `${SOP_MARKERS.say} "${unquote(p.say)}"`,
  ];
  if (p.sources?.length) parts.unshift(`${SOURCES_MARKER}\n${p.sources.map((s) => `- ${s.trim()}`).join('\n')}`);
  return parts.join('\n\n');
}

export type TextBlock =
  | { type: 'p'; text: string }
  | { type: 'ul' | 'ol'; items: string[] }
  | { type: 'table'; header: string[]; rows: string[][] };

const tableCells = (line: string) =>
  line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim());

/** Tách 1 phần không đánh số thành các khối: đoạn văn, gạch đầu dòng ("- "), danh sách số
 *  ("1. "), bảng ("| a | b |", dòng "|---|" là đường kẻ). Mỗi dòng là 1 khối/1 ý. */
export function parseBlocks(text: string): TextBlock[] {
  const blocks: TextBlock[] = [];
  for (const raw of text.split('\n')) {
    const line = raw.trim();
    if (!line) continue;
    const last = blocks[blocks.length - 1];
    if (line.startsWith('|')) {
      if (/^\|[\s|:-]+\|?$/.test(line)) continue;
      if (last?.type === 'table') last.rows.push(tableCells(line));
      else blocks.push({ type: 'table', header: tableCells(line), rows: [] });
    } else if (line.startsWith('- ') || /^\d+\.\s/.test(line)) {
      const type = line.startsWith('- ') ? 'ul' : 'ol';
      const item = line.replace(/^(- |\d+\.\s+)/, '').trim();
      if (last?.type === type) last.items.push(item);
      else blocks.push({ type, items: [item] });
    } else {
      blocks.push({ type: 'p', text: line });
    }
  }
  return blocks;
}

export function isSopSolution(solution: string): boolean {
  return parseSop(solution) !== null;
}

const LEGACY_SCRIPT_REGEX = /💬 KỊCH BẢN TƯ VẤN:\s*([\s\S]*?)\n\n📦 LƯU Ý TTBH:/;

/** Lấy phần "kịch bản chính" của mục thư viện (khuôn cũ: giữa `💬 KỊCH BẢN TƯ VẤN:` và
 *  `📦 LƯU Ý TTBH:`; khuôn SOP: phần `💬 CÂU NÓI VỚI KHÁCH:`), bỏ cặp ngoặc kép bao
 *  ngoài, và CẮT từ SCRIPT_NOTE_MARKER trở đi (câu nhắc backup/miễn trừ là ngôn ngữ
 *  chính sách, AI không được diễn đạt lại). */
export function extractScriptMain(solution: string): string | null {
  const sop = parseSop(solution);
  let full: string;
  if (sop) {
    full = sop.say;
  } else {
    const m = solution.match(LEGACY_SCRIPT_REGEX);
    if (!m) return null;
    full = unquote(m[1]);
  }
  const idx = full.indexOf(SCRIPT_NOTE_MARKER);
  const main = (idx === -1 ? full : full.slice(0, idx)).trim();
  return main || null;
}
