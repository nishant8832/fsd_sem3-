/**
 * Experiment 7: Install MongoDB locally (or MongoDB Atlas)
 * Create a new database named studentDB with a collection students
 * Run with: mongosh < experiment_07.js
 */

use studentDB;
db.createCollection('students');
show dbs;
show collections;
