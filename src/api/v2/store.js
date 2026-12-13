import { seed } from './seed.js';

const items = new Map();
export function reset() {
  items.clear();
  for (const it of seed()) items.set(it.id, { ...it });
}
reset();

export function list({ includeArchived = false } = {}) {
  return [...items.values()].filter((it) => includeArchived || !it.archived);
}
export function get(id) {
  return items.get(id) ?? null;
}
export function remove(id) {
  return items.delete(id);
}
export function create({ name, category, quantity }) {
  const id = `it_${items.size + 1}`;
  const it = { id, name, category, quantity, archived: false };
  items.set(id, it);
  return it;
}
