import express from 'express';
import cors from 'cors';
import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbPath = path.resolve(__dirname, 'data.sqlite');
const db = new Database(dbPath);

// Initialize schema
db.exec(`
  PRAGMA journal_mode = WAL;
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    role TEXT NOT NULL CHECK(role IN ('student','teacher','admin')),
    name TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
  CREATE TABLE IF NOT EXISTS classes (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    teacher_name TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
  CREATE TABLE IF NOT EXISTS attendance (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    class_id TEXT NOT NULL,
    student_id TEXT NOT NULL,
    student_name TEXT NOT NULL,
    status TEXT NOT NULL CHECK(status IN ('present','late','absent')),
    marked_at TEXT NOT NULL DEFAULT (datetime('now')),
    FOREIGN KEY(class_id) REFERENCES classes(id)
  );
  CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    class_id TEXT NOT NULL,
    title TEXT NOT NULL,
    description TEXT,
    due_date TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
  CREATE TABLE IF NOT EXISTS submissions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    task_id INTEGER NOT NULL,
    student_id TEXT NOT NULL,
    student_name TEXT NOT NULL,
    content TEXT,
    submitted_at TEXT NOT NULL DEFAULT (datetime('now')),
    FOREIGN KEY(task_id) REFERENCES tasks(id)
  );
  CREATE TABLE IF NOT EXISTS notices (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    body TEXT,
    audience TEXT DEFAULT 'all',
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
`);

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

// Attendance endpoints (minimal for demo)
app.get('/api/attendance', (req, res) => {
  const { classId } = req.query;
  const rows = classId
    ? db.prepare('SELECT * FROM attendance WHERE class_id = ? ORDER BY marked_at DESC LIMIT 200').all(classId)
    : db.prepare('SELECT * FROM attendance ORDER BY marked_at DESC LIMIT 200').all();
  res.json(rows);
});

app.post('/api/attendance/mark', (req, res) => {
  const { classId, studentId, studentName, status } = req.body || {};
  if (!classId || !studentId || !studentName || !status) {
    return res.status(400).json({ error: 'classId, studentId, studentName, status required' });
  }
  const stmt = db.prepare('INSERT INTO attendance (class_id, student_id, student_name, status) VALUES (?, ?, ?, ?)');
  const info = stmt.run(classId, studentId, studentName, status);
  res.json({ id: info.lastInsertRowid });
});

// Classes (minimal)
app.get('/api/classes', (_req, res) => {
  const rows = db.prepare('SELECT * FROM classes ORDER BY created_at DESC LIMIT 200').all();
  res.json(rows);
});
app.post('/api/classes', (req, res) => {
  const { id, name, teacherName } = req.body || {};
  if (!id || !name) return res.status(400).json({ error: 'id and name required' });
  db.prepare('INSERT OR REPLACE INTO classes (id, name, teacher_name) VALUES (?, ?, ?)').run(id, name, teacherName || null);
  res.json({ ok: true });
});

// Users (minimal)
app.get('/api/users', (_req, res) => {
  const rows = db.prepare('SELECT * FROM users ORDER BY created_at DESC LIMIT 200').all();
  res.json(rows);
});
app.post('/api/users', (req, res) => {
  const { role, name } = req.body || {};
  if (!role || !name) return res.status(400).json({ error: 'role and name required' });
  const info = db.prepare('INSERT INTO users (role, name) VALUES (?, ?)').run(role, name);
  res.json({ id: info.lastInsertRowid });
});

// Tasks (LMS)
app.get('/api/tasks', (req, res) => {
  const { classId } = req.query;
  const rows = classId
    ? db.prepare('SELECT * FROM tasks WHERE class_id = ? ORDER BY created_at DESC').all(classId)
    : db.prepare('SELECT * FROM tasks ORDER BY created_at DESC').all();
  res.json(rows);
});
app.post('/api/tasks', (req, res) => {
  const { classId, title, description, dueDate } = req.body || {};
  if (!classId || !title) return res.status(400).json({ error: 'classId and title required' });
  const stmt = db.prepare('INSERT INTO tasks (class_id, title, description, due_date) VALUES (?, ?, ?, ?)');
  const info = stmt.run(classId, title, description || null, dueDate || null);
  res.json({ id: info.lastInsertRowid });
});

// Submissions
app.get('/api/submissions', (req, res) => {
  const { taskId } = req.query;
  if (!taskId) return res.status(400).json({ error: 'taskId required' });
  const rows = db.prepare('SELECT * FROM submissions WHERE task_id = ? ORDER BY submitted_at DESC').all(taskId);
  res.json(rows);
});
app.post('/api/submissions', (req, res) => {
  const { taskId, studentId, studentName, content } = req.body || {};
  if (!taskId || !studentId || !studentName) return res.status(400).json({ error: 'taskId, studentId, studentName required' });
  const info = db.prepare('INSERT INTO submissions (task_id, student_id, student_name, content) VALUES (?, ?, ?, ?)')
    .run(taskId, studentId, studentName, content || null);
  res.json({ id: info.lastInsertRowid });
});

// Notices
app.get('/api/notices', (_req, res) => {
  const rows = db.prepare('SELECT * FROM notices ORDER BY created_at DESC LIMIT 200').all();
  res.json(rows);
});
app.post('/api/notices', (req, res) => {
  const { title, body, audience } = req.body || {};
  if (!title) return res.status(400).json({ error: 'title required' });
  const info = db.prepare('INSERT INTO notices (title, body, audience) VALUES (?, ?, ?)')
    .run(title, body || null, audience || 'all');
  res.json({ id: info.lastInsertRowid });
});

const port = process.env.PORT || 5174;
app.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`API server listening on http://localhost:${port}`);
});


