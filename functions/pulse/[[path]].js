const SCRIPT_UPSTREAM = 'https://gc.zgo.at/count.js';
const COUNT_UPSTREAM = 'https://meetjpatel11.goatcounter.com/count';

/**
 * Same-origin proxy for GoatCounter on Cloudflare Pages.
 * - /pulse/s.js -> https://gc.zgo.at/count.js
 * - /pulse/c    -> https://meetjpatel11.goatcounter.com/count
 */
export async function onRequest(context) {
  const { request } = context;
  const url = new URL(request.url);
  const subpath = url.pathname.replace(/^\/pulse/, '');

  if (subpath === '/s.js') {
    const upstream = await fetch(SCRIPT_UPSTREAM, {
      cf: { cacheTtl: 86400, cacheEverything: true },
    });

    const headers = new Headers();
    headers.set('Content-Type', 'application/javascript; charset=utf-8');
    headers.set('Cache-Control', 'public, max-age=86400');
    return new Response(upstream.body, {
      status: upstream.status,
      headers,
    });
  }

  if (subpath === '/c') {
    const targetUrl = `${COUNT_UPSTREAM}${url.search}`;
    const headers = new Headers();

    const clientIp =
      request.headers.get('CF-Connecting-IP') ||
      request.headers.get('X-Forwarded-For');
    if (clientIp) {
      headers.set('X-Forwarded-For', clientIp);
      headers.set('X-Real-IP', clientIp);
    }

    for (const name of ['User-Agent', 'Accept-Language', 'Referer']) {
      const value = request.headers.get(name);
      if (value) headers.set(name, value);
    }

    const upstream = await fetch(targetUrl, {
      method: request.method,
      headers,
      body:
        request.method === 'GET' || request.method === 'HEAD'
          ? undefined
          : request.body,
    });

    const responseHeaders = new Headers();
    const contentType = upstream.headers.get('Content-Type');
    if (contentType) responseHeaders.set('Content-Type', contentType);
    responseHeaders.set('Cache-Control', 'no-store');

    const body =
      upstream.status === 204 || upstream.status === 304
        ? null
        : upstream.body;

    return new Response(body, {
      status: upstream.status,
      headers: responseHeaders,
    });
  }

  return new Response('Not found', { status: 404 });
}
