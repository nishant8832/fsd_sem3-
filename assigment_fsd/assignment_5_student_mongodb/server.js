require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');
const studentRoutes = require('./routes/studentRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

// Middleware
app.use(express.json());

// Root route
app.get('/', (req, res) => {
  res.json({
    message: 'Student Records REST API with MongoDB is running.',
    routes: [
      'POST /students',
      'GET /students',
      'GET /students?minAge=20',
      'GET /students/:id',
      'PUT /students/:id',
      'DELETE /students/:id'
    ]
  });
});

// Student routes
app.use('/students', studentRoutes);

// 404 Fallback
app.use((req, res) => {
  res.status(404).json({
    error: `Route ${req.method} ${req.originalUrl} not found.`
  });
});

app.listen(PORT, () => {
  console.log(`Student Records API running at http://localhost:${PORT}`);
});
