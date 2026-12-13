import { respond } from './respond.js';
import * as store from './store.js';

// Order matters: specific paths before /api/items/:id.
export const routes = [
  ['GET', /^\/api\/items$/, (req, res) => {
    const { category } = req.query ?? {};
    const items = store.list();
    return respond(res, 200, category === undefined ? items : items.filter((it) => it.category === category));
  }],
  ['GET', /^\/api\/items\/count$/, (req, res) => respond(res, 200, { count: store.list().length })],
  ['GET', /^\/api\/items\/([\w-]+)$/, (req, res, [id]) => {
    const it = store.get(id);
    return it ? respond(res, 200, it) : respond(res, 404, { code: 'not_found', message: `no item ${id}` });
  }],
  ['DELETE', /^\/api\/items\/([\w-]+)$/, (req, res, [id]) =>
    store.remove(id) ? respond(res, 204) : respond(res, 404, { code: 'not_found', message: `no item ${id}` })],
  ['POST', /^\/api\/items$/, (req, res, _m, body) => {
    const ok = body !== null && typeof body === 'object' && !Array.isArray(body)
      && typeof body.name === 'string' && body.name.trim() !== ''
      && Number.isInteger(body.quantity) && body.quantity >= 0;
    if (!ok) {
      return respond(res, 400, { code: 'invalid_item', message: 'name must be non-empty and quantity an integer >= 0' });
    }
    return respond(res, 201, store.create(body));
  }],
];
