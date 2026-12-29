// Experiment 7: mongosh script to create studentDB database and students collection
// Run with: mongosh < setup_studentDB.js

use studentDB;
db.createCollection('students');
show dbs;
show collections;
