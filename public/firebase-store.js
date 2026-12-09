import { initializeApp, getApps, getApp } from 'https://www.gstatic.com/firebasejs/11.4.0/firebase-app.js';
import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut
} from 'https://www.gstatic.com/firebasejs/11.4.0/firebase-auth.js';
import {
  getFirestore,
  collection,
  doc,
  getDoc,
  getDocFromServer,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  deleteField,
  query,
  where,
  limit,
  writeBatch,
  serverTimestamp
} from 'https://www.gstatic.com/firebasejs/11.4.0/firebase-firestore.js';

export const BOOTSTRAPPED_ADMIN_EMAIL = 'herbertnjagi24@gmail.com';

export const OperationType = {
  CREATE: 'create',
  UPDATE: 'update',
  DELETE: 'delete',
  LIST: 'list',
  GET: 'get',
  WRITE: 'write'
};

export const CATS = [
  'Internal Parts',
  'Laptop Parts',
  'Accessories',
  'Networking & Printing'
];

export const ICON_TYPES = [
  'dimm', 'sodimm', 'ssd25', 'nvme', 'hdd', 'psu', 'cooler', 'mobo',
  'paste', 'battery', 'charger', 'screen', 'lkey', 'hub', 'coolpad',
  'mouse', 'keyboard', 'hdmi', 'flash', 'headset', 'webcam', 'router',
  'cat6', 'toner'
];

export const ICON_LABELS = {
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

// Synchronized verbatim with firebase-blueprint.json bounds & patterns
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
  brandTagline: 'Genuine Parts. Precision Repairs.',
  heroEyebrow: '',
  heroTitle: 'Laptop spares, upgrades, and repairs under one roof.',
  heroSubtitle: 'Drop by our Nairobi CBD counter or order for delivery anywhere in Kenya. We stock tested RAM, SSDs, batteries, 3-pin chargers, screens, and everyday office gear—call or WhatsApp if you want us to check compatibility first.',
  heroPrimaryCta: 'Shop parts',
  heroSecondaryCta: 'Walk-in repairs & checks',
  trust1Label: 'Nairobi & Environs',
  trust1Desc: 'Same-day rider or next-morning delivery',
  trust2Label: 'Upcountry Delivery',
  trust2Desc: 'Courier dispatch across Kenya in 1–4 days',
  trust3Label: 'Parts Warranty',
  trust3Desc: '6-month replacement cover on core parts',
  trust4Label: 'Free Delivery',
  trust4Desc: 'On orders over KES 15,000',
  deptHeading: 'Shop by department',
  deptSub: 'Browse by category, or jump straight to the parts list below.',
  catalogHeading: 'Parts catalog',
  catalogSub: 'Shelf pricing in Kenyan Shillings with specs listed upfront.',
  workshopEyebrow: 'Walk-In Counter & Dispatch',
  workshopHeading: 'Bring your laptop in, or let us check the part before it leaves.',
  workshopPara1: 'Most returns happen over small mismatches—a 4.5×3.0mm versus 7.4×5.0mm charger pin, DDR4 versus DDR3L memory, or a 30-pin versus 40-pin screen cable. Send a photo of your old part or the sticker underneath your laptop before we pack your parcel.',
  workshopPara2: 'Need it fitted? Drop your laptop at Ground Floor, Reliance Centre on Moi Avenue for screen swaps, keyboard replacements, SSD upgrades with Windows migration, or fan cleaning—most jobs are ready the same afternoon.',
  bench1Title: 'Proper 3-pin power cords',
  bench1Desc: 'Every laptop charger ships with a fused Kenyan Type G cable.',
  bench2Title: 'Direct workshop desk',
  bench2Desc: 'Call or email before 3:00pm for same-day Nairobi dispatch.',
  guide1Title: 'Walk-in laptop repairs',
  guide1Desc: 'Screen and keyboard replacements, charging port repairs, hinge fixes, fresh thermal paste, and Windows or driver setups done at our Moi Avenue counter.',
  guide2Title: 'Checking compatibility',
  guide2Desc: 'Type your laptop or motherboard model in the checkout note, or send a photo of your old battery, charger label, or RAM stick to our workshop line.',
  guide3Title: 'Warranty & swaps',
  guide3Desc: 'Unopened parts can be exchanged within 14 days at the shop. RAM, SSDs, batteries, and power adapters carry a 6-month replacement warranty.',
  shopAddress: 'Ground Floor, Reliance Centre, Moi Avenue, Nairobi CBD. Walk in for spare parts, laptop diagnostics, upgrades, and order pickups.',
  shopHours: 'Monday to Saturday, 8:30am – 6:00pm EAT. Closed Sundays and public holidays.',
  phone: '0705319250',
  email: 'herbiecomp@gmail.com',
  deliverySummary: 'Nairobi & environs: KES 250 (same day or next morning). Mombasa, Kisumu, Nakuru & Eldoret: KES 450 (1–2 days). Other counties: KES 700 (2–4 days). Free delivery on orders over KES 15,000.',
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

export const DEFAULT_PRODUCTS = [
  { id: '1', name: 'Kingston 8GB DDR4 3200MHz DIMM', category: 0, price: 3800, spec: 'DDR4 · 3200MT/s · CL22 · 288-pin', sku: 'MEM-D4-08', stock: 40, iconType: 'dimm', note: 'Standard desktop RAM for 8th–13th gen Intel and AMD Ryzen towers.', box: '1× 8GB UDIMM stick in anti-static sleeve · 6-month warranty', active: true, sortOrder: 1 },
  { id: '2', name: 'Crucial 16GB DDR4 3200MHz SODIMM', category: 0, price: 6200, spec: 'DDR4 · 3200MT/s · 260-pin laptop', sku: 'MEM-D4S-16', stock: 25, iconType: 'sodimm', note: 'Single 16GB laptop memory stick for Lenovo, HP, Dell, and mini PCs.', box: '1× 16GB SODIMM stick · 1.2V · 6-month warranty', active: true, sortOrder: 2 },
  { id: '3', name: 'Samsung 500GB SATA SSD', category: 0, price: 6900, spec: '2.5in · SATA III · 560MB/s read', sku: 'SSD-S3-500', stock: 30, iconType: 'ssd25', note: 'Direct replacement for slow 2.5-inch hard drives in older laptops and desktops.', box: '1× 2.5-inch 7mm drive · Fits all standard SATA III bays', active: true, sortOrder: 3 },
  { id: '4', name: 'WD Blue 1TB NVMe SSD', category: 0, price: 11500, spec: 'M.2 2280 · PCIe 3.0 x4 · 3,400MB/s', sku: 'SSD-NV-1T', stock: 18, iconType: 'nvme', note: '1TB M.2 storage for AutoCAD, Premiere, large projects, and fast Windows boots.', box: '1× M.2 2280 M-key SSD · Mounting screw included on request', active: true, sortOrder: 4 },
  { id: '5', name: 'Seagate Barracuda 2TB HDD', category: 0, price: 8900, spec: '3.5in · SATA III · 7200rpm', sku: 'HDD-35-2T', stock: 12, iconType: 'hdd', note: '3.5-inch desktop hard drive for backups, photo archives, and CCTV storage.', box: '1× 3.5-inch SATA drive · Packed in cushioned ESD clamshell', active: true, sortOrder: 5 },
  { id: '6', name: 'Corsair 550W 80+ Bronze PSU', category: 0, price: 8400, spec: 'ATX · 550W · 80+ Bronze · 120mm fan', sku: 'PSU-550', stock: 3, iconType: 'psu', note: 'Steady power delivery for office towers and mid-range graphics cards.', box: '550W ATX PSU · Kenyan 3-pin kettle lead · Mounting screws', active: true, sortOrder: 6 },
  { id: '7', name: 'Cooler Master Hyper 212 CPU Cooler', category: 0, price: 5200, spec: 'Tower · 120mm · Intel LGA1700 / AM4 / AM5', sku: 'COOL-212', stock: 14, iconType: 'cooler', note: 'Keeps desktop CPUs cool and quiet under sustained work.', box: 'Heatsink tower · 120mm PWM fan · LGA1700 & AM4/AM5 brackets', active: true, sortOrder: 7 },
  { id: '8', name: 'MSI B450M Motherboard', category: 0, price: 11800, spec: 'mATX · AM4 · DDR4 · M.2 slot', sku: 'MB-B450M', stock: 6, iconType: 'mobo', note: 'Micro-ATX AM4 board supporting Ryzen 3000–5000 desktop processors.', box: 'B450M board · Rear I/O shield · 2× SATA cables', active: true, sortOrder: 8 },
  { id: '9', name: 'Thermal Paste 4g Syringe', category: 0, price: 650, spec: 'Non-conductive · 4g · 8.5W/mK', sku: 'THM-4G', stock: 90, iconType: 'paste', note: 'Enough for 6 to 8 CPU or laptop heatsink repastes.', box: '4g applicator syringe · Plastic spreading spatula', active: true, sortOrder: 9 },
  { id: '10', name: 'Dell Laptop Battery 11.1V 4400mAh', category: 1, price: 5600, spec: 'Li-ion · 11.1V · 48Wh · Inspiron series', sku: 'LB-DL-48', stock: 9, iconType: 'battery', note: 'New 6-cell pack checked for charge capacity before leaving the shop.', box: '1× 48Wh Li-ion battery · Anti-static protective wrap', active: true, sortOrder: 10 },
  { id: '11', name: '65W Laptop Charger 19.5V 3.34A', category: 1, price: 2700, spec: '19.5V · 3.34A · 4.5×3.0mm pin', sku: 'LC-65-45', stock: 35, iconType: 'charger', note: 'Comes with a fused 3-pin Kenyan power cable, ready to plug in.', box: '65W brick · Fused Type G 3-pin power cord · 4.5×3.0mm barrel tip', active: true, sortOrder: 11 },
  { id: '12', name: '15.6in FHD Laptop Screen 30-pin', category: 1, price: 9800, spec: '1920×1080 · eDP 30-pin · matte', sku: 'LS-156-FHD', stock: 7, iconType: 'screen', note: 'Anti-glare matte 1080p panel; we also fit it at our Moi Avenue counter.', box: '15.6" FHD eDP 30-pin panel · Shipped in double-walled foam sleeve', active: true, sortOrder: 12 },
  { id: '13', name: 'Laptop Keyboard, HP 250 G7', category: 1, price: 2400, spec: 'US layout · black · compatible HP 250/255 G7', sku: 'LK-HP250', stock: 16, iconType: 'lkey', note: 'Direct replacement US-layout keyboard for HP 250 and 255 G7 laptops.', box: 'Replacement US-layout keyboard · Checked before packing', active: true, sortOrder: 13 },
  { id: '14', name: 'USB-C Docking Hub 7-in-1', category: 1, price: 4300, spec: 'HDMI 4K · 2×USB-A · SD · 100W PD', sku: 'HUB-7C', stock: 20, iconType: 'hub', note: 'Adds HDMI, USB-A, SD card reader, and pass-through charging on one USB-C port.', box: 'Aluminum 7-in-1 hub · Braided 15cm USB-C lead', active: true, sortOrder: 14 },
  { id: '15', name: 'Cooling Pad for 15.6in Laptops', category: 1, price: 1900, spec: '2 fans · 5 height positions', sku: 'CP-156', stock: 2, iconType: 'coolpad', note: 'Raises your laptop to a comfortable typing angle with dual-fan airflow.', box: 'Dual-fan mesh stand · USB-A pass-through power cable', active: true, sortOrder: 15 },
  { id: '16', name: 'Logitech M185 Wireless Mouse', category: 2, price: 1500, spec: '2.4GHz · nano receiver · 12-month battery', sku: 'MS-M185', stock: 60, iconType: 'mouse', note: 'Compact plug-and-play wireless mouse with AA battery included.', box: 'M185 mouse · Nano USB receiver · 1× AA battery inside', active: true, sortOrder: 16 },
  { id: '17', name: 'Wired USB Keyboard, Full Size', category: 2, price: 1200, spec: '104 keys · USB-A · spill resistant', sku: 'KB-USB-104', stock: 45, iconType: 'keyboard', note: 'Full number pad and spill-resistant frame for offices and cyber cafés.', box: 'Full-size USB keyboard · 1.5m cable', active: true, sortOrder: 17 },
  { id: '18', name: 'HDMI Cable 2.0, 2 metre', category: 2, price: 650, spec: '4K@60Hz · gold-plated', sku: 'CB-HD-2M', stock: 120, iconType: 'hdmi', note: '2-metre braided lead for monitors, TVs, and classroom projectors.', box: '2-metre braided HDMI 2.0 cable', active: true, sortOrder: 18 },
  { id: '19', name: '32GB USB 3.0 Flash Drive', category: 2, price: 900, spec: 'USB 3.0 · 100MB/s read', sku: 'FD-32', stock: 80, iconType: 'flash', note: 'Metal body with keyring loop for Windows installers and daily transfers.', box: '32GB USB 3.0 drive · Keyring loop', active: true, sortOrder: 19 },
  { id: '20', name: 'USB Headset with Microphone', category: 2, price: 2100, spec: 'Over-ear · USB-A · noise-reducing mic', sku: 'HS-USB', stock: 22, iconType: 'headset', note: 'Clear mic pickup for Zoom, Teams, and call centres with inline mute.', box: 'USB-A stereo headset · Inline volume & mute control', active: true, sortOrder: 20 },
  { id: '21', name: 'Webcam 1080p with Microphone', category: 2, price: 3200, spec: '1080p · 30fps · USB-A · privacy cover', sku: 'WC-1080', stock: 11, iconType: 'webcam', note: 'Clips onto any desktop monitor or laptop lid with a sliding lens cover.', box: '1080p USB webcam · Built-in privacy shutter · Monitor clip', active: true, sortOrder: 21 },
  { id: '22', name: 'TP-Link AC1200 Dual-Band Router', category: 3, price: 6500, spec: 'Wi-Fi 5 · 4 LAN ports · 5GHz + 2.4GHz', sku: 'RT-AC1200', stock: 13, iconType: 'router', note: 'Dual-band router with four Ethernet ports for home or small-office networks.', box: 'AC1200 router · Power adapter · 1m Ethernet patch cord', active: true, sortOrder: 22 },
  { id: '23', name: 'Cat6 Ethernet Cable 10 metre', category: 3, price: 900, spec: 'Cat6 · RJ45 · 1Gbps', sku: 'CB-C6-10', stock: 70, iconType: 'cat6', note: '10-metre terminated Cat6 cable for running wired gigabit between rooms.', box: '10m factory-terminated Cat6 cable', active: true, sortOrder: 23 },
  { id: '24', name: 'HP 305A Black Toner Cartridge', category: 3, price: 7800, spec: 'Compatible · ~2,000 pages', sku: 'TN-305A', stock: 8, iconType: 'toner', note: 'Sharp black prints for HP LaserJet Pro 300 and 400 series printers.', box: 'Sealed HP 305A / CE410A black toner cartridge', active: true, sortOrder: 24 },
  { id: '25', name: 'Lenovo ThinkPad Laptop Battery', category: 1, price: 5800, spec: 'Li-ion · 11.25V · 45Wh · T470 / T480', sku: 'LB-LN-48', stock: 10, iconType: 'battery', note: 'New replacement battery compatible with Lenovo ThinkPad T470, T480, and A475 series.', box: '1× 45Wh Li-ion battery · ESD protective wrap', active: true, sortOrder: 25 },
  { id: '26', name: 'ASUS VivoBook Replacement Battery', category: 1, price: 5400, spec: 'Li-ion · 7.7V · 37Wh · C21N1818', sku: 'LB-AS-38', stock: 8, iconType: 'battery', note: 'Compatible replacement battery for ASUS VivoBook 14 and 15 series laptops.', box: '1× 37Wh Li-ion battery · Anti-static wrap', active: true, sortOrder: 26 },
  { id: '27', name: 'ASUS 45W Laptop Charger', category: 1, price: 2600, spec: '19V · 2.37A · 4.0×1.35mm pin', sku: 'LC-AS-45', stock: 15, iconType: 'charger', note: 'Compatible with ASUS ZenBook and VivoBook series with Type G 3-pin cable.', box: '45W charger brick · Fused Type G power lead · 4.0×1.35mm barrel tip', active: true, sortOrder: 27 }
];

let cachedClient = null;

export async function getFirebaseClient() {
  if (cachedClient) return cachedClient;
  const cfg = await fetch('/firebase-applet-config.json').then((r) => {
    if (!r.ok) throw new Error('Failed to load Firebase configuration.');
    return r.json();
  });
  const app = getApps().length ? getApp() : initializeApp(cfg);
  const auth = getAuth(app);
  const db = getFirestore(app, cfg.firestoreDatabaseId);
  const googleProvider = new GoogleAuthProvider();
  googleProvider.setCustomParameters({ prompt: 'select_account' });

  cachedClient = { app, auth, db, googleProvider, cfg };
  testConnection(db);
  return cachedClient;
}

async function testConnection(db) {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

export function handleFirestoreError(error, operationType, path) {
  const user = cachedClient?.auth?.currentUser || null;
  const errInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: user?.uid ?? null,
      email: user?.email ?? null,
      emailVerified: user?.emailVerified ?? null,
      isAnonymous: user?.isAnonymous ?? null,
      tenantId: user?.tenantId ?? null,
      providerInfo: (user?.providerData || []).map((provider) => ({
        providerId: provider.providerId,
        email: provider.email
      }))
    },
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export async function signInWithGoogle() {
  const { auth, googleProvider } = await getFirebaseClient();
  return signInWithPopup(auth, googleProvider);
}

export async function logOut() {
  const { auth } = await getFirebaseClient();
  return signOut(auth);
}

export function subscribeAuth(callback) {
  return getFirebaseClient().then(({ auth }) => onAuthStateChanged(auth, callback));
}

export async function checkIsAdmin(user) {
  if (!user || !user.emailVerified) return false;
  if (user.email === BOOTSTRAPPED_ADMIN_EMAIL) return true;
  const { db } = await getFirebaseClient();
  const path = `admins/${user.uid}`;
  try {
    const snap = await getDoc(doc(db, 'admins', user.uid));
    return snap.exists() && snap.data()?.role === 'admin';
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function loadPublicStorefrontData() {
  const { db } = await getFirebaseClient();
  let siteContent = null;
  let hasSiteDoc = false;
  let products = [];

  try {
    const siteSnap = await getDoc(doc(db, 'siteContent', 'main'));
    if (siteSnap.exists()) {
      hasSiteDoc = true;
      siteContent = { ...DEFAULT_SITE_CONTENT, ...siteSnap.data() };
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, 'siteContent/main');
  }

  try {
    const q = query(collection(db, 'products'), where('active', '==', true), limit(100));
    const snap = await getDocs(q);
    products = snap.docs
      .map((d) => ({ id: d.id, ...d.data() }))
      .sort((a, b) => (a.sortOrder ?? 9999) - (b.sortOrder ?? 9999) || String(a.name).localeCompare(String(b.name)));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'products');
  }

  // Use built-in defaults only before Firestore has any published docs
  const isBootstrapped = hasSiteDoc || products.length > 0;
  return {
    isBootstrapped,
    siteContent: siteContent || { ...DEFAULT_SITE_CONTENT },
    products: isBootstrapped ? products : DEFAULT_PRODUCTS.map((p) => ({ ...p }))
  };
}

export async function createCustomerOrder(order) {
  const { auth, db } = await getFirebaseClient();
  const user = auth.currentUser;
  if (!user || !user.emailVerified) {
    throw new Error('Sign in with a verified account to save and track your order.');
  }
  const orderRef = doc(collection(db, 'orders'));
  const payload = {
    ...order,
    customerId: user.uid,
    status: 'Received',
    createdAt: serverTimestamp()
  };
  try {
    await setDoc(orderRef, payload);
    return orderRef.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `orders/${orderRef.id}`);
  }
}

export async function loadCustomerOrders() {
  const { auth, db } = await getFirebaseClient();
  const user = auth.currentUser;
  if (!user || !user.emailVerified) {
    throw new Error('Sign in with a verified account to view your orders.');
  }
  try {
    const ordersQuery = query(
      collection(db, 'orders'),
      where('customerId', '==', user.uid),
      limit(50)
    );
    const snapshot = await getDocs(ordersQuery);
    return snapshot.docs
      .map((orderDoc) => ({ id: orderDoc.id, ...orderDoc.data() }))
      .sort((a, b) => {
        const timeA = a.createdAt?.toMillis?.() || 0;
        const timeB = b.createdAt?.toMillis?.() || 0;
        return timeB - timeA;
      });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'orders');
  }
}

export async function loadAdminOrders() {
  const { db } = await getFirebaseClient();
  try {
    const snapshot = await getDocs(query(collection(db, 'orders'), limit(100)));
    return snapshot.docs
      .map((orderDoc) => ({ id: orderDoc.id, ...orderDoc.data() }))
      .sort((a, b) => {
        const timeA = a.createdAt?.toMillis?.() || 0;
        const timeB = b.createdAt?.toMillis?.() || 0;
        return timeB - timeA;
      });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'orders');
  }
}

export async function updateCustomerOrder(orderId, status, trackingNumber) {
  const { auth, db } = await getFirebaseClient();
  if (!(await checkIsAdmin(auth.currentUser))) {
    throw new Error('Admin permission required to update order tracking.');
  }
  const allowedStatuses = ['Received', 'Confirmed', 'Preparing', 'Dispatched', 'Delivered', 'Cancelled'];
  if (!allowedStatuses.includes(status)) {
    throw new Error('Choose a valid order status.');
  }
  const payload = { status, updatedAt: serverTimestamp() };
  const tracking = String(trackingNumber || '').trim();
  if (tracking) {
    if (tracking.length > 80) throw new Error('Tracking number must be 80 characters or fewer.');
    payload.trackingNumber = tracking;
  } else {
    payload.trackingNumber = deleteField();
  }
  try {
    await updateDoc(doc(db, 'orders', orderId), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `orders/${orderId}`);
  }
}

export async function loadAdminPortalData() {
  const { db } = await getFirebaseClient();
  let siteContent = null;
  let hasSiteDoc = false;
  let products = [];

  try {
    const siteSnap = await getDoc(doc(db, 'siteContent', 'main'));
    if (siteSnap.exists()) {
      hasSiteDoc = true;
      siteContent = { ...DEFAULT_SITE_CONTENT, ...siteSnap.data() };
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, 'siteContent/main');
  }

  try {
    const q = query(collection(db, 'products'), limit(150));
    const snap = await getDocs(q);
    products = snap.docs
      .map((d) => ({ id: d.id, ...d.data() }))
      .sort((a, b) => (a.sortOrder ?? 9999) - (b.sortOrder ?? 9999) || String(a.name).localeCompare(String(b.name)));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'products');
  }

  return {
    hasSiteDoc,
    siteContent: siteContent || { ...DEFAULT_SITE_CONTENT },
    products
  };
}

export async function loadAdminUsers() {
  const { db } = await getFirebaseClient();
  try {
    const snap = await getDocs(query(collection(db, 'admins'), limit(50)));
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'admins');
  }
}

export function isSafeProductImageUrl(url) {
  const clean = String(url || '').trim();
  if (!clean) return false;
  return clean.length <= BLUEPRINT_LIMITS.product.imageUrl.max &&
    BLUEPRINT_LIMITS.product.imageUrl.pattern.test(clean);
}

export async function uploadProductImage(file) {
  const { auth } = await getFirebaseClient();
  const user = auth.currentUser;
  if (!user) throw new Error('Please sign in first.');
  if (!file || !file.type || !file.type.startsWith('image/')) {
    throw new Error('Please select a JPG, PNG, WebP, or GIF image.');
  }

  let mimeType = file.type.toLowerCase();
  if (!['image/jpeg', 'image/png', 'image/webp', 'image/gif'].includes(mimeType)) {
    mimeType = 'image/jpeg';
  }

  let dataBase64 = '';
  if (mimeType !== 'image/gif' && typeof createImageBitmap === 'function') {
    try {
      const bitmap = await createImageBitmap(file);
      const maxDim = 1000;
      const scale = Math.min(1, maxDim / Math.max(bitmap.width, bitmap.height));
      const w = Math.max(1, Math.round(bitmap.width * scale));
      const h = Math.max(1, Math.round(bitmap.height * scale));
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(bitmap, 0, 0, w, h);
      bitmap.close();
      const targetMime = mimeType === 'image/png' ? 'image/png' : 'image/webp';
      const dataUrl = canvas.toDataURL(targetMime, 0.86);
      const comma = dataUrl.indexOf(',');
      if (comma > -1) {
        mimeType = targetMime;
        dataBase64 = dataUrl.slice(comma + 1);
      }
    } catch (_err) {
      dataBase64 = '';
    }
  }

  if (!dataBase64) {
    const buf = await file.arrayBuffer();
    if (buf.byteLength > 4 * 1024 * 1024) {
      throw new Error('Image must be 4 MB or smaller.');
    }
    const bytes = new Uint8Array(buf);
    let binary = '';
    for (let i = 0; i < bytes.length; i += 0x8000) {
      binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
    }
    dataBase64 = btoa(binary);
  }

  const token = await user.getIdToken();
  const res = await fetch('/api/admin/upload-product-image', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({ mimeType, dataBase64 })
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok || !body.imageUrl) {
    throw new Error(body.error || 'Could not upload product image.');
  }
  return body.imageUrl;
}

export function sanitizeProductPayload(raw, uid) {
  const L = BLUEPRINT_LIMITS.product;
  const name = String(raw.name || '').trim().slice(0, L.name.max);
  const category = Math.max(0, Math.min(3, Math.trunc(Number(raw.category) || 0)));
  const price = Math.max(L.price.min, Math.min(L.price.max, Number(raw.price) || 0));
  const spec = String(raw.spec || '').trim().slice(0, L.spec.max);
  const sku = String(raw.sku || '').trim().slice(0, L.sku.max);
  const stock = Math.max(L.stock.min, Math.min(L.stock.max, Math.trunc(Number(raw.stock) || 0)));
  const iconType = ICON_TYPES.includes(raw.iconType) ? raw.iconType : 'dimm';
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
  const { db, auth } = await getFirebaseClient();
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Please sign in first.');

  const cleanId = String(productId || '')
    .trim()
    .replace(/[^a-zA-Z0-9_\-]/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 128);
  if (!cleanId || !/^[a-zA-Z0-9_\-]+$/.test(cleanId)) {
    throw new Error('Invalid product ID.');
  }

  const payload = sanitizeProductPayload(raw, uid);
  const ref = doc(db, 'products', cleanId);
  const path = `products/${cleanId}`;

  try {
    if (isNew) {
      await setDoc(ref, {
        ...payload,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
    } else {
      await updateDoc(ref, {
        ...payload,
        updatedAt: serverTimestamp()
      });
    }
    return cleanId;
  } catch (error) {
    handleFirestoreError(error, isNew ? OperationType.CREATE : OperationType.UPDATE, path);
  }
}

export async function removeProduct(productId) {
  const { db } = await getFirebaseClient();
  const path = `products/${productId}`;
  try {
    await deleteDoc(doc(db, 'products', productId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export function sanitizeSiteContentPayload(raw, uid) {
  const L = BLUEPRINT_LIMITS.siteContent;
  const str = (val, max, label, min = 1) => {
    const out = String(val ?? '').trim().slice(0, max);
    if (out.length < min) throw new Error(`${label} cannot be empty.`);
    return out;
  };
  const num = (val, max) => Math.max(0, Math.min(max, Number(val) || 0));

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
    heroEyebrow: str(raw.heroEyebrow, L.heroEyebrow, 'Hero eyebrow'),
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
  const { db, auth } = await getFirebaseClient();
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Please sign in first.');
  const payload = sanitizeSiteContentPayload(raw, uid);
  try {
    await setDoc(doc(db, 'siteContent', 'main'), {
      ...payload,
      updatedAt: serverTimestamp()
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'siteContent/main');
  }
}

export async function seedInitialCatalogAndContent() {
  const { db, auth } = await getFirebaseClient();
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Please sign in first.');

  let siteSnap;
  try {
    siteSnap = await getDoc(doc(db, 'siteContent', 'main'));
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, 'siteContent/main');
  }

  if (!siteSnap.exists()) {
    const sitePayload = sanitizeSiteContentPayload(DEFAULT_SITE_CONTENT, uid);
    try {
      await setDoc(doc(db, 'siteContent', 'main'), {
        ...sitePayload,
        updatedAt: serverTimestamp()
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'siteContent/main');
    }
  }

  let existingIds = new Set();
  try {
    const snap = await getDocs(query(collection(db, 'products'), limit(150)));
    existingIds = new Set(snap.docs.map((d) => d.id));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'products');
  }

  const missingProducts = DEFAULT_PRODUCTS.filter((p) => !existingIds.has(p.id));
  const CHUNK_SIZE = 5;
  for (let i = 0; i < missingProducts.length; i += CHUNK_SIZE) {
    const chunk = missingProducts.slice(i, i + CHUNK_SIZE);
    const batch = writeBatch(db);
    chunk.forEach((p) => {
      const clean = sanitizeProductPayload(p, uid);
      batch.set(doc(db, 'products', p.id), {
        ...clean,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
    });
    try {
      await batch.commit();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `products/${chunk.map((p) => p.id).join(',')}`);
    }
  }
}
