// Build the static project for the URL assigned by GitHub Pages.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const site = new URL(process.env.SITE_URL);
const prefix = site.pathname.replace(/\/$/, '');
await import('./build.mjs');
if (prefix) {
  const files = await readdir('dist', { recursive: true });
  for (const file of files.filter(f => /\.(html|css|xml|txt)$/.test(f))) {
    const filename = path.join('dist', file);
    const original = await readFile(filename, 'utf8');
    // The main builder emits host-root URLs for standalone domains.
    const scoped = original
      .replaceAll(site.origin + '/', site.origin + prefix + '/')
      .replaceAll('"url":"' + site.origin + '"', '"url":"' + site.origin + prefix + '/"')
      .replace(/(\b(?:href|src|srcset|action)="|\burl\(['"]?|;url=)\/(?!\/)/g, '$1' + prefix + '/');
    if (scoped !== original) await writeFile(filename, scoped);
  }
}
