/**
 * Experiment 8: On studentDB.students collection:
 * 1. Insert 5 student records
 * 2. Find all students older than 20
 * 3. Update a student's age using $set
 * 4. Delete one student
 * Run with: mongosh < experiment_08.js
 */

use studentDB;

// 1. Insert 5 student records
db.students.insertMany([
  { name: 'Aarav Sharma', age: 21, course: 'B.Tech CSE', email: 'aarav@example.com' },
  { name: 'Priya Verma', age: 19, course: 'B.Tech IT', email: 'priya@example.com' },
  { name: 'Rohan Patel', age: 22, course: 'B.Tech ECE', email: 'rohan@example.com' },
  { name: 'Sneha Gupta', age: 20, course: 'B.Tech CSE', email: 'sneha@example.com' },
  { name: 'Karan Mehta', age: 23, course: 'BCA', email: 'karan@example.com' }
]);

// 2. Find all students older than 20
db.students.find({ age: { $gt: 20 } }).pretty();

// 3. Update a student's age using $set
db.students.updateOne({ name: 'Priya Verma' }, { $set: { age: 21 } });

// 4. Delete one student
db.students.deleteOne({ name: 'Karan Mehta' });
