const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse incoming JSON requests
app.use(express.json());

// In-memory product store
let products = [
  { id: 1, name: 'Laptop', category: 'Electronics', price: 55000, quantity: 10 },
  { id: 2, name: 'Smartphone', category: 'Electronics', price: 25000, quantity: 20 },
  { id: 3, name: 'Running Shoes', category: 'Footwear', price: 3200, quantity: 15 },
  { id: 4, name: 'Office Chair', category: 'Furniture', price: 7500, quantity: 8 },
  { id: 5, name: 'Bluetooth Headphones', category: 'Electronics', price: 2800, quantity: 25 }
];

let nextId = products.length + 1;

// Root route
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to Product Management REST API',
    endpoints: [
      'GET /products',
      'GET /products/:id',
      'POST /products',
      'PUT /products/:id',
      'DELETE /products/:id',
      'GET /products/category/:category'
    ]
  });
});

// GET /products - Display All Products
app.get('/products', (req, res) => {
  res.status(200).json({
    count: products.length,
    products
  });
});

// GET /products/category/:category - Filter Products by Category
// Defined before /products/:id so "category" is not treated as an :id parameter
app.get('/products/category/:category', (req, res) => {
  const category = req.params.category.trim();
  const filteredProducts = products.filter(
    (p) => p.category.toLowerCase() === category.toLowerCase()
  );

  if (filteredProducts.length === 0) {
    return res.status(404).json({
      error: `No products found in category "${category}".`
    });
  }

  res.status(200).json({
    category,
    count: filteredProducts.length,
    products: filteredProducts
  });
});

// GET /products/:id - Display a Particular Product
app.get('/products/:id', (req, res) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    return res.status(400).json({
      error: `Invalid product ID "${req.params.id}". ID must be a number.`
    });
  }

  const product = products.find((p) => p.id === id);
  if (!product) {
    return res.status(404).json({
      error: `Product with ID ${id} not found.`
    });
  }

  res.status(200).json(product);
});

// POST /products - Add a New Product
app.post('/products', (req, res) => {
  const { name, category, price, quantity } = req.body;

  if (
    !name ||
    !category ||
    price === undefined ||
    quantity === undefined
  ) {
    return res.status(400).json({
      error: 'All fields (name, category, price, quantity) are required.'
    });
  }

  if (typeof price !== 'number' || price < 0) {
    return res.status(400).json({ error: 'Price must be a non-negative number.' });
  }

  if (typeof quantity !== 'number' || quantity < 0) {
    return res.status(400).json({ error: 'Quantity must be a non-negative number.' });
  }

  const newProduct = {
    id: nextId++,
    name: String(name).trim(),
    category: String(category).trim(),
    price,
    quantity
  };

  products.push(newProduct);
  res.status(201).json({
    message: 'Product added successfully.',
    product: newProduct
  });
});

// PUT /products/:id - Update an Existing Product
app.put('/products/:id', (req, res) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    return res.status(400).json({
      error: `Invalid product ID "${req.params.id}". ID must be a number.`
    });
  }

  const productIndex = products.findIndex((p) => p.id === id);
  if (productIndex === -1) {
    return res.status(404).json({
      error: `Product with ID ${id} not found. Cannot update.`
    });
  }

  const { name, category, price, quantity } = req.body;
  const existing = products[productIndex];

  if (price !== undefined && (typeof price !== 'number' || price < 0)) {
    return res.status(400).json({ error: 'Price must be a non-negative number.' });
  }

  if (quantity !== undefined && (typeof quantity !== 'number' || quantity < 0)) {
    return res.status(400).json({ error: 'Quantity must be a non-negative number.' });
  }

  const updatedProduct = {
    ...existing,
    name: name !== undefined ? String(name).trim() : existing.name,
    category: category !== undefined ? String(category).trim() : existing.category,
    price: price !== undefined ? price : existing.price,
    quantity: quantity !== undefined ? quantity : existing.quantity
  };

  products[productIndex] = updatedProduct;
  res.status(200).json({
    message: 'Product updated successfully.',
    product: updatedProduct
  });
});

// DELETE /products/:id - Delete a Product
app.delete('/products/:id', (req, res) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    return res.status(400).json({
      error: `Invalid product ID "${req.params.id}". ID must be a number.`
    });
  }

  const productIndex = products.findIndex((p) => p.id === id);
  if (productIndex === -1) {
    return res.status(404).json({
      error: `Product with ID ${id} not found. Cannot delete.`
    });
  }

  const [deletedProduct] = products.splice(productIndex, 1);
  res.status(200).json({
    message: 'Product deleted successfully.',
    product: deletedProduct
  });
});

// Fallback for unknown routes
app.use((req, res) => {
  res.status(404).json({
    error: `Route ${req.method} ${req.originalUrl} not found.`
  });
});

app.listen(PORT, () => {
  console.log(`Product Management API running at http://localhost:${PORT}`);
});
