import type { Context, Config } from '@netlify/functions';
import { analyzeWithGemini } from '../../src/server/geminiAnalysis';
import { guardApiRequest } from '../../src/server/apiGuard';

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
  const result = await analyzeWithGemini(apiKey, body?.brandId, body?.errorDescription, body?.image);

  if (!result.ok) {
    return json({ error: result.error }, result.status);
  }

  return json({ result: result.result, source: result.source }, 200);
};

export const config: Config = {
  path: '/api/analyze',
};
