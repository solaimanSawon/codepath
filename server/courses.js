'use strict';
// Seed curriculum for the three landing-page courses.
// Lesson: [title, durationMinutes, type?, freePreview?]
function build(id, modules) {
  let n = 0;
  return modules.map(([title, lessons]) => ({
    title,
    lessons: lessons.map(([t, d, type, free]) => ({
      id: `${id}-${++n}`, title: t, duration: d,
      type: type || 'video', free: Boolean(free),
    })),
  }));
}

const QUIZZES = {
  web: [
    { q: 'Which HTML tag creates a hyperlink?', options: ['<link>', '<a>', '<href>', '<url>'], answer: 1 },
    { q: 'In JavaScript, which keyword declares a constant?', options: ['var', 'let', 'const', 'static'], answer: 2 },
    { q: 'React components return…', options: ['HTML strings', 'JSX elements', 'CSS rules', 'JSON only'], answer: 1 },
  ],
  cse: [
    { q: 'What is the time complexity of binary search?', options: ['O(n)', 'O(log n)', 'O(n²)', 'O(1)'], answer: 1 },
    { q: 'Which data structure uses LIFO order?', options: ['Queue', 'Stack', 'Heap', 'Graph'], answer: 1 },
    { q: 'In C++, which operator accesses a member via pointer?', options: ['.', '->', '::', '&'], answer: 1 },
  ],
  ai: [
    { q: 'What does RAG stand for?', options: ['Random Access Generation', 'Retrieval-Augmented Generation', 'Rapid AI Growth', 'Rule-Based Agent Graph'], answer: 1 },
    { q: 'An LLM "token" is…', options: ['A coin', 'A chunk of text the model processes', 'A password', 'A GPU unit'], answer: 1 },
    { q: 'Embeddings represent text as…', options: ['Images', 'Vectors of numbers', 'Audio', 'Tables'], answer: 1 },
  ],
};

const COURSES = [
  {
    id: 'web', title: 'Complete Web Development Bootcamp', batch: 'Batch 13', price: 6500,
    modules: build('web', [
      ['Milestone 1 — Web Foundations', [
        ['Welcome & how this course works', 8, 'video', true],
        ['HTML5 essentials', 24, 'video', true],
        ['CSS Flexbox & Grid', 32],
        ['Responsive design project', 28],
        ['Milestone 1 quiz', 10, 'quiz'],
      ]],
      ['Milestone 2 — JavaScript Mastery', [
        ['JavaScript fundamentals', 36],
        ['DOM manipulation', 30],
        ['ES6+ features', 26],
        ['Async JS & Fetch API', 34],
        ['Problem solving set', 40],
      ]],
      ['Milestone 3 — React & Frontend', [
        ['React components & props', 30],
        ['Hooks deep dive', 38],
        ['Routing & state management', 34],
        ['E-commerce frontend project', 52],
        ['Milestone 3 quiz', 10, 'quiz'],
      ]],
      ['Milestone 4 — Backend & Database', [
        ['Node & Express APIs', 36],
        ['PostgreSQL & data modelling', 40],
        ['Authentication with JWT', 32],
        ['Payments & deployment', 30],
      ]],
      ['Milestone 5 — Career Sprint', [
        ['Portfolio & GitHub polish', 24],
        ['Resume workshop', 20],
        ['Mock interviews', 45],
        ['Job application strategy', 18],
        ['Final project showcase', 30],
      ]],
    ]),
  },
  {
    id: 'cse', title: 'CSE Fundamentals & Problem Solving', batch: 'Batch 05', price: 5500,
    modules: build('cse', [
      ['Module 1 — C Programming', [
        ['Setup & first program', 14, 'video', true],
        ['Variables, loops & conditions', 30, 'video', true],
        ['Functions & arrays', 32],
        ['Pointers made simple', 28],
        ['Module 1 quiz', 10, 'quiz'],
      ]],
      ['Module 2 — C++ & OOP', [
        ['C++ basics & STL', 34],
        ['Classes & objects', 30],
        ['Inheritance & polymorphism', 32],
        ['OOP project', 40],
      ]],
      ['Module 3 — Data Structures', [
        ['Linked lists', 36],
        ['Stacks & queues', 28],
        ['Trees & graphs', 44],
        ['Hashing', 26],
      ]],
      ['Module 4 — Algorithms', [
        ['Sorting & searching', 34],
        ['Recursion & backtracking', 38],
        ['Dynamic programming intro', 42],
        ['Contest practice', 50],
        ['Final quiz', 10, 'quiz'],
      ]],
    ]),
  },
  {
    id: 'ai', title: 'AI Engineering for Developers', batch: 'Batch 01', price: 9500,
    modules: build('ai', [
      ['Module 1 — LLM Foundations', [
        ['How LLMs work', 22, 'video', true],
        ['Prompt engineering', 28, 'video', true],
        ['Working with LLM APIs', 34],
        ['Structured outputs', 26],
      ]],
      ['Module 2 — RAG Applications', [
        ['Embeddings & vector search', 36],
        ['Building a RAG pipeline', 44],
        ['Evaluation & quality', 30],
        ['Module 2 quiz', 10, 'quiz'],
      ]],
      ['Module 3 — AI Agents', [
        ['Tool calling', 34],
        ['Agent loops & planning', 40],
        ['Multi-agent workflows', 38],
        ['Agent project', 52],
      ]],
      ['Module 4 — Production AI', [
        ['Cost & latency optimization', 28],
        ['Guardrails & safety', 26],
        ['Deploying AI features', 34],
        ['Capstone showcase', 30],
      ]],
    ]),
  },
];

function allLessons(course) {
  return course.modules.flatMap((m) => m.lessons);
}
module.exports = { COURSES, QUIZZES, allLessons };
