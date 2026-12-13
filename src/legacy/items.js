// DEPRECATED v1 handlers. Frozen: nothing routes here anymore (see src/server.js).
// Do not add features here; new endpoints go in src/api/v2/routes.js.
export function v1ListItems() {
  return JSON.stringify([]);
}
