import type { Context, Config } from '@netlify/functions';
import { analyzeWithGemini } from '../../src/server/geminiAnalysis';
import { ACCESS_CODE_HEADER, guardApiRequest, refundRateLimit } from '../../src/server/apiGuard';
import { useNetlifyStores } from '../../src/server/netlifyStores';

// Trần $20/tháng + thứ tự model do bộ tự bảo trì quyết định — dùng chung qua Netlify Blobs.
useNetlifyStores();

const json = (data: unknown, status: number, extra: Record<string, string> = {}) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json', ...extra },
  });

export default async (req: Request, context: Context) => {
  // Cùng lớp chặn với server.ts (local) — xem src/server/apiGuard.ts.
  const blocked = guardApiRequest({
    route: 'analyze',
    method: req.method,
    contentType: req.headers.get('content-type'),
    ip: context.ip,
    accessCode: req.headers.get(ACCESS_CODE_HEADER),
    allowedCodes: Netlify.env.get('SHOP_ACCESS_CODES'),
  });
  if (blocked) {
    return json(
      { error: blocked.error, ...(blocked.code ? { code: blocked.code } : {}) },
      blocked.status,
      blocked.retryAfterSec ? { 'Retry-After': String(blocked.retryAfterSec) } : {}
    );
  }

  let body: any;
  try {
    body = await req.json();
  } catch {
    return json({ error: 'Dữ liệu không hợp lệ.' }, 400);
  }

  const apiKey = Netlify.env.get('GEMINI_API_KEY') || '';
  const result = await analyzeWithGemini(apiKey, body ?? {});

  if (!result.ok) {
    return json({ error: result.error, ...(result.code ? { code: result.code } : {}) }, result.status);
  }

  // Trả từ bộ nhớ (không gọi AI) → không tính vào giới hạn lượt của shop.
  if (result.fromCache) refundRateLimit({ route: 'analyze', ip: context.ip, accessCode: req.headers.get(ACCESS_CODE_HEADER) });
  return json(result.data, 200);
};

export const config: Config = {
  path: '/api/analyze',
};
