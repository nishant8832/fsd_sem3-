/**
 * Experiment 3: Basic HTTP server using http.createServer()
 * Respond with "Hello World" and return headers + status code
 */

const http = require('http');

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.writeHead(200, {
    'Content-Type': 'text/plain; charset=utf-8',
    'Cache-Control': 'no-cache',
    'X-Powered-By': 'Node.js HTTP Module'
  });
  res.end('Hello World');
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
