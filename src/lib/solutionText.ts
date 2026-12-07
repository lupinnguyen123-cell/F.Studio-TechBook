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

/** Tách đoạn có dạng "1. ...\n2. ..." thành mảng bước; đoạn không đánh số → 1 phần tử. */
export function splitNumbered(raw: string): string[] {
  return raw
    .trim()
    .split(/\n(?=\d+\.\s)/)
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
