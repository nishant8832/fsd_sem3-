/**
 * Assignment 3: Static File & Custom Header Server in Node.js (Single-File Solution)
 * Routes: GET /, GET /about, GET /info, ANY /* (404)
 */

const http = require('http');

const PORT = process.env.PORT || 3000;
const HOST = 'localhost';

const server = http.createServer((req, res) => {
  const { method, url, headers } = req;
  const pathname = url.split('?')[0];

  res.setHeader('X-Server-Name', 'Node-Custom-HTTP-Server/1.0');
  res.setHeader('X-Powered-By', 'Node.js Built-in HTTP Module');

  if (method === 'GET' && pathname === '/') {
    res.writeHead(200, {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=60'
    });
    return res.end('Welcome to the Node.js HTTP Server! Routes: /, /about, /info');
  }

  if (method === 'GET' && pathname === '/about') {
    res.writeHead(200, {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'public, max-age=300',
      'X-Page-Type': 'Static-HTML'
    });
    return res.end(
      '<!DOCTYPE html><html><head><title>About</title></head><body><h1>About This Server</h1><p>Served using Node.js http.createServer() with custom headers.</p></body></html>'
    );
  }

  if (method === 'GET' && pathname === '/info') {
    res.writeHead(200, {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store'
    });
    return res.end(
      JSON.stringify(
        {
          status: 200,
          nodeVersion: process.version,
          platform: process.platform,
          uptimeSeconds: Number(process.uptime().toFixed(2)),
          request: { method, url, host: headers.host || null }
        },
        null,
        2
      )
    );
  }

  res.writeHead(404, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-cache'
  });
  res.end(
    JSON.stringify(
      { status: 404, error: 'Not Found', message: `Route ${method} ${pathname} not found.` },
      null,
      2
    )
  );
});

server.listen(PORT, HOST, () => {
  console.log(`Server running at http://${HOST}:${PORT}`);
});
