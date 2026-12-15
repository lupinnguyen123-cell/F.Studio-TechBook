# Nút "Hỏi AI" gọi thẳng AI — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Nút chính luôn hỏi AI; thư viện chỉ là gợi ý nhân viên tự bấm; AI tham khảo nội dung thư viện gần nhất.

**Architecture:** Máy chủ bỏ nhánh "thư viện trước" trong `analyzeWithGemini` và gửi chẩn đoán + cách xử lý của 3 mục gần nhất vào tư liệu. App bỏ luồng `/api/match`, nút gọi đọc ảnh rồi `handleAnalyze`.

**Tech Stack:** React + TypeScript, node:test (tsx), Gemini.

**Spec:** `docs/superpowers/specs/2026-12-15-nut-hoi-ai-thang-design.md`

## Global Constraints
- Không đổi khuôn SOP, luồng hỏi lại, đường hạ về thư viện khi AI lỗi/hết hạn mức.
- Giao diện: nút Cobalt phẳng, dấu `*` (TTStar) cho AI, không gradient/glow.
- Không xóa endpoint `/api/match` máy chủ.

## Review Focus
- Mô tả trùng gần nguyên văn một mục thư viện → vẫn ra câu trả lời AI, không trả `kind: 'library'`.
- Mục thư viện có `solution` rất dài → tư liệu bị cắt, không phình prompt.
- AI lỗi/hết hạn mức → vẫn hiện panel thư viện thay thế.
- Có ảnh đính kèm → vẫn đọc ảnh trước rồi hỏi AI.
- Gõ mô tả → khối "Có sẵn trong thư viện" vẫn hiện và bấm mở đúng mục.

---

### Task 1: Máy chủ — luôn hỏi AI, tư liệu có nội dung

**Files:** Modify `src/server/geminiAnalysis.ts`; Test `tests/twoBranch.test.ts`

**Interfaces:** Produces `buildReferenceText(items: KnowledgeItem[]): string` (export, mỗi mục ≤ ~700 ký tự gồm id | device | symptom | chẩn đoán | cách xử lý).

- [ ] Sửa 2 test "analyze tra thư viện trước…" và "libraryChecked…" thành: `analyzeWithGemini('', {brandId:'Apple', errorDescription:'iphone báo sos mất sóng'})` → `!r.ok` và `r.status === 503` (đi vào nhánh AI, key rỗng). Thêm test `buildReferenceText` chứa `lib-a24` và phần chẩn đoán, và mục có solution 5000 ký tự cho chuỗi < 1000 ký tự.
- [ ] Chạy `npx tsx --test tests/twoBranch.test.ts` → FAIL.
- [ ] Bỏ khối `findStrongLibraryMatch` + `libraryChecked`; thêm `buildReferenceText`; sửa lời dặn: nhân viên đã xem thư viện nhưng cần câu trả lời rõ/đủ hơn — dựa vào tư liệu, bổ sung chỗ thiếu, không mâu thuẫn quy tắc.
- [ ] Chạy lại → PASS. Commit.

### Task 2: App — nút Hỏi AI gọi thẳng AI

**Files:** Modify `src/App.tsx`, `src/components/DetailView.tsx`, `src/components/MatchResultPanel.tsx`, `src/api/client.ts`, `src/types.ts`; Delete `src/lib/matchDecision.ts`, `tests/matchDecision.test.ts`

- [ ] `handleAskWithOptionalImage` gọi `handleAnalyze(...)` thay `handleMatch`; xóa `handleMatch`, `matchCacheRef`, `decideMatchOutcome`, tham số `libraryChecked`, prop `onAnalyze`.
- [ ] `MatchPanelState` chỉ còn nhánh `fallback`; `MatchResultPanel` bỏ nhánh "AI chọn từ thư viện" và `AskAiButton`.
- [ ] Nút: nhãn "Hỏi AI" + TTStar, đang chạy "Đang hỏi AI...".
- [ ] `npm run lint` và `npx tsx --test tests/*.test.ts` → sạch. Commit.

### Task 3: Kiểm tra trên trình duyệt
- [ ] Chạy dev server, gõ "iphone báo sos mất sóng": khối thư viện hiện; bấm Hỏi AI → có lượt gọi `/api/analyze`, không gọi `/api/match`.
