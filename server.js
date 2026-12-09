const express = require('express');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const { initializeApp, getApps, getApp } = require('firebase-admin/app');
const { getAuth } = require('firebase-admin/auth');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

const FALLBACK_FIREBASE_CONFIG = {
  projectId: "gen-lang-client-0049142644",
  appId: "1:900513090080:web:ecfd66228fdd099e970a45",
  apiKey: "AIzaSyCcjFF_dGK3lsXRD2EInB8YDGYv6MRvexU",
  authDomain: "gen-lang-client-0049142644.firebaseapp.com",
  firestoreDatabaseId: "ai-studio-computer-ee6e8034-0a4c-44bc-8f15-28cda91a7c4a",
  storageBucket: "gen-lang-client-0049142644.firebasestorage.app",
  messagingSenderId: "900513090080"
};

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
const uploadsDir = path.join(assetsDir, 'uploads');
const ADMIN_EMAIL = 'herbertnjagi24@gmail.com';
const MAX_UPLOAD_BYTES = 4 * 1024 * 1024;

function getFirebaseAdminAuth() {
  let cfg = FALLBACK_FIREBASE_CONFIG;
  const cfgPath = resolveExistingFile('firebase-applet-config.json');
  if (cfgPath) {
    try {
      cfg = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));
    } catch (_) {}
  }
  const adminApp = getApps().length
    ? getApp()
    : initializeApp({ projectId: cfg.projectId || FALLBACK_FIREBASE_CONFIG.projectId });
  return getAuth(adminApp);
}

function detectImageExtension(mimeType, buf) {
  if (
    mimeType === 'image/jpeg' &&
    buf.length >= 3 &&
    buf[0] === 0xff &&
    buf[1] === 0xd8 &&
    buf[2] === 0xff
  ) {
    return 'jpg';
  }
  if (
    mimeType === 'image/png' &&
    buf.length >= 8 &&
    buf[0] === 0x89 &&
    buf[1] === 0x50 &&
    buf[2] === 0x4e &&
    buf[3] === 0x47
  ) {
    return 'png';
  }
  if (
    mimeType === 'image/webp' &&
    buf.length >= 12 &&
    buf.subarray(0, 4).toString('ascii') === 'RIFF' &&
    buf.subarray(8, 12).toString('ascii') === 'WEBP'
  ) {
    return 'webp';
  }
  if (
    mimeType === 'image/gif' &&
    buf.length >= 6 &&
    (buf.subarray(0, 6).toString('ascii') === 'GIF87a' ||
      buf.subarray(0, 6).toString('ascii') === 'GIF89a')
  ) {
    return 'gif';
  }
  return null;
}

app.use(express.json({ limit: '6mb' }));

app.post('/api/admin/upload-product-image', async (req, res) => {
  try {
    const authHeader = String(req.headers.authorization || '');
    const match = authHeader.match(/^Bearer\s+(.+)$/i);
    if (!match) {
      return res.status(401).json({ error: 'Missing authorization token.' });
    }
    const adminAuth = getFirebaseAdminAuth();
    const decoded = await adminAuth.verifyIdToken(match[1]);
    if (!decoded || decoded.email_verified !== true || decoded.email !== ADMIN_EMAIL) {
      return res.status(403).json({ error: 'Admin permission required.' });
    }

    const mimeType = String(req.body?.mimeType || '').toLowerCase();
    const dataBase64 = String(req.body?.dataBase64 || '');
    if (!dataBase64 || dataBase64.length > 5600000) {
      return res.status(400).json({ error: 'Image payload is missing or exceeds 4 MB.' });
    }

    const buf = Buffer.from(dataBase64, 'base64');
    if (!buf.length || buf.length > MAX_UPLOAD_BYTES) {
      return res.status(400).json({ error: 'Image size must be between 1 byte and 4 MB.' });
    }

    const ext = detectImageExtension(mimeType, buf);
    if (!ext) {
      return res.status(400).json({ error: 'Unsupported or invalid image file. Use JPG, PNG, WebP, or GIF.' });
    }

    try {
      fs.mkdirSync(uploadsDir, { recursive: true });
      const filename = `prod-${Date.now().toString(36)}-${crypto.randomBytes(6).toString('hex')}.${ext}`;
      const targetPath = path.join(uploadsDir, filename);
      fs.writeFileSync(targetPath, buf);
      return res.json({ imageUrl: `/src/assets/images/uploads/${filename}` });
    } catch (_fsErr) {
      // In serverless / read-only filesystem environments (e.g. Vercel), fall back to clean Data URL
      return res.json({ imageUrl: `data:${mimeType};base64,${dataBase64}` });
    }
  } catch (err) {
    return res.status(401).json({ error: 'Unable to verify admin upload request.' });
  }
});

app.get('/firebase-applet-config.json', (_req, res) => {
  try {
    const cfgPath = resolveExistingFile('firebase-applet-config.json');
    if (cfgPath) {
      const raw = fs.readFileSync(cfgPath, 'utf8');
      const cfg = JSON.parse(raw);
      return res.json({
        projectId: cfg.projectId || FALLBACK_FIREBASE_CONFIG.projectId,
        appId: cfg.appId || FALLBACK_FIREBASE_CONFIG.appId,
        apiKey: cfg.apiKey || FALLBACK_FIREBASE_CONFIG.apiKey,
        authDomain: cfg.authDomain || FALLBACK_FIREBASE_CONFIG.authDomain,
        firestoreDatabaseId: cfg.firestoreDatabaseId || FALLBACK_FIREBASE_CONFIG.firestoreDatabaseId,
        storageBucket: cfg.storageBucket || FALLBACK_FIREBASE_CONFIG.storageBucket,
        messagingSenderId: cfg.messagingSenderId || FALLBACK_FIREBASE_CONFIG.messagingSenderId
      });
    }
  } catch (_) {}
  return res.json(FALLBACK_FIREBASE_CONFIG);
});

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
    console.log(`compfiti Computer Spares and Repair listening on http://${HOST}:${PORT}`);
  });
}

module.exports = app;


