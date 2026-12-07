import test from 'node:test';
import assert from 'node:assert/strict';
import { findLibraryMatches, filterLibrary } from '../src/lib/searchLibrary';
import { BRANDS } from '../src/constants';
import type { KnowledgeItem } from '../src/types';

const item = (id: string, device: string, symptom: string, keywords: string[], text = ''): KnowledgeItem => ({
  id,
  device,
  symptom,
  diagnosis: text,
  solution: '',
  keywords,
});

const ITEMS: KnowledgeItem[] = [
  item('faceid-space', 'iPhone', 'Face ID không nhận diện khuôn mặt', ['face id', 'nhận diện']),
  item('faceid-joined', 'iPhone', 'FaceID không nhận khi dán miếng chống nhìn trộm', ['faceid', 'miếng dán']),
  item('truetone', 'iPhone', 'Màn hình ám vàng, mất True Tone', ['true tone', 'ám vàng']),
  item('airdrop', 'iPhone', 'AirDrop không hoạt động giữa các thiết bị', ['airdrop']),
  item('touchid-air', 'iPad', 'Touch ID ở nút nguồn iPad Air không nhận vân tay', ['touch id', 'ipad air']),
  item('mat-nguon', 'iPhone', 'iPhone mất nguồn, không lên màn hình', ['mất nguồn', 'không lên nguồn']),
  item('findmy', 'iPhone', 'Find My không định vị được iPhone', ['find my', 'định vị']),
  item('watch-screen', 'Apple Watch', 'Màn hình không sáng khi giơ tay', ['giơ tay', 'màn hình']),
];

const ids = (list: KnowledgeItem[]) => list.map((i) => i.id);

test('gõ liền "faceid" tìm ra cả mục viết "Face ID" lẫn "FaceID"', () => {
  const found = ids(findLibraryMatches('faceid', ITEMS, 10));
  assert.ok(found.includes('faceid-space'), found.join());
  assert.ok(found.includes('faceid-joined'), found.join());
});

test('gõ rời "face id" vẫn tìm ra mục viết liền "FaceID"', () => {
  const found = ids(findLibraryMatches('face id', ITEMS, 10));
  assert.ok(found.includes('faceid-space'), found.join());
  assert.ok(found.includes('faceid-joined'), found.join());
});

test('gõ liền "truetone" tìm ra mục "True Tone"', () => {
  assert.deepEqual(ids(findLibraryMatches('truetone', ITEMS, 10)), ['truetone']);
});

test('gõ rời "air drop" xếp mục AirDrop lên đầu, không phải iPad Air', () => {
  assert.equal(findLibraryMatches('air drop', ITEMS, 10)[0]?.id, 'airdrop');
});

test('Thư viện: chỉ giữ mục chứa đủ mọi từ đã gõ', () => {
  assert.deepEqual(ids(filterLibrary('iphone mat nguon', ITEMS)), ['mat-nguon']);
  assert.deepEqual(ids(filterLibrary('mat nguon', ITEMS)), ['mat-nguon']);
});

test('Thư viện: tên thiết bị cũng tính là có chữ đó', () => {
  assert.deepEqual(ids(filterLibrary('apple watch man hinh', ITEMS)), ['watch-screen']);
});

test('Thư viện: gõ liền/rời vẫn khớp khi lọc đủ từ', () => {
  assert.deepEqual(ids(filterLibrary('faceid', ITEMS)).sort(), ['faceid-joined', 'faceid-space']);
  assert.deepEqual(ids(filterLibrary('air drop', ITEMS)), ['airdrop']);
});

test('Thư viện: không mục nào đủ từ thì quay về kết quả chấm điểm', () => {
  const found = ids(filterLibrary('faceid hongxyz', ITEMS));
  assert.ok(found.includes('faceid-space') && found.includes('faceid-joined'), found.join());
});

test('dữ liệu thật: "truetone" và "faceid" có ứng viên cho AI chọn', () => {
  const apple = BRANDS.find((b) => b.id === 'Apple')!.library!;
  const trueTone = findLibraryMatches('truetone', apple, 10);
  assert.ok(trueTone.some((i) => i.symptom.includes('True Tone')), 'thiếu mục True Tone');
  const faceIdItems = apple.filter((i) => /face ?id/i.test(i.symptom) || i.keywords.some((k) => /face ?id/i.test(k)));
  const found = ids(findLibraryMatches('faceid', apple, 10));
  for (const i of faceIdItems) assert.ok(found.includes(i.id), `thiếu: ${i.symptom}`);
});
