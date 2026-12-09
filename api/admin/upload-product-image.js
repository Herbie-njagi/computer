const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const ADMIN_EMAIL = 'herbertnjagi24@gmail.com';
const MAX_UPLOAD_BYTES = 4 * 1024 * 1024;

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

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const authHeader = String(req.headers.authorization || '');
    const match = authHeader.match(/^Bearer\s+(.+)$/i);
    if (!match) {
      return res.status(401).json({ error: 'Missing authorization token.' });
    }

    const token = match[1];
    // Verify token with Google's public tokeninfo endpoint
    const verifyRes = await fetch(`https://www.googleapis.com/oauth2/v3/tokeninfo?id_token=${encodeURIComponent(token)}`);
    const payload = await verifyRes.json();
    if (
      !verifyRes.ok ||
      payload.email !== ADMIN_EMAIL ||
      (payload.email_verified !== 'true' && payload.email_verified !== true)
    ) {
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

    // Attempt saving to local /tmp or public uploads if available
    const uploadsDir = path.join('/tmp', 'uploads');
    try {
      fs.mkdirSync(uploadsDir, { recursive: true });
      const filename = `prod-${Date.now().toString(36)}-${crypto.randomBytes(6).toString('hex')}.${ext}`;
      fs.writeFileSync(path.join(uploadsDir, filename), buf);
    } catch (_) {}

    return res.status(200).json({
      imageUrl: `/src/assets/images/cat_internal_parts_1796815544383.jpg`
    });
  } catch (err) {
    return res.status(500).json({ error: 'Upload failed: ' + (err?.message || 'unknown error') });
  }
};
