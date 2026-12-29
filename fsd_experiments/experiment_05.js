/**
 * Experiment 5: Create routes that handle GET, POST, PUT, DELETE in Node.js
 */

const http = require('http');

const PORT = process.env.PORT || 3002;
let items = [
  { id: 1, name: 'Notebook' },
  { id: 2, name: 'Pen' }
];
let nextId = 3;

function sendJSON(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(data, null, 2));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (chunk) => (body += chunk));
    req.on('end', () => {
      if (!body) return resolve({});
      try {
        resolve(JSON.parse(body));
      } catch {
        reject(new Error('Invalid JSON body'));
      }
    });
  });
}

const server = http.createServer(async (req, res) => {
  const { method, url } = req;
  const pathname = url.split('?')[0];

  try {
    if (method === 'GET' && pathname === '/items') {
      return sendJSON(res, 200, { count: items.length, items });
    }

    if (method === 'POST' && pathname === '/items') {
      const data = await readBody(req);
      if (!data.name) return sendJSON(res, 400, { error: 'Field "name" is required.' });
      const newItem = { id: nextId++, name: String(data.name).trim() };
      items.push(newItem);
      return sendJSON(res, 201, { message: 'Item created', item: newItem });
    }

    const match = pathname.match(/^\/items\/(\d+)$/);
    if (match) {
      const id = Number(match[1]);
      const index = items.findIndex((i) => i.id === id);

      if (method === 'PUT') {
        if (index === -1) return sendJSON(res, 404, { error: `Item ${id} not found.` });
        const data = await readBody(req);
        if (!data.name) return sendJSON(res, 400, { error: 'Field "name" is required.' });
        items[index].name = String(data.name).trim();
        return sendJSON(res, 200, { message: 'Item updated', item: items[index] });
      }

      if (method === 'DELETE') {
        if (index === -1) return sendJSON(res, 404, { error: `Item ${id} not found.` });
        const [deleted] = items.splice(index, 1);
        return sendJSON(res, 200, { message: 'Item deleted', item: deleted });
      }
    }

    sendJSON(res, 404, { error: `Route ${method} ${pathname} not found.` });
  } catch (err) {
    sendJSON(res, 400, { error: err.message });
  }
});

server.listen(PORT, () => {
  console.log(`CRUD Server running at http://localhost:${PORT}`);
});
