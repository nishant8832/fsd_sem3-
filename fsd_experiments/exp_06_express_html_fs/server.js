// Experiment 6: Express.js server serving separate HTML files using the fs module
const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3003;

function serveHtml(res, fileName, statusCode = 200) {
  const filePath = path.join(__dirname, 'views', fileName);
  fs.readFile(filePath, 'utf-8', (err, html) => {
    if (err) {
      return res.status(500).send('<h1>500 - Unable to load HTML page</h1>');
    }
    res.status(statusCode).set('Content-Type', 'text/html; charset=utf-8').send(html);
  });
}

app.get('/', (req, res) => serveHtml(res, 'index.html'));
app.get('/about', (req, res) => serveHtml(res, 'about.html'));
app.get('/contact', (req, res) => serveHtml(res, 'contact.html'));

app.use((req, res) => {
  res.status(404).send('<h1>404 - Page Not Found</h1><p><a href="/">Go Home</a></p>');
});

app.listen(PORT, () => {
  console.log(`Express HTML Server running at http://localhost:${PORT}`);
});
