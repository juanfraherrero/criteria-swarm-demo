// Every v2 response is {data} or {error: {code, message}}.
export function respond(res, status, body) {
  const payload = status < 400 ? { data: body } : { error: body };
  res.writeHead(status, { 'content-type': 'application/json' });
  res.end(JSON.stringify(payload));
}
