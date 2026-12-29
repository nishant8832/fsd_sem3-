# Assignment 5: Student Records REST API with MongoDB

Persistent Student Record Management REST API built using **Node.js**, **Express.js**, and **MongoDB (Mongoose)**.

## Folder Structure

```text
assignment_5_student_mongodb/
├── config/
│   └── db.js
├── controllers/
│   └── studentController.js
├── models/
│   └── Student.js
├── routes/
│   └── studentRoutes.js
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── server.js
```

## Setup Instructions

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create a `.env` file from `.env.example`:
   ```bash
   cp .env.example .env
   ```
   Update `MONGO_URI` with your local MongoDB or MongoDB Atlas connection string.
3. Start the server:
   ```bash
   npm start
   ```
   Or in development mode:
   ```bash
   npm run dev
   ```

## Student Schema

| Field | Type | Rules |
| :--- | :--- | :--- |
| `name` | String | Required |
| `email` | String | Required, Unique |
| `age` | Number | Required, min: 18 |
| `course` | String | Required |
| `enrollmentDate` | Date | Default: `Date.now` |

## API Endpoints

| Method | Route | Description |
| :--- | :--- | :--- |
| `POST` | `/students` | Add a new student record (`201 Created`) |
| `GET` | `/students` | Get all students (supports `?minAge=20`) |
| `GET` | `/students/:id` | Fetch a student by MongoDB ObjectId (`404` if not found) |
| `PUT` | `/students/:id` | Update a student's details using `$set` |
| `DELETE` | `/students/:id` | Delete a student record |

## Sample POST Body

```json
{
  "name": "Nishant Pandey",
  "email": "nishant@example.com",
  "age": 21,
  "course": "B.Tech CSE"
}
```
