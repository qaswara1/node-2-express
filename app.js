const express = require('express');
const app = express();
const PORT = 3000;

// Middleware רישום - מוחל על כל המסלולים
const logger = (req, res, next) => {
  console.log(`${req.method} ${req.originalUrl} - ${new Date().toLocaleString()}`);
  next();
};

// Middleware הרשאה - מוחל רק על /admin
const checkAuth = (req, res, next) => {
  if (req.query.user === 'admin') {
    next();
  } else {
    res.status(403).send('Access Denied');
  }
};

app.use(logger);

app.get('/', (req, res) => {
  res.send('ברוכים הבאים לדף הבית!');
});

app.get('/admin', checkAuth, (req, res) => {
  res.send('ברוכים הבאים לעמוד הניהול!');
});

app.get('/public', (req, res) => {
  res.send('זהו דף ציבורי.');
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
