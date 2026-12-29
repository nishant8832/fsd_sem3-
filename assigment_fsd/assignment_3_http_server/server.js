const http = require('http');

const PORT = process.env.PORT || 3000;
const HOST = 'localhost';

const server = http.createServer((req, res) => {
  const { method, url, headers } = req;
  const pathname = url.split('?')[0];

  // Common custom header on all responses
  res.setHeader('X-Server-Name', 'Node-Custom-HTTP-Server/1.0');
  res.setHeader('X-Powered-By', 'Node.js Built-in HTTP Module');

  // Route: GET /
  if (method === 'GET' && pathname === '/') {
    res.writeHead(200, {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=60'
    });
    res.end('Welcome to the Node.js HTTP Server! Available routes: /, /about, /info');
    return;
  }

  // Route: GET /about
  if (method === 'GET' && pathname === '/about') {
    const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>About - Node.js HTTP Server</title>
  <style>
    body {
      font-family: 'Segoe UI', Arial, sans-serif;
      max-width: 720px;
      margin: 60px auto;
      padding: 24px;
      background: #f8fafc;
      color: #0f172a;
      line-height: 1.6;
    }
    .card {
      background: #ffffff;
      padding: 32px;
      border-radius: 12px;
      box-shadow: 0 4px 14px rgba(15, 23, 42, 0.08);
    }
    h1 { color: #2563eb; margin-bottom: 12px; }
    code {
      background: #e2e8f0;
      padding: 2px 6px;
      border-radius: 4px;
      font-size: 0.92em;
    }
  </style>
</head>
<body>
  <div class="card">
    <h1>About This Server</h1>
    <p>This HTML page is served using Node.js's built-in <code>http.createServer()</code> module with custom HTTP headers and proper status codes.</p>
    <ul>
      <li><code>GET /</code> — Plain text greeting</li>
      <li><code>GET /about</code> — HTML page with custom headers</li>
      <li><code>GET /info</code> — JSON server &amp; request metadata</li>
    </ul>
  </div>
</body>
</html>`;

    res.writeHead(200, {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'public, max-age=300',
      'X-Page-Type': 'Static-HTML'
    });
    res.end(htmlContent);
    return;
  }

  // Route: GET /info
  if (method === 'GET' && pathname === '/info') {
    const metadata = {
      status: 200,
      message: 'Server and request metadata',
      server: {
        nodeVersion: process.version,
        platform: process.platform,
        port: Number(PORT),
        uptimeSeconds: Number(process.uptime().toFixed(2)),
        timestamp: new Date().toISOString()
      },
      request: {
        method,
        url,
        host: headers.host || null,
        userAgent: headers['user-agent'] || null
      }
    };

    res.writeHead(200, {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store'
    });
    res.end(JSON.stringify(metadata, null, 2));
    return;
  }

  // Fallback: ANY /* -> 404 Not Found
  res.writeHead(404, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-cache'
  });
  res.end(
    JSON.stringify(
      {
        status: 404,
        error: 'Not Found',
        message: `Route ${method} ${pathname} does not exist on this server.`
      },
      null,
      2
    )
  );
});

server.listen(PORT, HOST, () => {
  console.log(`Server is running at http://${HOST}:${PORT}`);
  console.log(`Listening on port ${PORT}`);
});
