import {
  validateLead,
  buildLeadMessage,
  sendToTelegram,
  createRateLimiter,
} from '../../shared/lead-core.mjs';

const limiter = createRateLimiter();

function json(status, body, extraHeaders) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', ...extraHeaders },
  });
}

export default async (req, context) => {
  const allowedOrigin = process.env.LANDING_ALLOWED_ORIGIN || '*';
  const cors = {
    'Access-Control-Allow-Origin': allowedOrigin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  };

  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: cors });
  }
  if (req.method !== 'POST') {
    return json(404, { ok: false, error: 'not_found' }, cors);
  }

  const ip = context.ip || 'unknown';
  if (limiter.isRateLimited(ip)) {
    return json(429, { ok: false, error: 'rate_limited' }, cors);
  }

  let payload;
  try {
    payload = await req.json();
  } catch {
    return json(400, { ok: false, error: 'invalid_json' }, cors);
  }

  const result = validateLead(payload);
  if (!result.ok) {
    return json(400, { ok: false, error: 'invalid_fields' }, cors);
  }
  if (result.isSpam) {
    // Honeypot tripped: pretend success without notifying anyone.
    return json(200, { ok: true }, cors);
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    console.error('TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID is not configured');
    return json(500, { ok: false, error: 'not_configured' }, cors);
  }

  const text = buildLeadMessage({ ...result, submittedAt: new Date().toISOString() });

  try {
    await sendToTelegram({ token, chatId, text });
    return json(200, { ok: true }, cors);
  } catch (err) {
    console.error('Failed to notify Telegram:', err.message);
    return json(502, { ok: false, error: 'telegram_unavailable' }, cors);
  }
};

export const config = { path: '/api/lead' };
