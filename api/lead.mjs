import {
  validateLead,
  buildLeadMessage,
  sendToTelegram,
  createRateLimiter,
} from '../shared/lead-core.mjs';

const limiter = createRateLimiter();

function clientIp(req) {
  const xff = req.headers['x-forwarded-for'];
  if (typeof xff === 'string' && xff.length > 0) return xff.split(',')[0].trim();
  return req.socket?.remoteAddress || 'unknown';
}

export default async function handler(req, res) {
  const allowedOrigin = process.env.LANDING_ALLOWED_ORIGIN || '*';
  res.setHeader('Access-Control-Allow-Origin', allowedOrigin);
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.status(204).end();
    return;
  }
  if (req.method !== 'POST') {
    res.status(404).json({ ok: false, error: 'not_found' });
    return;
  }

  if (limiter.isRateLimited(clientIp(req))) {
    res.status(429).json({ ok: false, error: 'rate_limited' });
    return;
  }

  const payload = typeof req.body === 'object' && req.body !== null ? req.body : {};
  const result = validateLead(payload);
  if (!result.ok) {
    res.status(400).json({ ok: false, error: 'invalid_fields' });
    return;
  }
  if (result.isSpam) {
    // Honeypot tripped: pretend success without sending anything.
    res.status(200).json({ ok: true });
    return;
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    console.error('TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID is not configured');
    res.status(500).json({ ok: false, error: 'not_configured' });
    return;
  }

  const text = buildLeadMessage({ ...result, submittedAt: new Date().toISOString() });

  try {
    await sendToTelegram({ token, chatId, text });
    res.status(200).json({ ok: true });
  } catch (err) {
    console.error('Failed to notify Telegram:', err.message);
    res.status(502).json({ ok: false, error: 'telegram_unavailable' });
  }
}
