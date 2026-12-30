# StudyFlow — Student Time Management System

A full-stack **Node.js** web application built for **Full Stack Development (Semester 3)** using zero external npm dependencies (pure Node.js `http`, `fs`, `path`, and `crypto` modules) with persistent JSON storage and a modern responsive frontend.

## Features

- **Dashboard Overview**: Live KPIs (Pending Tasks, Completion Rate, Total Focus Time, Today's Classes), upcoming deadlines, and configurable Daily Focus Goal progress bar.
- **Tasks & Assignments (Full CRUD)**: Create, edit, toggle complete, delete, search, and filter tasks by status and priority.
- **Weekly Timetable (Full CRUD)**: Organize Monday–Saturday lectures and labs with time slots, room numbers, instructors, and color tags.
- **Pomodoro Focus Timer**: Built-in 25m / 50m / 5m / 15m timer presets with automatic and manual session logging to the backend.
- **Study Notes**: Quick subject-tagged notes and exam reminders.
- **Analytics**: Focus hours by subject, task priority breakdown, and completion summary.
- **Dark / Light Mode & JSON Backup**: Theme saved in `localStorage` and one-click `/api/export` backup download.

## Project Structure

```text
fsd_project/
├── server.js          # Node.js HTTP server & REST API with JSON file storage
├── package.json       # Project metadata and start scripts
├── data/
│   └── store.json     # Auto-created persistent data store (seeded on first run)
├── public/
│   ├── index.html     # Responsive SPA interface
│   ├── styles.css     # Modern light/dark UI styling
│   └── app.js         # Client-side state, charts, timer & API integration
└── README.md
```

## How to Run

```bash
cd fsd_project
npm start
# or
node server.js
```

Then open **http://localhost:3000** in your browser.

## REST API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/overview` | Aggregated dashboard stats, today's classes & upcoming tasks |
| `GET` / `POST` | `/api/tasks` | List or create tasks |
| `PUT` / `DELETE` | `/api/tasks/:id` | Update or delete a task |
| `PATCH` | `/api/tasks/:id/toggle` | Toggle task completion status |
| `GET` / `POST` | `/api/timetable` | List or add timetable classes |
| `DELETE` | `/api/timetable/:id` | Remove a class |
| `GET` / `POST` | `/api/sessions` | List or log study/focus sessions |
| `DELETE` | `/api/sessions/:id` | Delete a session |
| `GET` / `POST` | `/api/notes` | List or create study notes |
| `DELETE` | `/api/notes/:id` | Delete a note |
| `PUT` | `/api/student` | Update student name, semester, or daily focus goal |
| `GET` | `/api/export` | Download complete JSON backup |
