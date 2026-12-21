# CodePath — Programming Course Platform

**▶ Live Demo: [https://codepath-zeta-five.vercel.app](https://codepath-zeta-five.vercel.app)**

An animated course platform (original design and content) in a calm deep
theme: near-black background, thin grid lines, flat cards and one muted
sage accent.

## Platform features

- Landing page: typing headline, floating tech badges, scroll-reveal
  sections, animated counters, skills marquee, course cards, batch
  countdown, curriculum accordion, success stories and FAQ
- **Auth** — register / login with JWT + bcrypt-hashed passwords
- **Course detail pages** — full curriculum with modules and lessons
  (Web Bootcamp: 5 modules / 24 lessons, CSE Fundamentals: 4 / 18,
  AI Engineering: 4 / 16), free-preview lessons unlocked
- **Enrollment** — demo checkout with bKash / Nagad / Card choice
  (no real payment), enrollment saved per user
- **Lesson player** — 16:9 video area with animated progress, lesson
  sidebar with completion checkmarks, mark complete, previous / next,
  course progress bar
- **Quizzes** — one 3-question quiz per course with instant scoring;
  passing marks the lesson complete
- **My Learning dashboard** — enrolled courses with progress and
  continue buttons
- **Certificate** — issued at 100% completion with a verify code,
  printable (print CSS shows only the certificate)

**Stack:** React 19 · Vite · Express 5 · JWT · bcryptjs ·
JSON-file store (`server/data.json`, seeded on first run, gitignored)

## Demo account

- Email: `student@codepath.app`
- Password: `Demo@123`
- Already enrolled in the Web Bootcamp with 6 lessons completed.

## Run locally

```bash
npm install --include=dev
npm run build
npm start
```

Open http://localhost:3000

## Tests

```bash
npm test
```

Smoke tests cover auth, enrollment, progress, quiz scoring and
certificate issuance against a temporary data file.
