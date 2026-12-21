'use strict';
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { COURSES, QUIZZES, allLessons } = require('./courses');

const app = express();
const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'codepath-dev-secret-change-in-production';
const DATA_FILE = process.env.DATA_FILE || (process.env.VERCEL ? '/tmp/data.json' : path.join(__dirname, 'data.json'));

function seed() {
  const demo = {
    id: 1, name: 'Demo Student', email: 'student@codepath.app',
    passwordHash: bcrypt.hashSync('Demo@123', 10),
  };
  return {
    nextUserId: 2,
    users: [demo],
    enrollments: [{ userId: 1, courseId: 'web', method: 'bKash', enrolledAt: new Date().toISOString() }],
    progress: [{
      userId: 1, courseId: 'web',
      completed: ['web-1', 'web-2', 'web-3', 'web-4', 'web-5', 'web-6'],
      quizScores: {},
    }],
  };
}
let db;
try { db = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8')); }
catch { db = seed(); save(); }
function save() { fs.writeFileSync(DATA_FILE, JSON.stringify(db, null, 2)); }

app.use(express.json());
const bad = (res, msg, code = 400) => res.status(code).json({ error: msg });
const publicUser = (u) => ({ id: u.id, name: u.name, email: u.email });
const sign = (u) => jwt.sign(publicUser(u), JWT_SECRET, { expiresIn: '30d' });

function auth(req, res, next) {
  const token = (req.headers.authorization || '').replace('Bearer ', '');
  try { req.user = jwt.verify(token, JWT_SECRET); next(); }
  catch { return bad(res, 'Login required', 401); }
}
const findCourse = (id) => COURSES.find((c) => c.id === id);
const isEnrolled = (userId, courseId) =>
  db.enrollments.some((e) => e.userId === userId && e.courseId === courseId);
function progressOf(userId, courseId) {
  let p = db.progress.find((x) => x.userId === userId && x.courseId === courseId);
  if (!p) { p = { userId, courseId, completed: [], quizScores: {} }; db.progress.push(p); }
  return p;
}
function courseSummary(userId, course) {
  const total = allLessons(course).length;
  const done = userId ? progressOf(userId, course.id).completed.length : 0;
  return {
    id: course.id, title: course.title, batch: course.batch, price: course.price,
    totalLessons: total, completedLessons: done,
    percent: total ? Math.round((done / total) * 100) : 0,
    enrolled: userId ? isEnrolled(userId, course.id) : false,
  };
}

app.get('/health', (req, res) => res.json({ ok: true, service: 'codepath' }));

// ------------------------------------------------------------------ auth
app.post('/api/auth/register', (req, res) => {
  const { name, email, password } = req.body || {};
  if (!name || !email || !password || password.length < 6) {
    return bad(res, 'Name, email and a 6+ character password are required');
  }
  const clean = String(email).trim().toLowerCase();
  if (db.users.some((u) => u.email === clean)) return bad(res, 'Email already registered', 409);
  const user = {
    id: db.nextUserId++, name: String(name).trim(), email: clean,
    passwordHash: bcrypt.hashSync(password, 10),
  };
  db.users.push(user); save();
  res.status(201).json({ token: sign(user), user: publicUser(user) });
});
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body || {};
  const user = db.users.find((u) => u.email === String(email || '').trim().toLowerCase());
  if (!user || !bcrypt.compareSync(password || '', user.passwordHash)) {
    return bad(res, 'Invalid email or password', 401);
  }
  res.json({ token: sign(user), user: publicUser(user) });
});
app.get('/api/auth/me', auth, (req, res) => res.json({ user: req.user }));

// --------------------------------------------------------------- courses
app.get('/api/courses', (req, res) => {
  res.json(COURSES.map((c) => ({
    ...courseSummary(null, c),
    modules: c.modules,
  })));
});
app.get('/api/courses/:id', (req, res) => {
  const course = findCourse(req.params.id);
  if (!course) return bad(res, 'Course not found', 404);
  res.json({ ...courseSummary(null, course), modules: course.modules });
});

// Legacy landing-page lead form (kept working)
app.post('/api/enroll', (req, res) => {
  const { name, email, course } = req.body || {};
  if (!name || !email || !course) return bad(res, 'Name, email and course are required');
  res.status(201).json({ ok: true, message: `Seat reserved for ${name} in ${course}. Check ${email} for details.` });
});

// ------------------------------------------------------------ enrollment
app.post('/api/courses/:id/enroll', auth, (req, res) => {
  const course = findCourse(req.params.id);
  if (!course) return bad(res, 'Course not found', 404);
  const method = ['bKash', 'Nagad', 'Card'].includes(req.body?.method) ? req.body.method : 'bKash';
  if (!isEnrolled(req.user.id, course.id)) {
    db.enrollments.push({
      userId: req.user.id, courseId: course.id, method,
      enrolledAt: new Date().toISOString(),
    });
    progressOf(req.user.id, course.id);
    save();
  }
  res.status(201).json({ ok: true, course: courseSummary(req.user.id, course) });
});

app.get('/api/my-learning', auth, (req, res) => {
  const mine = db.enrollments
    .filter((e) => e.userId === req.user.id)
    .map((e) => {
      const course = findCourse(e.courseId);
      const p = progressOf(req.user.id, e.courseId);
      return {
        ...courseSummary(req.user.id, course),
        completed: p.completed, quizScores: p.quizScores, enrolledAt: e.enrolledAt,
      };
    });
  res.json(mine);
});

// -------------------------------------------------------------- progress
app.post('/api/progress', auth, (req, res) => {
  const { courseId, lessonId, completed } = req.body || {};
  const course = findCourse(courseId);
  if (!course) return bad(res, 'Course not found', 404);
  const lesson = allLessons(course).find((l) => l.id === lessonId);
  if (!lesson) return bad(res, 'Lesson not found', 404);
  if (!isEnrolled(req.user.id, courseId) && !lesson.free) {
    return bad(res, 'Enroll in this course first', 403);
  }
  const p = progressOf(req.user.id, courseId);
  if (completed && !p.completed.includes(lessonId)) p.completed.push(lessonId);
  if (!completed) p.completed = p.completed.filter((id) => id !== lessonId);
  save();
  res.json({ ok: true, completed: p.completed, course: courseSummary(req.user.id, course) });
});

// ------------------------------------------------------------------ quiz
app.get('/api/quiz/:courseId', (req, res) => {
  const quiz = QUIZZES[req.params.courseId];
  if (!quiz) return bad(res, 'Quiz not found', 404);
  res.json(quiz.map(({ q, options }) => ({ q, options })));
});
app.post('/api/quiz', auth, (req, res) => {
  const { courseId, lessonId, answers } = req.body || {};
  const quiz = QUIZZES[courseId];
  const course = findCourse(courseId);
  if (!quiz || !course) return bad(res, 'Quiz not found', 404);
  if (!isEnrolled(req.user.id, courseId)) return bad(res, 'Enroll in this course first', 403);
  const score = quiz.reduce((sum, item, i) => sum + (answers?.[i] === item.answer ? 1 : 0), 0);
  const p = progressOf(req.user.id, courseId);
  p.quizScores[lessonId] = score;
  if (score >= 2 && lessonId && !p.completed.includes(lessonId)) p.completed.push(lessonId);
  save();
  res.json({
    score, total: quiz.length, passed: score >= 2,
    correct: quiz.map((item) => item.answer),
    completed: p.completed, course: courseSummary(req.user.id, course),
  });
});

// ------------------------------------------------------------ certificate
app.get('/api/certificate/:courseId', auth, (req, res) => {
  const course = findCourse(req.params.courseId);
  if (!course) return bad(res, 'Course not found', 404);
  const summary = courseSummary(req.user.id, course);
  if (summary.percent < 100) return bad(res, 'Complete the course to earn the certificate', 403);
  const code = 'CP-' + crypto.createHash('sha256')
    .update(`${req.user.id}:${course.id}`).digest('hex').slice(0, 10).toUpperCase();
  res.json({
    name: req.user.name, course: course.title, batch: course.batch,
    date: new Date().toISOString().slice(0, 10), code,
  });
});

const dist = path.join(__dirname, '..', 'dist');
app.use(express.static(dist));
app.use((req, res) => {
  if (req.path.startsWith('/api/')) return bad(res, 'Not found', 404);
  res.sendFile(path.join(dist, 'index.html'));
});
if (require.main === module) {
  app.listen(PORT, () => console.log(`CodePath চলছে: http://localhost:${PORT}`));
}
module.exports = app;
