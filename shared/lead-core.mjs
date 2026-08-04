// Shared between the Docker relay (server/index.js) and the Netlify
// function (netlify/functions/lead.mjs) so both deployment targets
// validate and format leads identically.

const FIELD_MAX_LEN = 200;

export function cleanField(value) {
  // Strip embedded newlines so a field can't inject fake extra lines
  // into the Telegram message.
  return String(value ?? '').replace(/[\r\n]+/g, ' ').trim().slice(0, FIELD_MAX_LEN);
}

export function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function validateLead(payload) {
  const name = cleanField(payload.name);
  const company = cleanField(payload.company);
  const email = cleanField(payload.email);
  const phone = cleanField(payload.phone);
  const lang = cleanField(payload.lang) || 'ru';
  const website = cleanField(payload.website); // honeypot
  const source = cleanField(payload.source); // gclid/yclid/utm_*, read from the landing URL client-side

  if (website !== '') return { ok: true, isSpam: true };
  if (!name || !company || !email || !phone || !isValidEmail(email)) {
    return { ok: false };
  }
  return { ok: true, isSpam: false, name, company, email, phone, lang, source };
}

export function buildLeadMessage({ name, company, email, phone, lang, source, submittedAt }) {
  const lines = [
    'Новая заявка с ai.kenzcore.com',
    `Имя: ${name}`,
    `Компания: ${company}`,
    `Email: ${email}`,
    `Телефон: ${phone}`,
    `Язык страницы: ${lang}`,
  ];
  if (source) lines.push(`Источник: ${source}`);
  lines.push(`Время: ${submittedAt}`);
  return lines.join('\n');
}

export async function sendToTelegram({ token, chatId, text }) {
  const url = `https://api.telegram.org/bot${token}/sendMessage`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: chatId, text }),
  });
  if (!res.ok) {
    const detail = await res.text().catch(() => '');
    throw new Error(`telegram ${res.status}: ${detail}`);
  }
}

export function createRateLimiter({ windowMs = 10 * 60 * 1000, max = 5 } = {}) {
  const hits = new Map();
  return {
    isRateLimited(key) {
      const now = Date.now();
      const arr = (hits.get(key) || []).filter((t) => now - t < windowMs);
      arr.push(now);
      hits.set(key, arr);
      return arr.length > max;
    },
  };
}
