import type { ProcessItem } from '../types';

// Điều khoản & điều kiện (T&C) trên Phiếu biên nhận bảo hành/dịch vụ của FPT Shop — khách
// ký xác nhận khi gửi máy. Dùng chung mọi hãng. Trung duyệt đặt ở 2 chỗ (15/12/2026):
//  - WARRANTY_TERMS: hiện trong mục "Nhắc khi nhận máy" để nhân viên nói trước với khách.
//  - WARRANTY_AI_RULES: ghép vào FIXED_RULES để AI không trả lời trái với phiếu.
// Thêm tc8 (15/12/2026, Trung): cài đặt lại máy phải ký Biên bản cài đặt thiết bị (nhân viên + khách).
// Sửa phiếu thì sửa CẢ HAI cho khớp (tests/warrantyTerms.test.ts kiểm tra các ý cốt lõi).

export const WARRANTY_TERMS: ProcessItem[] = [
  {
    id: 'tc1',
    title: 'Khách tự sao lưu và thoát tài khoản',
    description:
      'Trước khi giao máy, khách tự sao lưu và xóa dữ liệu cá nhân, gỡ mật khẩu khóa máy, thoát Apple ID/iCloud (tắt Find My), Google/Samsung Account (tránh khóa FRP) và các tài khoản mạng xã hội (Zalo, Facebook…).',
    icon: 'Cloud',
  },
  {
    id: 'tc2',
    title: 'Miễn trừ trách nhiệm dữ liệu',
    description:
      'Khách cam kết miễn trừ trách nhiệm của cửa hàng nếu xảy ra mất mát, rò rỉ dữ liệu trong sản phẩm.',
    icon: 'ShieldCheck',
  },
  {
    id: 'tc3',
    title: 'Ghi nhận tình trạng và niêm phong',
    description:
      'Cửa hàng ghi nhận ngoại quan và lỗi bằng mắt thường, đóng gói và niêm phong máy trước mặt khách, chuyển Trung tâm bảo hành của hãng trong 1–2 ngày làm việc.',
    icon: 'Package',
  },
  {
    id: 'tc4',
    title: 'Hãng quyết định nhận hay từ chối bảo hành',
    description:
      'Việc nhận hay từ chối bảo hành do hãng quyết định sau khi mở máy kiểm tra; khách miễn trừ trách nhiệm của cửa hàng với kết luận của TTBH. Cửa hàng không cam kết trả lại nguyên trạng máy ban đầu nếu máy không đủ điều kiện bảo hành.',
    icon: 'AlertTriangle',
  },
  {
    id: 'tc5',
    title: 'Bị từ chối: sửa dịch vụ khi khách đồng ý phí',
    description:
      'Máy bị từ chối bảo hành thì khách có thể chọn sửa dịch vụ: chỉ sửa sau khi cửa hàng báo phí, khách đồng ý và đóng phí; thời gian sửa báo khi báo phí.',
    icon: 'FileText',
  },
  {
    id: 'tc6',
    title: 'Phiếu biên nhận có giá trị 30 ngày',
    description:
      'Phiếu có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy; quá hạn máy vào danh sách thanh lý hủy. Khi nhận máy mang theo phiếu; mất phiếu hoặc nhờ lấy hộ thì mang giấy tờ tùy thân của người gửi máy.',
    icon: 'FileText',
  },
  {
    id: 'tc8',
    title: 'Cài đặt lại máy: ký Biên bản cài đặt thiết bị',
    description:
      'Ca nào cần cài đặt lại máy (khôi phục/Restore, xóa tất cả nội dung và cài đặt, DFU, cài lại hệ điều hành/firmware, flash ROM, đặt lại cài đặt gốc) thì nhân viên và khách ký Biên bản cài đặt thiết bị trước khi làm.',
    icon: 'FileText',
  },
  {
    id: 'tc7',
    title: 'Tra cứu và tổng đài',
    description:
      'Tra cứu trạng thái bảo hành, đóng phí sửa dịch vụ tại fptshop.com.vn/kiem-tra-bao-hanh. Tổng đài FPT Shop 18006616, tổng đài Apple 18001127.',
    icon: 'User',
  },
];

export const WARRANTY_AI_RULES = `- T&C phiếu biên nhận bảo hành (khách ký khi gửi máy), không trả lời trái với các ý sau:
  - Trước khi gửi bảo hành, khách tự sao lưu dữ liệu, gỡ mật khẩu khóa máy, thoát Apple ID/iCloud (tắt Find My) và các tài khoản khác; cửa hàng miễn trừ trách nhiệm nếu mất mát, rò rỉ dữ liệu.
  - Cửa hàng ghi nhận tình trạng bằng mắt thường, niêm phong máy trước mặt khách, chuyển TTBH trong 1–2 ngày làm việc.
  - Nhận hay từ chối bảo hành do hãng quyết định sau khi mở máy kiểm tra. Không hứa chắc chắn máy được bảo hành, không cam kết trả lại nguyên trạng máy nếu bị từ chối.
  - Bị từ chối bảo hành: chỉ sửa dịch vụ sau khi báo phí, khách đồng ý và đóng phí.
  - Phiếu biên nhận có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy, quá hạn máy vào danh sách thanh lý; nhận máy mang theo phiếu, mất phiếu thì mang giấy tờ tùy thân.
  - Tổng đài FPT Shop: 18006616.
- Cài đặt lại máy (khôi phục/Restore, xóa tất cả nội dung và cài đặt, DFU, cài lại hệ điều hành/firmware, flash ROM, đặt lại cài đặt gốc): câu trả lời nào có bước này thì thêm một bước RIÊNG ngay trước nó: "Nhân viên và khách cùng ký Biên bản cài đặt thiết bị trước khi cài đặt lại máy.", và ghi vào doNot: không cài đặt lại máy khi nhân viên và khách chưa ký biên bản. Vào chế độ khôi phục chỉ để Cập nhật (không xóa máy) thì không tính.`;

// --- Bắt buộc ký Biên bản cài đặt thiết bị trong câu trả lời AI ---
// Đo 15/12/2026: model rẻ chỉ nhắc biên bản ở doNot và ghi "khách ký", không đặt ngay trước
// bước Restore. Máy chủ tự sửa đầu ra (không trông vào lời dặn) cho chắc chắn.

/** Bước làm xóa/cài lại phần mềm máy. Không tính: vào chế độ khôi phục để Cập nhật,
 *  khôi phục bản sao lưu, đặt lại cài đặt mạng, cài lại ứng dụng. */
const REINSTALL_RE =
  /\brestore\b|xó?a tất cả nội dung|xoá tất cả nội dung|\bdfu\b|cài (?:đặt )?lại (?:máy|hệ điều hành|ios|ipados|macos|watchos|firmware|android|rom|phần mềm)|flash\s*rom|(?:đặt lại|khôi phục)(?: về)? cài đặt gốc|factory reset|h[ủu]y ghép đôi|huỷ ghép đôi/i;
const FORM_RE = /biên bản cài đặt thiết bị/i;

export const REINSTALL_FORM_STEP = 'Nhân viên và khách cùng ký Biên bản cài đặt thiết bị trước khi cài đặt lại máy.';
export const REINSTALL_FORM_DONOT = 'Không cài đặt lại máy khi nhân viên và khách chưa ký Biên bản cài đặt thiết bị.';

/** Bước có thao tác cài đặt lại (bỏ qua cụm "trước khi cài đặt lại máy" của câu ký biên bản). */
function hasReinstallAction(text: string): boolean {
  return REINSTALL_RE.test(text.replace(/trước khi cài (?:đặt )?lại máy/gi, ''));
}

/** Bước CHỈ để ký biên bản (không kèm thao tác cài đặt lại). */
function isBareFormStep(text: string): boolean {
  return FORM_RE.test(text) && !hasReinstallAction(text);
}

/** Chuẩn hóa câu trả lời có cài đặt lại máy:
 *  - Bỏ mọi bước "ký biên bản" AI tự đặt (hay đặt nhầm trước bước Cập nhật), rồi chèn 1 bước
 *    chuẩn ngay trước bước cài đặt lại ĐẦU TIÊN (trong steps, không có thì ifStill) — trừ khi
 *    chính bước đó đã gộp việc ký biên bản.
 *  - doNot: bỏ mọi vế nhắc biên bản AI viết, đặt 1 câu chuẩn lên đầu.
 *  Không có bước cài đặt lại → trả nguyên. */
export function enforceReinstallForm<T extends { steps: string[]; ifStill: string[]; doNot: string }>(a: T): T {
  if (![...a.steps, ...a.ifStill].some(hasReinstallAction)) return a;
  const insert = (list: string[]): string[] | null => {
    const i = list.findIndex(hasReinstallAction);
    if (i < 0) return null;
    if (FORM_RE.test(list[i])) return list;
    return [...list.slice(0, i), REINSTALL_FORM_STEP, ...list.slice(i)];
  };
  const steps0 = a.steps.filter((x) => !isBareFormStep(x));
  const ifStill0 = a.ifStill.filter((x) => !isBareFormStep(x));
  const steps = insert(steps0);
  const ifStill = steps ? ifStill0 : insert(ifStill0) ?? ifStill0;

  let rest = a.doNot
    .split(/(?<=[.;,])\s+/)
    .map((x) => x.trim())
    .filter((x) => x && !/biên bản/i.test(x))
    .join(' ')
    .replace(/[,;]\s*$/, '.');
  if (rest && !/[.!]$/.test(rest)) rest += '.';
  rest = rest.charAt(0).toUpperCase() + rest.slice(1);
  const doNot = rest ? `${REINSTALL_FORM_DONOT} ${rest}` : REINSTALL_FORM_DONOT;
  return { ...a, steps: steps ?? steps0, ifStill, doNot };
}
