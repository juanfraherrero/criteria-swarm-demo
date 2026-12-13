import { respond } from './respond.js';
import * as store from './store.js';

// Order matters: specific paths before /api/items/:id.
export const routes = [
  ['GET', /^\/api\/items$/, (req, res) => {
    const { category } = req.query ?? {};
    const items = store.list();
    return respond(res, 200, category === undefined ? items : items.filter((it) => it.category === category));
  }],
  ['GET', /^\/api\/items\/([\w-]+)$/, (req, res, [id]) => {
    const it = store.get(id);
    return it ? respond(res, 200, it) : respond(res, 404, { code: 'not_found', message: `no item ${id}` });
  }],
  ['POST', /^\/api\/items$/, (req, res, _m, body) => respond(res, 201, store.create(body))],
];
