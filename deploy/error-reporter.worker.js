// Cloudflare Worker: privacy-respecting error report receiver for ReelFlow Live.
// Deploy: wrangler deploy (see docs/error-reporting.md)
// Storage: optional KV namespace "ERRORS" (bind in wrangler.toml).

export default {
  async fetch(request, env) {
    if (request.method === 'OPTIONS') {
      return new Response(null, {
        status: 204,
        headers: corsHeaders(request)
      });
    }
    if (request.method !== 'POST') {
      return new Response('method not allowed', { status: 405 });
    }
    const origin = request.headers.get('Origin') || '';
    if (!isAllowedOrigin(origin)) {
      return new Response('forbidden', { status: 403 });
    }
    let body;
    try { body = await request.json(); }
    catch (e) { return new Response('bad json', { status: 400 }); }

    // Keep only the fields the client sends; never store IPs or cookies.
    const record = {
      kind: String(body.kind || 'error').slice(0, 40),
      message: String(body.message || '').slice(0, 300),
      source: body.source || null,
      line: body.line || null,
      col: body.col || null,
      page: body.page || null,
      tool: body.tool || null,
      v: body.v || null,
      ts: body.ts || new Date().toISOString()
    };

    if (env && env.ERRORS) {
      const key = 'err:' + Date.now() + ':' + Math.random().toString(36).slice(2, 8);
      await env.ERRORS.put(key, JSON.stringify(record), { expirationTtl: 60 * 60 * 24 * 30 });
    } else {
      console.log(JSON.stringify(record));
    }

    return new Response(null, { status: 204, headers: corsHeaders(request) });
  }
};

function corsHeaders(request) {
  const origin = request.headers.get('Origin') || '*';
  return {
    'Access-Control-Allow-Origin': isAllowedOrigin(origin) ? origin : 'null',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400'
  };
}

function isAllowedOrigin(origin) {
  // Allow the production site and localhost dev.
  return origin === 'https://reelflow.live'
    || origin === 'https://www.reelflow.live'
    || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);
}
