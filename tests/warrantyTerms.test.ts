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
  assert.match(WARRANTY_AI_RULES, /TRƯỚC bước đó/);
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
