import type { Brand, BrandDetail } from '../types';

// Thứ tự hiển thị thiết bị mong muốn trong mỗi hãng — thiết bị không nằm trong danh
// sách này (ví dụ do dữ liệu mới thêm) sẽ tự động xếp cuối theo bảng chữ cái.
export const DEVICE_ORDER: Record<Brand, string[]> = {
  Apple: ['iPhone', 'iPad', 'Mac', 'Apple Watch', 'AirPods'],
  Garmin: ['Đồng hồ (Fenix/Forerunner)', 'Edge (xe đạp)'],
  Android: ['Samsung', 'Xiaomi', 'Oppo', 'Vivo', 'Pixel', 'Chung (mọi hãng)'],
};

// Nhãn ngắn cho chip thiết bị ở trang chủ (tên đầy đủ quá dài trên điện thoại).
const SHORT_LABEL: Record<string, string> = {
  'Apple Watch': 'Watch',
  'Dịch vụ & Tài khoản Apple': 'Tài khoản',
};

export function groupByDevice<T extends { device: string }>(items: T[], brandId: Brand): { device: string; items: T[] }[] {
  const order = DEVICE_ORDER[brandId] || [];
  const buckets = new Map<string, T[]>();
  for (const item of items) {
    const list = buckets.get(item.device) || [];
    list.push(item);
    buckets.set(item.device, list);
  }
  const known = order.filter((d) => buckets.has(d));
  const unknown = [...buckets.keys()].filter((d) => !order.includes(d)).sort();
  return [...known, ...unknown].map((device) => ({ device, items: buckets.get(device)! }));
}

/** Chip "Theo thiết bị" ở trang chủ: mỗi nhóm thiết bị của hãng kèm số mục thư viện. */
export function deviceShortcuts(brand: BrandDetail): { device: string; label: string; count: number }[] {
  return groupByDevice(brand.library || [], brand.id).map(({ device, items }) => ({
    device,
    label: SHORT_LABEL[device] ?? device,
    count: items.length,
  }));
}

/** Đúng 1 hãng hiển thị → app vào thẳng trang tra lỗi của hãng đó (không có trang chọn hãng). */
export function singleBrandId(visible: BrandDetail[]): Brand | null {
  return visible.length === 1 ? visible[0].id : null;
}
