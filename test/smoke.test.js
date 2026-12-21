'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');

process.env.DATA_FILE = path.join(os.tmpdir(), `codepath-test-${Date.now()}.json`);
const app = require('../server/index');

let passed = 0; let failed = 0;
const check = (name, ok) => {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}`);
  if (ok) passed += 1; else failed += 1;
};

async function main() {
  const server = app.listen(0);
  const base = `http://127.0.0.1:${server.address().port}`;
  const call = async (method, url, body, token) => {
    const res = await fetch(base + url, {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: body ? JSON.stringify(body) : undefined,
    });
    return { status: res.status, data: await res.json().catch(() => ({})) };
  };
  try {
    const health = await call('GET', '/health');
    check('health', health.data.ok === true);

    const courses = await call('GET', '/api/courses');
    const total = (id) => courses.data.find((c) => c.id === id).totalLessons;
    check('3 courses seeded', courses.data.length === 3);
    check('lesson counts 24/18/16', total('web') === 24 && total('cse') === 18 && total('ai') === 16);

    const demo = await call('POST', '/api/auth/login',
      { email: 'student@codepath.app', password: 'Demo@123' });
    check('demo login', demo.status === 200 && Boolean(demo.data.token));

    const mine = await call('GET', '/api/my-learning', null, demo.data.token);
    check('demo enrolled in web with progress',
      mine.data.length === 1 && mine.data[0].id === 'web' && mine.data[0].completedLessons === 6);

    const email = `test-${Date.now()}@example.com`;
    const reg = await call('POST', '/api/auth/register',
      { name: 'Test User', email, password: 'Test@123' });
    check('register', reg.status === 201 && Boolean(reg.data.token));
    const dup = await call('POST', '/api/auth/register',
      { name: 'Test User', email, password: 'Test@123' });
    check('duplicate email rejected', dup.status === 409);
    const badLogin = await call('POST', '/api/auth/login', { email, password: 'wrong-pass' });
    check('wrong password rejected', badLogin.status === 401);

    const token = reg.data.token;
    const locked = await call('POST', '/api/progress',
      { courseId: 'cse', lessonId: 'cse-4', completed: true }, token);
    check('locked lesson blocked before enroll', locked.status === 403);

    const enroll = await call('POST', '/api/courses/cse/enroll', { method: 'Nagad' }, token);
    check('enroll with Nagad', enroll.status === 201 && enroll.data.course.enrolled === true);

    const prog = await call('POST', '/api/progress',
      { courseId: 'cse', lessonId: 'cse-1', completed: true }, token);
    check('progress update', prog.data.completed.includes('cse-1') && prog.data.course.percent > 0);

    const quiz = await call('GET', '/api/quiz/cse');
    check('quiz has 3 questions, no answers leaked',
      quiz.data.length === 3 && !('answer' in quiz.data[0]));
    const quizResult = await call('POST', '/api/quiz',
      { courseId: 'cse', lessonId: 'cse-5', answers: [1, 1, 1] }, token);
    check('quiz scored and lesson completed',
      quizResult.data.score === 3 && quizResult.data.completed.includes('cse-5'));

    const certEarly = await call('GET', '/api/certificate/cse', null, token);
    check('certificate blocked before 100%', certEarly.status === 403);

    const detail = await call('GET', '/api/courses/cse');
    for (const mod of detail.data.modules) {
      for (const lesson of mod.lessons) {
        await call('POST', '/api/progress',
          { courseId: 'cse', lessonId: lesson.id, completed: true }, token);
      }
    }
    const cert = await call('GET', '/api/certificate/cse', null, token);
    check('certificate at 100% with verify code',
      cert.status === 200 && cert.data.code.startsWith('CP-') && cert.data.name === 'Test User');

    const legacy = await call('POST', '/api/enroll',
      { name: 'Lead', email: 'lead@example.com', course: 'Web Bootcamp' });
    check('legacy /api/enroll still works', legacy.status === 201);
  } finally {
    server.close();
    fs.rmSync(process.env.DATA_FILE, { force: true });
  }
  console.log(failed ? `\n${failed}টি পরীক্ষা ব্যর্থ।` : `\nসব ${passed}টি পরীক্ষা পাস।`);
  process.exit(failed ? 1 : 0);
}
main().catch((e) => { console.error(e); process.exit(1); });
