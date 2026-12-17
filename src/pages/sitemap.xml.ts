// Sitemap: every public page plus every news post. New pages are listed automatically if they are added to `pages`.
import { site } from '../config/site';
import { posts } from '../lib/news';

const pages = ['/', '/news/', '/tournaments/', '/league/', '/worlds/', '/experimental/', '/mods/'];

export function GET() {
  const urls = [
    ...pages.map((p) => ({ loc: p })),
    ...posts.map((p) => ({ loc: `/news/${p.slug}/`, lastmod: p.date.toISOString().slice(0, 10) })),
  ];
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${new URL(u.loc, site.url).href}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`)
    .join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
}
