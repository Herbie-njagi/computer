import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

export const BOOTSTRAPPED_ADMIN_EMAIL = 'herbertnjagi4@gmail.com';

export const OperationType = {
  CREATE: 'create',
  UPDATE: 'update',
  DELETE: 'delete',
  LIST: 'list',
  GET: 'get',
  WRITE: 'write'
};

export const CATS = {
  0: 'Internal parts',
  1: 'Laptop parts',
  2: 'Accessories',
  3: 'Networking & peripherals',
  4: 'Laptops',
  5: 'Desktop computers'
};
export const COMPUTER_CATEGORY_IDS = [4, 5];
export const SPARE_PARTS_CATEGORY_IDS = [0, 1, 2, 3];
export const PRODUCT_CATEGORY_IDS = [0, 1, 2, 3, 4, 5];

export const ICON_TYPES = [
  'laptop', 'desktop',
  'dimm', 'sodimm', 'ssd25', 'nvme', 'hdd', 'psu', 'cooler', 'mobo', 'paste',
  'battery', 'charger', 'screen', 'lkey',
  'hub', 'coolpad', 'mouse', 'keyboard', 'hdmi', 'flash', 'headset', 'webcam',
  'router', 'cat6', 'toner'
];

export const ICON_LABELS = {
  laptop: 'Laptop',
  desktop: 'Desktop computer',
  dimm: 'Desktop RAM (DIMM)',
  sodimm: 'Laptop RAM (SODIMM)',
  ssd25: '2.5" SATA SSD',
  nvme: 'M.2 NVMe SSD',
  hdd: '3.5" Hard Drive',
  psu: 'Power Supply (PSU)',
  cooler: 'CPU Tower Cooler',
  mobo: 'Motherboard',
  paste: 'Thermal Paste',
  battery: 'Laptop Battery',
  charger: 'Laptop Charger',
  screen: 'Laptop Screen',
  lkey: 'Laptop Keyboard',
  hub: 'USB-C Hub / Dock',
  coolpad: 'Laptop Cooling Pad',
  mouse: 'Wireless Mouse',
  keyboard: 'USB Keyboard',
  hdmi: 'HDMI Cable',
  flash: 'USB Flash Drive',
  headset: 'USB Headset',
  webcam: 'Webcam',
  router: 'Wi-Fi Router',
  cat6: 'Cat6 Ethernet Cable',
  toner: 'Printer Toner'
};

// Bounds and patterns shared with the Supabase table constraints
export const BLUEPRINT_LIMITS = {
  product: {
    name: { min: 2, max: 140 },
    spec: { min: 0, max: 220 },
    sku: { min: 2, max: 32, pattern: /^[A-Za-z0-9\-_]+$/ },
    note: { min: 0, max: 400 },
    box: { min: 0, max: 300 },
    price: { min: 0, max: 10000000 },
    stock: { min: 0, max: 100000 },
    sortOrder: { min: 0, max: 100000 },
    imageUrl: { min: 0, max: 500, pattern: /^(|https?:\/\/[^\s]+|\/src\/assets\/images\/[A-Za-z0-9_./\-]+)$/ },
    imageUrls: { max: 5 }
  },
  sellerListing: {
    title: { min: 2, max: 120 },
    specs: { min: 5, max: 1000 },
    price: { min: 1, max: 10000000 },
    contactPhone: { min: 9, max: 24, pattern: /^[0-9+\-\s()]+$/ },
    location: { min: 2, max: 160 },
    imageUrls: { min: 2, max: 6 }
  },
  siteContent: {
    brandTagline: 100,
    heroEyebrow: 120,
    heroTitle: 160,
    heroSubtitle: 600,
    heroPrimaryCta: 60,
    heroSecondaryCta: 60,
    trustLabel: 60,
    trustDesc: 120,
    heading: 80,
    sub: 240,
    workshopEyebrow: 80,
    workshopHeading: 160,
    workshopPara: 600,
    benchTitle: 80,
    benchDesc: 240,
    guideTitle: 80,
    guideDesc: 360,
    shopAddress: 260,
    shopHours: 160,
    phone: { min: 6, max: 24, pattern: /^[0-9+\-\s()]+$/ },
    email: { min: 5, max: 120, pattern: /^[^@\s]+@[^@\s]+\.[^@\s]+$/ },
    deliverySummary: 360,
    zoneName: 100,
    zoneEta: 80
  }
};

export const SVGS = {
  laptop: '<svg viewBox="0 0 80 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="18" y="5" width="44" height="29" rx="2"/><path d="M10 39h60l-5-5H15z"/></svg>',
  desktop: '<svg viewBox="0 0 80 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="4" width="47" height="32" rx="2"/><path d="M31.5 36v6M22 43h19"/><rect x="60" y="13" width="12" height="29" rx="2"/><circle cx="66" cy="36" r="1"/></svg>',
  dimm: '<svg viewBox="0 0 80 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="12" width="68" height="20" rx="2"/><rect x="12" y="16" width="8" height="10" rx="1"/><rect x="24" y="16" width="8" height="10" rx="1"/><rect x="36" y="16" width="8" height="10" rx="1"/><rect x="48" y="16" width="8" height="10" rx="1"/><rect x="60" y="16" width="8" height="10" rx="1"/><path d="M10 32v4M16 32v4M22 32v4M28 32v4M34 32v4M46 32v4M52 32v4M58 32v4M64 32v4M70 32v4"/><path d="M38 32a2 2 0 0 1 4 0"/></svg>',
  sodimm: '<svg viewBox="0 0 80 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="14" y="11" width="52" height="22" rx="2"/><rect x="20" y="15" width="10" height="11" rx="1"/><rect x="35" y="15" width="10" height="11" rx="1"/><rect x="50" y="15" width="10" height="11" rx="1"/><path d="M18 33v4M24 33v4M30 33v4M42 33v4M48 33v4M54 33v4M60 33v4"/><path d="M34 33a2.5 2.5 0 0 1 5 0"/></svg>',
  ssd25: '<svg viewBox="0 0 80 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="18" y="6" width="44" height="36" rx="3"/><rect x="25" y="12" width="30" height="14" rx="1.5"/><path d="M26 34h18M50 34h4"/><circle cx="22" cy="10" r="1"/><circle cx="58" cy="10" r="1"/><circle cx="22" cy="38" r="1"/><circle cx="58" cy="38" r="1"/></svg>',
  nvme: '<svg viewBox="0 0 80 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 16h54a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H10l0-5h4v-6h-4v-5z"/><rect x="20" y="19" width="12" height="10" rx="1"/><rect x="36" y="19" width="12" height="10" rx="1"/><rect x="52" y="20" width="8" height="8" rx="1"/><circle cx="64" cy="24" r="1.5"/></svg>',
  hdd: '<svg viewBox="0 0 80 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="18" y="5" width="44" height="38" rx="3"/><circle cx="40" cy="21" r="11"/><circle cx="40" cy="21" r="3.5"/><path d="M26 37l10-9"/><circle cx="25" cy="37" r="2"/></svg>',
  psu: '<svg viewBox="0 0 80 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="14" y="8" width="52" height="32" rx="3"/><circle cx="33" cy="24" r="11"/><circle cx="33" cy="24" r="3"/><path d="M33 13v8M33 27v8M22 24h8M36 24h8"/><rect x="50" y="14" width="10" height="8" rx="1"/><path d="M51 28h8M51 33h8"/></svg>',
  cooler: '<svg viewBox="0 0 80 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="24" y="7" width="32" height="24" rx="2"/><path d="M24 12h32M24 17h32M24 22h32M24 27h32"/><path d="M31 31v8a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3v-8"/><path d="M36 31v11M44 31v11"/></svg>',
  mobo: '<svg viewBox="0 0 80 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="16" y="5" width="48" height="38" rx="2"/><rect x="24" y="11" width="14" height="14" rx="1.5"/><path d="M45 10v16M50 10v16M55 10v16"/><path d="M22 33h24M22 38h18"/><rect x="50" y="31" width="8" height="8" rx="1"/></svg>',
  paste: '<svg viewBox="0 0 80 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 24h14M28 19v10M28 21h28v6H28"/><path d="M56 22l10 1.5v1L56 26z"/><path d="M34 21v6M40 21v6M46 21v6"/></svg>',
  battery: '<svg viewBox="0 0 80 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="10" y="14" width="60" height="20" rx="3"/><path d="M18 14v-3h8v3M54 14v-3h8v3M18 24h12M48 24h14"/></svg>',
  charger: '<svg viewBox="0 0 80 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="22" y="13" width="32" height="22" rx="3"/><path d="M10 24h12M54 24h10a4 4 0 0 1 4 4v6h-4"/><circle cx="38" cy="24" r="2"/></svg>',
  screen: '<svg viewBox="0 0 80 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="12" y="7" width="56" height="32" rx="2"/><rect x="16" y="11" width="48" height="24" rx="1"/><path d="M22 31l14-14M32 31l10-10"/><path d="M34 39h12v3H34z"/></svg>',
  lkey: '<svg viewBox="0 0 80 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="11" width="64" height="26" rx="2"/><path d="M14 17h4M22 17h4M30 17h4M38 17h4M46 17h4M54 17h4M62 17h4"/><path d="M14 23h6M24 23h4M32 23h4M40 23h4M48 23h4M56 23h10"/><path d="M14 29h6M24 29h24M52 29h14"/></svg>',
  hub: '<svg viewBox="0 0 80 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="18" y="16" width="48" height="16" rx="3"/><path d="M8 24h10"/><rect x="24" y="21" width="8" height="6" rx="1"/><rect x="36" y="21" width="8" height="6" rx="1"/><rect x="48" y="21" width="6" height="6" rx="1"/><circle cx="59" cy="24" r="1.5"/></svg>',
  coolpad: '<svg viewBox="0 0 80 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 14h52l4 20H10z"/><circle cx="30" cy="24" r="6"/><circle cx="50" cy="24" r="6"/><path d="M10 34v4M70 34v4"/></svg>',
  mouse: '<svg viewBox="0 0 80 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="28" y="6" width="24" height="36" rx="12"/><path d="M40 6v14M28 20h24"/><rect x="38" y="10" width="4" height="6" rx="2"/></svg>',
  keyboard: '<svg viewBox="0 0 80 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="12" width="68" height="24" rx="2.5"/><path d="M12 18h4M20 18h4M28 18h4M36 18h4M44 18h4M52 18h10M66 18h2"/><path d="M12 24h5M21 24h4M29 24h4M37 24h4M45 24h4M53 24h15"/><path d="M12 30h6M22 30h26M52 30h16"/></svg>',
  hdmi: '<svg viewBox="0 0 80 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="12" y="17" width="14" height="14" rx="1.5"/><path d="M26 24c10 0 8-10 18-10s8 20 18 20"/><rect x="54" y="27" width="14" height="14" rx="1.5"/><path d="M16 21v6M20 21v6M58 31v6M62 31v6"/></svg>',
  flash: '<svg viewBox="0 0 80 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="20" y="16" width="34" height="16" rx="3"/><rect x="54" y="19" width="12" height="10" rx="1"/><circle cx="27" cy="24" r="3"/><path d="M58 22v1M58 25v1"/></svg>',
  headset: '<svg viewBox="0 0 80 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 26v-4a20 20 0 0 1 40 0v4"/><rect x="15" y="24" width="8" height="14" rx="4"/><rect x="57" y="24" width="8" height="14" rx="4"/><path d="M23 36c2 5 10 6 17 6"/></svg>',
  webcam: '<svg viewBox="0 0 80 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="18" y="10" width="44" height="22" rx="11"/><circle cx="40" cy="21" r="7"/><circle cx="40" cy="21" r="2.5"/><path d="M30 32l-4 9h28l-4-9"/></svg>',
  router: '<svg viewBox="0 0 80 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="14" y="25" width="52" height="14" rx="2.5"/><path d="M24 25L18 8M40 25V7M56 25l6-17"/><path d="M22 32h2M28 32h2M34 32h2M46 32h12"/></svg>',
  cat6: '<svg viewBox="0 0 80 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="40" cy="24" r="13"/><circle cx="40" cy="24" r="9"/><path d="M27 24H14M53 24h13"/><rect x="8" y="20" width="6" height="8" rx="1"/><rect x="66" y="20" width="6" height="8" rx="1"/></svg>',
  toner: '<svg viewBox="0 0 80 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="12" y="14" width="56" height="20" rx="3"/><path d="M22 14v20M58 14v20M28 20h24M28 28h24"/></svg>'
};

export const DEFAULT_SITE_CONTENT = {
  brandTagline: 'All Computers in one Marketplace',
  heroImageUrl: '',
  brandLogoUrl: '',
  heroEyebrow: '',
  heroTitle: 'Find the right laptop or desktop for your work.',
  heroSubtitle: 'Shop dependable laptops and desktop computers from our Nairobi CBD store, with delivery available across Kenya.',
  heroPrimaryCta: 'Shop computers',
  heroSecondaryCta: 'Contact our team',
  trust1Label: 'Nairobi & Environs',
  trust1Desc: 'Same-day rider or next-morning delivery',
  trust2Label: 'Upcountry Delivery',
  trust2Desc: 'Courier dispatch across Kenya in 1–4 days',
  trust3Label: 'Product warranty',
  trust3Desc: 'Warranty details are listed with each computer',
  trust4Label: 'Free Delivery',
  trust4Desc: 'On orders over KES 15,000',
  deptHeading: 'Shop computers',
  deptSub: 'Browse our laptops and desktop computers, all in one place.',
  catalogHeading: 'Laptops & desktop computers',
  catalogSub: 'Compare available computers, specifications, and prices in Kenyan Shillings.',
  workshopEyebrow: 'Choose with confidence',
  workshopHeading: 'A computer for work, study, and everything in between.',
  workshopPara1: 'Explore laptops for flexible everyday use and desktop computers for a dedicated workspace.',
  workshopPara2: 'Each listing includes the key specifications, current price, and availability to help you choose the right computer.',
  bench1Title: 'Clear specifications',
  bench1Desc: 'Review processor, memory, storage, and display details on each listing.',
  bench2Title: 'Delivery across Kenya',
  bench2Desc: 'Contact our team to confirm delivery options and fees.',
  guide1Title: 'Laptops',
  guide1Desc: 'Portable computers for work, school, and everyday use.',
  guide2Title: 'Desktop computers',
  guide2Desc: 'Full-size computers for office, home, and dedicated workspaces.',
  guide3Title: 'Product support',
  guide3Desc: 'Contact our team with questions about a computer before you order.',
  shopAddress: 'Ground Floor, Reliance Centre, Moi Avenue, Nairobi CBD.',
  shopHours: 'Monday to Saturday, 8:30am – 6:00pm EAT. Closed Sundays and public holidays.',
  phone: '0705319250',
  email: 'herbiecomp@gmail.com',
  deliverySummary: "Get a product and reach out directly to the seller via contact/Whatsapp. The contacts are on each product's listing",
  freeDeliveryOver: 15000,
  zone1Name: 'Nairobi and environs',
  zone1Fee: 250,
  zone1Eta: 'Same-day / next day',
  zone2Name: 'Mombasa, Kisumu, Nakuru, Eldoret',
  zone2Fee: 450,
  zone2Eta: '1 to 2 days',
  zone3Name: 'Other towns and counties',
  zone3Fee: 700,
  zone3Eta: '2 to 4 days'
};

const STOREFRONT_COPY_FIELDS = [
  'brandTagline', 'heroEyebrow', 'heroTitle', 'heroSubtitle', 'heroPrimaryCta', 'heroSecondaryCta',
  'trust1Label', 'trust1Desc', 'trust2Label', 'trust2Desc',
  'trust3Label', 'trust3Desc', 'trust4Label', 'trust4Desc',
  'deptHeading', 'deptSub', 'catalogHeading', 'catalogSub',
  'workshopEyebrow', 'workshopHeading', 'workshopPara1', 'workshopPara2',
  'bench1Title', 'bench1Desc', 'bench2Title', 'bench2Desc',
  'guide1Title', 'guide1Desc', 'guide2Title', 'guide2Desc', 'guide3Title', 'guide3Desc',
  'shopAddress', 'shopHours', 'deliverySummary',
  'zone1Name', 'zone1Eta', 'zone2Name', 'zone2Eta', 'zone3Name', 'zone3Eta'
];
const LEGACY_STORE_COPY = /\b(?:spare\s+parts?|parts?|repairs?|workshop|components?|accessories|upgrades?|compatibility|checkout|ram|ssd|chargers?|batter(?:y|ies)|screens?)\b/i;

const LEGACY_DELIVERY_SUMMARY = /Nairobi\s*&\s*environs:\s*KES\s*250/i;
const LEGACY_BRAND_TAGLINE = /^computers for the way you work\.?$/i;

function normalizeSiteContent(raw) {
  const content = { ...DEFAULT_SITE_CONTENT, ...raw };
  STOREFRONT_COPY_FIELDS.forEach((key) => {
    if (LEGACY_STORE_COPY.test(String(content[key] || ''))) {
      content[key] = DEFAULT_SITE_CONTENT[key];
    }
  });
  if (LEGACY_BRAND_TAGLINE.test(String(content.brandTagline || '').trim())) {
    content.brandTagline = DEFAULT_SITE_CONTENT.brandTagline;
  }
  if (LEGACY_DELIVERY_SUMMARY.test(String(content.deliverySummary || ''))) {
    content.deliverySummary = DEFAULT_SITE_CONTENT.deliverySummary;
  }
  return content;
}

let cachedClient = null;

export async function getSupabaseClient() {
  if (cachedClient) return cachedClient;
  const response = await fetch('/supabase-config.json', { cache: 'no-store' });
  if (!response.ok) throw new Error('Failed to load Supabase configuration.');
  const config = await response.json();
  const url = String(config.url || '').trim();
  const anonKey = String(config.anonKey || '').trim();
  if (!url || !anonKey) throw new Error('Supabase URL and public anon key are required.');
  cachedClient = createClient(url, anonKey, {
    auth: {
      autoRefreshToken: true,
      detectSessionInUrl: true,
      persistSession: true
    }
  });
  return cachedClient;
}

function handleSupabaseError(error, operation, path) {
  const message = error instanceof Error ? error.message : String(error?.message || error);
  console.error('Supabase operation failed:', { operation, path, error: message });
  throw new Error(`Supabase ${operation} failed for ${path}: ${message}`);
}

async function queryData(result, operation, path) {
  const { data, error } = await result;
  if (error) handleSupabaseError(error, operation, path);
  return data;
}

function normalizeUser(user) {
  if (!user) return null;
  return {
    ...user,
    uid: user.id,
    emailVerified: Boolean(user.email_confirmed_at || user.confirmed_at),
    displayName: user.user_metadata?.full_name || user.user_metadata?.name || user.email || ''
  };
}

async function getCurrentUser(client) {
  const { data, error } = await client.auth.getUser();
  if (error) handleSupabaseError(error, OperationType.GET, 'auth/user');
  return normalizeUser(data.user);
}

async function requireVerifiedUser(client, message) {
  const user = await getCurrentUser(client);
  if (!user || !user.emailVerified) throw new Error(message);
  return user;
}

function mapProduct(row) {
  return {
    id: row.id,
    name: row.name,
    category: row.category,
    price: Number(row.price),
    spec: row.spec || '',
    sku: row.sku,
    stock: row.stock,
    iconType: row.icon_type,
    imageUrl: row.image_url || '',
    imageUrls: row.image_urls || [],
    note: row.note || '',
    box: row.box || '',
    active: row.active,
    sortOrder: row.sort_order,
    updatedBy: row.updated_by,
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}

function mapSellerListing(row) {
  return {
    id: row.id,
    ownerId: row.owner_id || row.legacy_owner_id || '',
    title: row.title,
    computerType: row.computer_type,
    imageUrl: row.image_url,
    imageUrls: Array.isArray(row.image_urls) && row.image_urls.length
      ? row.image_urls
      : (row.image_url ? [row.image_url] : []),
    specs: row.specs,
    price: Number(row.price),
    contactPhone: row.contact_phone,
    location: row.location,
    status: row.status,
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}

function mapOrder(row) {
  return {
    ...(row.data || {}),
    id: row.id,
    customerId: row.customer_id || row.legacy_customer_id || '',
    status: row.status,
    trackingNumber: row.tracking_number || '',
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}

export async function signInWithGoogle(redirectTo) {
  const client = await getSupabaseClient();
  const target = redirectTo || `${window.location.origin}${window.location.pathname}`;
  const inIframe = (() => {
    try {
      return window.self !== window.top;
    } catch (_) {
      return true;
    }
  })();

  try {
    const cfgRes = await fetch('/supabase-config.json', { cache: 'no-store' });
    if (cfgRes.ok) {
      const cfg = await cfgRes.json();
      const url = String(cfg.url || '').trim().replace(/\/+$/, '');
      const anonKey = String(cfg.anonKey || '').trim();
      if (url && anonKey) {
        const settingsRes = await fetch(`${url}/auth/v1/settings`, {
          headers: { apikey: anonKey }
        });
        if (settingsRes.ok) {
          const settings = await settingsRes.json();
          if (settings?.external && settings.external.google === false) {
            throw new Error('Google sign-in is not enabled yet in Supabase. Turn on Google under Authentication → Sign In / Providers → Google and add your Google OAuth Client ID and Secret.');
          }
        }
      }
    }
  } catch (err) {
    if (err instanceof Error && /not enabled yet in Supabase/i.test(err.message)) {
      throw err;
    }
  }

  const { data, error } = await client.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: target,
      queryParams: { prompt: 'select_account' },
      skipBrowserRedirect: inIframe
    }
  });
  if (error) throw error;
  if (inIframe && data?.url) {
    return { url: data.url, openInNewTab: true };
  }
  return { url: data?.url || '', openInNewTab: false };
}

export async function signInWithEmail(email, password) {
  const client = await getSupabaseClient();
  const { data, error } = await client.auth.signInWithPassword({
    email: String(email || '').trim(),
    password
  });
  if (error) throw error;
  return normalizeUser(data.user);
}

export async function createAccountWithEmail(email, password) {
  const client = await getSupabaseClient();
  const { data, error } = await client.auth.signUp({
    email: String(email || '').trim(),
    password,
    options: { emailRedirectTo: window.location.origin }
  });
  if (error) throw error;
  return normalizeUser(data.user);
}

export async function resendVerificationEmail(email) {
  const client = await getSupabaseClient();
  const cleanEmail = String(email || '').trim();
  if (!cleanEmail) throw new Error('Enter your email address first.');
  const { error } = await client.auth.resend({
    type: 'signup',
    email: cleanEmail,
    options: { emailRedirectTo: window.location.origin }
  });
  if (error) throw error;
}

export async function sendPasswordResetEmail(email, redirectTo) {
  const client = await getSupabaseClient();
  const cleanEmail = String(email || '').trim();
  if (!cleanEmail) throw new Error('Enter your email address first.');
  const target = redirectTo || `${window.location.origin}${window.location.pathname}`;
  const { error } = await client.auth.resetPasswordForEmail(cleanEmail, {
    redirectTo: target
  });
  if (error) throw error;
}

export async function updateUserPassword(newPassword) {
  const client = await getSupabaseClient();
  const password = String(newPassword || '');
  if (password.length < 6) {
    throw new Error('Password must be at least 6 characters.');
  }
  const { data, error } = await client.auth.updateUser({ password });
  if (error) throw error;
  return normalizeUser(data.user);
}

export function isPasswordRecoveryUrl() {
  const hash = String(window.location.hash || '');
  const search = String(window.location.search || '');
  return /(?:^|[#?&])type=recovery(?:&|$)/i.test(hash) || /(?:^|[?&])type=recovery(?:&|$)/i.test(search);
}

export async function refreshVerifiedUser() {
  const client = await getSupabaseClient();
  const user = await getCurrentUser(client);
  if (!user) throw new Error('Please sign in first.');
  return user;
}

export async function logOut() {
  const client = await getSupabaseClient();
  const { error } = await client.auth.signOut();
  if (error) handleSupabaseError(error, OperationType.WRITE, 'auth/sign-out');
}

export function subscribeAuth(callback) {
  return getSupabaseClient().then((client) => {
    const { data, error } = client.auth.onAuthStateChange((event, session) => {
      queueMicrotask(() => callback(normalizeUser(session?.user || null), event));
    });
    if (error) throw error;
    return () => data.subscription.unsubscribe();
  });
}

export async function checkIsAdmin(user) {
  const normalizedUser = normalizeUser(user);
  if (!normalizedUser || !normalizedUser.emailVerified) return false;
  if (normalizedUser.email?.toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL) return true;
  const client = await getSupabaseClient();
  const admin = await queryData(
    client.from('admins').select('email').eq('email', normalizedUser.email.toLowerCase()).maybeSingle(),
    OperationType.GET,
    'admins'
  );
  return Boolean(admin);
}

export function checkIsSuperadmin(user) {
  const normalizedUser = normalizeUser(user);
  return Boolean(
    normalizedUser?.emailVerified &&
    normalizedUser.email?.toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL
  );
}

export async function loadPublicStorefrontData() {
  const client = await getSupabaseClient();
  const siteRow = await queryData(
    client.from('site_content').select('content').eq('id', 'main').maybeSingle(),
    OperationType.GET,
    'site_content/main'
  );
  const rows = await queryData(
    client.from('products')
      .select('*')
      .eq('active', true)
      .in('category', PRODUCT_CATEGORY_IDS)
      .order('sort_order', { ascending: true })
      .order('name', { ascending: true })
      .limit(100),
    OperationType.LIST,
    'products'
  );
  let sellerListings = [];
  let sellerListingError = '';
  try {
    const listingRows = await queryData(
      client.from('seller_listings')
        .select('*')
        .eq('status', 'approved')
        .order('created_at', { ascending: false })
        .limit(100),
      OperationType.LIST,
      'seller_listings'
    );
    sellerListings = listingRows.map(mapSellerListing);
  } catch (error) {
    sellerListingError = error instanceof Error ? error.message : String(error);
    console.error('Unable to load public seller listings:', sellerListingError);
  }
  const products = rows.map(mapProduct);
  return {
    isBootstrapped: Boolean(siteRow) || products.length > 0,
    siteContent: normalizeSiteContent(siteRow?.content || {}),
    products,
    sellerListings,
    sellerListingError
  };
}

export function sanitizeSellerListingPayload(raw, ownerId) {
  const limits = BLUEPRINT_LIMITS.sellerListing;
  const title = String(raw.title || '').trim().slice(0, limits.title.max);
  const computerType = String(raw.computerType || '');
  const imageUrls = Array.isArray(raw.imageUrls)
    ? Array.from(new Set(raw.imageUrls.map((url) => String(url || '').trim()).filter(Boolean)))
    : [];
  const specs = String(raw.specs || '').trim().slice(0, limits.specs.max);
  const price = Number(raw.price);
  const contactPhone = String(raw.contactPhone || '').trim().slice(0, limits.contactPhone.max);
  const location = String(raw.location || '').trim().slice(0, limits.location.max);

  if (title.length < limits.title.min) throw new Error('Enter a listing title of at least 2 characters.');
  if (!['laptop', 'desktop'].includes(computerType)) throw new Error('Choose a laptop or desktop computer.');
  if (imageUrls.length < limits.imageUrls.min) {
    throw new Error(`Upload at least ${limits.imageUrls.min} photos of the computer.`);
  }
  if (imageUrls.length > limits.imageUrls.max) {
    throw new Error(`Upload no more than ${limits.imageUrls.max} photos of the computer.`);
  }
  if (imageUrls.some((url) => !isSafeProductImageUrl(url))) {
    throw new Error('Every listing photo must be a valid https:// image link or uploaded shop image.');
  }
  if (specs.length < limits.specs.min) throw new Error('Add at least 5 characters of specifications.');
  if (!Number.isFinite(price) || price < limits.price.min || price > limits.price.max) {
    throw new Error('Enter a price between KES 1 and KES 10,000,000.');
  }
  if (contactPhone.length < limits.contactPhone.min || !limits.contactPhone.pattern.test(contactPhone)) {
    throw new Error('Enter a valid contact phone number.');
  }
  if (location.length < limits.location.min) throw new Error("Enter the computer's location.");

  return {
    ownerId,
    title,
    computerType,
    imageUrl: imageUrls[0],
    imageUrls,
    specs,
    price,
    contactPhone,
    location,
    status: 'pending'
  };
}

export async function createSellerListing(raw) {
  const client = await getSupabaseClient();
  const user = await requireVerifiedUser(client, 'Sign in with a verified account to submit a listing.');
  const payload = sanitizeSellerListingPayload(raw, user.uid);
  const row = await queryData(
    client.from('seller_listings')
      .insert({
        owner_id: user.uid,
        owner_email: user.email.toLowerCase(),
        title: payload.title,
        computer_type: payload.computerType,
        image_url: payload.imageUrl,
        image_urls: payload.imageUrls,
        specs: payload.specs,
        price: payload.price,
        contact_phone: payload.contactPhone,
        location: payload.location,
        status: payload.status
      })
      .select('id')
      .single(),
    OperationType.CREATE,
    'seller_listings'
  );
  return row.id;
}

export async function loadMySellerListings() {
  const client = await getSupabaseClient();
  const user = await requireVerifiedUser(client, 'Sign in with a verified account to view your listings.');
  const rows = await queryData(
    client.from('seller_listings')
      .select('*')
      .or(`owner_id.eq.${user.uid},owner_email.eq.${user.email.toLowerCase()}`)
      .order('created_at', { ascending: false })
      .limit(50),
    OperationType.LIST,
    'seller_listings'
  );
  return rows.map(mapSellerListing);
}

export async function loadAdminPendingSellerListings() {
  const client = await getSupabaseClient();
  const user = await getCurrentUser(client);
  if (!(await checkIsAdmin(user))) {
    throw new Error('Admin permission required to review seller listings.');
  }
  const rows = await queryData(
    client.from('seller_listings').select('*').eq('status', 'pending').order('created_at', { ascending: true }).limit(100),
    OperationType.LIST,
    'seller_listings'
  );
  return rows.map(mapSellerListing);
}

export async function reviewSellerListing(listingId, status) {
  const client = await getSupabaseClient();
  const user = await getCurrentUser(client);
  if (!(await checkIsAdmin(user))) {
    throw new Error('Admin permission required to review seller listings.');
  }
  if (!['approved', 'rejected'].includes(status)) {
    throw new Error('Choose approve or reject for this listing.');
  }
  const row = await queryData(
    client.from('seller_listings')
      .update({ status, updated_at: new Date().toISOString() })
      .eq('id', listingId)
      .select('id')
      .maybeSingle(),
    OperationType.UPDATE,
    `seller_listings/${listingId}`
  );
  if (!row) throw new Error('Seller listing was not found or could not be updated.');
}

export async function loadAdminOrders() {
  const client = await getSupabaseClient();
  const user = await getCurrentUser(client);
  if (!(await checkIsAdmin(user))) throw new Error('Admin permission required to view customer orders.');
  const rows = await queryData(
    client.from('orders').select('*').order('created_at', { ascending: false }).limit(100),
    OperationType.LIST,
    'orders'
  );
  return rows.map(mapOrder);
}

export async function updateCustomerOrder(orderId, status, trackingNumber) {
  const client = await getSupabaseClient();
  const user = await getCurrentUser(client);
  if (!(await checkIsAdmin(user))) {
    throw new Error('Admin permission required to update order tracking.');
  }
  const allowedStatuses = ['Received', 'Confirmed', 'Preparing', 'Dispatched', 'Delivered', 'Cancelled'];
  if (!allowedStatuses.includes(status)) {
    throw new Error('Choose a valid order status.');
  }
  const tracking = String(trackingNumber || '').trim();
  if (tracking.length > 80) throw new Error('Tracking number must be 80 characters or fewer.');
  const row = await queryData(
    client.from('orders')
      .update({
        status,
        tracking_number: tracking || null,
        updated_at: new Date().toISOString()
      })
      .eq('id', orderId)
      .select('id')
      .maybeSingle(),
    OperationType.UPDATE,
    `orders/${orderId}`
  );
  if (!row) throw new Error('Order was not found or could not be updated.');
}

export async function loadAdminPortalData() {
  const client = await getSupabaseClient();
  const user = await getCurrentUser(client);
  if (!(await checkIsAdmin(user))) throw new Error('Admin permission required to manage the store.');
  const siteRow = await queryData(
    client.from('site_content').select('content').eq('id', 'main').maybeSingle(),
    OperationType.GET,
    'site_content/main'
  );
  const rows = await queryData(
    client.from('products').select('*').order('sort_order', { ascending: true }).order('name').limit(150),
    OperationType.LIST,
    'products'
  );
  const products = rows.map(mapProduct);
  return {
    hasSiteDoc: Boolean(siteRow),
    siteContent: normalizeSiteContent(siteRow?.content || {}),
    products
  };
}

export async function loadSuperadminAnalytics() {
  const client = await getSupabaseClient();
  const user = await getCurrentUser(client);
  if (!checkIsSuperadmin(user)) {
    throw new Error('Superadmin permission required to view reports and analytics.');
  }
  return queryData(
    client.rpc('get_superadmin_analytics'),
    OperationType.GET,
    'superadmin analytics'
  );
}

export async function loadAdminUsers() {
  const client = await getSupabaseClient();
  const user = await getCurrentUser(client);
  if (!(await checkIsAdmin(user))) throw new Error('Admin permission required to list administrators.');
  const rows = await queryData(
    client.from('admins').select('*').order('email').limit(50),
    OperationType.LIST,
    'admins'
  );
  return rows.map((row) => ({
    id: row.user_id || row.email,
    uid: row.user_id || '',
    email: row.email,
    displayName: row.display_name || row.email,
    role: row.role,
    addedAt: row.added_at,
    addedBy: row.added_by || ''
  }));
}

export function isSafeProductImageUrl(url) {
  const clean = String(url || '').trim();
  if (!clean) return false;
  return clean.length <= BLUEPRINT_LIMITS.product.imageUrl.max &&
    BLUEPRINT_LIMITS.product.imageUrl.pattern.test(clean);
}

export async function uploadProductImage(file) {
  const client = await getSupabaseClient();
  const user = await requireVerifiedUser(client, 'Verify your email before uploading an image.');
  if (!file || !file.type) {
    throw new Error('Please select a JPG, PNG, WebP, or GIF image.');
  }

  let mimeType = file.type.toLowerCase();
  if (!['image/jpeg', 'image/png', 'image/webp', 'image/gif'].includes(mimeType)) {
    throw new Error('Please select a JPG, PNG, WebP, or GIF image.');
  }
  let uploadBody = file;
  if (mimeType !== 'image/gif' && typeof createImageBitmap === 'function') {
    let bitmap;
    try {
      bitmap = await createImageBitmap(file);
      const maxDim = 1000;
      const scale = Math.min(1, maxDim / Math.max(bitmap.width, bitmap.height));
      const w = Math.max(1, Math.round(bitmap.width * scale));
      const h = Math.max(1, Math.round(bitmap.height * scale));
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Image processing is unavailable in this browser.');
      ctx.drawImage(bitmap, 0, 0, w, h);
      const targetMime = mimeType === 'image/png' ? 'image/png' : 'image/webp';
      const compressed = await new Promise((resolve) => canvas.toBlob(resolve, targetMime, 0.86));
      if (compressed) {
        uploadBody = compressed;
        mimeType = compressed.type;
      }
    } catch (error) {
      console.warn('Using the original image because browser compression failed:', error);
    } finally {
      bitmap?.close();
    }
  }

  if (uploadBody.size > 4 * 1024 * 1024) throw new Error('Image must be 4 MB or smaller.');
  const admin = await checkIsAdmin(user);
  const folder = admin ? 'products' : 'listings';
  const extension = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/gif': 'gif' }[mimeType];
  const fileId = globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(16).slice(2)}`;
  const filePath = `${user.uid}/${folder}/${fileId}.${extension}`;
  const { data, error } = await client.storage.from('computer-images').upload(filePath, uploadBody, {
    cacheControl: '3600',
    contentType: mimeType,
    upsert: false
  });
  if (error) handleSupabaseError(error, OperationType.CREATE, `storage/computer-images/${filePath}`);
  const { data: publicUrl } = client.storage.from('computer-images').getPublicUrl(data.path);
  if (!publicUrl?.publicUrl) throw new Error('Supabase uploaded the image but did not return a public URL.');
  return publicUrl.publicUrl;
}

export function sanitizeProductPayload(raw, uid) {
  const L = BLUEPRINT_LIMITS.product;
  const name = String(raw.name || '').trim().slice(0, L.name.max);
  const category = Number(raw.category);
  const price = Math.max(L.price.min, Math.min(L.price.max, Number(raw.price) || 0));
  const spec = String(raw.spec || '').trim().slice(0, L.spec.max);
  const sku = String(raw.sku || '').trim().slice(0, L.sku.max);
  const stock = Math.max(L.stock.min, Math.min(L.stock.max, Math.trunc(Number(raw.stock) || 0)));
  const iconType = ICON_TYPES.includes(raw.iconType) ? raw.iconType : 'laptop';
  const imageUrl = String(raw.imageUrl || '').trim().slice(0, L.imageUrl.max);
  const additionalImageUrls = Array.isArray(raw.imageUrls)
    ? raw.imageUrls.map((url) => String(url || '').trim().slice(0, L.imageUrl.max)).filter(Boolean)
    : [];
  const note = String(raw.note || '').trim().slice(0, L.note.max);
  const box = String(raw.box || '').trim().slice(0, L.box.max);
  const active = Boolean(raw.active);
  const rawSort = raw.sortOrder === '' || raw.sortOrder == null ? 100 : Number(raw.sortOrder);
  const sortOrder = Math.max(L.sortOrder.min, Math.min(L.sortOrder.max, Number.isFinite(rawSort) ? Math.trunc(rawSort) : 100));

  if (name.length < L.name.min) throw new Error('Product name must be at least 2 characters.');
  if (!PRODUCT_CATEGORY_IDS.includes(category)) {
    throw new Error('Choose a valid computer or spare part category.');
  }
  if (sku.length < L.sku.min || !L.sku.pattern.test(sku)) {
    throw new Error('SKU must be 2–32 characters using only letters, numbers, hyphens, or underscores.');
  }
  if (imageUrl && !L.imageUrl.pattern.test(imageUrl)) {
    throw new Error('Product image must be a valid https:// image link or uploaded shop image.');
  }
  if (additionalImageUrls.length > L.imageUrls.max) {
    throw new Error(`A product can have up to ${L.imageUrls.max} gallery images.`);
  }
  if (additionalImageUrls.some((url) => !L.imageUrl.pattern.test(url))) {
    throw new Error('Every gallery image must be a valid https:// image link or uploaded shop image.');
  }
  const imageUrls = Array.from(new Set([imageUrl, ...additionalImageUrls].filter(Boolean)));
  if (imageUrls.length > L.imageUrls.max) {
    throw new Error(`A product can have up to ${L.imageUrls.max} gallery images, including the primary photo.`);
  }

  return {
    name,
    category,
    price,
    spec,
    sku,
    stock,
    iconType,
    imageUrl: imageUrl || imageUrls[0] || '',
    imageUrls,
    note,
    box,
    active,
    sortOrder,
    updatedBy: uid
  };
}

export async function saveProduct(productId, raw, isNew) {
  const client = await getSupabaseClient();
  const user = await getCurrentUser(client);
  if (!(await checkIsAdmin(user))) throw new Error('Admin permission required to save products.');
  const uid = user.uid;

  const cleanId = String(productId || '')
    .trim()
    .replace(/[^a-zA-Z0-9_\-]/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 128);
  if (!cleanId || !/^[a-zA-Z0-9_\-]+$/.test(cleanId)) {
    throw new Error('Invalid product ID.');
  }

  const payload = sanitizeProductPayload(raw, uid);
  const now = new Date().toISOString();
  const row = {
    name: payload.name,
    category: payload.category,
    price: payload.price,
    spec: payload.spec,
    sku: payload.sku,
    stock: payload.stock,
    icon_type: payload.iconType,
    image_url: payload.imageUrl,
    image_urls: payload.imageUrls,
    note: payload.note,
    box: payload.box,
    active: payload.active,
    sort_order: payload.sortOrder,
    updated_by: uid,
    updated_at: now
  };
  if (isNew) {
    row.id = cleanId;
    row.created_at = now;
    await queryData(client.from('products').insert(row).select('id').single(), OperationType.CREATE, `products/${cleanId}`);
  } else {
    const updated = await queryData(
      client.from('products').update(row).eq('id', cleanId).select('id').maybeSingle(),
      OperationType.UPDATE,
      `products/${cleanId}`
    );
    if (!updated) throw new Error(`Product ${cleanId} was not found or could not be updated.`);
  }
  return cleanId;
}

export async function removeProduct(productId) {
  const client = await getSupabaseClient();
  const user = await getCurrentUser(client);
  if (!(await checkIsAdmin(user))) throw new Error('Admin permission required to remove products.');
  const deleted = await queryData(
    client.from('products').delete().eq('id', productId).select('id').maybeSingle(),
    OperationType.DELETE,
    `products/${productId}`
  );
  if (!deleted) throw new Error(`Product ${productId} was not found or could not be removed.`);
}

export function sanitizeSiteContentPayload(raw, uid) {
  const L = BLUEPRINT_LIMITS.siteContent;
  const str = (val, max, label, min = 1) => {
    const out = String(val ?? '').trim().slice(0, max);
    if (out.length < min) throw new Error(`${label} cannot be empty.`);
    return out;
  };
  const num = (val, max) => Math.max(0, Math.min(max, Number(val) || 0));
  const image = (val, label) => {
    const out = String(val || '').trim();
    if (out.length > BLUEPRINT_LIMITS.product.imageUrl.max) {
      throw new Error(`${label} URL must be ${BLUEPRINT_LIMITS.product.imageUrl.max} characters or fewer.`);
    }
    if (out && !isSafeProductImageUrl(out)) {
      throw new Error(`${label} must be a valid image URL or uploaded store image.`);
    }
    return out;
  };

  const phone = str(raw.phone, L.phone.max, 'Phone number', L.phone.min);
  if (!L.phone.pattern.test(phone)) {
    throw new Error('Phone number can only include digits, spaces, +, -, and parentheses.');
  }
  const email = str(raw.email, L.email.max, 'Email address', L.email.min);
  if (!L.email.pattern.test(email)) {
    throw new Error('Please enter a valid email address.');
  }

  return {
    brandTagline: str(raw.brandTagline || DEFAULT_SITE_CONTENT.brandTagline, L.brandTagline, 'Brand tagline', 2),
    heroImageUrl: image(raw.heroImageUrl, 'Homepage hero image'),
    brandLogoUrl: image(raw.brandLogoUrl, 'Store logo'),
    heroEyebrow: str(raw.heroEyebrow, L.heroEyebrow, 'Hero eyebrow', 0),
    heroTitle: str(raw.heroTitle, L.heroTitle, 'Hero headline', 2),
    heroSubtitle: str(raw.heroSubtitle, L.heroSubtitle, 'Hero intro text', 2),
    heroPrimaryCta: str(raw.heroPrimaryCta, L.heroPrimaryCta, 'Primary button label'),
    heroSecondaryCta: str(raw.heroSecondaryCta, L.heroSecondaryCta, 'Secondary link label'),
    trust1Label: str(raw.trust1Label, L.trustLabel, 'Policy 1 title'),
    trust1Desc: str(raw.trust1Desc, L.trustDesc, 'Policy 1 text'),
    trust2Label: str(raw.trust2Label, L.trustLabel, 'Policy 2 title'),
    trust2Desc: str(raw.trust2Desc, L.trustDesc, 'Policy 2 text'),
    trust3Label: str(raw.trust3Label, L.trustLabel, 'Policy 3 title'),
    trust3Desc: str(raw.trust3Desc, L.trustDesc, 'Policy 3 text'),
    trust4Label: str(raw.trust4Label, L.trustLabel, 'Policy 4 title'),
    trust4Desc: str(raw.trust4Desc, L.trustDesc, 'Policy 4 text'),
    deptHeading: str(raw.deptHeading, L.heading, 'Departments heading'),
    deptSub: str(raw.deptSub, L.sub, 'Departments subtitle'),
    catalogHeading: str(raw.catalogHeading, L.heading, 'Catalog heading'),
    catalogSub: str(raw.catalogSub, L.sub, 'Catalog subtitle'),
    workshopEyebrow: str(raw.workshopEyebrow, L.workshopEyebrow, 'Workshop eyebrow'),
    workshopHeading: str(raw.workshopHeading, L.workshopHeading, 'Workshop heading', 2),
    workshopPara1: str(raw.workshopPara1, L.workshopPara, 'Workshop paragraph 1', 2),
    workshopPara2: str(raw.workshopPara2, L.workshopPara, 'Workshop paragraph 2', 2),
    bench1Title: str(raw.bench1Title, L.benchTitle, 'Workshop highlight 1 title'),
    bench1Desc: str(raw.bench1Desc, L.benchDesc, 'Workshop highlight 1 text'),
    bench2Title: str(raw.bench2Title, L.benchTitle, 'Workshop highlight 2 title'),
    bench2Desc: str(raw.bench2Desc, L.benchDesc, 'Workshop highlight 2 text'),
    guide1Title: str(raw.guide1Title, L.guideTitle, 'Guide card 1 title'),
    guide1Desc: str(raw.guide1Desc, L.guideDesc, 'Guide card 1 text'),
    guide2Title: str(raw.guide2Title, L.guideTitle, 'Guide card 2 title'),
    guide2Desc: str(raw.guide2Desc, L.guideDesc, 'Guide card 2 text'),
    guide3Title: str(raw.guide3Title, L.guideTitle, 'Guide card 3 title'),
    guide3Desc: str(raw.guide3Desc, L.guideDesc, 'Guide card 3 text'),
    shopAddress: str(raw.shopAddress, L.shopAddress, 'Shop address', 2),
    shopHours: str(raw.shopHours, L.shopHours, 'Opening hours', 2),
    phone,
    email,
    deliverySummary: str(raw.deliverySummary, L.deliverySummary, 'Delivery summary', 2),
    freeDeliveryOver: num(raw.freeDeliveryOver, 1000000),
    zone1Name: str(raw.zone1Name, L.zoneName, 'Delivery zone 1 name', 2),
    zone1Fee: num(raw.zone1Fee, 100000),
    zone1Eta: str(raw.zone1Eta, L.zoneEta, 'Delivery zone 1 ETA', 2),
    zone2Name: str(raw.zone2Name, L.zoneName, 'Delivery zone 2 name', 2),
    zone2Fee: num(raw.zone2Fee, 100000),
    zone2Eta: str(raw.zone2Eta, L.zoneEta, 'Delivery zone 2 ETA', 2),
    zone3Name: str(raw.zone3Name, L.zoneName, 'Delivery zone 3 name', 2),
    zone3Fee: num(raw.zone3Fee, 100000),
    zone3Eta: str(raw.zone3Eta, L.zoneEta, 'Delivery zone 3 ETA', 2),
    updatedBy: uid
  };
}

export async function saveSiteContent(raw) {
  const client = await getSupabaseClient();
  const user = await getCurrentUser(client);
  if (!(await checkIsAdmin(user))) throw new Error('Admin permission required to update store content.');
  const uid = user.uid;
  const payload = sanitizeSiteContentPayload(raw, uid);
  await queryData(
    client.from('site_content').upsert({
      id: 'main',
      content: payload,
      updated_by: uid,
      updated_at: new Date().toISOString()
    }),
    OperationType.WRITE,
    'site_content/main'
  );
}

export async function seedDefaultSiteContent() {
  const client = await getSupabaseClient();
  const user = await getCurrentUser(client);
  if (!(await checkIsAdmin(user))) throw new Error('Admin permission required to publish store content.');
  const existing = await queryData(
    client.from('site_content').select('id').eq('id', 'main').maybeSingle(),
    OperationType.GET,
    'site_content/main'
  );
  if (existing) return;
  const payload = sanitizeSiteContentPayload(DEFAULT_SITE_CONTENT, user.uid);
  await queryData(
    client.from('site_content').insert({
      id: 'main',
      content: payload,
      updated_by: user.uid
    }),
    OperationType.CREATE,
    'site_content/main'
  );
}
