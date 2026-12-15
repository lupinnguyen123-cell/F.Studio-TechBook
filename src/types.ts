export type Brand = 'Apple' | 'Garmin' | 'Android';

export interface ScriptItem {
  id: string;
  label: string;
  text: string;
  type: 'premium' | 'standard';
}

export interface ProcessItem {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface KnowledgeItem {
  id: string;
  device: string;
  symptom: string;
  diagnosis: string;
  solution: string;
  keywords: string[];
}

// Nguồn của kết quả hiển thị cho nhân viên: 'library' = lấy nguyên từ thư viện tĩnh
// đã kiểm duyệt, 'ai' = do Gemini sinh ra (chỉ nên dùng tham khảo).
export type ResultSource = 'library' | 'ai';

export interface LibraryEntry extends KnowledgeItem {
  brandId: Brand;
  brandName: string;
  brandColor: string;
}

// Hướng dẫn cài demo — quy trình thao tác nhiều bước (khác thư viện lỗi:
// không có "chẩn đoán"/"kịch bản tư vấn", chỉ có bước thao tác theo thứ tự).
export interface DemoGuideStepGroup {
  label?: string;
  items: string[];
}

export interface DemoGuideCase {
  situation: string;
  items: string[];
}

export interface DemoGuideSection {
  id: string;
  kind: 'install' | 'remove' | 'troubleshoot';
  title: string;
  requirements?: string[];
  stepGroups?: DemoGuideStepGroup[];
  cases?: DemoGuideCase[];
  doNots?: string[];
  note?: string;
}

export interface DemoGuideDevice {
  id: string;
  name: string;
  sections: DemoGuideSection[];
}

export interface BrandDetail {
  id: Brand;
  name: string;
  subtitle: string;
  gradient: string;
  accentColor: string;
  textColor: string;
  scripts: ScriptItem[];
  processes: ProcessItem[];
  dynamicWarnings?: { keywords: string[], message: string }[];
  library?: KnowledgeItem[];
  demoGuide?: DemoGuideDevice[];
}

// --- Luồng "AI chọn mục thư viện" (/api/match) ---
// AI chỉ CHỌN id trong thư viện đã duyệt, không tự viết hay diễn giải lại nội dung.
// Server kiểm tra lại đầu ra của model (id có thật, ≤3 mục) — client không cần tin model.
export type MatchConfidence = 'high' | 'medium' | 'low';

export interface MatchItem {
  id: string;             // chắc chắn tồn tại trong thư viện của hãng (server đã kiểm tra)
  confidence: MatchConfidence;
  reason: string;         // ≤ 120 ký tự, vì sao mục này khớp
}

export interface MatchResponse {
  verdict: 'found' | 'none';
  matches: MatchItem[];   // 0..3, đã xếp hạng
  source: 'library';      // server ghi rõ nguồn: mọi mục trả về đều lấy từ thư viện đã duyệt
  candidateCount: number; // số ứng viên lớp 1 đã gửi Gemini (0 = không gọi Gemini)
}

// Nhánh 2 (AI, không gắn nhãn): AI hỏi lại khi thiếu bối cảnh, đủ rồi mới trả lời theo
// khuôn SOP kèm nguồn tham chiếu.
export interface Clarification {
  question: string;
  answer: string;
}

export type AnalyzeResponse =
  | { kind: 'library'; libraryId: string; source: 'library' } // thư viện có mục khớp chắc — không gọi AI
  | { kind: 'clarify'; questions: string[]; round: number; source: 'ai' }
  | { kind: 'answer'; result: string; source: 'ai' };

/** Đang chờ nhân viên trả lời câu hỏi bổ sung của AI. */
export interface ClarifyState {
  description: string;
  questions: string[];
  round: number;
  previous: Clarification[];
}

// Trạng thái panel kết quả của luồng mới, dùng chung giữa App và DetailView.
// 'fallback' = AI lỗi/hết lượt, items lấy từ findLibraryMatches chạy trên máy.
// Từ 15/12/2026 chỉ còn panel hạ về thư viện khi AI lỗi/hết lượt (nút Hỏi AI không còn
// qua bước AI chọn mục thư viện).
export type MatchPanelState =
  | { kind: 'fallback'; reason: 'rate_limit' | 'unavailable' | 'locked' | 'budget'; items: KnowledgeItem[] };
