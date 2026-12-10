// Minimal Upstash Redis REST client — no external dependencies, so the site
// stays a plain static deploy + a couple of serverless functions.
//
// Setup (one-time, in the Vercel project for this site):
//   1. Vercel dashboard -> Storage -> Create Database -> "Upstash Redis" (free tier is enough).
//   2. Connect it to this project. Vercel will add UPSTASH_REDIS_REST_URL and
//      UPSTASH_REDIS_REST_TOKEN to the project's environment variables automatically.
//   3. Redeploy. That's it — no code change needed.
// Until those env vars exist, /api/stats and /api/feedback answer with safe,
// empty defaults instead of erroring, so the rest of the site keeps working.

const BASE = process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN;

function isConfigured() {
  return Boolean(BASE && TOKEN);
}

async function redis(command) {
  if (!isConfigured()) {
    throw new Error('Upstash Redis is not configured (missing env vars).');
  }
  const path = command.map((part) => encodeURIComponent(String(part))).join('/');
  const response = await fetch(BASE + '/' + path, {
    headers: { Authorization: 'Bearer ' + TOKEN }
  });
  const data = await response.json();
  if (data && data.error) {
    throw new Error(data.error);
  }
  return data.result;
}

module.exports = { redis, isConfigured };
