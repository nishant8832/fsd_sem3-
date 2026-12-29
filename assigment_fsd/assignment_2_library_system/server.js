const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// In-memory book store
let books = [
  {
    id: 1,
    title: 'Clean Code',
    author: 'Robert C. Martin',
    category: 'Programming',
    year: 2008,
    isbn: '978-0132350884',
    status: 'Available'
  },
  {
    id: 2,
    title: 'You Don\'t Know JS',
    author: 'Kyle Simpson',
    category: 'JavaScript',
    year: 2015,
    isbn: '978-1491924464',
    status: 'Available'
  },
  {
    id: 3,
    title: 'Introduction to Algorithms',
    author: 'Thomas H. Cormen',
    category: 'Computer Science',
    year: 2009,
    isbn: '978-0262033848',
    status: 'Issued'
  },
  {
    id: 4,
    title: 'Atomic Habits',
    author: 'James Clear',
    category: 'Self-Help',
    year: 2018,
    isbn: '978-0735211292',
    status: 'Available'
  }
];

let nextId = books.length + 1;

// GET /books - Display all books
app.get('/books', (req, res) => {
  res.status(200).json(books);
});

// POST /books - Add a new book
app.post('/books', (req, res) => {
  const { title, author, category, year, isbn, status } = req.body;

  if (!title || !author) {
    return res.status(400).json({
      error: 'Book title and author are required.'
    });
  }

  const newBook = {
    id: nextId++,
    title: String(title).trim(),
    author: String(author).trim(),
    category: category ? String(category).trim() : 'General',
    year: year ? Number(year) : new Date().getFullYear(),
    isbn: isbn ? String(isbn).trim() : 'N/A',
    status: status === 'Issued' ? 'Issued' : 'Available'
  };

  books.push(newBook);
  res.status(201).json(newBook);
});

// PUT /books/:id - Update book details
app.put('/books/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = books.findIndex((b) => b.id === id);

  if (index === -1) {
    return res.status(404).json({ error: `Book with ID ${id} not found.` });
  }

  const { title, author, category, year, isbn, status } = req.body;
  const existing = books[index];

  const updatedBook = {
    ...existing,
    title: title !== undefined ? String(title).trim() : existing.title,
    author: author !== undefined ? String(author).trim() : existing.author,
    category: category !== undefined ? String(category).trim() : existing.category,
    year: year !== undefined ? Number(year) : existing.year,
    isbn: isbn !== undefined ? String(isbn).trim() : existing.isbn,
    status: status !== undefined ? (status === 'Issued' ? 'Issued' : 'Available') : existing.status
  };

  books[index] = updatedBook;
  res.status(200).json(updatedBook);
});

// DELETE /books/:id - Delete a book
app.delete('/books/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = books.findIndex((b) => b.id === id);

  if (index === -1) {
    return res.status(404).json({ error: `Book with ID ${id} not found.` });
  }

  const [deletedBook] = books.splice(index, 1);
  res.status(200).json({ message: 'Book deleted successfully.', book: deletedBook });
});

app.listen(PORT, () => {
  console.log(`Library Management System running at http://localhost:${PORT}`);
});
