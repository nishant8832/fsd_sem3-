const API_URL = '/books';

const bookForm = document.getElementById('bookForm');
const bookIdInput = document.getElementById('bookId');
const titleInput = document.getElementById('title');
const authorInput = document.getElementById('author');
const categoryInput = document.getElementById('category');
const yearInput = document.getElementById('year');
const isbnInput = document.getElementById('isbn');
const statusInput = document.getElementById('status');
const formTitle = document.getElementById('formTitle');
const submitBtn = document.getElementById('submitBtn');
const cancelBtn = document.getElementById('cancelBtn');
const searchInput = document.getElementById('searchInput');
const booksTableBody = document.getElementById('booksTableBody');
const totalCount = document.getElementById('totalCount');
const availableCount = document.getElementById('availableCount');
const issuedCount = document.getElementById('issuedCount');
const toast = document.getElementById('toast');

let allBooks = [];
let toastTimer = null;

function showToast(message, type = 'success') {
  toast.textContent = message;
  toast.className = `toast ${type}`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.add('hidden');
  }, 3000);
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function updateStats(books) {
  totalCount.textContent = books.length;
  availableCount.textContent = books.filter((b) => b.status === 'Available').length;
  issuedCount.textContent = books.filter((b) => b.status === 'Issued').length;
}

function renderBooks(books) {
  if (!books.length) {
    booksTableBody.innerHTML = '<tr><td colspan="8" class="empty-state">No books found.</td></tr>';
    return;
  }

  booksTableBody.innerHTML = books
    .map((book) => {
      const badgeClass = book.status === 'Available' ? 'badge-available' : 'badge-issued';
      return `
        <tr>
          <td>#${escapeHtml(book.id)}</td>
          <td><strong>${escapeHtml(book.title)}</strong></td>
          <td>${escapeHtml(book.author)}</td>
          <td>${escapeHtml(book.category)}</td>
          <td>${escapeHtml(book.year)}</td>
          <td>${escapeHtml(book.isbn)}</td>
          <td><span class="badge ${badgeClass}">${escapeHtml(book.status)}</span></td>
          <td>
            <div class="actions-cell">
              <button class="btn btn-sm btn-edit" onclick="startEdit(${book.id})">Edit</button>
              <button class="btn btn-sm btn-delete" onclick="deleteBook(${book.id})">Delete</button>
            </div>
          </td>
        </tr>
      `;
    })
    .join('');
}

function filterAndRender() {
  const query = searchInput.value.trim().toLowerCase();
  if (!query) {
    renderBooks(allBooks);
    return;
  }

  const filtered = allBooks.filter(
    (b) =>
      b.title.toLowerCase().includes(query) ||
      b.author.toLowerCase().includes(query) ||
      b.category.toLowerCase().includes(query)
  );
  renderBooks(filtered);
}

// GET - Display all books
async function fetchBooks() {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error('Failed to load books');
    allBooks = await response.json();
    updateStats(allBooks);
    filterAndRender();
  } catch (err) {
    showToast(err.message || 'Unable to fetch books', 'error');
    booksTableBody.innerHTML = '<tr><td colspan="8" class="empty-state">Error loading books.</td></tr>';
  }
}

function resetForm() {
  bookForm.reset();
  bookIdInput.value = '';
  formTitle.textContent = 'Add New Book';
  submitBtn.textContent = 'Add Book';
  cancelBtn.classList.add('hidden');
}

function startEdit(id) {
  const book = allBooks.find((b) => b.id === id);
  if (!book) return;

  bookIdInput.value = book.id;
  titleInput.value = book.title;
  authorInput.value = book.author;
  categoryInput.value = book.category;
  yearInput.value = book.year;
  isbnInput.value = book.isbn === 'N/A' ? '' : book.isbn;
  statusInput.value = book.status;

  formTitle.textContent = `Edit Book #${book.id}`;
  submitBtn.textContent = 'Update Book';
  cancelBtn.classList.remove('hidden');
  titleInput.focus();
}

// POST / PUT - Add or Update a book
bookForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  const payload = {
    title: titleInput.value.trim(),
    author: authorInput.value.trim(),
    category: categoryInput.value.trim() || 'General',
    year: yearInput.value ? Number(yearInput.value) : new Date().getFullYear(),
    isbn: isbnInput.value.trim() || 'N/A',
    status: statusInput.value
  };

  const editId = bookIdInput.value;

  try {
    const response = await fetch(editId ? `${API_URL}/${editId}` : API_URL, {
      method: editId ? 'PUT' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.error || 'Operation failed');
    }

    showToast(editId ? 'Book updated successfully!' : 'Book added successfully!');
    resetForm();
    await fetchBooks();
  } catch (err) {
    showToast(err.message, 'error');
  }
});

// DELETE - Delete a book
async function deleteBook(id) {
  if (!confirm(`Are you sure you want to delete book #${id}?`)) return;

  try {
    const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.error || 'Failed to delete book');
    }

    showToast('Book deleted successfully!');
    if (Number(bookIdInput.value) === id) resetForm();
    await fetchBooks();
  } catch (err) {
    showToast(err.message, 'error');
  }
}

cancelBtn.addEventListener('click', resetForm);
searchInput.addEventListener('input', filterAndRender);

fetchBooks();
