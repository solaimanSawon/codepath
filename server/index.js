'use strict';
const path = require('path');
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());
app.get('/health', (req, res) => res.json({ ok: true, service: 'codepath' }));
app.post('/api/enroll', (req, res) => {
  const { name, email, course } = req.body || {};
  if (!name || !email || !course) return res.status(400).json({ error: 'Name, email and course are required' });
  res.status(201).json({ ok: true, message: `Seat reserved for ${name} in ${course}. Check ${email} for details.` });
});
const dist = path.join(__dirname, '..', 'dist');
app.use(express.static(dist));
app.use((req, res) => res.sendFile(path.join(dist, 'index.html')));
app.listen(PORT, () => console.log(`CodePath চলছে: http://localhost:${PORT}`));
