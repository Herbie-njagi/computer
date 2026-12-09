const express = require('express');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const { initializeApp, getApps, getApp } = require('firebase-admin/app');
const { getAuth } = require('firebase-admin/auth');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';
const staticDir = path.join(__dirname, 'bytebay-parts', 'bytebay-parts');
const assetsDir = path.join(__dirname, 'src', 'assets', 'images');
const uploadsDir = path.join(assetsDir, 'uploads');
const firebaseConfigPath = path.join(__dirname, 'firebase-applet-config.json');
const ADMIN_EMAIL = 'herbertnjagi24@gmail.com';
const MAX_UPLOAD_BYTES = 4 * 1024 * 1024;

function getFirebaseAdminAuth() {
  const raw = fs.readFileSync(firebaseConfigPath, 'utf8');
  const cfg = JSON.parse(raw);
  if (!cfg.projectId || cfg.projectId === 'remixed-project-id') {
    throw new Error('Firebase project not configured.');
  }
  const adminApp = getApps().length
    ? getApp()
    : initializeApp({ projectId: cfg.projectId });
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

    fs.mkdirSync(uploadsDir, { recursive: true });
    const filename = `prod-${Date.now().toString(36)}-${crypto.randomBytes(6).toString('hex')}.${ext}`;
    const targetPath = path.join(uploadsDir, filename);
    fs.writeFileSync(targetPath, buf);

    return res.json({ imageUrl: `/src/assets/images/uploads/${filename}` });
  } catch (err) {
    return res.status(401).json({ error: 'Unable to verify admin upload request.' });
  }
});

app.get('/firebase-applet-config.json', (_req, res) => {
  try {
    const raw = fs.readFileSync(firebaseConfigPath, 'utf8');
    const cfg = JSON.parse(raw);
    res.json({
      projectId: cfg.projectId,
      appId: cfg.appId,
      apiKey: cfg.apiKey,
      authDomain: cfg.authDomain,
      firestoreDatabaseId: cfg.firestoreDatabaseId,
      storageBucket: cfg.storageBucket,
      messagingSenderId: cfg.messagingSenderId
    });
  } catch (err) {
    res.status(500).json({ error: 'Firebase configuration unavailable' });
  }
});

app.get('/admin', (_req, res) => {
  res.sendFile(path.join(staticDir, 'admin.html'));
});

app.use('/src/assets/images', express.static(assetsDir));
app.use(express.static(staticDir));

app.get('*', (_req, res) => {
  res.sendFile(path.join(staticDir, 'index.html'));
});

if (require.main === module) {
  app.listen(PORT, HOST, () => {
    console.log(`Herbie Computer Spares and Repair listening on http://${HOST}:${PORT}`);
  });
}

module.exports = app;

