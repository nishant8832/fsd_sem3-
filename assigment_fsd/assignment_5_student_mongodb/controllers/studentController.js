const mongoose = require('mongoose');
const Student = require('../models/Student');

// Helper to validate MongoDB ObjectId
const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

// @desc    Add a new student record
// @route   POST /students
const createStudent = async (req, res) => {
  try {
    const { name, email, age, course, enrollmentDate } = req.body;

    const student = await Student.create({
      name,
      email,
      age,
      course,
      enrollmentDate
    });

    res.status(201).json({
      message: 'Student record created successfully.',
      student
    });
  } catch (error) {
    // Duplicate email error
    if (error.code === 11000) {
      return res.status(400).json({
        error: `A student with email "${req.body.email}" already exists.`
      });
    }

    // Mongoose validation error
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((err) => err.message);
      return res.status(400).json({ error: messages.join(' ') });
    }

    res.status(500).json({ error: 'Server error while creating student.' });
  }
};

// @desc    Get all students (with optional ?minAge=20 filter)
// @route   GET /students
const getAllStudents = async (req, res) => {
  try {
    const filter = {};

    if (req.query.minAge !== undefined) {
      const minAge = Number(req.query.minAge);
      if (Number.isNaN(minAge)) {
        return res.status(400).json({
          error: 'Query parameter "minAge" must be a valid number.'
        });
      }
      filter.age = { $gte: minAge };
    }

    const students = await Student.find(filter).sort({ enrollmentDate: -1 });
    res.status(200).json({
      count: students.length,
      students
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error while fetching students.' });
  }
};

// @desc    Fetch a student by ID
// @route   GET /students/:id
const getStudentById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return res.status(400).json({
        error: `Invalid student ID format: "${id}".`
      });
    }

    const student = await Student.findById(id);
    if (!student) {
      return res.status(404).json({
        error: `Student with ID "${id}" not found.`
      });
    }

    res.status(200).json(student);
  } catch (error) {
    res.status(500).json({ error: 'Server error while fetching student.' });
  }
};

// @desc    Update a student's age or details (using $set)
// @route   PUT /students/:id
const updateStudent = async (req, res) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return res.status(400).json({
        error: `Invalid student ID format: "${id}".`
      });
    }

    const updates = {};
    const allowedFields = ['name', 'email', 'age', 'course', 'enrollmentDate'];
    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        error: 'Provide at least one field to update (name, email, age, course, enrollmentDate).'
      });
    }

    const updatedStudent = await Student.findByIdAndUpdate(
      id,
      { $set: updates },
      { new: true, runValidators: true }
    );

    if (!updatedStudent) {
      return res.status(404).json({
        error: `Student with ID "${id}" not found.`
      });
    }

    res.status(200).json({
      message: 'Student record updated successfully.',
      student: updatedStudent
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        error: `Email "${req.body.email}" is already in use by another student.`
      });
    }

    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((err) => err.message);
      return res.status(400).json({ error: messages.join(' ') });
    }

    res.status(500).json({ error: 'Server error while updating student.' });
  }
};

// @desc    Delete a student from the database
// @route   DELETE /students/:id
const deleteStudent = async (req, res) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return res.status(400).json({
        error: `Invalid student ID format: "${id}".`
      });
    }

    const deletedStudent = await Student.findByIdAndDelete(id);
    if (!deletedStudent) {
      return res.status(404).json({
        error: `Student with ID "${id}" not found.`
      });
    }

    res.status(200).json({
      message: 'Student record deleted successfully.',
      student: deletedStudent
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error while deleting student.' });
  }
};

module.exports = {
  createStudent,
  getAllStudents,
  getStudentById,
  updateStudent,
  deleteStudent
};
