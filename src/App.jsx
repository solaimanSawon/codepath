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

export default function App() {
  useReveal();
  const [story, setStory] = useState(0);
  const [openModule, setOpenModule] = useState(0);
  const [openFaq, setOpenFaq] = useState(-1);
  const [enroll, setEnroll] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', phone: '' });
  const [done, setDone] = useState('');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setStory((s) => (s + 1) % STORIES.length), 4500);
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => { clearInterval(t); window.removeEventListener('scroll', onScroll); };
  }, []);

  const submitEnroll = async () => {
    try {
      const res = await fetch('/api/enroll', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, course: enroll.title }),
      });
      const data = await res.json();
      setDone(data.message || data.error);
    } catch { setDone('Something went wrong, please try again.'); }
  };

  return (
    <div>
      <header className={scrolled ? 'nav scrolled' : 'nav'}>
        <a className="logo" href="#top">code<span>path</span><i>_</i></a>
        <nav>
          <a href="#courses">Courses</a>
          <a href="#curriculum">Curriculum</a>
          <a href="#stories">Success</a>
          <a href="#faq">FAQ</a>
        </nav>
        <a className="btn small" href="#courses">Enroll Now</a>
      </header>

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
            <article key={c.id} className="course-card reveal" style={{ transitionDelay: `${idx * 120}ms` }}>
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
                  <button className="btn" onClick={() => { setEnroll(c); setDone(''); }}>Enroll</button>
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

      <footer>
        <div className="logo">code<span>path</span><i>_</i></div>
        <p>Learn programming the fun way. Demo website — courses and stories are sample content.</p>
        <p>© 2026 CodePath · Dhaka, Bangladesh</p>
      </footer>

      {enroll && (
        <div className="modal-backdrop" onClick={() => setEnroll(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setEnroll(null)}>✕</button>
            <span className="modal-emoji">{enroll.emoji}</span>
            <h2>{enroll.title}</h2>
            <p>{enroll.batch} · {enroll.weeks} · <b>৳{enroll.price.toLocaleString()}</b></p>
            {done ? <div className="done">🎉 {done}</div> : (
              <>
                <label>Full name</label>
                <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" />
                <label>Email</label>
                <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" />
                <label>Phone</label>
                <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="01XXXXXXXXX" />
                <button className="btn big full" onClick={submitEnroll}>Reserve My Seat</button>
                <small>Payment via bKash / Nagad / card after confirmation.</small>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
