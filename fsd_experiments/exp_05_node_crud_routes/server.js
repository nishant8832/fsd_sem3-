// Experiment 5: Handle GET, POST, PUT, DELETE routes in Node.js (built-in http module)
const http = require('http');

const PORT = process.env.PORT || 3002;

let items = [
  { id: 1, name: 'Notebook' },
  { id: 2, name: 'Pen' }
];
let nextId = 3;

function sendJSON(res, statusCode, payload) {
  res.writeHead(statusCode, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(payload, null, 2));
}

function parseBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk.toString();
    });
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
    // GET /items
    if (method === 'GET' && pathname === '/items') {
      return sendJSON(res, 200, { count: items.length, items });
    }

    // POST /items
    if (method === 'POST' && pathname === '/items') {
      const data = await parseBody(req);
      if (!data.name) {
        return sendJSON(res, 400, { error: 'Field "name" is required.' });
      }
      const newItem = { id: nextId++, name: String(data.name).trim() };
      items.push(newItem);
      return sendJSON(res, 201, { message: 'Item created', item: newItem });
    }

    // Match /items/:id for PUT and DELETE
    const idMatch = pathname.match(/^\/items\/(\d+)$/);
    if (idMatch) {
      const id = Number(idMatch[1]);
      const index = items.findIndex((item) => item.id === id);

      if (method === 'PUT') {
        if (index === -1) return sendJSON(res, 404, { error: `Item ${id} not found.` });
        const data = await parseBody(req);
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
  console.log(`Node.js CRUD Server running at http://localhost:${PORT}`);
});
