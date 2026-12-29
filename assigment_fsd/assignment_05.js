/**
 * Assignment 5: Student Records REST API with MongoDB (Single-File Solution)
 * Modular GitHub-ready folder: ./assignment_5_student_mongodb
 * Routes: POST /students, GET /students (?minAge=), GET /students/:id, PUT /students/:id, DELETE /students/:id
 */

require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/student_records_db';

app.use(express.json());

mongoose
  .connect(MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch((err) => {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  });

const studentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    age: { type: Number, required: true, min: [18, 'Age must be at least 18.'] },
    course: { type: String, required: true, trim: true },
    enrollmentDate: { type: Date, default: Date.now }
  },
  { timestamps: true }
);

const Student = mongoose.model('Student', studentSchema);

app.post('/students', async (req, res) => {
  try {
    const student = await Student.create(req.body);
    res.status(201).json({ message: 'Student created.', student });
  } catch (err) {
    if (err.code === 11000) return res.status(400).json({ error: 'Duplicate email not allowed.' });
    res.status(400).json({ error: err.message });
  }
});

app.get('/students', async (req, res) => {
  try {
    const filter = {};
    if (req.query.minAge !== undefined) {
      const minAge = Number(req.query.minAge);
      if (Number.isNaN(minAge)) return res.status(400).json({ error: 'minAge must be a number.' });
      filter.age = { $gte: minAge };
    }
    const students = await Student.find(filter).sort({ enrollmentDate: -1 });
    res.json({ count: students.length, students });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/students/:id', async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ error: 'Invalid MongoDB ObjectId.' });
    }
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ error: 'Student not found.' });
    res.json(student);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/students/:id', async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ error: 'Invalid MongoDB ObjectId.' });
    }
    const updated = await Student.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    );
    if (!updated) return res.status(404).json({ error: 'Student not found.' });
    res.json({ message: 'Student updated.', student: updated });
  } catch (err) {
    if (err.code === 11000) return res.status(400).json({ error: 'Duplicate email not allowed.' });
    res.status(400).json({ error: err.message });
  }
});

app.delete('/students/:id', async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ error: 'Invalid MongoDB ObjectId.' });
    }
    const deleted = await Student.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Student not found.' });
    res.json({ message: 'Student deleted.', student: deleted });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => console.log(`Student Records API running at http://localhost:${PORT}`));
