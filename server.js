const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

function resolveExistingFile(relPath) {
  const candidates = [
    path.join(__dirname, relPath),
    path.join(__dirname, 'bytebay-parts', 'bytebay-parts', relPath),
    path.join(__dirname, 'public', relPath),
    path.join(process.cwd(), relPath),
    path.join(process.cwd(), 'bytebay-parts', 'bytebay-parts', relPath),
    path.join(process.cwd(), 'public', relPath)
  ];
  for (const c of candidates) {
    try {
      if (fs.existsSync(c)) return c;
    } catch (_) {}
  }
  return null;
}

const assetsDir = path.join(__dirname, 'src', 'assets', 'images');

// Static directories
app.use('/src/assets/images', express.static(assetsDir));
if (fs.existsSync(path.join(__dirname, 'public'))) {
  app.use(express.static(path.join(__dirname, 'public')));
}
if (fs.existsSync(path.join(__dirname, 'bytebay-parts', 'bytebay-parts'))) {
  app.use(express.static(path.join(__dirname, 'bytebay-parts', 'bytebay-parts')));
}
app.use(express.static(__dirname));

app.get('/admin', (_req, res) => {
  const adminFile = resolveExistingFile('admin.html');
  if (adminFile) {
    return res.sendFile(adminFile);
  }
  res.status(404).send('Admin page not found');
});

app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api/')) return next();
  const indexFile = resolveExistingFile('index.html');
  if (indexFile) {
    return res.sendFile(indexFile);
  }
  res.status(404).send('Storefront not found');
});

// Global error handler so Express never crashes with 500 FUNCTION_INVOCATION_FAILED
app.use((err, _req, res, _next) => {
  console.error('Unhandled server error:', err);
  res.status(500).json({ error: err?.message || 'Internal Server Error' });
});

if (require.main === module) {
  app.listen(PORT, HOST, () => {
    console.log(`compfiti Laptops & Computers listening on http://${HOST}:${PORT}`);
  });
}

module.exports = app;


