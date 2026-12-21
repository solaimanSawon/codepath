import { useEffect, useRef, useState } from 'react';

const COURSES = [
  {
    id: 'web', emoji: '🚀', color: 'linear-gradient(150deg,#1c1c22,#26262e)',
    title: 'Complete Web Development Bootcamp', batch: 'Batch 13',
    desc: 'HTML, CSS, JavaScript, React, Node, Express and PostgreSQL — zero to job-ready with 12 real projects.',
    weeks: '26 weeks', lessons: '420+ lessons', price: 6500, oldPrice: 12000, rating: '4.9',
    tags: ['React', 'Node.js', 'PostgreSQL', 'Projects'],
  },
  {
    id: 'cse', emoji: '🧠', color: 'linear-gradient(150deg,#1a2027,#232b33)',
    title: 'CSE Fundamentals & Problem Solving', batch: 'Batch 05',
    desc: 'C, C++, data structures, algorithms and competitive programming foundation for university students.',
    weeks: '20 weeks', lessons: '310+ lessons', price: 5500, oldPrice: 9000, rating: '4.8',
    tags: ['C++', 'DSA', 'Algorithms', 'OOP'],
  },
  {
    id: 'ai', emoji: '🤖', color: 'linear-gradient(150deg,#211d18,#2c261e)',
    title: 'AI Engineering for Developers', batch: 'Batch 01',
    desc: 'Build AI agents, RAG apps and automation with modern LLM tools — for working developers.',
    weeks: '12 weeks', lessons: '180+ lessons', price: 9500, oldPrice: 16000, rating: '5.0',
    tags: ['LLM', 'Agents', 'RAG', 'Python'],
  },
];

const CURRICULUM = [
  ['Milestone 1 — Web Foundations', 'HTML5, CSS3, Flexbox, Grid, responsive design and your first 3 portfolio sites.'],
  ['Milestone 2 — JavaScript Mastery', 'DOM, ES6+, async JavaScript, APIs, and problem solving with 100+ coding challenges.'],
  ['Milestone 3 — React & Frontend', 'Components, hooks, routing, state management and a full e-commerce frontend.'],
  ['Milestone 4 — Backend & Database', 'Node, Express, PostgreSQL, authentication, payments and deployment.'],
  ['Milestone 5 — Career Sprint', 'Resume, GitHub portfolio, mock interviews and job application support.'],
];

const STORIES = [
  ['“ছয় মাস আগে আমি কিছুই পারতাম না। এখন আমি একটি সফটওয়্যার কোম্পানিতে ফ্রন্টএন্ড ডেভেলপার।”', 'Ariful Islam', 'Frontend Developer, Dhaka'],
  ['“The structured roadmap saved me. No more random tutorials — every week had a clear goal.”', 'Nusrat Jahan', 'MERN Developer, Chattogram'],
  ['“Assignment feedback and live support sessions made the hard topics feel easy.”', 'Tanvir Hasan', 'Software Engineer, Sylhet'],
  ['“I built 12 projects during the course. My portfolio finally got me interviews.”', 'Sharmin Akter', 'Full Stack Developer, Khulna'],
];

const FAQS = [
  ['আমি একদম নতুন, এই কোর্স কি আমার জন্য?', 'হ্যাঁ। কোর্সটি শূন্য থেকে শুরু হয় — কম্পিউটারের বেসিক জানলেই চলবে। প্রতিদিন ২–৩ ঘণ্টা সময় দিলে ব্যাচের সঙ্গে তাল মেলাতে পারবেন।'],
  ['ক্লাসগুলো লাইভ নাকি রেকর্ডেড?', 'মূল ক্লাস রেকর্ডেড, যাতে নিজের সময়ে দেখতে পারেন। প্রতি সপ্তাহে লাইভ সাপোর্ট সেশন আর কনসেপচুয়াল ক্লাস থাকে।'],
  ['সার্টিফিকেট পাবো কি?', 'সব অ্যাসাইনমেন্ট শেষ করলে ভেরিফায়েড সার্টিফিকেট পাবেন, যা LinkedIn-এ যোগ করা যায়।'],
  ['চাকরি পেতে সাহায্য করবেন?', 'ক্যারিয়ার টিম রেজুমি রিভিউ, মক ইন্টারভিউ আর পার্টনার কোম্পানিতে রেফারেলের ব্যবস্থা করে।'],
];

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('in'); });
    }, { threshold: 0.12 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function Counter({ target, suffix }) {
  const [value, setValue] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min(1, (now - start) / 1600);
        setValue(Math.round(target * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, [target]);
  return <b ref={ref}>{value.toLocaleString()}{suffix}</b>;
}

function Typing() {
  const words = ['Web Developer', 'Software Engineer', 'Problem Solver', 'AI Engineer'];
  const [text, setText] = useState('');
  useEffect(() => {
    let word = 0; let i = 0; let deleting = false; let timer;
    const step = () => {
      const current = words[word];
      i += deleting ? -1 : 1;
      setText(current.slice(0, i));
      let delay = deleting ? 45 : 95;
      if (!deleting && i === current.length) { delay = 1500; deleting = true; }
      else if (deleting && i === 0) { deleting = false; word = (word + 1) % words.length; delay = 350; }
      timer = setTimeout(step, delay);
    };
    step();
    return () => clearTimeout(timer);
  }, []);
  return <span className="typing">{text}<i className="caret" /></span>;
}

function Countdown() {
  const [left, setLeft] = useState('');
  useEffect(() => {
    const target = Date.now() + 6 * 86400000 + 14 * 3600000;
    const tick = () => {
      const ms = Math.max(0, target - Date.now());
      const d = Math.floor(ms / 86400000);
      const h = Math.floor((ms % 86400000) / 3600000);
      const m = Math.floor((ms % 3600000) / 60000);
      const s = Math.floor((ms % 60000) / 1000);
      setLeft(`${d}d : ${String(h).padStart(2, '0')}h : ${String(m).padStart(2, '0')}m : ${String(s).padStart(2, '0')}s`);
    };
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, []);
  return <span className="countdown">{left}</span>;
}


const api = async (path, options = {}) => {
  const token = localStorage.getItem('codepath-token');
  const res = await fetch(path, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Something went wrong');
  return data;
};
const flatLessons = (course) => course.modules.flatMap((m) => m.lessons.map((l) => ({ ...l, module: m.title })));

function ProgressBar({ percent }) {
  return (
    <div className="pbar-wrap">
      <div className="pbar"><i style={{ width: `${percent}%` }} /></div>
      <span className="mono-label">{percent}% complete</span>
    </div>
  );
}

function AuthModal({ close, onAuth }) {
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const submit = async () => {
    try {
      const data = await api(`/api/auth/${mode}`, { method: 'POST', body: JSON.stringify(form) });
      localStorage.setItem('codepath-token', data.token);
      localStorage.setItem('codepath-user', JSON.stringify(data.user));
      onAuth(data.user); close();
    } catch (e) { setError(e.message); }
  };
  return (
    <div className="modal-backdrop" onClick={close}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={close}>✕</button>
        <p className="mono-label">codepath / account</p>
        <h2>{mode === 'login' ? 'Welcome back' : 'Create your account'}</h2>
        {mode === 'register' && (<>
          <label>Full name</label>
          <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" />
        </>)}
        <label>Email</label>
        <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" />
        <label>Password</label>
        <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="••••••••" />
        {error && <div className="form-error">{error}</div>}
        <button className="btn big full" onClick={submit}>{mode === 'login' ? 'Login' : 'Create account'}</button>
        <small className="switch-mode">
          {mode === 'login' ? 'New here? ' : 'Already have an account? '}
          <button onClick={() => setMode(mode === 'login' ? 'register' : 'login')}>
            {mode === 'login' ? 'Create account' : 'Login'}
          </button>
        </small>
        <small>Demo: student@codepath.app / Demo@123</small>
      </div>
    </div>
  );
}

function CheckoutModal({ course, close, onEnrolled }) {
  const [method, setMethod] = useState('bKash');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const pay = async () => {
    setBusy(true);
    try {
      await api(`/api/courses/${course.id}/enroll`, { method: 'POST', body: JSON.stringify({ method }) });
      onEnrolled(course);
    } catch (e) { setError(e.message); setBusy(false); }
  };
  return (
    <div className="modal-backdrop" onClick={close}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={close}>✕</button>
        <p className="mono-label">checkout / demo</p>
        <h2>{course.title}</h2>
        <p>{course.batch} · lifetime access</p>
        <div className="checkout-row"><span>Course fee</span><b>৳{course.price.toLocaleString()}</b></div>
        <div className="checkout-row total"><span>Total</span><b>৳{course.price.toLocaleString()}</b></div>
        <label>Payment method</label>
        <div className="pay-methods">
          {['bKash', 'Nagad', 'Card'].map((m) => (
            <button key={m} className={method === m ? 'pay-method active' : 'pay-method'}
              onClick={() => setMethod(m)}>{m}</button>
          ))}
        </div>
        {error && <div className="form-error">{error}</div>}
        <button className="btn big full" disabled={busy} onClick={pay}>
          {busy ? 'Processing…' : `Pay with ${method} (demo)`}
        </button>
        <small>Demo checkout — no real money is charged.</small>
      </div>
    </div>
  );
}

function CourseDetail({ meta, detail, mine, user, onBack, onEnroll, onPlay }) {
  const enrolled = mine.some((m) => m.id === meta.id);
  const progress = mine.find((m) => m.id === meta.id);
  const completed = progress?.completed || [];
  if (!detail) return <section className="section page"><p className="mono-label">loading course…</p></section>;
  return (
    <section className="section page">
      <button className="back-link" onClick={onBack}>← All courses</button>
      <div className="detail-head">
        <div>
          <p className="mono-label">{meta.batch} · {meta.weeks} · ★ {meta.rating}</p>
          <h2>{meta.title}</h2>
          <p className="section-sub">{meta.desc}</p>
          <div className="tags">{meta.tags.map((t) => <span key={t}>{t}</span>)}</div>
          {enrolled && <ProgressBar percent={progress.percent} />}
        </div>
        <aside className="detail-card">
          <span className="course-emoji">{meta.emoji}</span>
          <div className="price">৳{meta.price.toLocaleString()} <s>৳{meta.oldPrice.toLocaleString()}</s></div>
          <ul className="detail-list">
            <li>{detail.totalLessons} lessons · {detail.modules.length} modules</li>
            <li>Live support sessions</li>
            <li>Certificate on completion</li>
            <li>Lifetime access</li>
          </ul>
          {enrolled
            ? <button className="btn big full" onClick={() => onPlay(meta)}>Continue learning</button>
            : <button className="btn big full" onClick={() => onEnroll(meta)}>
                {user ? 'Enroll now' : 'Login to enroll'}
              </button>}
        </aside>
      </div>
      <h3 className="page-subtitle">Curriculum_</h3>
      {detail.modules.map((mod, mi) => (
        <div key={mod.title} className="module-block">
          <div className="module-head">
            <span className="acc-num">{mi + 1}</span><b>{mod.title}</b>
            <span className="mono-label">{mod.lessons.length} lessons</span>
          </div>
          {mod.lessons.map((lesson) => {
            const done = completed.includes(lesson.id);
            const locked = !enrolled && !lesson.free;
            return (
              <button key={lesson.id} className="lesson-row" disabled={locked}
                onClick={() => onPlay(meta, lesson.id)}>
                <span className={done ? 'lesson-check done' : 'lesson-check'}>{done ? '✓' : lesson.type === 'quiz' ? '?' : '▶'}</span>
                <span className="lesson-title">{lesson.title}</span>
                {lesson.free && <span className="free-tag">FREE PREVIEW</span>}
                {lesson.type === 'quiz' && <span className="free-tag">QUIZ</span>}
                <span className="mono-label">{locked ? '🔒 ' : ''}{lesson.duration} min</span>
              </button>
            );
          })}
        </div>
      ))}
    </section>
  );
}

function Quiz({ courseId, lessonId, onDone }) {
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => { api(`/api/quiz/${courseId}`).then(setQuestions).catch((e) => setError(e.message)); }, [courseId]);
  const submit = async () => {
    try {
      const data = await api('/api/quiz', {
        method: 'POST',
        body: JSON.stringify({ courseId, lessonId, answers: questions.map((_, i) => answers[i] ?? -1) }),
      });
      setResult(data); onDone(data);
    } catch (e) { setError(e.message); }
  };
  return (
    <div className="quiz-box">
      <p className="mono-label">quiz / {questions.length} questions · pass mark 2</p>
      {questions.map((item, qi) => (
        <div key={qi} className="quiz-q">
          <b>{qi + 1}. {item.q}</b>
          <div className="quiz-options">
            {item.options.map((opt, oi) => {
              let cls = answers[qi] === oi ? 'quiz-opt active' : 'quiz-opt';
              if (result && result.correct[qi] === oi) cls += ' correct';
              if (result && answers[qi] === oi && result.correct[qi] !== oi) cls += ' wrong';
              return (
                <button key={oi} className={cls} disabled={Boolean(result)}
                  onClick={() => setAnswers({ ...answers, [qi]: oi })}>{opt}</button>
              );
            })}
          </div>
        </div>
      ))}
      {error && <div className="form-error">{error}</div>}
      {result
        ? <div className="done">{result.passed ? '✓ Passed' : 'Not passed yet'} — you scored {result.score}/{result.total}. {result.passed ? 'Lesson marked complete.' : 'Review and try again.'}
            {!result.passed && <button className="btn small" style={{ marginLeft: 12 }} onClick={() => { setResult(null); setAnswers({}); }}>Retry</button>}
          </div>
        : <button className="btn big" onClick={submit}>Submit answers</button>}
    </div>
  );
}

function Player({ meta, detail, mine, startLessonId, refresh, onBack, onCertificate }) {
  const lessons = flatLessons(detail);
  const progress = mine.find((m) => m.id === meta.id);
  const completed = progress?.completed || [];
  const firstOpen = lessons.find((l) => !completed.includes(l.id)) || lessons[0];
  const [currentId, setCurrentId] = useState(startLessonId || firstOpen.id);
  const [playing, setPlaying] = useState(false);
  const [played, setPlayed] = useState(0);
  const current = lessons.find((l) => l.id === currentId) || lessons[0];
  const index = lessons.indexOf(current);
  const percent = Math.round((completed.length / lessons.length) * 100);

  useEffect(() => { setPlaying(false); setPlayed(0); }, [currentId]);
  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => setPlayed((p) => Math.min(100, p + 2)), 120);
    return () => clearInterval(t);
  }, [playing]);

  const toggleComplete = async () => {
    await api('/api/progress', {
      method: 'POST',
      body: JSON.stringify({ courseId: meta.id, lessonId: current.id, completed: !completed.includes(current.id) }),
    });
    refresh();
  };
  const go = (dir) => {
    const next = lessons[index + dir];
    if (next) setCurrentId(next.id);
  };

  return (
    <section className="section page player-page">
      <button className="back-link" onClick={onBack}>← {meta.title}</button>
      <div className="player-grid">
        <div>
          {current.type === 'quiz' ? (
            <Quiz courseId={meta.id} lessonId={current.id} onDone={refresh} />
          ) : (
            <div className="video-box">
              <div className="video-grid" />
              <button className="video-play" onClick={() => setPlaying(!playing)}>
                {playing ? '❚❚' : '▶'}
              </button>
              <div className="video-caption">
                <span className="mono-label">{current.module}</span>
                <b>{current.title}</b>
              </div>
              <div className="video-progress"><i style={{ width: `${played}%` }} /></div>
            </div>
          )}
          <h3 className="player-title">{current.title}</h3>
          <p className="mono-label">{current.type} · {current.duration} min · lesson {index + 1} of {lessons.length}</p>
          <div className="player-actions">
            <button className="btn ghost" disabled={index === 0} onClick={() => go(-1)}>← Previous</button>
            {current.type !== 'quiz' && (
              <button className="btn" onClick={toggleComplete}>
                {completed.includes(current.id) ? '✓ Completed — undo' : 'Mark complete'}
              </button>
            )}
            <button className="btn ghost" disabled={index === lessons.length - 1} onClick={() => go(1)}>Next →</button>
            {percent === 100 && (
              <button className="btn" onClick={() => onCertificate(meta)}>🎓 Get certificate</button>
            )}
          </div>
        </div>
        <aside className="player-sidebar">
          <p className="mono-label">course progress</p>
          <ProgressBar percent={percent} />
          {detail.modules.map((mod) => (
            <div key={mod.title}>
              <p className="sidebar-module">{mod.title}</p>
              {mod.lessons.map((lesson) => (
                <button key={lesson.id}
                  className={lesson.id === currentId ? 'sidebar-lesson active' : 'sidebar-lesson'}
                  onClick={() => setCurrentId(lesson.id)}>
                  <span className={completed.includes(lesson.id) ? 'lesson-check done' : 'lesson-check'}>
                    {completed.includes(lesson.id) ? '✓' : lesson.type === 'quiz' ? '?' : '▶'}
                  </span>
                  <span>{lesson.title}</span>
                  <small>{lesson.duration}m</small>
                </button>
              ))}
            </div>
          ))}
        </aside>
      </div>
    </section>
  );
}

function Dashboard({ mine, user, onPlay, onBrowse, onCertificate }) {
  return (
    <section className="section page">
      <p className="mono-label">dashboard / my learning</p>
      <h2>Welcome back, {user.name.split(' ')[0]}_</h2>
      {mine.length === 0 ? (
        <div className="empty-box">
          <p>You are not enrolled in any course yet.</p>
          <button className="btn big" onClick={onBrowse}>Browse courses</button>
        </div>
      ) : (
        <div className="course-grid">
          {mine.map((m) => {
            const meta = COURSES.find((c) => c.id === m.id);
            return (
              <article key={m.id} className="course-card">
                <div className="course-thumb" style={{ background: meta.color }}>
                  <span className="course-emoji">{meta.emoji}</span>
                  <b className="batch">{meta.batch}</b>
                </div>
                <div className="course-body">
                  <h3>{meta.title}</h3>
                  <p className="mono-label">{m.completedLessons} of {m.totalLessons} lessons done</p>
                  <ProgressBar percent={m.percent} />
                  <div className="course-foot">
                    {m.percent === 100
                      ? <button className="btn" onClick={() => onCertificate(meta)}>🎓 Certificate</button>
                      : <span className="mono-label">keep going</span>}
                    <button className="btn" onClick={() => onPlay(meta)}>
                      {m.percent === 100 ? 'Review' : 'Continue →'}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}

function Certificate({ meta, onBack }) {
  const [cert, setCert] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => {
    api(`/api/certificate/${meta.id}`).then(setCert).catch((e) => setError(e.message));
  }, [meta.id]);
  return (
    <section className="section page">
      <button className="back-link no-print" onClick={onBack}>← My learning</button>
      {error && <div className="form-error">{error}</div>}
      {cert && (
        <>
          <div className="certificate" id="certificate">
            <div className="cert-grid" />
            <p className="mono-label">codepath_ · certificate of completion</p>
            <h2>Certificate_</h2>
            <p className="cert-line">This is to certify that</p>
            <p className="cert-name">{cert.name}</p>
            <p className="cert-line">has successfully completed</p>
            <p className="cert-course">{cert.course}</p>
            <p className="cert-line">{cert.batch} · {cert.date}</p>
            <div className="cert-foot">
              <span>Verify code<br /><b>{cert.code}</b></span>
              <span>codepath_<br /><b>Dhaka, Bangladesh</b></span>
            </div>
          </div>
          <div className="player-actions no-print">
            <button className="btn big" onClick={() => window.print()}>🖨 Print / save PDF</button>
          </div>
        </>
      )}
    </section>
  );
}

export default function App() {
  useReveal();
  const [story, setStory] = useState(0);
  const [openModule, setOpenModule] = useState(0);
  const [openFaq, setOpenFaq] = useState(-1);
  const [scrolled, setScrolled] = useState(false);
  const [view, setView] = useState({ name: 'home' });
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('codepath-user')); } catch { return null; }
  });
  const [mine, setMine] = useState([]);
  const [details, setDetails] = useState({});
  const [authOpen, setAuthOpen] = useState(false);
  const [checkout, setCheckout] = useState(null);
  const [pendingCourse, setPendingCourse] = useState(null);

  useEffect(() => {
    const t = setInterval(() => setStory((s) => (s + 1) % STORIES.length), 4500);
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => { clearInterval(t); window.removeEventListener('scroll', onScroll); };
  }, []);

  const refreshMine = async () => {
    if (!localStorage.getItem('codepath-token')) { setMine([]); return; }
    try { setMine(await api('/api/my-learning')); } catch { setMine([]); }
  };
  useEffect(() => { refreshMine(); }, [user]);
  useEffect(() => { window.scrollTo(0, 0); }, [view]);

  const loadDetail = async (meta) => {
    if (!details[meta.id]) {
      const data = await api(`/api/courses/${meta.id}`);
      setDetails((d) => ({ ...d, [meta.id]: data }));
    }
  };
  const openCourse = (meta) => { loadDetail(meta); setView({ name: 'course', meta }); };
  const openPlayer = (meta, lessonId) => { loadDetail(meta); setView({ name: 'player', meta, lessonId }); };
  const startEnroll = (meta) => {
    if (!user) { setPendingCourse(meta); setAuthOpen(true); return; }
    setCheckout(meta);
  };
  const logout = () => {
    localStorage.removeItem('codepath-token');
    localStorage.removeItem('codepath-user');
    setUser(null); setMine([]); setView({ name: 'home' });
  };

  return (
    <div>
      <header className={scrolled ? 'nav scrolled' : 'nav'}>
        <a className="logo" href="#top">code<span>path</span><i>_</i></a>
        <nav>
          <button className="nav-link" onClick={() => setView({ name: 'home' })}>Home</button>
          <a href="#courses" onClick={() => setView({ name: 'home' })}>Courses</a>
          {user && <button className="nav-link" onClick={() => setView({ name: 'dashboard' })}>My Learning</button>}
        </nav>
        {user ? (
          <span className="nav-user">
            <span className="mono-label">{user.name.split(' ')[0]}</span>
            <button className="btn small ghost" onClick={logout}>Logout</button>
          </span>
        ) : (
          <span className="nav-user">
            <button className="btn small ghost" onClick={() => setAuthOpen(true)}>Login</button>
            <button className="btn small" onClick={() => setAuthOpen(true)}>Enroll Now</button>
          </span>
        )}
      </header>

      {view.name === 'course' && (
        <CourseDetail meta={view.meta} detail={details[view.meta.id]} mine={mine} user={user}
          onBack={() => setView({ name: 'home' })} onEnroll={startEnroll} onPlay={openPlayer} />
      )}
      {view.name === 'player' && details[view.meta.id] && (
        <Player meta={view.meta} detail={details[view.meta.id]} mine={mine}
          startLessonId={view.lessonId} refresh={refreshMine}
          onBack={() => openCourse(view.meta)}
          onCertificate={(meta) => setView({ name: 'certificate', meta })} />
      )}
      {view.name === 'dashboard' && user && (
        <Dashboard mine={mine} user={user} onPlay={openPlayer}
          onBrowse={() => setView({ name: 'home' })}
          onCertificate={(meta) => setView({ name: 'certificate', meta })} />
      )}
      {view.name === 'certificate' && (
        <Certificate meta={view.meta} onBack={() => setView({ name: 'dashboard' })} />
      )}

      {view.name === 'home' && (<>
      <section className="hero" id="top">
        <div className="blob b1" /><div className="blob b2" /><div className="blob b3" />
        <div className="stars" />
        <div className="skyline" />
        <div className="grid-floor" />
        <span className="float-badge fb1">⚛️ React</span>
        <span className="float-badge fb2">🟨 JavaScript</span>
        <span className="float-badge fb3">🐍 Python</span>
        <span className="float-badge fb4">🎨 Tailwind</span>
        <span className="float-badge fb5">🗄️ PostgreSQL</span>
        <div className="hero-inner">
          <p className="hero-kicker reveal">🇧🇩 বাংলাদেশের শিক্ষার্থীদের জন্য</p>
          <h1 className="reveal">Let's Code_<br />Your Career as a<br /><Typing /></h1>
          <p className="hero-sub reveal">
            Personalized learning, live support and real projects — everything you
            need to kick-start your software career, in Bangla.
          </p>
          <div className="hero-cta reveal">
            <a className="btn big pulse" href="#courses">Explore Courses →</a>
            <a className="btn ghost big" href="#curriculum">▶ Watch Curriculum</a>
          </div>
          <div className="hero-stats reveal">
            <div><Counter target={120} suffix="K+" /><span>Learners</span></div>
            <div><Counter target={8500} suffix="+" /><span>Job placements</span></div>
            <div><b>4.9 ★</b><span>Average rating</span></div>
            <div><Counter target={12} suffix="+" /><span>Skill courses</span></div>
          </div>
        </div>
        <div className="code-window reveal">
          <div className="code-head"><i /><i /><i /><span>career.js</span></div>
          <pre>{`const you = {
  skills: ["HTML", "CSS", "JavaScript"],
  goal: "Software Engineer",
};

while (!you.hired) {
  you.learn();
  you.buildProjects();
  you.apply();
}

console.log("🎉 Offer letter received!");`}</pre>
        </div>
        <div className="wave" />
      </section>

      <div className="marquee">
        <div className="marquee-track">
          {['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'PostgreSQL', 'Python', 'C++', 'DSA', 'Git', 'Docker', 'AI Agents']
            .concat(['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'PostgreSQL', 'Python', 'C++', 'DSA', 'Git', 'Docker', 'AI Agents'])
            .map((s, i) => <span key={i}>✦ {s}</span>)}
        </div>
      </div>

      <section className="section" id="courses">
        <h2 className="reveal">Our Courses_</h2>
        <p className="section-sub reveal">Choose your path. Every course includes live support, assignments and career guidance.</p>
        <div className="course-grid">
          {COURSES.map((c, idx) => (
            <article key={c.id} className="course-card reveal clickable" style={{ transitionDelay: `${idx * 120}ms` }}
              onClick={() => openCourse(c)}>
              <div className="course-thumb" style={{ background: c.color }}>
                <span className="course-emoji">{c.emoji}</span>
                <span className="play">▶</span>
                <b className="batch">{c.batch}</b>
              </div>
              <div className="course-body">
                <h3>{c.title}</h3>
                <p>{c.desc}</p>
                <div className="tags">{c.tags.map((t) => <span key={t}>{t}</span>)}</div>
                <div className="course-meta">
                  <span>🕐 {c.weeks}</span><span>🎬 {c.lessons}</span><span>★ {c.rating}</span>
                </div>
                <div className="course-foot">
                  <div className="price">৳{c.price.toLocaleString()} <s>৳{c.oldPrice.toLocaleString()}</s></div>
                  {mine.some((m) => m.id === c.id)
                    ? <button className="btn" onClick={(e) => { e.stopPropagation(); openPlayer(c); }}>Continue</button>
                    : <button className="btn" onClick={(e) => { e.stopPropagation(); startEnroll(c); }}>Enroll</button>}
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="batch-banner reveal">
          <div>
            <h3>⏰ Next batch enrollment closes in</h3>
            <p>Seats are limited to keep support personal. Reserve yours today.</p>
          </div>
          <Countdown />
        </div>
      </section>

      <section className="section alt" id="curriculum">
        <h2 className="reveal">What You Will Learn_</h2>
        <p className="section-sub reveal">A milestone-based roadmap — finish one, unlock the next.</p>
        <div className="accordion">
          {CURRICULUM.map(([title, body], i) => (
            <div key={title} className={openModule === i ? 'acc open reveal' : 'acc reveal'}>
              <button onClick={() => setOpenModule(openModule === i ? -1 : i)}>
                <span className="acc-num">{i + 1}</span>{title}
                <span className="acc-arrow">{openModule === i ? '−' : '+'}</span>
              </button>
              <div className="acc-body"><p>{body}</p></div>
            </div>
          ))}
        </div>
        <div className="perks">
          {[['🎯', 'Daily practice', 'Small daily tasks keep your streak alive.'],
            ['🧑‍🏫', 'Live support', 'Stuck? Join a support session within hours.'],
            ['🏆', 'Leaderboard', 'Compete with batchmates on assignments.'],
            ['💼', 'Job support', 'Resume, portfolio and mock interviews.']]
            .map(([icon, title, body], i) => (
              <div key={title} className="perk reveal" style={{ transitionDelay: `${i * 100}ms` }}>
                <span>{icon}</span><h3>{title}</h3><p>{body}</p>
              </div>
            ))}
        </div>
      </section>

      <section className="section" id="stories">
        <h2 className="reveal">Success Stories_</h2>
        <div className="story-box reveal">
          <div className="story-quote">“</div>
          {STORIES.map(([text, name, role], i) => (
            <figure key={name} className={story === i ? 'story active' : 'story'}>
              <blockquote>{text}</blockquote>
              <figcaption>
                <span className="avatar">{name[0]}</span>
                <span><b>{name}</b><small>{role}</small></span>
              </figcaption>
            </figure>
          ))}
          <div className="story-dots">
            {STORIES.map((_, i) => (
              <button key={i} className={story === i ? 'dot active' : 'dot'}
                onClick={() => setStory(i)} aria-label={`Story ${i + 1}`} />
            ))}
          </div>
        </div>
      </section>

      <section className="section alt" id="faq">
        <h2 className="reveal">Questions_</h2>
        <div className="accordion">
          {FAQS.map(([q, a], i) => (
            <div key={q} className={openFaq === i ? 'acc open reveal' : 'acc reveal'}>
              <button onClick={() => setOpenFaq(openFaq === i ? -1 : i)}>
                {q}<span className="acc-arrow">{openFaq === i ? '−' : '+'}</span>
              </button>
              <div className="acc-body"><p>{a}</p></div>
            </div>
          ))}
        </div>
        <div className="cta-banner reveal">
          <h2>Are you an absolute beginner?</h2>
          <p>Start today — your future self will thank you. 🚀</p>
          <a className="btn big light" href="#courses">Start Learning</a>
        </div>
      </section>

      </>)}
      <footer>
        <div className="logo">code<span>path</span><i>_</i></div>
        <p>Learn programming the fun way. Demo website — courses and stories are sample content.</p>
        <p>© 2026 CodePath · Dhaka, Bangladesh</p>
      </footer>

      {authOpen && (
        <AuthModal close={() => setAuthOpen(false)}
          onAuth={(u) => {
            setUser(u);
            if (pendingCourse) { setCheckout(pendingCourse); setPendingCourse(null); }
          }} />
      )}
      {checkout && (
        <CheckoutModal course={checkout} close={() => setCheckout(null)}
          onEnrolled={async (meta) => {
            setCheckout(null);
            await refreshMine();
            openPlayer(meta);
          }} />
      )}
    </div>
  );
}
