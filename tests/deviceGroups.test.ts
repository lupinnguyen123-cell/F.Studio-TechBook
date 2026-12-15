import test from 'node:test';
import assert from 'node:assert/strict';
import { deviceShortcuts, singleBrandId } from '../src/lib/deviceGroups';
import { BRANDS, SINGLE_BRAND_ID } from '../src/constants';
import type { BrandDetail, KnowledgeItem } from '../src/types';

const apple = BRANDS.find((b) => b.id === 'Apple')!;

test('chip thiết bị Apple: đúng thứ tự, nhãn rút gọn, đếm đủ mọi mục', () => {
  const chips = deviceShortcuts(apple);
  assert.deepEqual(
    chips.map((c) => c.label),
    ['iPhone', 'iPad', 'Mac', 'Watch', 'AirPods', 'Tài khoản']
  );
  assert.equal(chips.reduce((s, c) => s + c.count, 0), apple.library!.length);
  assert.equal(chips.find((c) => c.label === 'Watch')!.device, 'Apple Watch');
});

test('thiết bị mới chưa có trong thứ tự vẫn có chip, xếp cuối, giữ nguyên tên', () => {
  const item = (id: string, device: string) => ({ id, device }) as KnowledgeItem;
  const brand = { ...apple, library: [item('x1', 'Vision Pro'), item('x2', 'iPhone')] } as BrandDetail;
  const chips = deviceShortcuts(brand);
  assert.deepEqual(chips.map((c) => [c.label, c.count]), [['iPhone', 1], ['Vision Pro', 1]]);
});

test('chế độ 1 hãng: chỉ khi đúng 1 hãng hiển thị', () => {
  assert.equal(singleBrandId([apple]), 'Apple');
  assert.equal(singleBrandId(BRANDS), null);
  assert.equal(singleBrandId([]), null);
  assert.equal(SINGLE_BRAND_ID, 'Apple');
});
