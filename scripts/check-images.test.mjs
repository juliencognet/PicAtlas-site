import assert from 'node:assert/strict';
import { test } from 'node:test';
import { imageErrors, removedImages } from './check-images.mjs';

const complete = () => Object.fromEntries(
  ['paysage', 'visage'].flatMap((prefix) =>
    Array.from({ length: 10 }, (_, i) => [`${prefix}-${i}`, { w: 960, h: 640, widths: [480, 960] }]))
);

test('accepte les images présentes dans les deux formats', () => {
  assert.deepEqual(imageErrors(complete(), () => true), []);
});

test('signale une image dynamique absente du manifeste', () => {
  const manifest = complete();
  delete manifest['visage-4'];
  assert.ok(imageErrors(manifest, () => true).includes('Image absente du manifeste : visage-4'));
});

test('signale une variante ou des dimensions manquantes', () => {
  const manifest = complete();
  manifest['cap-carnet'] = { w: 100, h: 100, widths: [] };
  const errors = imageErrors(manifest, (name) => name !== 'paysage-0-480.avif');
  assert.ok(errors.includes('Fichier absent : paysage-0-480.avif'));
  assert.ok(errors.includes('Dimensions invalides : cap-carnet'));
});

test('signale les images publiées dont la source ne serait plus préparée', () => {
  const manifest = complete();
  manifest['atelier-exemple'] = { w: 480, h: 480, widths: [480] };
  assert.deepEqual(removedImages(manifest, Object.keys(complete())), ['atelier-exemple']);
});
