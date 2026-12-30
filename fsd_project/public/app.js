const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

const state = {
  overview: null,
  tasks: [],
  timetable: [],
  sessions: [],
  notes: [],
  timer: {
    durationSeconds: 25 * 60,
    remainingSeconds: 25 * 60,
    mode: "Focus",
    intervalId: null,
    running: false,
  },
};

const VIEW_META = {
  dashboard: ["Dashboard", "Plan your classes, deadlines, and focus sessions."],
  tasks: ["Tasks & Assignments", "Track assignments, labs, exams, and projects."],
  timetable: ["Weekly Timetable", "Organize your Semester 3 class and lab schedule."],
  timer: ["Focus Timer", "Run Pomodoro sessions and log study time automatically."],
  notes: ["Study Notes", "Save quick reminders, formulas, and exam notes."],
  analytics: ["Analytics", "Visualize your study consistency and task completion."],
};

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.remove("hidden");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toast.classList.add("hidden"), 2500);
}

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

async function api(path, options = {}) {
  const res = await fetch(path, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Request failed");
  return data;
}

async function loadAllData() {
  const [overview, tasks, timetable, sessions, notes] = await Promise.all([
    api("/api/overview"),
    api("/api/tasks"),
    api("/api/timetable"),
    api("/api/sessions"),
    api("/api/notes"),
  ]);
  state.overview = overview;
  state.tasks = tasks;
  state.timetable = timetable;
  state.sessions = sessions;
  state.notes = notes;
  renderAll();
}

function switchView(viewName) {
  document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
  document.querySelectorAll(".nav-btn").forEach((b) => b.classList.remove("active"));
  const target = document.getElementById(`view-${viewName}`);
  const btn = document.querySelector(`.nav-btn[data-view="${viewName}"]`);
  if (target) target.classList.add("active");
  if (btn) btn.classList.add("active");
  const [title, subtitle] = VIEW_META[viewName] || ["StudyFlow", ""];
  document.getElementById("pageTitle").textContent = title;
  document.getElementById("pageSubtitle").textContent = subtitle;
}

function renderDashboard() {
  const ov = state.overview;
  if (!ov) return;
  const s = ov.stats;

  document.getElementById("dashboardStats").innerHTML = `
    <div class="stat-card">
      <div class="stat-label">Pending Tasks</div>
      <div class="stat-value">${s.pendingTasks}</div>
      <div class="stat-foot">${s.highPriorityPending} high priority</div>
    </div>
    <div class="stat-card">
      <div class="stat-label">Completion Rate</div>
      <div class="stat-value">${s.completionRate}%</div>
      <div class="stat-foot">${s.completedTasks} of ${s.totalTasks} completed</div>
    </div>
    <div class="stat-card">
      <div class="stat-label">Total Focus Time</div>
      <div class="stat-value">${(s.totalFocusMinutes / 60).toFixed(1)}h</div>
      <div class="stat-foot">${s.todayFocusMinutes} min focused today</div>
    </div>
    <div class="stat-card">
      <div class="stat-label">Today's Classes</div>
      <div class="stat-value">${s.todayClassesCount}</div>
      <div class="stat-foot">${escapeHtml(ov.todayName)}</div>
    </div>
  `;

  const upcomingEl = document.getElementById("upcomingTasksList");
  if (!ov.upcomingTasks.length) {
    upcomingEl.innerHTML = `<p class="empty-state">All caught up! No pending deadlines 🎉</p>`;
  } else {
    upcomingEl.innerHTML = ov.upcomingTasks
      .map(
        (t) => `
      <div class="list-item">
        <div>
          <div class="task-title">${escapeHtml(t.title)}</div>
          <div class="task-meta">
            <span class="badge">${escapeHtml(t.subject)}</span>
            <span class="badge badge-${t.priority.toLowerCase()}">${escapeHtml(t.priority)}</span>
            <span>Due: ${escapeHtml(t.dueDate)}</span>
          </div>
        </div>
        <button class="btn btn-secondary" onclick="toggleTask('${t.id}')">Done</button>
      </div>`
      )
      .join("");
  }

  document.getElementById("todayClassesHeading").textContent = `Today's Classes (${ov.todayName})`;
  const classesEl = document.getElementById("todayClassesList");
  if (!ov.todaysClasses.length) {
    classesEl.innerHTML = `<p class="empty-state">No classes scheduled for ${escapeHtml(ov.todayName)}.</p>`;
  } else {
    classesEl.innerHTML = ov.todaysClasses
      .map(
        (c) => `
      <div class="list-item" style="border-left: 4px solid ${escapeHtml(c.color)}">
        <div>
          <div class="task-title">${escapeHtml(c.subject)} — ${escapeHtml(c.title)}</div>
          <div class="task-meta">
            <span>${escapeHtml(c.startTime)} - ${escapeHtml(c.endTime)}</span>
            <span>• ${escapeHtml(c.room)}</span>
          </div>
        </div>
      </div>`
      )
      .join("");
  }

  const goal = ov.student?.dailyGoalMinutes || 180;
  const pct = Math.min(100, Math.round((s.todayFocusMinutes / goal) * 100));
  document.getElementById("goalText").textContent = `${s.todayFocusMinutes} / ${goal} min (${pct}%)`;
  document.getElementById("goalProgressBar").style.width = `${pct}%`;
  document.getElementById("dailyGoalInput").value = goal;
}

function renderTasks() {
  const search = document.getElementById("taskSearch").value.trim().toLowerCase();
  const statusFilter = document.getElementById("taskStatusFilter").value;
  const priorityFilter = document.getElementById("taskPriorityFilter").value;

  const filtered = state.tasks.filter((t) => {
    const matchesSearch =
      !search ||
      t.title.toLowerCase().includes(search) ||
      t.subject.toLowerCase().includes(search);
    const matchesStatus = statusFilter === "all" || t.status === statusFilter;
    const matchesPriority = priorityFilter === "all" || t.priority === priorityFilter;
    return matchesSearch && matchesStatus && matchesPriority;
  });

  const listEl = document.getElementById("tasksList");
  if (!filtered.length) {
    listEl.innerHTML = `<p class="empty-state">No tasks match your filters.</p>`;
    return;
  }

  listEl.innerHTML = filtered
    .map(
      (t) => `
    <div class="task-item ${t.status === "done" ? "done" : ""}">
      <div class="task-left">
        <input type="checkbox" class="task-check" ${t.status === "done" ? "checked" : ""} onchange="toggleTask('${t.id}')" />
        <div>
          <div class="task-title">${escapeHtml(t.title)}</div>
          <div class="task-meta">
            <span class="badge">${escapeHtml(t.subject)}</span>
            <span class="badge badge-${t.priority.toLowerCase()}">${escapeHtml(t.priority)}</span>
            <span>${escapeHtml(t.category)}</span>
            <span>• Due ${escapeHtml(t.dueDate)}</span>
            <span>• ${t.estimatedHours}h est.</span>
            <span>• ${escapeHtml(t.status)}</span>
          </div>
        </div>
      </div>
      <div class="task-actions">
        <button class="icon-btn" title="Edit" onclick="openTaskModal('${t.id}')">✏️</button>
        <button class="btn-danger-sm" onclick="deleteTask('${t.id}')">Delete</button>
      </div>
    </div>`
    )
    .join("");
}

function renderTimetable() {
  const grid = document.getElementById("timetableGrid");
  grid.innerHTML = DAYS.map((day) => {
    const classes = state.timetable
      .filter((c) => c.day === day)
      .sort((a, b) => a.startTime.localeCompare(b.startTime));
    return `
      <div class="day-column">
        <div class="day-title">${day}</div>
        ${
          classes.length
            ? classes
                .map(
                  (c) => `
          <div class="class-card" style="border-left-color:${escapeHtml(c.color)}">
            <button class="icon-btn class-del" title="Remove" onclick="deleteClass('${c.id}')">✕</button>
            <div class="class-time">${escapeHtml(c.startTime)} - ${escapeHtml(c.endTime)}</div>
            <div class="class-subject">${escapeHtml(c.subject)}</div>
            <div class="class-meta">${escapeHtml(c.title)}</div>
            <div class="class-meta">${escapeHtml(c.room)} • ${escapeHtml(c.instructor)}</div>
          </div>`
                )
                .join("")
            : `<p class="empty-state">No classes</p>`
        }
      </div>`;
  }).join("");
}

function renderSessions() {
  const totalMins = state.sessions
    .filter((s) => s.mode === "Focus")
    .reduce((sum, s) => sum + Number(s.durationMinutes || 0), 0);
  document.getElementById("totalSessionMins").textContent = `${totalMins} min focus`;

  const el = document.getElementById("sessionsList");
  if (!state.sessions.length) {
    el.innerHTML = `<p class="empty-state">No study sessions logged yet.</p>`;
    return;
  }

  el.innerHTML = state.sessions
    .slice(0, 12)
    .map(
      (s) => `
    <div class="list-item">
      <div>
        <div class="task-title">${escapeHtml(s.subject)} • ${s.durationMinutes} min (${escapeHtml(s.mode)})</div>
        <div class="task-meta">
          <span>${escapeHtml(s.date)}</span>
          <span>• ${escapeHtml(s.note)}</span>
        </div>
      </div>
      <button class="btn-danger-sm" onclick="deleteSession('${s.id}')">✕</button>
    </div>`
    )
    .join("");
}

function renderNotes() {
  const grid = document.getElementById("notesGrid");
  if (!state.notes.length) {
    grid.innerHTML = `<p class="empty-state">No notes yet. Add a quick study note above.</p>`;
    return;
  }
  grid.innerHTML = state.notes
    .map(
      (n) => `
    <div class="note-card">
      <div class="card-header" style="margin-bottom:0">
        <span class="badge">${escapeHtml(n.subject)}</span>
        <button class="icon-btn" onclick="deleteNote('${n.id}')" title="Delete">🗑️</button>
      </div>
      <p class="note-content">${escapeHtml(n.content)}</p>
      <div class="note-footer">
        <span>${new Date(n.createdAt).toLocaleDateString()}</span>
      </div>
    </div>`
    )
    .join("");
}

function renderAnalytics() {
  const ov = state.overview;
  if (!ov) return;

  const subjectEntries = Object.entries(ov.minutesBySubject).sort((a, b) => b[1] - a[1]);
  const maxMins = Math.max(1, ...subjectEntries.map(([, v]) => v));
  document.getElementById("subjectChart").innerHTML = subjectEntries.length
    ? subjectEntries
        .map(
          ([subject, mins]) => `
      <div class="bar-row">
        <div class="bar-label">
          <span>${escapeHtml(subject)}</span>
          <span>${mins} min (${(mins / 60).toFixed(1)}h)</span>
        </div>
        <div class="bar-track">
          <div class="bar-fill" style="width:${Math.round((mins / maxMins) * 100)}%"></div>
        </div>
      </div>`
        )
        .join("")
    : `<p class="empty-state">Log a focus session to see subject analytics.</p>`;

  const pEntries = Object.entries(ov.priorityCounts);
  const maxP = Math.max(1, ...pEntries.map(([, v]) => v));
  const pColors = { High: "#ef4444", Medium: "#f59e0b", Low: "#10b981" };
  document.getElementById("priorityChart").innerHTML = pEntries
    .map(
      ([label, count]) => `
    <div class="bar-row">
      <div class="bar-label">
        <span>${label} Priority</span>
        <span>${count} tasks</span>
      </div>
      <div class="bar-track">
        <div class="bar-fill" style="width:${Math.round((count / maxP) * 100)}%; background:${pColors[label]}"></div>
      </div>
    </div>`
    )
    .join("");

  const s = ov.stats;
  document.getElementById("completionSummary").innerHTML = `
    <div class="stat-card">
      <div class="stat-label">Total Tasks</div>
      <div class="stat-value">${s.totalTasks}</div>
    </div>
    <div class="stat-card">
      <div class="stat-label">Completed</div>
      <div class="stat-value">${s.completedTasks}</div>
    </div>
    <div class="stat-card">
      <div class="stat-label">Completion Rate</div>
      <div class="stat-value">${s.completionRate}%</div>
    </div>
    <div class="stat-card">
      <div class="stat-label">Weekly Classes</div>
      <div class="stat-value">${state.timetable.length}</div>
    </div>
  `;
}

function renderAll() {
  renderDashboard();
  renderTasks();
  renderTimetable();
  renderSessions();
  renderNotes();
  renderAnalytics();
}

// Task Actions
window.toggleTask = async function (id) {
  await api(`/api/tasks/${id}/toggle`, { method: "PATCH" });
  showToast("Task updated");
  await loadAllData();
};

window.deleteTask = async function (id) {
  await api(`/api/tasks/${id}`, { method: "DELETE" });
  showToast("Task deleted");
  await loadAllData();
};

window.deleteClass = async function (id) {
  await api(`/api/timetable/${id}`, { method: "DELETE" });
  showToast("Class removed");
  await loadAllData();
};

window.deleteSession = async function (id) {
  await api(`/api/sessions/${id}`, { method: "DELETE" });
  showToast("Session removed");
  await loadAllData();
};

window.deleteNote = async function (id) {
  await api(`/api/notes/${id}`, { method: "DELETE" });
  showToast("Note deleted");
  await loadAllData();
};

// Task Modal
const taskModal = document.getElementById("taskModal");
const taskForm = document.getElementById("taskForm");

window.openTaskModal = function (taskId = null) {
  taskForm.reset();
  const today = new Date().toISOString().split("T")[0];
  taskForm.elements.dueDate.value = today;

  if (taskId) {
    const task = state.tasks.find((t) => t.id === taskId);
    if (!task) return;
    document.getElementById("taskModalTitle").textContent = "Edit Task";
    taskForm.elements.id.value = task.id;
    taskForm.elements.title.value = task.title;
    taskForm.elements.subject.value = task.subject;
    taskForm.elements.category.value = task.category;
    taskForm.elements.priority.value = task.priority;
    taskForm.elements.status.value = task.status;
    taskForm.elements.dueDate.value = task.dueDate;
    taskForm.elements.estimatedHours.value = task.estimatedHours;
  } else {
    document.getElementById("taskModalTitle").textContent = "Add New Task";
    taskForm.elements.id.value = "";
  }
  taskModal.classList.remove("hidden");
};

function closeTaskModal() {
  taskModal.classList.add("hidden");
}

// Timer Logic
function updateTimerDisplay() {
  const mins = Math.floor(state.timer.remainingSeconds / 60);
  const secs = state.timer.remainingSeconds % 60;
  document.getElementById("timerDisplay").textContent =
    `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  document.getElementById("timerModeLabel").textContent = `${state.timer.mode} Session`;
}

function pauseTimer() {
  clearInterval(state.timer.intervalId);
  state.timer.intervalId = null;
  state.timer.running = false;
}

function resetTimer() {
  pauseTimer();
  state.timer.remainingSeconds = state.timer.durationSeconds;
  updateTimerDisplay();
}

async function logCurrentSession(minutesOverride = null) {
  const mins =
    minutesOverride || Math.max(1, Math.round(state.timer.durationSeconds / 60));
  const subject = document.getElementById("timerSubject").value.trim() || "General";
  const note = document.getElementById("timerNote").value.trim() || `${state.timer.mode} session`;
  await api("/api/sessions", {
    method: "POST",
    body: JSON.stringify({
      subject,
      mode: state.timer.mode,
      durationMinutes: mins,
      note,
    }),
  });
  showToast(`Logged ${mins} min ${state.timer.mode} session!`);
  document.getElementById("timerNote").value = "";
  await loadAllData();
}

function startTimer() {
  if (state.timer.running) return;
  state.timer.running = true;
  state.timer.intervalId = setInterval(async () => {
    state.timer.remainingSeconds -= 1;
    if (state.timer.remainingSeconds <= 0) {
      pauseTimer();
      state.timer.remainingSeconds = 0;
      updateTimerDisplay();
      await logCurrentSession();
      state.timer.remainingSeconds = state.timer.durationSeconds;
      updateTimerDisplay();
      return;
    }
    updateTimerDisplay();
  }, 1000);
}

// Theme
function initTheme() {
  const saved = localStorage.getItem("studyflow_theme");
  const isDark = saved === "dark";
  document.body.classList.toggle("dark", isDark);
  document.getElementById("themeToggleBtn").textContent = isDark ? "☀️ Light Mode" : "🌙 Dark Mode";
}

// Events
function bindEvents() {
  document.querySelectorAll(".nav-btn").forEach((btn) =>
    btn.addEventListener("click", () => switchView(btn.dataset.view))
  );
  document.querySelectorAll("[data-goto]").forEach((btn) =>
    btn.addEventListener("click", () => switchView(btn.dataset.goto))
  );

  document.getElementById("themeToggleBtn").addEventListener("click", () => {
    const isDark = !document.body.classList.contains("dark");
    document.body.classList.toggle("dark", isDark);
    localStorage.setItem("studyflow_theme", isDark ? "dark" : "light");
    document.getElementById("themeToggleBtn").textContent = isDark ? "☀️ Light Mode" : "🌙 Dark Mode";
  });

  document.getElementById("quickAddTaskBtn").addEventListener("click", () => openTaskModal());
  document.getElementById("addTaskViewBtn").addEventListener("click", () => openTaskModal());
  document.getElementById("closeModalBtn").addEventListener("click", closeTaskModal);
  document.getElementById("cancelModalBtn").addEventListener("click", closeTaskModal);
  document.getElementById("closeModalBackdrop").addEventListener("click", closeTaskModal);

  taskForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const formData = new FormData(taskForm);
    const id = formData.get("id");
    const payload = {
      title: formData.get("title"),
      subject: formData.get("subject"),
      category: formData.get("category"),
      priority: formData.get("priority"),
      status: formData.get("status"),
      dueDate: formData.get("dueDate"),
      estimatedHours: Number(formData.get("estimatedHours")),
    };
    if (id) {
      await api(`/api/tasks/${id}`, { method: "PUT", body: JSON.stringify(payload) });
      showToast("Task updated");
    } else {
      await api("/api/tasks", { method: "POST", body: JSON.stringify(payload) });
      showToast("Task added");
    }
    closeTaskModal();
    await loadAllData();
  });

  document.getElementById("taskSearch").addEventListener("input", renderTasks);
  document.getElementById("taskStatusFilter").addEventListener("change", renderTasks);
  document.getElementById("taskPriorityFilter").addEventListener("change", renderTasks);

  document.getElementById("saveGoalBtn").addEventListener("click", async () => {
    const mins = Number(document.getElementById("dailyGoalInput").value);
    if (!mins || mins < 15) return showToast("Enter at least 15 minutes");
    await api("/api/student", {
      method: "PUT",
      body: JSON.stringify({ dailyGoalMinutes: mins }),
    });
    showToast("Daily goal updated");
    await loadAllData();
  });

  document.getElementById("timetableForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const payload = Object.fromEntries(fd.entries());
    await api("/api/timetable", { method: "POST", body: JSON.stringify(payload) });
    e.target.reset();
    e.target.elements.startTime.value = "09:00";
    e.target.elements.endTime.value = "10:00";
    e.target.elements.color.value = "#6366f1";
    showToast("Class added to timetable");
    await loadAllData();
  });

  document.getElementById("noteForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    await api("/api/notes", {
      method: "POST",
      body: JSON.stringify({
        subject: fd.get("subject") || "General",
        content: fd.get("content"),
      }),
    });
    e.target.reset();
    showToast("Note saved");
    await loadAllData();
  });

  document.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      pauseTimer();
      state.timer.durationSeconds = Number(chip.dataset.minutes) * 60;
      state.timer.remainingSeconds = state.timer.durationSeconds;
      state.timer.mode = chip.dataset.mode;
      updateTimerDisplay();
    });
  });

  document.getElementById("timerStartBtn").addEventListener("click", startTimer);
  document.getElementById("timerPauseBtn").addEventListener("click", pauseTimer);
  document.getElementById("timerResetBtn").addEventListener("click", resetTimer);
  document.getElementById("timerLogBtn").addEventListener("click", async () => {
    const elapsed = Math.max(
      1,
      Math.round((state.timer.durationSeconds - state.timer.remainingSeconds) / 60)
    );
    await logCurrentSession(
      state.timer.remainingSeconds === state.timer.durationSeconds ? null : elapsed
    );
    resetTimer();
  });
}

initTheme();
bindEvents();
updateTimerDisplay();
loadAllData().catch((err) => {
  console.error(err);
  showToast("Failed to load data from server");
});
