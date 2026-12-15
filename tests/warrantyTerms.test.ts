import { test } from 'node:test';
import assert from 'node:assert/strict';
import { WARRANTY_TERMS, WARRANTY_AI_RULES } from '../src/lib/warrantyTerms';
import { FIXED_RULES } from '../src/server/geminiAnalysis';
import { BRANDS } from '../src/constants';

const uiText = WARRANTY_TERMS.map((t) => `${t.title} ${t.description}`).join('\n');

// Các ý cốt lõi của T&C trên Phiếu biên nhận bảo hành/dịch vụ (FPT Shop) phải có ở cả
// danh sách nhận máy lẫn quy tắc cho AI, để AI không trả lời trái với phiếu.
const CORE_FACTS = [
  /sao lưu/,
  /mật khẩu khóa máy/,
  /Apple ID|iCloud/,
  /mất mát, rò rỉ dữ liệu|mất hoặc rò rỉ dữ liệu/,
  /niêm phong/,
  /1–2 ngày làm việc/,
  /hãng quyết định/,
  /nguyên trạng/,
  /báo phí/,
  /30 ngày kể từ khi shop mời khách đến nhận lại máy/,
  /thanh lý/,
  /giấy tờ tùy thân/,
  /18006616/,
];

test('danh sách nhận máy có đủ các ý T&C của phiếu biên nhận', () => {
  for (const fact of CORE_FACTS) assert.match(uiText, fact);
});

test('quy tắc cho AI có đủ các ý T&C và nằm trong FIXED_RULES', () => {
  for (const fact of CORE_FACTS) assert.match(WARRANTY_AI_RULES, fact);
  assert.ok(FIXED_RULES.includes(WARRANTY_AI_RULES));
  // AI không được hứa chắc chắn được bảo hành.
  assert.match(FIXED_RULES, /Không hứa chắc chắn máy được bảo hành/);
});

test('mục Nhắc khi nhận máy của hãng không lặp ý sao lưu / thoát tài khoản đã có trong T&C', () => {
  for (const brand of BRANDS) {
    for (const p of brand.processes) {
      assert.doesNotMatch(p.title, /Sao lưu|Find My|Tài khoản Google/, `${brand.id} ${p.id}`);
    }
  }
});

test('thư viện ghi đúng mốc 30 ngày của phiếu biên nhận', () => {
  for (const brand of BRANDS) {
    for (const item of brand.library ?? []) {
      assert.ok(!item.solution.includes('kể từ khi có kết quả'), item.id);
    }
  }
});

// Trung chốt 15/12/2026: ca nào cài đặt lại máy thì nhân viên và khách ký Biên bản cài đặt thiết bị.
const REINSTALL = /Biên bản cài đặt thiết bị/;

test('cài đặt lại máy phải ký biên bản: có ở Nhắc khi nhận máy và quy tắc AI', () => {
  assert.match(uiText, REINSTALL);
  assert.match(uiText, /nhân viên và khách ký/);
  assert.match(FIXED_RULES, REINSTALL);
  assert.match(WARRANTY_AI_RULES, /bước RIÊNG ngay trước/);
});

test('mục thư viện có bước cài đặt lại nhắc ký biên bản trong phần Không được làm', () => {
  const ids = ['lib-a7', 'lib-a21', 'lib-a26', 'lib-a78', 'lib-a86', 'lib-a205', 'lib-a206', 'lib-a240', 'lib-an1', 'lib-an15', 'lib-g5'];
  const all = BRANDS.flatMap((b) => b.library ?? []);
  for (const id of ids) {
    const item = all.find((i) => i.id === id);
    assert.ok(item, id);
    const doNot = item.solution.split('🚫')[1]?.split('💬')[0] ?? '';
    assert.match(doNot, REINSTALL, id);
  }
});

// Trung chốt 15/12/2026: AI (model rẻ) hay chỉ nhắc biên bản ở doNot, ghi "khách ký".
// Máy chủ tự chèn bước ký biên bản ngay TRƯỚC bước cài đặt lại và chuẩn hóa câu doNot.
test('AI có bước Restore → máy chủ chèn bước ký biên bản ngay trước bước đó', async () => {
  const { validateAnalyzePayload } = await import('../src/server/geminiAnalysis');
  const { parseSop } = await import('../src/lib/solutionText');
  const r = validateAnalyzePayload(
    {
      needMoreInfo: false,
      answer: {
        sources: [],
        quickCheck: 'Xem thanh tiến trình.',
        steps: ['Kết nối máy tính.', 'Vào chế độ khôi phục, chọn Cập nhật.'],
        ifStill: ['Chọn Khôi phục (Restore) để cài mới iOS.', 'Gửi hãng.'],
        escalate: 'Gửi TTBH, chạy Phone Doctor Biz trước khi lập phiếu.',
        doNot: 'Không cài đặt lại máy khi chưa có khách ký Biên bản cài đặt thiết bị; không hứa khôi phục dữ liệu 100%.',
        say: 'Dạ em kiểm tra ạ.',
      },
    },
    1,
    new Set()
  );
  assert.ok(!('error' in r) && r.kind === 'answer');
  const sop = parseSop(r.result)!;
  // Bước "Cập nhật" trong chế độ khôi phục không xóa máy → không chèn vào steps.
  assert.equal(sop.steps.length, 2);
  assert.equal(sop.ifStill.length, 3);
  assert.match(sop.ifStill[0], /Nhân viên và khách cùng ký Biên bản cài đặt thiết bị/);
  assert.match(sop.ifStill[1], /Restore/);
  assert.match(sop.doNot, /nhân viên và khách chưa ký Biên bản cài đặt thiết bị/);
  assert.match(sop.doNot, /không hứa khôi phục dữ liệu 100%/i);
  assert.equal((sop.doNot.match(/Biên bản cài đặt thiết bị/g) || []).length, 1);
});

test('AI không có bước cài đặt lại → không chèn gì', async () => {
  const { enforceReinstallForm } = await import('../src/lib/warrantyTerms');
  const input = { steps: ['Bật tắt chế độ máy bay.'], ifStill: ['Đặt lại cài đặt mạng.'], doNot: 'Không xóa eSIM.' };
  assert.deepEqual(enforceReinstallForm(input), input);
});

test('bước cài đặt lại đã có câu ký biên bản ngay trước → không chèn trùng', async () => {
  const { enforceReinstallForm } = await import('../src/lib/warrantyTerms');
  const out = enforceReinstallForm({
    steps: ['Nhân viên và khách cùng ký Biên bản cài đặt thiết bị.', 'Đưa máy vào DFU và Restore.'],
    ifStill: [],
    doNot: 'Không cài đặt lại máy khi nhân viên và khách chưa ký Biên bản cài đặt thiết bị.',
  });
  assert.equal(out.steps.length, 2);
  assert.equal((out.doNot.match(/Biên bản/g) || []).length, 1);
});

test('đầu ra thật 15/12/2026: bỏ bước ký AI tự chèn trước bước Cập nhật, doNot không lặp', async () => {
  const { enforceReinstallForm, REINSTALL_FORM_STEP } = await import('../src/lib/warrantyTerms');
  const out = enforceReinstallForm({
    steps: [
      'Kết nối iPhone với máy tính có cài sẵn iTunes hoặc Finder.',
      'Khởi động lại cưỡng bức để đưa máy vào chế độ khôi phục (Recovery Mode).',
      'Nhân viên và khách cùng ký Biên bản cài đặt thiết bị trước khi cài đặt lại máy.',
      'Trên máy tính, chọn Cập nhật (Update) để tải lại firmware mà không xóa dữ liệu.',
    ],
    ifStill: ['Nhân viên và khách cùng ký Biên bản cài đặt thiết bị.', 'Chọn Khôi phục (Restore) để cài mới lại hệ điều hành.', 'Gửi hãng.'],
    doNot:
      'Không cài đặt lại máy khi nhân viên và khách chưa ký Biên bản cài đặt thiết bị. Không tự ý tháo máy, không hứa chắc chắn khôi phục được dữ liệu 100%, không cài đặt lại máy khi nhân viên và khách chưa ký biên bản.',
  });
  assert.equal(out.steps.length, 3);
  assert.ok(!out.steps.some((s) => /biên bản/i.test(s)));
  assert.deepEqual(out.ifStill.slice(0, 2), [REINSTALL_FORM_STEP, 'Chọn Khôi phục (Restore) để cài mới lại hệ điều hành.']);
  assert.equal((out.doNot.match(/biên bản/gi) || []).length, 1);
  assert.match(out.doNot, /không hứa chắc chắn khôi phục được dữ liệu 100%\.$/);
});

test('bước gộp "ký biên bản rồi Restore" được giữ nguyên, không chèn thêm', async () => {
  const { enforceReinstallForm } = await import('../src/lib/warrantyTerms');
  const out = enforceReinstallForm({ steps: ['Ký Biên bản cài đặt thiết bị rồi Restore máy.'], ifStill: [], doNot: 'Không tháo máy.' });
  assert.deepEqual(out.steps, ['Ký Biên bản cài đặt thiết bị rồi Restore máy.']);
});
