import type { Context, Config } from '@netlify/functions';
import { describeImageWithGemini } from '../../src/server/geminiImage';
import { guardApiRequest } from '../../src/server/apiGuard';

const json = (data: unknown, status: number, extra: Record<string, string> = {}) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json', ...extra },
  });

export default async (req: Request, context: Context) => {
  // Cùng lớp chặn với server.ts (local) — xem src/server/apiGuard.ts.
  const blocked = guardApiRequest({
    route: 'describe',
    method: req.method,
    contentType: req.headers.get('content-type'),
    ip: context.ip,
  });
  if (blocked) {
    return json(
      { error: blocked.error },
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
  const result = await describeImageWithGemini(apiKey, body?.brandId, body?.image, body?.note);

  if (!result.ok) {
    return json({ error: result.error }, result.status);
  }

  return json({ description: result.description }, 200);
};

export const config: Config = {
  path: '/api/describe-image',
};
