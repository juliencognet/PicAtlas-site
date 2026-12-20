import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const required = ['paysage', 'visage'].flatMap((prefix) =>
  Array.from({ length: 10 }, (_, i) => `${prefix}-${i}`));

export function removedImages(manifest, names) {
  const available = new Set(names);
  return Object.keys(manifest).filter((name) => !available.has(name));
}

export function imageErrors(manifest, exists) {
  const errors = [];
  for (const name of required) {
    if (!Object.hasOwn(manifest, name)) errors.push(`Image absente du manifeste : ${name}`);
  }
  for (const [name, meta] of Object.entries(manifest)) {
    if (!meta || !Number.isInteger(meta.w) || meta.w <= 0 ||
        !Number.isInteger(meta.h) || meta.h <= 0 ||
        !Array.isArray(meta.widths) || !meta.widths.length ||
        meta.widths.some((w) => !Number.isInteger(w) || w <= 0)) {
      errors.push(`Dimensions invalides : ${name}`);
      continue;
    }
    for (const w of meta.widths) for (const fmt of ['avif', 'webp']) {
      const file = `${name}-${w}.${fmt}`;
      if (!exists(file)) errors.push(`Fichier absent : ${file}`);
    }
  }
  return errors;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const site = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const manifest = JSON.parse(fs.readFileSync(path.join(site, '.vitepress', 'theme', 'data', 'images.json'), 'utf8'));
  const errors = imageErrors(manifest, (name) => fs.existsSync(path.join(site, 'public', 'img', name)));
  if (errors.length) {
    console.error(errors.join('\n'));
    process.exitCode = 1;
  } else console.log(`Images vérifiées : ${Object.keys(manifest).length}`);
}
