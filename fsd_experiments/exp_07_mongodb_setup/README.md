# Experiment 7: MongoDB Setup (`studentDB` & `students`)

## Local Installation / Atlas Setup
1. Install **MongoDB Community Server** and **mongosh** (or create a free cluster on **MongoDB Atlas**).
2. Start the MongoDB service locally (`mongod`), or copy your Atlas connection string.
3. Open `mongosh` and run:

```javascript
use studentDB
db.createCollection("students")
show collections
```

You can also execute `setup_studentDB.js` directly in `mongosh`:
```bash
mongosh < setup_studentDB.js
```
