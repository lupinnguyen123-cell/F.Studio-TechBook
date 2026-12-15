# Trang chủ một trang — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Khi chỉ còn 1 hãng hiển thị, mở app là vào thẳng trang tra lỗi (1 ô nhập), có chip thiết bị và "Lỗi thường gặp".

**Architecture:** Thêm `SINGLE_BRAND_ID` (constants). Ở chế độ 1 hãng, App luôn giữ `currentBrandId` = hãng đó nên view "docs" luôn render DetailView; DetailView ẩn nút quay lại/tab và thêm chip thiết bị + lỗi thường gặp. Logic thuần (nhóm thiết bị, nhãn chip) tách ra `src/lib/deviceGroups.ts` để test bằng `node:test`. HomeView giữ nguyên cho chế độ nhiều hãng.

**Tech Stack:** React 19 + TypeScript + Tailwind 4, test bằng `tsx --test` (`node:test` + `node:assert/strict`).

**Spec:** `docs/superpowers/specs/2026-12-15-trang-chu-mot-trang-design.md`

## Global Constraints
- Nhánh: `feat/trang-chu-mot-trang` (tách từ `origin/main`).
- Không đổi luồng tra lỗi (thư viện trước, AI sau); không đổi dữ liệu thư viện / ID.
- Xóa hãng khỏi `HIDDEN_BRANDS` (để còn ≥2 hãng) phải đưa app về đúng giao diện cũ (HomeView + tab hãng).
- Chữ hiển thị tiếng Việt; nhãn chip: `iPhone`, `iPad`, `Mac`, `Watch`, `AirPods`, `Tài khoản`.
- `npm test`, `npm run lint`, `npm run build` đều phải sạch.

## Review Focus
- Bấm "Trang chủ" khi đang xem kết quả/đang ở Thư viện → về trang tra lỗi, cuộn lên đầu, không về HomeView trắng.
- Mở mục từ Lịch sử / Thư viện / "Lỗi thường gặp" → vẫn mở modal kết quả như cũ.
- Chip thiết bị → Thư viện mở sẵn đúng nhóm; ô tìm của Thư viện đang có chữ thì vẫn mở nhóm đó (không bị lọc ra trống).
- Thiết bị mới trong dữ liệu (không có trong DEVICE_ORDER) vẫn có chip, xếp cuối.
- Chế độ nhiều hãng: giao diện y như trước (test `singleBrandId` với ≥2 hãng trả `null`).

---

### Task 1: Logic nhóm thiết bị + chế độ 1 hãng

**Files:**
- Create: `src/lib/deviceGroups.ts`
- Modify: `src/constants.ts`, `src/components/LibraryView.tsx` (import `DEVICE_ORDER`, `groupByDevice` từ lib thay vì khai báo tại chỗ)
- Test: `tests/deviceGroups.test.ts`

**Interfaces:**
- Produces:
  - `DEVICE_ORDER: Record<Brand, string[]>` (chuyển nguyên từ LibraryView)
  - `groupByDevice(items: LibraryEntry[], brandId: Brand): { device: string; items: LibraryEntry[] }[]` (chuyển nguyên)
  - `deviceShortcuts(brand: BrandDetail): { device: string; label: string; count: number }[]` — theo thứ tự `groupByDevice`, `label` rút gọn: `'Apple Watch'→'Watch'`, `'Dịch vụ & Tài khoản Apple'→'Tài khoản'`, còn lại giữ nguyên.
  - `singleBrandId(visible: BrandDetail[]): Brand | null` — 1 hãng → id, khác → `null`.
  - `constants.ts`: `export const SINGLE_BRAND_ID = singleBrandId(VISIBLE_BRANDS)` (đặt cuối file, sau `VISIBLE_BRANDS`).

- [ ] **Step 1: Viết test `tests/deviceGroups.test.ts`**
  - `deviceShortcuts(Apple thật từ BRANDS)` → labels đúng thứ tự `['iPhone','iPad','Mac','Watch','AirPods','Tài khoản']`, tổng `count` = `apple.library.length`.
  - thiết bị lạ: brand giả có item device `'Vision Pro'` + `'iPhone'` → `'Vision Pro'` đứng sau `'iPhone'`, label `'Vision Pro'`.
  - `singleBrandId([apple])` = `'Apple'`; `singleBrandId(BRANDS)` = `null`; `singleBrandId([])` = `null`.
  - `SINGLE_BRAND_ID === 'Apple'` (khớp `HIDDEN_BRANDS` hiện tại).
- [ ] **Step 2:** `npx tsx --test tests/deviceGroups.test.ts` → FAIL (module chưa có).
- [ ] **Step 3:** Tạo `src/lib/deviceGroups.ts`, chuyển `DEVICE_ORDER`/`groupByDevice` khỏi LibraryView, thêm 2 hàm mới, thêm `SINGLE_BRAND_ID`.
- [ ] **Step 4:** `npm test && npm run lint` → toàn bộ PASS, tsc sạch.
- [ ] **Step 5:** Commit `feat(trang-chu): logic nhóm thiết bị và chế độ 1 hãng`.

### Task 2: App luôn ở trang tra lỗi khi chỉ 1 hãng

**Files:** Modify `src/App.tsx`

**Interfaces:**
- Consumes: `SINGLE_BRAND_ID` (Task 1).
- Produces: prop mới cho DetailView `singleBrand: boolean` (= `SINGLE_BRAND_ID !== null`) và `onOpenDevice: (device: string) => void`, `commonErrors` lấy trong DetailView (Task 3). State mới `libraryFocusDevice: string | null` truyền cho LibraryView prop `focusDevice` (Task 4).

- [ ] **Step 1:** `useState<Brand | null>(SINGLE_BRAND_ID)` cho `currentBrandId`; `activeTab` khởi tạo `SINGLE_BRAND_ID ?? 'Apple'`.
- [ ] **Step 2:** `handleBack`, `handleGoHome`: khi `SINGLE_BRAND_ID` → không đặt `currentBrandId = null` (vẫn `clearImageFor`, `setView('docs')`), và cuộn `#MAIN_SCROLL_CONTAINER_ID` lên đầu. Nhiều hãng: giữ hành vi cũ.
- [ ] **Step 3:** NavItem "Trang chủ" `active` = `view === 'docs' && (SINGLE_BRAND_ID !== null || !currentBrandId)`.
- [ ] **Step 4:** `onOpenDevice(device)` → `setLibraryFocusDevice(device); setView('library')`; khi rời Thư viện (`onBack`, nav) đặt lại `null`.
- [ ] **Step 5:** `npm run lint` sạch; chạy app, mở `/` → thấy ngay ô mô tả lỗi, không có thẻ "Apple".
- [ ] **Step 6:** Commit `feat(trang-chu): vào thẳng trang tra lỗi khi chỉ còn 1 hãng`.

### Task 3: Giao diện trang tra lỗi ở chế độ 1 hãng

**Files:** Modify `src/components/DetailView.tsx`

**Interfaces:**
- Consumes: `deviceShortcuts` (Task 1); props `singleBrand`, `onOpenDevice`, `onQuickAccess: (item: LibraryEntry) => void`, `onShowLibrary: () => void` (App truyền `handleQuickAccess`, `() => setView('library')`).

- [ ] **Step 1:** `singleBrand` → ẩn nút quay lại và hàng tab hãng; thay bằng tiêu đề `Sổ tay kỹ thuật Apple` (h1, cỡ như HomeView) + giữ chỉ báo "Mất kết nối" nếu offline (prop `isConnected`).
- [ ] **Step 2:** Đổi chữ nút `Hỏi AI` (nút gọi `onMatch`) thành `Tra lỗi` ở cả 2 chế độ; nút "Không đúng lỗi này — hỏi AI" giữ nguyên.
- [ ] **Step 3:** Ngay dưới khối nhập, khi `singleBrand`: mục "Theo thiết bị" — chip cuộn ngang `label` + `count`, chạm → `onOpenDevice(device)`; vùng chạm ≥44px.
- [ ] **Step 4:** Mục "Lỗi thường gặp" + "Xem tất cả" (→ `onShowLibrary`): 3 mục đầu `currentBrand.library`, thẻ giống HomeView nhưng **không** có nhãn hãng, chỉ tên thiết bị. Ẩn mục này khi đang có chữ trong ô mô tả (gợi ý thư viện đã thay chỗ).
- [ ] **Step 5:** `npm run lint` sạch; kiểm tra trên trình duyệt desktop + mobile 375px, sáng/tối.
- [ ] **Step 6:** Commit `feat(trang-chu): gộp trang chủ vào trang tra lỗi, thêm chip thiết bị`.

### Task 4: Thư viện mở sẵn nhóm thiết bị

**Files:** Modify `src/components/LibraryView.tsx`

**Interfaces:** Consumes prop `focusDevice?: string | null` (Task 2).

- [ ] **Step 1:** Khi `focusDevice` có giá trị: mở nhóm `${brand.id}|${focusDevice}`, cuộn nhóm đó vào giữa màn hình sau khi render; nếu đang có chữ tìm kiếm thì xóa chữ (`onLibrarySearchChange('')`) để nhóm không bị lọc trống.
- [ ] **Step 2:** Trình duyệt: bấm chip "Mac" → Thư viện, nhóm Mac (55) mở và nằm trong tầm nhìn; bấm "Trang chủ" → về trang tra lỗi ở đầu trang.
- [ ] **Step 3:** `npm test && npm run lint && npm run build` sạch.
- [ ] **Step 4:** Commit `feat(thu-vien): mở sẵn nhóm thiết bị khi vào từ chip`.

### Task 5: Kiểm tra lùi chế độ nhiều hãng
- [ ] Tạm đổi `HIDDEN_BRANDS = []` (không commit) → trang chủ có 3 thẻ hãng, tab hãng, nút quay lại như cũ; trả lại `['Garmin','Android']`.
- [ ] Đi qua Review Focus trên trình duyệt; chụp màn hình trang chủ mới (desktop + mobile) để báo Trung.
