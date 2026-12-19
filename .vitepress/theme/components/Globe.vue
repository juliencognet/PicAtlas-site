<script setup lang="ts">
import { BASE } from '../composables/base';
// Le globe de l'ouverture : terres en points, orthographique, rotation lente vers l'ouest, douze voyages et leurs photos (cahier § 5, scène 1).
// `still` : image immobile (mouvement réduit, scène 10) ; `popups` : les photos qui s'ouvrent au-dessus des voyages.
import { onBeforeUnmount, onMounted, ref } from 'vue';
import points from '../data/globe-points.json';
import { reduced } from '../composables/useScene';
const props = defineProps<{ still?: boolean; popups?: boolean; horizon?: number; phoneHorizon?: number; spin?: number; avoid?: () => HTMLElement | undefined | null }>();
const canvas = ref<HTMLCanvasElement>();
const host = ref<HTMLElement>();
const cards = ref<HTMLElement[]>([]);
const VOYAGES: [number, number][] = [[2.3, 48.9], [-73.9, 40.7], [139.7, 35.7], [151.2, -33.9], [-43.2, -22.9], [18.4, -33.9], [55.5, -21.1], [12.5, 41.9], [-122.4, 37.8], [72.8, 19.1], [-0.1, 51.5], [100.5, 13.8],
  [-9.1, 38.7], [-21.9, 64.1], [-8, 31.6], [29, 41], [31.2, 30], [36.8, -1.3], [115.2, -8.7], [-123.1, 49.3], [-99.1, 19.4], [-77, -12], [10.7, 59.9], [135.8, 35]];
const D2R = Math.PI / 180;
// Pour que des photos soient toujours à portée sous les boutons, on ajoute aux villes des points de terre répartis sur
// tout le globe (échantillonnage du plus éloigné, déterministe) : chacun porte une photo, comme un voyage.
(function spread() {
  if (!props.popups) return;
  const P = points as unknown as number[]; const cand: [number, number][] = [];
  for (let i = 0; i < P.length; i += 2) { const la = P[i + 1] / 10; if (la > -58 && la < 72) cand.push([P[i] / 10, la]); }
  const v = ([lo, la]: [number, number]) => [Math.cos(la * D2R) * Math.cos(lo * D2R), Math.cos(la * D2R) * Math.sin(lo * D2R), Math.sin(la * D2R)];
  const cv = cand.map(v); const best = new Float32Array(cand.length).fill(-2);
  const upd = (u: number[]) => { for (let i = 0; i < cv.length; i++) { const d = cv[i][0] * u[0] + cv[i][1] * u[1] + cv[i][2] * u[2]; if (d > best[i]) best[i] = d; } };
  VOYAGES.forEach((c) => upd(v(c)));
  for (let n = 0; n < 70; n++) { let k = 0; for (let i = 1; i < cv.length; i++) if (best[i] < best[k]) k = i; VOYAGES.push(cand[k]); upd(cv[k]); }
})();
let raf = 0, last = 0, lam0 = 20, running = false, io: IntersectionObserver | null = null, W = 0, H = 0, dpr = 1;
const TILT = -36 * D2R;   // la calotte visible montre les latitudes moyennes (35 à 55 degrés nord)

function geom() {
  const phone = W < 760;
  const hz = (phone ? props.phoneHorizon ?? 0.7 : props.horizon ?? 0.62) * H;
  const R = (phone ? W * 1.9 : Math.max(W * 1.2, 1500)) / 2;
  return { R, cx: W / 2, cy: hz + R, hz };
}
function project(lon: number, lat: number, g: ReturnType<typeof geom>) {
  const l = (lon - lam0) * D2R, f = lat * D2R;
  const z = Math.sin(TILT) * Math.sin(f) + Math.cos(TILT) * Math.cos(f) * Math.cos(l);
  const x = Math.cos(f) * Math.sin(l);
  const y = Math.cos(TILT) * Math.sin(f) - Math.sin(TILT) * Math.cos(f) * Math.cos(l);
  return { sx: g.cx + g.R * x, sy: g.cy - g.R * y, z };
}
function draw() {
  const c = canvas.value; if (!c) return;
  const ctx = c.getContext('2d')!; const g = geom();
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = 'rgb(255 255 255/.34)'.replace('rgb(255 255 255/.34)', 'rgba(255,255,255,.46)');
  const P = points as unknown as number[];
  for (let i = 0; i < P.length; i += 2) {
    const p = project(P[i] / 10, P[i + 1] / 10, g);
    if (p.z > 0.02 && p.sy < H + 4) ctx.fillRect(p.sx - 0.7, p.sy - 0.7, 1.4, 1.4);
  }
  // horizon : un trait fin à 35 %
  ctx.strokeStyle = 'rgba(255,185,143,.35)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(g.cx, g.cy, g.R, Math.PI * 1.2, Math.PI * 1.8); ctx.stroke();
  ctx.fillStyle = '#ffb98f';
  for (const [lo, la] of VOYAGES) { const p = project(lo, la, g); if (p.z > 0.05 && p.sy < H) { ctx.beginPath(); ctx.arc(p.sx, p.sy, 2, 0, 7); ctx.fill(); } }
}
// Les photos restent attachées à leur voyage et tournent avec le globe : seules celles qui sont à l'avant, sous la zone
// à éviter (titre et boutons) et qui ne se chevauchent pas sont montrées ; l'ordre des voyages donne la priorité.
const CW = 104, CH = 70;
function pop() {
  if (!props.popups) return;
  const g = geom(); const hr = host.value!.getBoundingClientRect();
  const av = props.avoid?.(); const minY = av ? av.getBoundingClientRect().bottom - hr.top + 26 : 0;
  const taken: [number, number, number, number][] = [];
  VOYAGES.forEach(([lo, la], k) => {
    const el = cards.value[k]; if (!el) return;
    const p = project(lo, la, g); const sc = 0.72 + 0.28 * Math.min(1, p.z);
    const w = CW * sc, h = CH * sc; const x = p.sx - w / 2, y = p.sy - h - 9;
    let ok = p.z > 0.32 && y > minY && p.sy < H - 18 && x > 6 && x + w < W - 6;
    if (av && p.sy > H - 100 && Math.abs(p.sx - W / 2) < 190) ok = false;   // l'indication « faites défiler » reste libre
    if (ok) for (const r of taken) if (x < r[2] + 10 && x + w > r[0] - 10 && y < r[3] + 10 && y + h > r[1] - 10) { ok = false; break; }
    if (ok) taken.push([x, y, x + w, y + h]);
    el.style.transform = `translate(${x}px,${y}px) scale(${sc})`;
    el.style.opacity = ok ? String(Math.min(1, (p.z - 0.32) / 0.2)) : '0';
  });
}
function frame(t: number) {
  if (!running) return;
  if (last) lam0 -= ((t - last) / 1000) * (props.spin ?? 2.5);   // vers l'ouest : les terres défilent vers la droite... puis la gauche, lentement
  last = t; draw(); pop(); raf = requestAnimationFrame(frame);
}
function size() {
  const r = host.value!.getBoundingClientRect(); W = r.width; H = r.height; dpr = Math.min(2, devicePixelRatio || 1);
  const c = canvas.value!; c.width = Math.round(W * dpr); c.height = Math.round(H * dpr); draw();
}
const popSrc = (k: number) => `${BASE}/img/paysage-${(k * 3 + 1) % 10}-480.webp`;
onMounted(() => {
  size(); addEventListener('resize', size);
  if (props.still || reduced()) { lam0 = 10; draw(); return; }
  io = new IntersectionObserver(([e]) => { running = e.isIntersecting; if (running) { last = 0; raf = requestAnimationFrame(frame); } else cancelAnimationFrame(raf); });
  io.observe(host.value!);
});
onBeforeUnmount(() => { running = false; cancelAnimationFrame(raf); io?.disconnect(); removeEventListener('resize', size); });
</script>
<template>
  <div ref="host" class="globe" aria-hidden="true">
    <canvas ref="canvas" />
    <template v-if="popups"><div v-for="(_, k) in VOYAGES" :key="k" :ref="(e) => { if (e) cards[k] = e as HTMLElement; }" class="gpop"><img :src="popSrc(k)" width="104" height="70" alt="" loading="lazy" /></div></template>
  </div>
</template>
<style>
.globe{position:absolute;inset:0;pointer-events:none}.globe canvas{position:absolute;inset:0;width:100%;height:100%}
.gpop{position:absolute;left:0;top:0;width:104px;height:70px;border:3px solid #fff;border-radius:6px;box-shadow:0 8px 22px rgb(0 0 0/.45);opacity:0;transform-origin:50% 100%;transition:opacity .5s;will-change:transform,opacity}
.gpop::after{content:'';position:absolute;left:50%;top:100%;width:1px;height:9px;background:rgb(255 255 255/.7)}
.gpop img{display:block;width:100%;height:100%;object-fit:cover;border-radius:3px}
</style>
