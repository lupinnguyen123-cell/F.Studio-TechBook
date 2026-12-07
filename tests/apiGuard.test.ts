import { test } from 'node:test';
import assert from 'node:assert/strict';
import { guardApiRequest, resetRateLimitForTests, RATE_LIMIT_PER_MINUTE } from '../src/server/apiGuard';

const req = (ip: string, now: number) =>
  guardApiRequest({ route: 'describe', method: 'POST', contentType: 'application/json', ip, now });

test('describe limit is 5/min', () => {
  resetRateLimitForTests();
  assert.equal(RATE_LIMIT_PER_MINUTE.describe, 5);
  const now = 1_000_000;
  for (let i = 0; i < 5; i++) assert.equal(req('1.1.1.1', now + i), null);
  const blocked = req('1.1.1.1', now + 10);
  assert.equal(blocked?.status, 429);
  assert.ok(typeof blocked?.retryAfterSec === 'number' && blocked.retryAfterSec > 0);
  assert.equal(req('2.2.2.2', now + 10), null);
});
