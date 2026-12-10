const fs = require('fs');
const path = require('path');
const { applicationDefault, getApps, initializeApp } = require('firebase-admin/app');
const { getAuth } = require('firebase-admin/auth');
const { getFirestore } = require('firebase-admin/firestore');

const ROOT = path.resolve(__dirname, '..');
const MAX_IMAGE_BYTES = 4 * 1024 * 1024;
const MIME_BY_EXTENSION = {
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  png: 'image/png',
  webp: 'image/webp',
  gif: 'image/gif'
};

function requiredEnv(name) {
  const value = String(process.env[name] || '').trim();
  if (!value) throw new Error(`Set ${name} before running this migration.`);
  return value;
}

function toIso(value) {
  if (!value) return new Date().toISOString();
  const date = typeof value.toDate === 'function' ? value.toDate() : new Date(value);
  if (Number.isNaN(date.getTime())) throw new Error(`Invalid timestamp in Firebase export: ${value}`);
  return date.toISOString();
}

function safeSegment(value) {
  return String(value || 'record').replace(/[^A-Za-z0-9_-]/g, '-').slice(0, 100) || 'record';
}

async function getFirebaseEmails(auth) {
  const emails = new Map();
  let pageToken;
  do {
    const page = await auth.listUsers(1000, pageToken);
    for (const user of page.users) {
      if (user.email) emails.set(user.uid, user.email.trim().toLowerCase());
    }
    pageToken = page.pageToken;
  } while (pageToken);
  return emails;
}

function createSupabaseRequest(url, serviceKey) {
  return async function request(resource, method, body, prefer) {
    const response = await fetch(`${url}/rest/v1/${resource}`, {
      method,
      headers: {
        apikey: serviceKey,
        Authorization: `Bearer ${serviceKey}`,
        'Content-Type': 'application/json',
        ...(prefer ? { Prefer: prefer } : {})
      },
      ...(body === undefined ? {} : { body: JSON.stringify(body) })
    });
    if (!response.ok) {
      const detail = await response.text();
      throw new Error(`Supabase request to ${resource} failed (${response.status}): ${detail}`);
    }
    return response.status === 204 ? null : response.json();
  };
}

async function upsertRows(request, table, conflict, rows) {
  const batchSize = 100;
  for (let offset = 0; offset < rows.length; offset += batchSize) {
    const batch = rows.slice(offset, offset + batchSize);
    await request(
      `${table}?on_conflict=${encodeURIComponent(conflict)}`,
      'POST',
      batch,
      'resolution=merge-duplicates,return=minimal'
    );
  }
}

async function main() {
  const projectId = requiredEnv('FIREBASE_PROJECT_ID');
  const databaseId = requiredEnv('FIREBASE_DATABASE_ID');
  const supabaseUrl = requiredEnv('SUPABASE_URL').replace(/\/+$/, '');
  const serviceKey = requiredEnv('SUPABASE_SERVICE_ROLE_KEY');
  const app = getApps().length
    ? getApps()[0]
    : initializeApp({ credential: applicationDefault(), projectId });
  const firestore = getFirestore(app, databaseId);
  const firebaseAuth = getAuth(app);
  const request = createSupabaseRequest(supabaseUrl, serviceKey);
  const firebaseEmails = await getFirebaseEmails(firebaseAuth);
  const publicStorageUrl = `${supabaseUrl}/storage/v1/object/public/computer-images`;
  const migratedImages = new Map();

  async function migrateImage(source, group, id) {
    const value = String(source || '').trim();
    if (!value) return '';
    if (migratedImages.has(value)) return migratedImages.get(value);

    let bytes;
    let mimeType;
    if (value.startsWith('/src/assets/images/')) {
      const assetRoot = path.resolve(ROOT, 'src/assets/images');
      const filePath = path.resolve(assetRoot, value.slice('/src/assets/images/'.length));
      if (!filePath.startsWith(`${assetRoot}${path.sep}`)) {
        throw new Error(`Unsafe local image path in Firebase data: ${value}`);
      }
      if (!fs.existsSync(filePath)) {
        throw new Error(`Firebase image ${value} is missing from ${filePath}. Restore it before migration.`);
      }
      bytes = fs.readFileSync(filePath);
      const extension = path.extname(filePath).slice(1).toLowerCase();
      mimeType = MIME_BY_EXTENSION[extension];
    } else {
      let parsed;
      try {
        parsed = new URL(value);
      } catch {
        return value;
      }
      if (!['firebasestorage.googleapis.com', 'storage.googleapis.com'].includes(parsed.hostname)) return value;
      const response = await fetch(value);
      if (!response.ok) throw new Error(`Could not download Firebase image (${response.status}): ${value}`);
      bytes = Buffer.from(await response.arrayBuffer());
      mimeType = response.headers.get('content-type')?.split(';')[0] || '';
    }

    if (!mimeType || !Object.values(MIME_BY_EXTENSION).includes(mimeType)) {
      throw new Error(`Unsupported image type while migrating ${value}.`);
    }
    if (!bytes.length || bytes.length > MAX_IMAGE_BYTES) {
      throw new Error(`Image ${value} must be present and no larger than 4 MB.`);
    }
    const extension = Object.entries(MIME_BY_EXTENSION).find(([, type]) => type === mimeType)[0];
    const sourcePath = new URL(value, 'https://local.invalid').pathname;
    const objectPath = `legacy/${group}/${safeSegment(id)}/${safeSegment(path.parse(path.basename(sourcePath)).name)}.${extension}`;
    const encodedPath = objectPath.split('/').map(encodeURIComponent).join('/');
    const response = await fetch(`${supabaseUrl}/storage/v1/object/computer-images/${encodedPath}`, {
      method: 'POST',
      headers: {
        apikey: serviceKey,
        Authorization: `Bearer ${serviceKey}`,
        'Content-Type': mimeType,
        'x-upsert': 'true'
      },
      body: bytes
    });
    if (!response.ok) {
      const detail = await response.text();
      throw new Error(`Could not migrate image ${value} to Supabase (${response.status}): ${detail}`);
    }
    const publicUrl = `${publicStorageUrl}/${encodedPath}`;
    migratedImages.set(value, publicUrl);
    return publicUrl;
  }

  async function readCollection(name) {
    const snapshot = await firestore.collection(name).get();
    return snapshot.docs.map((document) => ({ id: document.id, ...document.data() }));
  }

  const [products, siteContent, orders, listings, admins] = await Promise.all([
    readCollection('products'),
    firestore.collection('siteContent').doc('main').get().then((doc) => doc.exists ? doc.data() : null),
    readCollection('orders'),
    readCollection('sellerListings'),
    readCollection('admins')
  ]);

  const productRows = [];
  for (const product of products) {
    if (![4, 5].includes(Number(product.category))) continue;
    const id = String(product.id);
    const imageUrls = Array.isArray(product.imageUrls) ? product.imageUrls.filter(Boolean) : [];
    const imageUrl = await migrateImage(product.imageUrl, 'products', id);
    const migratedImageUrls = [];
    for (const image of imageUrls) migratedImageUrls.push(await migrateImage(image, 'products', id));
    productRows.push({
      id,
      name: String(product.name || ''),
      category: Number(product.category),
      price: Number(product.price || 0),
      spec: String(product.spec || ''),
      sku: String(product.sku || ''),
      stock: Number(product.stock || 0),
      icon_type: product.iconType === 'desktop' ? 'desktop' : 'laptop',
      image_url: imageUrl,
      image_urls: migratedImageUrls,
      note: String(product.note || ''),
      box: String(product.box || ''),
      active: Boolean(product.active),
      sort_order: Number(product.sortOrder ?? 100),
      updated_by: product.updatedBy || null,
      created_at: toIso(product.createdAt),
      updated_at: toIso(product.updatedAt)
    });
  }

  const orderRows = orders.map((order) => {
    const legacyId = String(order.customerId || '');
    const { id, customerId, status, trackingNumber, createdAt, updatedAt, ...data } = order;
    return {
      id: String(id),
      customer_id: null,
      customer_email: firebaseEmails.get(legacyId) || null,
      legacy_customer_id: legacyId || null,
      data,
      status: status || 'Received',
      tracking_number: trackingNumber || null,
      created_at: toIso(createdAt),
      updated_at: toIso(updatedAt || createdAt)
    };
  });

  const listingRows = [];
  for (const listing of listings) {
    const legacyOwnerId = String(listing.ownerId || '');
    const listingImageUrls = Array.isArray(listing.imageUrls) ? listing.imageUrls : [];
    const migratedImageUrls = [];
    for (const image of [listing.imageUrl, ...listingImageUrls].filter(Boolean).slice(0, 6)) {
      const migratedImageUrl = await migrateImage(image, 'seller-listings', listing.id);
      if (migratedImageUrl && !migratedImageUrls.includes(migratedImageUrl)) {
        migratedImageUrls.push(migratedImageUrl);
      }
    }
    listingRows.push({
      id: String(listing.id),
      owner_id: null,
      owner_email: firebaseEmails.get(legacyOwnerId) || null,
      legacy_owner_id: legacyOwnerId || null,
      title: String(listing.title || ''),
      computer_type: listing.computerType,
      image_url: migratedImageUrls[0] || '',
      image_urls: migratedImageUrls,
      specs: String(listing.specs || ''),
      price: Number(listing.price || 0),
      contact_phone: String(listing.contactPhone || ''),
      location: String(listing.location || ''),
      status: ['pending', 'approved', 'rejected'].includes(listing.status) ? listing.status : 'pending',
      created_at: toIso(listing.createdAt),
      updated_at: toIso(listing.updatedAt || listing.createdAt)
    });
  }

  const adminRows = admins
    .map((admin) => {
      const legacyUid = String(admin.id || admin.uid || '');
      const email = String(admin.email || firebaseEmails.get(legacyUid) || '').trim().toLowerCase();
      if (!email) return null;
      return {
        email,
        user_id: null,
        display_name: String(admin.displayName || ''),
        role: 'admin',
        added_at: toIso(admin.addedAt),
        added_by: String(admin.addedBy || '') || null
      };
    })
    .filter(Boolean);

  await upsertRows(request, 'products', 'id', productRows);
  if (siteContent) {
    const migratedSiteContent = { ...siteContent };
    if (siteContent.updatedAt) migratedSiteContent.updatedAt = toIso(siteContent.updatedAt);
    await upsertRows(request, 'site_content', 'id', [{
      id: 'main',
      content: migratedSiteContent,
      updated_by: siteContent.updatedBy || null,
      updated_at: toIso(siteContent.updatedAt)
    }]);
  }
  await upsertRows(request, 'orders', 'id', orderRows);
  await upsertRows(request, 'seller_listings', 'id', listingRows);
  await upsertRows(request, 'admins', 'email', adminRows);

  console.log(JSON.stringify({
    products: productRows.length,
    siteContent: Boolean(siteContent),
    orders: orderRows.length,
    sellerListings: listingRows.length,
    admins: adminRows.length,
    images: migratedImages.size
  }, null, 2));
}

main().catch((error) => {
  console.error('Firebase to Supabase migration failed:', error);
  process.exitCode = 1;
});
