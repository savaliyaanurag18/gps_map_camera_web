import { cp, mkdir, rm, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const output = resolve('dist');
await rm(output, {recursive: true, force: true});
await mkdir(output, {recursive: true});
for (const file of ['index.html', 'privacy.html', 'styles.css', 'config.js', 'app.js', 'robots.txt', 'assets']) {
  await cp(file, resolve(output, file), {recursive: true});
}
const siteUrl = process.env.SITE_URL;
if (siteUrl) {
  const url = new URL(siteUrl);
  if (url.protocol !== 'https:') throw new Error('SITE_URL must use HTTPS');
  const base = url.href.replace(/\/$/, '');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${base}/</loc></url><url><loc>${base}/privacy.html</loc></url></urlset>\n`;
  await writeFile(resolve(output, 'sitemap.xml'), xml);
  await writeFile(resolve(output, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${base}/sitemap.xml\n`);
}
console.log('Static site built in website/dist');
