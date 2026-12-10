// GET  /api/stats         -> { visitors, readings, configured }
// POST /api/stats {type}  -> increments "visit" or "reading", then returns the same shape.
//
// Counting who actually counts as a "visitor" happens on the client (once per
// browser, via localStorage) so a single person reloading the page doesn't
// inflate the number — this endpoint just stores and reports the totals.

const { redis, isConfigured } = require('./_redis');

const KEYS = {
  visitors: 'guanyin:stats:visitors',
  readings: 'guanyin:stats:readings'
};

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(204).end();

  if (!isConfigured()) {
    return res.status(200).json({ visitors: 0, readings: 0, configured: false });
  }

  try {
    if (req.method === 'POST') {
      let body = req.body;
      if (typeof body === 'string') {
        try { body = JSON.parse(body); } catch (_e) { body = {}; }
      }
      const type = body && body.type;
      if (type === 'visit') await redis(['INCR', KEYS.visitors]);
      else if (type === 'reading') await redis(['INCR', KEYS.readings]);
    }

    const [visitors, readings] = await Promise.all([
      redis(['GET', KEYS.visitors]),
      redis(['GET', KEYS.readings])
    ]);

    return res.status(200).json({
      visitors: Number(visitors) || 0,
      readings: Number(readings) || 0,
      configured: true
    });
  } catch (_error) {
    return res.status(200).json({ visitors: 0, readings: 0, configured: false });
  }
};
