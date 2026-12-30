const http = require("http");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = path.join(__dirname, "public");
const DATA_DIR = path.join(__dirname, "data");
const DATA_FILE = path.join(DATA_DIR, "store.json");

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".ico": "image/x-icon",
};

function isoDateOffset(days) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().split("T")[0];
}

function createInitialData() {
  return {
    student: {
      name: "Student",
      semester: "Semester 3",
      dailyGoalMinutes: 180,
    },
    tasks: [
      {
        id: "tsk_1",
        title: "Complete Express.js REST API Lab",
        subject: "FSD",
        category: "Lab",
        priority: "High",
        status: "in-progress",
        dueDate: isoDateOffset(1),
        estimatedHours: 3,
        createdAt: new Date().toISOString(),
      },
      {
        id: "tsk_2",
        title: "Revise Binary Trees & Heaps",
        subject: "DSA",
        category: "Exam",
        priority: "High",
        status: "todo",
        dueDate: isoDateOffset(3),
        estimatedHours: 4,
        createdAt: new Date().toISOString(),
      },
      {
        id: "tsk_3",
        title: "ER Diagram Normalization Sheet",
        subject: "DBMS",
        category: "Assignment",
        priority: "Medium",
        status: "todo",
        dueDate: isoDateOffset(4),
        estimatedHours: 2,
        createdAt: new Date().toISOString(),
      },
      {
        id: "tsk_4",
        title: "Process Scheduling Notes Summary",
        subject: "OS",
        category: "Reading",
        priority: "Low",
        status: "done",
        dueDate: isoDateOffset(0),
        estimatedHours: 1.5,
        completedAt: new Date().toISOString(),
        createdAt: new Date().toISOString(),
      },
      {
        id: "tsk_5",
        title: "Prepare Semester Mini-Project Demo",
        subject: "FSD",
        category: "Project",
        priority: "High",
        status: "todo",
        dueDate: isoDateOffset(6),
        estimatedHours: 5,
        createdAt: new Date().toISOString(),
      },
    ],
    timetable: [
      {
        id: "cls_1",
        day: "Monday",
        subject: "FSD",
        title: "Full Stack Development",
        startTime: "09:00",
        endTime: "10:00",
        room: "Lab 204",
        instructor: "Prof. Sharma",
        color: "#6366f1",
      },
      {
        id: "cls_2",
        day: "Monday",
        subject: "DSA",
        title: "Data Structures",
        startTime: "11:00",
        endTime: "12:00",
        room: "Room 301",
        instructor: "Prof. Mehta",
        color: "#0ea5e9",
      },
      {
        id: "cls_3",
        day: "Tuesday",
        subject: "DBMS",
        title: "Database Management",
        startTime: "10:00",
        endTime: "11:00",
        room: "Room 108",
        instructor: "Prof. Rao",
        color: "#10b981",
      },
      {
        id: "cls_4",
        day: "Wednesday",
        subject: "OS",
        title: "Operating Systems",
        startTime: "09:00",
        endTime: "10:00",
        room: "Room 202",
        instructor: "Prof. Verma",
        color: "#f59e0b",
      },
      {
        id: "cls_5",
        day: "Thursday",
        subject: "FSD",
        title: "Node.js Practical Lab",
        startTime: "14:00",
        endTime: "16:00",
        room: "Lab 105",
        instructor: "Prof. Sharma",
        color: "#6366f1",
      },
      {
        id: "cls_6",
        day: "Friday",
        subject: "DSA",
        title: "Algorithms Tutorial",
        startTime: "11:00",
        endTime: "12:00",
        room: "Room 305",
        instructor: "Prof. Mehta",
        color: "#0ea5e9",
      },
    ],
    sessions: [
      {
        id: "ses_1",
        subject: "FSD",
        mode: "Focus",
        durationMinutes: 50,
        note: "Built HTTP routes and JSON storage",
        date: isoDateOffset(0),
        createdAt: new Date().toISOString(),
      },
      {
        id: "ses_2",
        subject: "DSA",
        mode: "Focus",
        durationMinutes: 45,
        note: "Practiced tree traversal questions",
        date: isoDateOffset(-1),
        createdAt: new Date().toISOString(),
      },
      {
        id: "ses_3",
        subject: "DBMS",
        mode: "Focus",
        durationMinutes: 30,
        note: "Reviewed 3NF and BCNF examples",
        date: isoDateOffset(-2),
        createdAt: new Date().toISOString(),
      },
    ],
    notes: [
      {
        id: "note_1",
        subject: "FSD",
        content: "Remember to push fsd_project to GitHub before Friday submission.",
        createdAt: new Date().toISOString(),
      },
      {
        id: "note_2",
        subject: "Exam",
        content: "Mid-sem timetable releases next Monday. Focus on DSA & OS first.",
        createdAt: new Date().toISOString(),
      },
    ],
  };
}

function ensureStore() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(createInitialData(), null, 2), "utf8");
  }
}

function readStore() {
  ensureStore();
  return JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
}

function writeStore(store) {
  ensureStore();
  fs.writeFileSync(DATA_FILE, JSON.stringify(store, null, 2), "utf8");
}

function generateId(prefix) {
  return `${prefix}_${crypto.randomBytes(4).toString("hex")}`;
}

function sendJson(res, statusCode, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET,POST,PUT,PATCH,DELETE,OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  });
  res.end(body);
}

function parseBody(req) {
  return new Promise((resolve, reject) => {
    let raw = "";
    req.on("data", (chunk) => {
      raw += chunk;
      if (raw.length > 1e6) {
        reject(new Error("Payload too large"));
      }
    });
    req.on("end", () => {
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error("Invalid JSON body"));
      }
    });
    req.on("error", reject);
  });
}

function getTodayName() {
  return new Date().toLocaleDateString("en-US", { weekday: "long" });
}

function computeOverview(store) {
  const today = new Date().toISOString().split("T")[0];
  const todayName = getTodayName();

  const totalTasks = store.tasks.length;
  const completedTasks = store.tasks.filter((t) => t.status === "done").length;
  const pendingTasks = totalTasks - completedTasks;
  const highPriorityPending = store.tasks.filter(
    (t) => t.status !== "done" && t.priority === "High"
  ).length;

  const focusSessions = store.sessions.filter((s) => s.mode === "Focus");
  const totalFocusMinutes = focusSessions.reduce(
    (sum, s) => sum + Number(s.durationMinutes || 0),
    0
  );
  const todayFocusMinutes = focusSessions
    .filter((s) => s.date === today)
    .reduce((sum, s) => sum + Number(s.durationMinutes || 0), 0);

  const minutesBySubject = {};
  for (const s of focusSessions) {
    const key = s.subject || "General";
    minutesBySubject[key] = (minutesBySubject[key] || 0) + Number(s.durationMinutes || 0);
  }

  const priorityCounts = { High: 0, Medium: 0, Low: 0 };
  for (const t of store.tasks) {
    if (priorityCounts[t.priority] !== undefined) {
      priorityCounts[t.priority] += 1;
    }
  }

  const todaysClasses = store.timetable
    .filter((c) => c.day === todayName)
    .sort((a, b) => a.startTime.localeCompare(b.startTime));

  const upcomingTasks = store.tasks
    .filter((t) => t.status !== "done")
    .sort((a, b) => (a.dueDate || "9999-12-31").localeCompare(b.dueDate || "9999-12-31"))
    .slice(0, 5);

  return {
    student: store.student,
    today,
    todayName,
    stats: {
      totalTasks,
      completedTasks,
      pendingTasks,
      highPriorityPending,
      completionRate: totalTasks ? Math.round((completedTasks / totalTasks) * 100) : 0,
      totalFocusMinutes,
      todayFocusMinutes,
      todayClassesCount: todaysClasses.length,
    },
    minutesBySubject,
    priorityCounts,
    todaysClasses,
    upcomingTasks,
  };
}

function serveStaticFile(res, urlPath) {
  const safePath = urlPath === "/" ? "index.html" : urlPath.replace(/^\/+/, "");
  const resolvedPath = path.resolve(PUBLIC_DIR, safePath);

  if (!resolvedPath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
    return res.end("Forbidden");
  }

  fs.readFile(resolvedPath, (err, data) => {
    if (err) {
      if (err.code === "ENOENT") {
        // SPA fallback for unknown non-API routes
        fs.readFile(path.join(PUBLIC_DIR, "index.html"), (indexErr, indexData) => {
          if (indexErr) {
            res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
            return res.end("Not Found");
          }
          res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
          res.end(indexData);
        });
        return;
      }
      res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
      return res.end("Internal Server Error");
    }

    const ext = path.extname(resolvedPath).toLowerCase();
    res.writeHead(200, { "Content-Type": MIME_TYPES[ext] || "application/octet-stream" });
    res.end(data);
  });
}

async function handleApi(req, res, pathname) {
  if (req.method === "OPTIONS") {
    return sendJson(res, 204, {});
  }

  const store = readStore();

  // Overview
  if (req.method === "GET" && pathname === "/api/overview") {
    return sendJson(res, 200, computeOverview(store));
  }

  // Export backup
  if (req.method === "GET" && pathname === "/api/export") {
    res.writeHead(200, {
      "Content-Type": "application/json; charset=utf-8",
      "Content-Disposition": 'attachment; filename="student-time-manager-backup.json"',
    });
    return res.end(JSON.stringify(store, null, 2));
  }

  // Tasks CRUD
  if (pathname === "/api/tasks" && req.method === "GET") {
    return sendJson(res, 200, store.tasks);
  }

  if (pathname === "/api/tasks" && req.method === "POST") {
    const body = await parseBody(req);
    const title = String(body.title || "").trim();
    if (!title) return sendJson(res, 400, { error: "Task title is required" });

    const newTask = {
      id: generateId("tsk"),
      title,
      subject: String(body.subject || "General").trim() || "General",
      category: body.category || "Assignment",
      priority: ["High", "Medium", "Low"].includes(body.priority) ? body.priority : "Medium",
      status: ["todo", "in-progress", "done"].includes(body.status) ? body.status : "todo",
      dueDate: body.dueDate || new Date().toISOString().split("T")[0],
      estimatedHours: Number(body.estimatedHours) || 1,
      createdAt: new Date().toISOString(),
    };
    store.tasks.unshift(newTask);
    writeStore(store);
    return sendJson(res, 201, newTask);
  }

  const taskToggleMatch = pathname.match(/^\/api\/tasks\/([^/]+)\/toggle$/);
  if (taskToggleMatch && req.method === "PATCH") {
    const task = store.tasks.find((t) => t.id === taskToggleMatch[1]);
    if (!task) return sendJson(res, 404, { error: "Task not found" });
    task.status = task.status === "done" ? "todo" : "done";
    task.completedAt = task.status === "done" ? new Date().toISOString() : null;
    writeStore(store);
    return sendJson(res, 200, task);
  }

  const taskIdMatch = pathname.match(/^\/api\/tasks\/([^/]+)$/);
  if (taskIdMatch) {
    const id = taskIdMatch[1];
    const index = store.tasks.findIndex((t) => t.id === id);
    if (index === -1) return sendJson(res, 404, { error: "Task not found" });

    if (req.method === "PUT") {
      const body = await parseBody(req);
      const current = store.tasks[index];
      const updated = {
        ...current,
        title: body.title !== undefined ? String(body.title).trim() || current.title : current.title,
        subject: body.subject !== undefined ? String(body.subject).trim() || "General" : current.subject,
        category: body.category || current.category,
        priority: ["High", "Medium", "Low"].includes(body.priority) ? body.priority : current.priority,
        status: ["todo", "in-progress", "done"].includes(body.status) ? body.status : current.status,
        dueDate: body.dueDate || current.dueDate,
        estimatedHours: body.estimatedHours !== undefined ? Number(body.estimatedHours) || 1 : current.estimatedHours,
      };
      if (updated.status === "done" && !updated.completedAt) {
        updated.completedAt = new Date().toISOString();
      } else if (updated.status !== "done") {
        updated.completedAt = null;
      }
      store.tasks[index] = updated;
      writeStore(store);
      return sendJson(res, 200, updated);
    }

    if (req.method === "DELETE") {
      const [removed] = store.tasks.splice(index, 1);
      writeStore(store);
      return sendJson(res, 200, { deleted: removed.id });
    }
  }

  // Timetable CRUD
  if (pathname === "/api/timetable" && req.method === "GET") {
    return sendJson(res, 200, store.timetable);
  }

  if (pathname === "/api/timetable" && req.method === "POST") {
    const body = await parseBody(req);
    const subject = String(body.subject || "").trim();
    if (!subject || !body.day || !body.startTime || !body.endTime) {
      return sendJson(res, 400, { error: "Day, subject, startTime, and endTime are required" });
    }
    const newClass = {
      id: generateId("cls"),
      day: body.day,
      subject,
      title: String(body.title || subject).trim(),
      startTime: body.startTime,
      endTime: body.endTime,
      room: String(body.room || "TBD").trim(),
      instructor: String(body.instructor || "Faculty").trim(),
      color: body.color || "#6366f1",
    };
    store.timetable.push(newClass);
    writeStore(store);
    return sendJson(res, 201, newClass);
  }

  const classIdMatch = pathname.match(/^\/api\/timetable\/([^/]+)$/);
  if (classIdMatch && req.method === "DELETE") {
    const index = store.timetable.findIndex((c) => c.id === classIdMatch[1]);
    if (index === -1) return sendJson(res, 404, { error: "Class not found" });
    const [removed] = store.timetable.splice(index, 1);
    writeStore(store);
    return sendJson(res, 200, { deleted: removed.id });
  }

  // Study Sessions CRUD
  if (pathname === "/api/sessions" && req.method === "GET") {
    return sendJson(res, 200, store.sessions);
  }

  if (pathname === "/api/sessions" && req.method === "POST") {
    const body = await parseBody(req);
    const durationMinutes = Number(body.durationMinutes);
    if (!durationMinutes || durationMinutes <= 0) {
      return sendJson(res, 400, { error: "Valid durationMinutes is required" });
    }
    const newSession = {
      id: generateId("ses"),
      subject: String(body.subject || "General").trim() || "General",
      mode: body.mode || "Focus",
      durationMinutes,
      note: String(body.note || "Focus session completed").trim(),
      date: body.date || new Date().toISOString().split("T")[0],
      createdAt: new Date().toISOString(),
    };
    store.sessions.unshift(newSession);
    writeStore(store);
    return sendJson(res, 201, newSession);
  }

  const sessionIdMatch = pathname.match(/^\/api\/sessions\/([^/]+)$/);
  if (sessionIdMatch && req.method === "DELETE") {
    const index = store.sessions.findIndex((s) => s.id === sessionIdMatch[1]);
    if (index === -1) return sendJson(res, 404, { error: "Session not found" });
    const [removed] = store.sessions.splice(index, 1);
    writeStore(store);
    return sendJson(res, 200, { deleted: removed.id });
  }

  // Notes CRUD
  if (pathname === "/api/notes" && req.method === "GET") {
    return sendJson(res, 200, store.notes);
  }

  if (pathname === "/api/notes" && req.method === "POST") {
    const body = await parseBody(req);
    const content = String(body.content || "").trim();
    if (!content) return sendJson(res, 400, { error: "Note content is required" });
    const newNote = {
      id: generateId("note"),
      subject: String(body.subject || "General").trim() || "General",
      content,
      createdAt: new Date().toISOString(),
    };
    store.notes.unshift(newNote);
    writeStore(store);
    return sendJson(res, 201, newNote);
  }

  const noteIdMatch = pathname.match(/^\/api\/notes\/([^/]+)$/);
  if (noteIdMatch && req.method === "DELETE") {
    const index = store.notes.findIndex((n) => n.id === noteIdMatch[1]);
    if (index === -1) return sendJson(res, 404, { error: "Note not found" });
    const [removed] = store.notes.splice(index, 1);
    writeStore(store);
    return sendJson(res, 200, { deleted: removed.id });
  }

  // Student daily goal update
  if (pathname === "/api/student" && req.method === "PUT") {
    const body = await parseBody(req);
    if (body.name) store.student.name = String(body.name).trim();
    if (body.semester) store.student.semester = String(body.semester).trim();
    if (body.dailyGoalMinutes) {
      store.student.dailyGoalMinutes = Math.max(15, Number(body.dailyGoalMinutes));
    }
    writeStore(store);
    return sendJson(res, 200, store.student);
  }

  return sendJson(res, 404, { error: "API endpoint not found" });
}

const server = http.createServer(async (req, res) => {
  try {
    const parsedUrl = new URL(req.url, `http://${req.headers.host || "localhost"}`);
    const pathname = parsedUrl.pathname;

    if (pathname.startsWith("/api/")) {
      await handleApi(req, res, pathname);
    } else {
      serveStaticFile(res, pathname);
    }
  } catch (err) {
    console.error("Server error:", err.message);
    sendJson(res, 400, { error: err.message || "Bad Request" });
  }
});

ensureStore();
server.listen(PORT, () => {
  console.log(`StudyFlow - Student Time Management System running at http://localhost:${PORT}`);
});
