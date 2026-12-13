import { createServer } from 'node:http';
import { routes } from './api/v2/routes.js';
import { respond } from './api/v2/respond.js';

export function handler(req, res) {
  const url = new URL(req.url, 'http://x');
  let raw = '';
  req.on('data', (c) => (raw += c));
  req.on('end', () => {
    const body = raw ? JSON.parse(raw) : undefined;
    req.query = Object.fromEntries(url.searchParams);
    for (const [method, re, fn] of routes) {
      const m = req.method === method && url.pathname.match(re);
      if (m) return fn(req, res, m.slice(1), body);
    }
    respond(res, 404, { code: 'no_route', message: `${req.method} ${url.pathname}` });
  });
}

if (import.meta.url === `file://${process.argv[1]}`) {
  createServer(handler).listen(process.env.PORT ?? 3000);
}
