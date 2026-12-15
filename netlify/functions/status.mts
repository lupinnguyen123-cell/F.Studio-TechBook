import type { Config } from '@netlify/functions';
import { buildStatusReport, runMaintenanceIfDue } from '../../src/server/statusReport';
import { useNetlifyStores } from '../../src/server/netlifyStores';

useNetlifyStores();

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });

// GET: dữ liệu trang /tinh-trang. POST: nút "Kiểm tra ngay" (tối đa 1 lần / 5 phút).
export default async (req: Request) => {
  try {
    if (req.method === 'GET') return json(await buildStatusReport());
    if (req.method === 'POST') {
      const apiKey = Netlify.env.get('GEMINI_API_KEY') || '';
      if (!apiKey) return json({ error: 'Máy chủ chưa cấu hình GEMINI_API_KEY.' }, 503);
      return json(await runMaintenanceIfDue({ apiKey }));
    }
    return json({ error: 'Phương thức không được hỗ trợ.' }, 405);
  } catch (error: any) {
    console.error('[status]', { message: error?.message });
    return json({ error: 'Không đọc được tình trạng lúc này.' }, 500);
  }
};

export const config: Config = {
  path: '/api/status',
};
