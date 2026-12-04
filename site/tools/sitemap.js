#!/usr/bin/env node
// Writes site/sitemap.xml from profile.js (siteUrl), posts.js and projects.js.
// Runs in the deploy workflow; you can also run it locally:  node site/tools/sitemap.js
// Submit <siteUrl>sitemap.xml once in Google Search Console.
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const SITE = path.resolve(__dirname, '..');
const sandbox = { window: {} };
vm.createContext(sandbox);
for (const f of ['profile.js', 'projects.js', 'posts.js']) {
  vm.runInContext(fs.readFileSync(path.join(SITE, f), 'utf8'), sandbox, { filename: f });
}
const { PROFILE = {}, PROJECTS = [], POSTS = [] } = sandbox.window;
const base = String(PROFILE.siteUrl || '').replace(/\/?$/, '/');
if (!/^https?:\/\//.test(base)) {
  console.error('sitemap: set siteUrl in profile.js');
  process.exit(1);
}

const xmlEsc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// Post dates are 'YYYY-MM' or 'YYYY-MM-DD'; lastmod needs a full date.
const day = (d) => (/^\d{4}-\d{2}$/.test(d || '') ? `${d}-01` : d);

const urls = [
  { loc: '' },
  { loc: 'blog.html' },
  { loc: 'projects.html' },
  ...POSTS.map((p) => ({ loc: p.url, lastmod: day(p.date) })),
  ...PROJECTS.map((p) => ({ loc: `project.html?id=${encodeURIComponent(p.id)}` })),
];

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map((u) => `  <url><loc>${xmlEsc(base + u.loc)}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`)
  .join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(SITE, 'sitemap.xml'), xml);
console.log(`sitemap: ${urls.length} URLs -> site/sitemap.xml`);
