// Prépare les images du site (AVIF et WebP à plusieurs largeurs), les points du globe, les crédits et le manifeste.
// Lancé avant chaque construction. Sources : le dépôt PicAtlas (variable PICATLAS_REPO, par défaut ../PicAtlas).
// Les sorties sont dans public/img et src-data/ ; elles sont versionnées (elles ne changent que si une source change).
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { removedImages } from './check-images.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const site = path.resolve(here, '..');
const repo = path.resolve(process.env.PICATLAS_REPO || path.join(site, '..', 'PicAtlas'));
const out = path.join(site, 'public', 'img');
const dataDir = path.join(site, '.vitepress', 'theme', 'data');

const WIDTHS = [480, 960, 1600, 2400];
const manifest = {};   // nom -> { w, h, widths }

const photos = path.join(repo, 'storage', 'exemples_creations', 'photos');
const didact = process.env.PICATLAS_CAPTURES || path.join(repo, 'front', 'src', 'assets', 'didacticiel');
const exemples = path.join(repo, 'back', 'app', 'assets', 'creations', 'exemples');
const composer = path.join(repo, 'front', 'src', 'assets', 'composer');

/** nom de sortie -> fichier source, recadrage facultatif { cx, cy, s } (centre et côté en part de la hauteur) */
const jobs = [];
const add = (name, file, crop) => jobs.push({ name, file, crop });

const PAYSAGES = ['1YQDhLtB9yU', '73F4pKoUkM0', 'KMn4VEeEPR8', 'L6-l45Y_om0', 'M6XC789HLe8', 'RN6ts8IZ4_0', 'd7Bvh_2cFnA', 'm3GnbH5afbY', 'mmcSaJrRuCM', 'vMUWnbJ5-90'];
PAYSAGES.forEach((id, i) => add(`paysage-${i}`, path.join(photos, `paysage_${id}.jpg`)));

// Visages : carrés centrés sur la tête entière (relevés à la main, en part de la hauteur de l'image)
const VISAGES = [
  ['homme_1pLb0DK4_1o', .50, .28, .56], ['homme_DItYlc26zVI', .52, .27, .52], ['homme_rifCUO-4X8k', .50, .27, .52],
  ['homme_vhj1DvszLZU', .50, .26, .20], ['homme_wYvCXc-xUTg', .60, .20, .34], ['portrait_ATtjo4H4Qng', .53, .30, .34],
  ['portrait_DQjWG8NBGWg', .42, .36, .62], ['portrait_pZel5E94A1g', .46, .42, .56], ['portrait_yi3HZQNjWOY', .50, .40, .60],
  ['portrait_ov150m0K7Ag', .48, .40, .60],
];
VISAGES.forEach(([id, cx, cy, s], i) => add(`visage-${i}`, path.join(photos, `${id}.jpg`), { cx, cy, s }));

// Captures du didacticiel (celles que la vitrine retient)
for (const n of ['02-explorer', '03-albums', '04-recherche', '05-carnet', '06-etapes', '07-photo', '08-crans', '09-retouche', '10-modifier', '11-activites',
  '12-famille', '16-carte-cercles', '17-phototheque', '18-themes', '19-voyages', '20-chercher', '23-detection', '24-menu', '01-page-accueil', '21-composer']) {
  const f = ['.jpg', '.png'].map((e) => path.join(didact, n + e)).find(fs.existsSync) || path.join(didact, n + '.jpg');
  add(`cap-${n.replace(/^\d+-/, '')}`, f);
}
// Captures propres au site (captures/, versionnées) : l'éditeur de livre et le studio photo, en 2400 × 1500
const propres = path.join(site, 'captures');
for (const f of fs.readdirSync(propres).filter((x) => x.endsWith('.jpg'))) add(`cap-${f.replace('.jpg', '')}`, path.join(propres, f));
// Exemples de l'Atelier (jamais de style pop en vitrine)
for (const f of fs.readdirSync(exemples).filter((x) => x.endsWith('.jpg') && !x.startsWith('pop--'))) add(`atelier-${f.replace('.jpg', '').replace('--', '-')}`, path.join(exemples, f));
// Livres : doubles pages d'exemple
for (const f of fs.readdirSync(composer).filter((x) => /^album-.*\.jpg$/.test(x))) add(f.replace('.jpg', ''), path.join(composer, f));
// Logo
add('logo', path.join(repo, 'front', 'src', 'assets', 'logo.png'));

const missing = jobs.filter(({ file }) => !fs.existsSync(file));
if (missing.length) {
  throw new Error(`Images sources manquantes :\n${missing.map(({ name, file }) => `  ${name} : ${file}`).join('\n')}`);
}
const manifestFile = path.join(dataDir, 'images.json');
if (fs.existsSync(manifestFile)) {
  const previous = JSON.parse(fs.readFileSync(manifestFile, 'utf8'));
  const removed = removedImages(previous, jobs.map(({ name }) => name));
  if (removed.length) throw new Error(`Images précédemment publiées sans source : ${removed.join(', ')}`);
}

fs.mkdirSync(out, { recursive: true });
fs.mkdirSync(dataDir, { recursive: true });
const licenseSource = path.join(repo, 'packaging', 'LICENSE.txt');
const licensePublicDir = path.join(site, 'public', 'download');
if (fs.existsSync(licenseSource)) {
  fs.mkdirSync(licensePublicDir, { recursive: true });
  fs.copyFileSync(licenseSource, path.join(licensePublicDir, 'LICENSE.txt'));
  console.log('licence : synchronisée depuis packaging/LICENSE.txt');
}

const thirdPartySource = path.join(repo, 'build', 'THIRD_PARTY_NOTICES.txt');
if (fs.existsSync(thirdPartySource)) {
  fs.mkdirSync(licensePublicDir, { recursive: true });
  fs.copyFileSync(thirdPartySource, path.join(licensePublicDir, 'THIRD_PARTY_NOTICES.txt'));
  console.log('avis tiers : synchronisés depuis build/THIRD_PARTY_NOTICES.txt');
}

async function make({ name, file, crop }) {
  let img = sharp(file).rotate();
  const meta = await img.metadata();
  let W = meta.width, H = meta.height;
  if (crop) {
    const side = Math.round(crop.s * H * 2);   // s : demi-côté en part de la hauteur
    const sd = Math.min(side, W, H);
    const left = Math.max(0, Math.min(W - sd, Math.round(crop.cx * W - sd / 2)));
    const top = Math.max(0, Math.min(H - sd, Math.round(crop.cy * H - sd / 2)));
    const buf = await img.extract({ left, top, width: sd, height: sd }).toBuffer();
    img = sharp(buf); W = H = sd;
  }
  const widths = WIDTHS.filter((w) => w <= W);
  if (!widths.length || widths[widths.length - 1] < W) widths.push(W);   // jamais au-delà de la taille réelle
  const src = fs.statSync(file).mtimeMs;
  for (const w of widths) for (const fmt of ['avif', 'webp']) {
    const dst = path.join(out, `${name}-${w}.${fmt}`);
    if (fs.existsSync(dst) && fs.statSync(dst).mtimeMs > src) continue;
    const p = img.clone().resize({ width: w, withoutEnlargement: true });
    await (fmt === 'avif' ? p.avif({ quality: 52, effort: 4 }) : p.webp({ quality: 78 })).toFile(dst);
  }
  manifest[name] = { w: W, h: H, widths };
}
for (const j of jobs) await make(j);
fs.writeFileSync(manifestFile, JSON.stringify(manifest));
console.log(`images : ${Object.keys(manifest).length}`);

// ---------------------------------------------------------------- globe : terres en points, depuis Natural Earth
const globeFile = path.join(dataDir, 'globe-points.json');
if (!fs.existsSync(globeFile)) {
  const g = JSON.parse(fs.readFileSync(path.join(repo, 'storage_demo', 'geo', 'geodata', 'pays.geojson'), 'utf8'));
  const polys = [];
  for (const f of g.features) {
    const geom = f.geometry; if (!geom) continue;
    const list = geom.type === 'Polygon' ? [geom.coordinates] : geom.coordinates;
    for (const poly of list) {
      const ring = poly[0]; let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
      for (const [x, y] of ring) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
      polys.push({ poly, x0, x1, y0, y1 });
    }
  }
  const inRing = (ring, x, y) => { let c = false; for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) { const [xi, yi] = ring[i], [xj, yj] = ring[j]; if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c; } return c; };
  const inside = (x, y) => polys.some((p) => x >= p.x0 && x <= p.x1 && y >= p.y0 && y <= p.y1 && inRing(p.poly[0], x, y) && !p.poly.slice(1).some((h) => inRing(h, x, y)));
  const STEP = 1.5, pts = [];
  for (let lat = -80; lat <= 84; lat += STEP) {
    const k = Math.max(1, Math.cos((lat * Math.PI) / 180)); const dl = STEP / k;
    for (let lon = -180; lon < 180; lon += dl) if (inside(lon, lat)) pts.push(Math.round(lon * 10), Math.round(lat * 10));
  }
  fs.writeFileSync(globeFile, JSON.stringify(pts));
  console.log(`globe : ${pts.length / 2} points, ${fs.statSync(globeFile).size} octets`);
}

// ---------------------------------------------------------------- crédits photo
const creditsCsv = path.join(repo, 'storage', 'exemples_creations', 'credits.csv');
if (fs.existsSync(creditsCsv)) {
  const rows = fs.readFileSync(creditsCsv, 'utf8').split(/\r?\n/).filter(Boolean).map((l) => l.split(';'));
  const used = new Set([...PAYSAGES, ...VISAGES.map((v) => v[0].split('_').slice(1).join('_')), 
    // portraits des captures « Proches » (captures/proches-*.jpg)
    '1pLb0DK4_1o', '4uj3iZ5m084', '62wQhEghaw0', '7YVZYZeITc8', 'ATtjo4H4Qng', 'BOHyxqepP9Y', 'DItYlc26zVI', 'DQjWG8NBGWg', 'EZ4TYgXPNWk', 'HH8vCGu3-HQ', 'ILip77SbmOE', 'RgF5n31aaec', 'YGiy_bPfbtM', 'kU0augaldmk', 'lVhZ0aNzCWg', 'ov150m0K7Ag', 'pZel5E94A1g', 'pp76Y6Fq6xw', 'rifCUO-4X8k', 'rriAI0nhcbc', 'vDnEgKl25lQ', 'vhj1DvszLZU', 'wYvCXc-xUTg', 'yi3HZQNjWOY']);
  const list = rows.filter((r) => used.has(r[1])).map((r) => ({ id: r[1], author: r[2] }));
  fs.writeFileSync(path.join(dataDir, 'credits.json'), JSON.stringify(list, null, 1));
  console.log(`crédits : ${list.length}`);
}

// ---------------------------------------------------------------- manifeste des livrables
const dist = path.join(repo, 'dist');
let latest = null;
if (fs.existsSync(dist)) {
  const dirs = fs.readdirSync(dist).filter((d) => fs.existsSync(path.join(dist, d, 'manifest.json')) && !d.endsWith('-dev')).sort();
  const any = fs.readdirSync(dist).filter((d) => fs.existsSync(path.join(dist, d, 'manifest.json'))).sort();
  latest = (process.env.PICATLAS_VERSION && any.includes(process.env.PICATLAS_VERSION)) ? process.env.PICATLAS_VERSION : (dirs.at(-1) || any.at(-1) || null);
}
if (latest) {
  const m = JSON.parse(fs.readFileSync(path.join(dist, latest, 'manifest.json'), 'utf8'));
  fs.writeFileSync(path.join(dataDir, 'manifest.json'), JSON.stringify(m, null, 1));
  fs.mkdirSync(path.join(site, 'public'), { recursive: true });
  fs.copyFileSync(path.join(dataDir, 'manifest.json'), path.join(site, 'public', 'manifest.json'));
  console.log(`manifeste : ${latest}`);
} else if (!fs.existsSync(path.join(dataDir, 'manifest.json'))) {
  fs.writeFileSync(path.join(dataDir, 'manifest.json'), JSON.stringify({ version: '0.0.0', files: [] }));
  console.warn('aucun manifeste de livrables : page Télécharger sans fichiers');
}
