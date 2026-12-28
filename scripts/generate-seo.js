const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const DEFAULT_SITE_URL = 'https://computer-k8vho9x66-herbert-s-projects-1585c11f.vercel.app';

function normalizeBaseUrl(raw) {
  const trimmed = String(raw || '').trim();
  if (!trimmed) return DEFAULT_SITE_URL;
  const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  return withProtocol.replace(/\/+$/, '');
}

function escapeXml(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

async function fetchPublicHeroImageUrl() {
  try {
    const configPath = path.join(ROOT, 'supabase-config.json');
    if (!fs.existsSync(configPath)) return '';
    const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
    const url = String(config.url || '').trim().replace(/\/+$/, '');
    const anonKey = String(config.anonKey || '').trim();
    if (!url || !anonKey) return '';
    const res = await fetch(`${url}/rest/v1/site_content?select=content&id=eq.main`, {
      headers: {
        apikey: anonKey,
        Authorization: `Bearer ${anonKey}`
      }
    });
    if (!res.ok) return '';
    const rows = await res.json();
    const heroImageUrl = String(rows?.[0]?.content?.heroImageUrl || '').trim();
    return /^https?:\/\//i.test(heroImageUrl) ? heroImageUrl : '';
  } catch (_) {
    return '';
  }
}

function buildRobotsTxt(siteUrl) {
  return [
    'User-agent: *',
    'Allow: /',
    'Disallow: /admin',
    'Disallow: /admin.html',
    'Disallow: /supabase-config.json',
    'Disallow: /scripts/',
    'Disallow: /supabase/',
    'Disallow: /api/',
    '',
    `Sitemap: ${siteUrl}/sitemap.xml`,
    ''
  ].join('\n');
}

function buildSitemapXml(siteUrl, options = {}) {
  const lastmod = options.lastmod || new Date().toISOString().slice(0, 10);
  const heroImageUrl = options.heroImageUrl || '';
  const images = [
    {
      loc: `${siteUrl}/favicon.png`,
      title: 'compfiti Kenya — Laptops and Desktop Computers'
    }
  ];
  if (heroImageUrl) {
    images.unshift({
      loc: heroImageUrl,
      title: 'compfiti Kenya featured laptop and desktop computers'
    });
  }
  const imageTags = images
    .map(
      (img) =>
        `    <image:image>\n      <image:loc>${escapeXml(img.loc)}</image:loc>\n      <image:title>${escapeXml(img.title)}</image:title>\n    </image:image>`
    )
    .join('\n');

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
    '        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    '  <url>',
    `    <loc>${escapeXml(siteUrl)}/</loc>`,
    `    <lastmod>${escapeXml(lastmod)}</lastmod>`,
    '    <changefreq>daily</changefreq>',
    '    <priority>1.0</priority>',
    imageTags,
    '  </url>',
    '  <url>',
    `    <loc>${escapeXml(siteUrl)}/spare-parts</loc>`,
    `    <lastmod>${escapeXml(lastmod)}</lastmod>`,
    '    <changefreq>weekly</changefreq>',
    '    <priority>0.9</priority>',
    '  </url>',
    '</urlset>',
    ''
  ].join('\n');
}

async function main() {
  const siteUrl = normalizeBaseUrl(
    process.env.SITE_URL ||
      process.env.VERCEL_PROJECT_PRODUCTION_URL ||
      process.env.APP_URL ||
      DEFAULT_SITE_URL
  );
  const heroImageUrl = await fetchPublicHeroImageUrl();
  const robots = buildRobotsTxt(siteUrl);
  const sitemap = buildSitemapXml(siteUrl, { heroImageUrl });

  const targets = [
    ROOT,
    path.join(ROOT, 'public'),
    path.join(ROOT, 'bytebay-parts', 'bytebay-parts')
  ];
  for (const dir of targets) {
    if (fs.existsSync(dir)) {
      fs.writeFileSync(path.join(dir, 'robots.txt'), robots, 'utf8');
      fs.writeFileSync(path.join(dir, 'sitemap.xml'), sitemap, 'utf8');
    }
  }
  console.log(`Generated robots.txt and sitemap.xml for ${siteUrl}`);
}

if (require.main === module) {
  main().catch((err) => {
    console.error('Failed to generate SEO files:', err);
    process.exitCode = 1;
  });
}

module.exports = { buildRobotsTxt, buildSitemapXml, normalizeBaseUrl };
