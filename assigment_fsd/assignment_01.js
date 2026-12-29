/**
 * Assignment 1: Product Management REST API (Single-File Solution)
 * Fields: id, name, category, price, quantity
 * Routes:
 *   GET    /products
 *   GET    /products/:id
 *   POST   /products
 *   PUT    /products/:id
 *   DELETE /products/:id
 *   GET    /products/category/:category
 */

const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

let products = [
  { id: 1, name: 'Laptop', category: 'Electronics', price: 55000, quantity: 10 },
  { id: 2, name: 'Smartphone', category: 'Electronics', price: 25000, quantity: 20 },
  { id: 3, name: 'Running Shoes', category: 'Footwear', price: 3200, quantity: 15 },
  { id: 4, name: 'Office Chair', category: 'Furniture', price: 7500, quantity: 8 },
  { id: 5, name: 'Bluetooth Headphones', category: 'Electronics', price: 2800, quantity: 25 }
];
let nextId = products.length + 1;

app.get('/products', (req, res) => {
  res.status(200).json({ count: products.length, products });
});

app.get('/products/category/:category', (req, res) => {
  const category = req.params.category.trim();
  const filtered = products.filter(
    (p) => p.category.toLowerCase() === category.toLowerCase()
  );
  if (filtered.length === 0) {
    return res.status(404).json({ error: `No products found in category "${category}".` });
  }
  res.status(200).json({ category, count: filtered.length, products: filtered });
});

app.get('/products/:id', (req, res) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    return res.status(400).json({ error: `Invalid product ID "${req.params.id}".` });
  }
  const product = products.find((p) => p.id === id);
  if (!product) {
    return res.status(404).json({ error: `Product with ID ${id} not found.` });
  }
  res.status(200).json(product);
});

app.post('/products', (req, res) => {
  const { name, category, price, quantity } = req.body;
  if (!name || !category || price === undefined || quantity === undefined) {
    return res.status(400).json({
      error: 'All fields (name, category, price, quantity) are required.'
    });
  }
  if (typeof price !== 'number' || price < 0 || typeof quantity !== 'number' || quantity < 0) {
    return res.status(400).json({ error: 'Price and quantity must be non-negative numbers.' });
  }
  const newProduct = {
    id: nextId++,
    name: String(name).trim(),
    category: String(category).trim(),
    price,
    quantity
  };
  products.push(newProduct);
  res.status(201).json({ message: 'Product added successfully.', product: newProduct });
});

app.put('/products/:id', (req, res) => {
  const id = Number(req.params.id);
  const idx = products.findIndex((p) => p.id === id);
  if (idx === -1) {
    return res.status(404).json({ error: `Product with ID ${id} not found.` });
  }
  const { name, category, price, quantity } = req.body;
  const existing = products[idx];
  products[idx] = {
    ...existing,
    name: name !== undefined ? String(name).trim() : existing.name,
    category: category !== undefined ? String(category).trim() : existing.category,
    price: price !== undefined ? price : existing.price,
    quantity: quantity !== undefined ? quantity : existing.quantity
  };
  res.status(200).json({ message: 'Product updated successfully.', product: products[idx] });
});

app.delete('/products/:id', (req, res) => {
  const id = Number(req.params.id);
  const idx = products.findIndex((p) => p.id === id);
  if (idx === -1) {
    return res.status(404).json({ error: `Product with ID ${id} not found.` });
  }
  const [deleted] = products.splice(idx, 1);
  res.status(200).json({ message: 'Product deleted successfully.', product: deleted });
});

app.listen(PORT, () => {
  console.log(`Product Management API running at http://localhost:${PORT}`);
});
