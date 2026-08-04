import http from 'node:http';
import {
  validateLead,
  buildLeadMessage,
  sendToTelegram,
  createRateLimiter,
} from '../shared/lead-core.mjs';

const PORT = Number(process.env.PORT || 8090);
const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || '';
const CHAT_ID = process.env.TELEGRAM_CHAT_ID || '';
const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN || '*';

const MAX_BODY_BYTES = 10 * 1024;
const limiter = createRateLimiter();

function clientIp(req) {
  const xff = req.headers['x-forwarded-for'];
  if (typeof xff === 'string' && xff.length > 0) return xff.split(',')[0].trim();
  return req.socket.remoteAddress || 'unknown';
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        reject(new Error('payload too large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

function setCors(res) {
  res.setHeader('Access-Control-Allow-Origin', ALLOWED_ORIGIN);
  res.setHeader('Vary', 'Origin');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
}

function json(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(body));
}

const server = http.createServer(async (req, res) => {
  setCors(res);

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  if (req.method === 'GET' && req.url === '/healthz') {
    json(res, 200, { ok: true });
    return;
  }

  if (req.method !== 'POST' || req.url !== '/api/lead') {
    json(res, 404, { ok: false, error: 'not_found' });
    return;
  }

  if (limiter.isRateLimited(clientIp(req))) {
    json(res, 429, { ok: false, error: 'rate_limited' });
    return;
  }

  let raw;
  try {
    raw = await readBody(req);
  } catch {
    json(res, 413, { ok: false, error: 'payload_too_large' });
    return;
  }

  let payload;
  try {
    payload = JSON.parse(raw || '{}');
  } catch {
    json(res, 400, { ok: false, error: 'invalid_json' });
    return;
  }

  const result = validateLead(payload);
  if (!result.ok) {
    json(res, 400, { ok: false, error: 'invalid_fields' });
    return;
  }
  if (result.isSpam) {
    // Honeypot tripped: pretend success without sending anything.
    json(res, 200, { ok: true });
    return;
  }

  if (!BOT_TOKEN || !CHAT_ID) {
    console.error('TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID is not configured');
    json(res, 500, { ok: false, error: 'not_configured' });
    return;
  }

  const text = buildLeadMessage({ ...result, submittedAt: new Date().toISOString() });

  try {
    await sendToTelegram({ token: BOT_TOKEN, chatId: CHAT_ID, text });
    json(res, 200, { ok: true });
  } catch (err) {
    console.error('Failed to notify Telegram:', err.message);
    json(res, 502, { ok: false, error: 'telegram_unavailable' });
  }
});

server.listen(PORT, () => {
  console.log(`kenzcore-lead-relay listening on :${PORT}`);
  if (!BOT_TOKEN || !CHAT_ID) {
    console.warn('Warning: TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID not set — lead submissions will fail with 500.');
  }
});
