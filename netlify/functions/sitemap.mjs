import { readStore } from './_store.mjs';

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export default async (req) => {
  const url = new URL(req.url);
  const baseUrl = url.origin;
  const staticRoutes = ['/', '/blog', '/about', '/contact'];
  const store = readStore();

  const lines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ];

  for (const route of staticRoutes) {
    lines.push('  <url>');
    lines.push(`    <loc>${escapeXml(baseUrl + route)}</loc>`);
    lines.push('    <changefreq>weekly</changefreq>');
    lines.push('  </url>');
  }

  for (const post of store.posts) {
    const lastmod = (post.created_at || '').slice(0, 10) || new Date().toISOString().slice(0, 10);
    lines.push('  <url>');
    lines.push(`    <loc>${escapeXml(`${baseUrl}/post/${post.slug}`)}</loc>`);
    lines.push(`    <lastmod>${lastmod}</lastmod>`);
    lines.push('    <changefreq>monthly</changefreq>');
    lines.push('  </url>');
  }

  lines.push('</urlset>');

  return new Response(lines.join('\n'), {
    status: 200,
    headers: { 'Content-Type': 'application/xml; charset=UTF-8' },
  });
};
