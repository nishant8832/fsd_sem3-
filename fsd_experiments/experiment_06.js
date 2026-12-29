/**
 * Experiment 6: Express.js server that serves separate HTML files using the fs module
 * Routes: /, /about, /contact
 * Separate HTML files live in: ./exp_06_express_html_fs/views/
 */

const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3003;
const viewsDir = path.join(__dirname, 'exp_06_express_html_fs', 'views');

function serveHtml(res, fileName) {
  const filePath = path.join(viewsDir, fileName);
  fs.readFile(filePath, 'utf-8', (err, html) => {
    if (err) return res.status(500).send('<h1>500 - Unable to load HTML file</h1>');
    res.status(200).set('Content-Type', 'text/html; charset=utf-8').send(html);
  });
}

app.get('/', (req, res) => serveHtml(res, 'index.html'));
app.get('/about', (req, res) => serveHtml(res, 'about.html'));
app.get('/contact', (req, res) => serveHtml(res, 'contact.html'));

app.use((req, res) => res.status(404).send('<h1>404 - Page Not Found</h1>'));

app.listen(PORT, () => {
  console.log(`Express HTML Server running at http://localhost:${PORT}`);
});
