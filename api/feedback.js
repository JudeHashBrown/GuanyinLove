// GET  /api/feedback  -> { items: [...], total, configured }
// POST /api/feedback {name?, message, website?(honeypot)} -> stores one entry.
//
// By design there is no DELETE or edit endpoint here. Feedback that comes in
// stays — accurate or not, visitors decide for themselves. No personal data
// is required: "name" is optional and nothing else identifying is collected.

const { redis, isConfigured } = require('./_redis');

const LIST_KEY = 'guanyin:feedback:items';
const MAX_MESSAGE = 600;
const MAX_NAME = 60;
const PAGE_SIZE = 200;

function sanitize(value, max) {
  if (typeof value !== 'string') return '';
  return value.replace(/[\u0000-\u001f\u007f]/g, '').trim().slice(0, max);
}

function looksLikeLink(value) {
  return /https?:\/\/|www\.|\b[a-z0-9-]+\.(com|net|org|io|xyz|top|click|biz|info)\b/i.test(value || '');
}

function getClientIp(req) {
  const forwarded = req.headers && req.headers['x-forwarded-for'];
  if (forwarded) return String(forwarded).split(',')[0].trim();
  return (req.socket && req.socket.remoteAddress) || 'unknown';
}

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(204).end();

  if (!isConfigured()) {
    if (req.method === 'GET') {
      return res.status(200).json({ items: [], total: 0, configured: false });
    }
    return res.status(200).json({ ok: false, configured: false, error: 'not_configured' });
  }

  try {
    if (req.method === 'GET') {
      const [raw, total] = await Promise.all([
        redis(['LRANGE', LIST_KEY, '0', String(PAGE_SIZE - 1)]),
        redis(['LLEN', LIST_KEY])
      ]);
      const items = (raw || [])
        .map((entry) => {
          try { return JSON.parse(entry); } catch (_e) { return null; }
        })
        .filter(Boolean);
      return res.status(200).json({ items, total: Number(total) || items.length, configured: true });
    }

    if (req.method === 'POST') {
      let body = req.body;
      if (typeof body === 'string') {
        try { body = JSON.parse(body); } catch (_e) { body = {}; }
      }
      body = body || {};

      // Honeypot: real visitors never see or fill this field. Pretend success,
      // store nothing, so bots don't learn to adapt.
      if (sanitize(body.website, 120)) {
        return res.status(200).json({ ok: true });
      }

      const message = sanitize(body.message, MAX_MESSAGE);
      let name = sanitize(body.name, MAX_NAME);

      if (!message || message.length < 2) {
        return res.status(400).json({ ok: false, error: 'empty' });
      }
      if (looksLikeLink(message) || looksLikeLink(name)) {
        return res.status(400).json({ ok: false, error: 'links_not_allowed' });
      }
      if (!name) name = 'A visitor';

      // Light per-IP throttle so one person can't flood the list; not stored
      // alongside the feedback itself and not shown anywhere.
      const ip = getClientIp(req);
      const rateKey = 'guanyin:feedback:rl:' + ip;
      const allowed = await redis(['SET', rateKey, '1', 'EX', '45', 'NX']);
      if (allowed !== 'OK') {
        return res.status(429).json({ ok: false, error: 'rate_limited' });
      }

      const entry = {
        id: Date.now() + '-' + Math.random().toString(36).slice(2, 8),
        name,
        message,
        date: new Date().toISOString()
      };
      await redis(['LPUSH', LIST_KEY, JSON.stringify(entry)]);
      return res.status(200).json({ ok: true, item: entry });
    }

    return res.status(405).json({ ok: false, error: 'method_not_allowed' });
  } catch (_error) {
    return res.status(500).json({ ok: false, error: 'server_error' });
  }
};
