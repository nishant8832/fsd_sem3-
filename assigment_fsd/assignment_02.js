/**
 * Assignment 2: Library Management System (Single-File Solution)
 * Full-stack HTML + CSS + JS frontend served by Express.js backend
 * CRUD Routes: GET /books, POST /books, PUT /books/:id, DELETE /books/:id
 */

const express = require('express');
const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());

let books = [
  { id: 1, title: 'Clean Code', author: 'Robert C. Martin', category: 'Programming', year: 2008, status: 'Available' },
  { id: 2, title: "You Don't Know JS", author: 'Kyle Simpson', category: 'JavaScript', year: 2015, status: 'Available' },
  { id: 3, title: 'Introduction to Algorithms', author: 'Thomas H. Cormen', category: 'CS', year: 2009, status: 'Issued' }
];
let nextId = books.length + 1;

app.get('/', (req, res) => {
  res.send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Library Management System</title>
  <style>
    body { font-family: 'Segoe UI', sans-serif; background: #f1f5f9; color: #0f172a; margin: 0; padding: 24px; }
    .container { max-width: 1000px; margin: 0 auto; }
    .card { background: #fff; padding: 20px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,.06); margin-bottom: 20px; }
    h1 { background: linear-gradient(135deg, #1e3a8a, #2563eb); color: #fff; padding: 20px 24px; border-radius: 10px; }
    form { display: flex; flex-wrap: wrap; gap: 10px; }
    input, select { padding: 8px 12px; border: 1px solid #cbd5e1; border-radius: 6px; flex: 1 1 160px; }
    button { padding: 8px 14px; border: none; border-radius: 6px; background: #2563eb; color: #fff; cursor: pointer; }
    button.del { background: #dc2626; }
    button.sec { background: #64748b; }
    table { width: 100%; border-collapse: collapse; }
    th, td { padding: 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }
  </style>
</head>
<body>
  <div class="container">
    <h1>Library Management System</h1>
    <div class="card">
      <form id="bookForm">
        <input type="hidden" id="bookId" />
        <input id="title" placeholder="Title" required />
        <input id="author" placeholder="Author" required />
        <input id="category" placeholder="Category" />
        <input id="year" type="number" placeholder="Year" />
        <select id="status">
          <option value="Available">Available</option>
          <option value="Issued">Issued</option>
        </select>
        <button type="submit" id="saveBtn">Add Book</button>
        <button type="button" class="sec" id="cancelBtn" style="display:none">Cancel</button>
      </form>
    </div>
    <div class="card">
      <table>
        <thead><tr><th>ID</th><th>Title</th><th>Author</th><th>Category</th><th>Year</th><th>Status</th><th>Actions</th></tr></thead>
        <tbody id="tbody"></tbody>
      </table>
    </div>
  </div>
  <script>
    const API = '/books';
    let list = [];
    async function load() {
      const r = await fetch(API);
      list = await r.json();
      tbody.innerHTML = list.map(b => \`<tr>
        <td>\${b.id}</td><td>\${b.title}</td><td>\${b.author}</td>
        <td>\${b.category}</td><td>\${b.year}</td><td>\${b.status}</td>
        <td>
          <button onclick="editBook(\${b.id})">Edit</button>
          <button class="del" onclick="delBook(\${b.id})">Delete</button>
        </td>
      </tr>\`).join('');
    }
    function editBook(id) {
      const b = list.find(x => x.id === id);
      if (!b) return;
      bookId.value = b.id; title.value = b.title; author.value = b.author;
      category.value = b.category; year.value = b.year; status.value = b.status;
      saveBtn.textContent = 'Update Book'; cancelBtn.style.display = 'inline-block';
    }
    function resetForm() {
      bookForm.reset(); bookId.value = '';
      saveBtn.textContent = 'Add Book'; cancelBtn.style.display = 'none';
    }
    async function delBook(id) {
      await fetch(API + '/' + id, { method: 'DELETE' });
      load();
    }
    bookForm.onsubmit = async (e) => {
      e.preventDefault();
      const payload = { title: title.value, author: author.value, category: category.value || 'General', year: Number(year.value) || new Date().getFullYear(), status: status.value };
      const id = bookId.value;
      await fetch(id ? API + '/' + id : API, { method: id ? 'PUT' : 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      resetForm(); load();
    };
    cancelBtn.onclick = resetForm;
    load();
  </script>
</body>
</html>`);
});

app.get('/books', (req, res) => res.json(books));

app.post('/books', (req, res) => {
  const { title, author, category, year, status } = req.body;
  if (!title || !author) return res.status(400).json({ error: 'Title and author are required.' });
  const newBook = {
    id: nextId++,
    title: String(title).trim(),
    author: String(author).trim(),
    category: category ? String(category).trim() : 'General',
    year: year ? Number(year) : new Date().getFullYear(),
    status: status === 'Issued' ? 'Issued' : 'Available'
  };
  books.push(newBook);
  res.status(201).json(newBook);
});

app.put('/books/:id', (req, res) => {
  const id = Number(req.params.id);
  const idx = books.findIndex((b) => b.id === id);
  if (idx === -1) return res.status(404).json({ error: 'Book not found.' });
  books[idx] = { ...books[idx], ...req.body, id };
  res.json(books[idx]);
});

app.delete('/books/:id', (req, res) => {
  const id = Number(req.params.id);
  const idx = books.findIndex((b) => b.id === id);
  if (idx === -1) return res.status(404).json({ error: 'Book not found.' });
  const [deleted] = books.splice(idx, 1);
  res.json({ message: 'Book deleted.', book: deleted });
});

app.listen(PORT, () => console.log(`Library Management System running at http://localhost:${PORT}`));
