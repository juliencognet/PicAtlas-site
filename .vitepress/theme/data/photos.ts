import { BASE } from '../composables/base';
import images from './images.json';
export const img = images as Record<string, { w: number; h: number; widths: number[] }>;
export const PAYSAGES = Array.from({ length: 10 }, (_, i) => `paysage-${i}`);
export const VISAGES = Array.from({ length: 10 }, (_, i) => `visage-${i}`);
export const srcset = (name: string, fmt: 'avif' | 'webp') => (img[name]?.widths ?? []).map((w) => `${BASE}/img/${name}-${w}.${fmt} ${w}w`).join(', ');
export const fallback = (name: string) => { const ws = img[name]?.widths ?? [960]; return `${BASE}/img/${name}-${ws.includes(960) ? 960 : ws[ws.length - 1]}.webp`; };