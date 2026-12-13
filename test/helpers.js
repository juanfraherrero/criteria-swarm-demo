import { createServer } from 'node:http';
import { handler } from '../src/server.js';
import { reset } from '../src/api/v2/store.js';

// call('GET', '/api/items') → {status, body}. Resets the store first.
export async function call(method, path, body) {
  reset();
  const srv = createServer(handler).listen(0);
  const { port } = srv.address();
  try {
    const r = await fetch(`http://127.0.0.1:${port}${path}`, {
      method,
      headers: body ? { 'content-type': 'application/json' } : {},
      body: body ? JSON.stringify(body) : undefined,
    });
    return { status: r.status, body: r.status === 204 ? null : await r.json() };
  } finally {
    srv.close();
  }
}
