const http = require('http');

const port = Number(process.env.BACKEND_PORT || 3100);
const host = process.env.BACKEND_HOST || '127.0.0.1';

const server = http.createServer((req, res) => {
  const requestUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);

  if (requestUrl.pathname === '/api/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ ok: true, service: 'fortexa-backend', timestamp: new Date().toISOString() }));
    return;
  }

  if (requestUrl.pathname === '/api/metrics') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'ok', uptimeSeconds: process.uptime().toFixed(1) }));
    return;
  }

  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ error: 'Not found', path: requestUrl.pathname }));
});

server.listen(port, host, () => {
  console.log(`BLENDERVAST backend listening on http://${host}:${port}`);
});
