# Experiment 8: MongoDB CRUD Operations on `studentDB.students`

Run inside `mongosh`:
```bash
mongosh < crud_queries.js
```

Operations performed:
1. Insert **5 student records** using `insertMany()`.
2. Find all students **older than 20** using `{ age: { $gt: 20 } }`.
3. Update a student's age using **`$set`**.
4. Delete one student using `deleteOne()`.
