const express = require('express');
const fs = require('fs');
const path = require('path');
const { buildRobotsTxt, buildSitemapXml, normalizeBaseUrl } = require('./scripts/generate-seo');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

function getRequestOrigin(req) {
  if (process.env.SITE_URL || process.env.APP_URL) {
    return normalizeBaseUrl(process.env.SITE_URL || process.env.APP_URL);
  }
  const forwardedProto = String(req.headers['x-forwarded-proto'] || '').split(',')[0].trim();
  const proto = forwardedProto || req.protocol || 'http';
  const host = String(req.headers['x-forwarded-host'] || req.headers.host || `localhost:${PORT}`).split(',')[0].trim();
  return normalizeBaseUrl(`${proto}://${host}`);
}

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

// SEO & crawler endpoints (dynamic origin-aware)
app.get('/robots.txt', (req, res) => {
  res.type('text/plain; charset=utf-8').send(buildRobotsTxt(getRequestOrigin(req)));
});

app.get('/sitemap.xml', (req, res) => {
  res.type('application/xml; charset=utf-8').send(buildSitemapXml(getRequestOrigin(req)));
});

app.use(['/admin', '/admin.html'], (_req, res, next) => {
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  next();
});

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

app.get('/spare-parts', (_req, res) => {
  const partsFile = resolveExistingFile('spare-parts.html');
  if (partsFile) {
    return res.sendFile(partsFile);
  }
  res.status(404).send('Spare parts page not found');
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
    console.log(`compfiti Kenya listening on http://${HOST}:${PORT}`);
  });
}

module.exports = app;


