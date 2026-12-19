// Vérifie qu'aucun lien interne du site construit ne mène nulle part. Lancé après `vitepress build`.
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';

const dist = join(process.cwd(), '.vitepress', 'dist');
const BASE = ('/' + (process.env.BASE_PATH || '/').replace(/^\/+|\/+$/g, '') + '/').replace('//', '/');
const files = [];
(function walk(d) { for (const n of readdirSync(d)) { const p = join(d, n); statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') && files.push(p); } })(dist);

const exists = (url) => {
  const clean = url.split('#')[0].split('?')[0];
  const cand = [join(dist, clean), join(dist, clean, 'index.html'), join(dist, clean + '.html')];
  return cand.some((c) => existsSync(c) && (statSync(c).isFile()));
};
let dead = 0, total = 0;
for (const f of files) {
  const html = readFileSync(f, 'utf8');
  for (const m of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
    let u = decodeURI(m[1]);
    if (u.startsWith('//')) continue;
    if (BASE !== '/') { if (!u.startsWith(BASE)) { dead++; console.error('lien sans préfixe :', u, '← ' + f.replace(dist, '')); continue; } u = '/' + u.slice(BASE.length); }
    if (u.startsWith('/download/')) continue;
    total++;
    if (!exists(u)) { dead++; console.error('lien mort :', u, '← ' + f.replace(dist, '')); }
  }
}
console.log(`${files.length} pages, ${total} liens internes, ${dead} mort(s)`);
process.exit(dead ? 1 : 0);
