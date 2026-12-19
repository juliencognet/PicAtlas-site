<script setup lang="ts">
// Le globe de l'ouverture : terres en points, orthographique, rotation lente vers l'ouest, douze voyages et leurs photos (cahier § 5, scène 1).
// `still` : image immobile (mouvement réduit, scène 10) ; `popups` : les photos qui s'ouvrent au-dessus des voyages.
import { onBeforeUnmount, onMounted, ref } from 'vue';
import points from '../data/globe-points.json';
import { reduced } from '../composables/useScene';
const props = defineProps<{ still?: boolean; popups?: boolean; horizon?: number; phoneHorizon?: number; spin?: number }>();
const canvas = ref<HTMLCanvasElement>();
const host = ref<HTMLElement>();
const shots = ref<{ i: number; x: number; y: number; on: boolean }[]>([{ i: 0, x: 0, y: 0, on: false }, { i: 1, x: 0, y: 0, on: false }]);
const VOYAGES: [number, number][] = [[2.3, 48.9], [-73.9, 40.7], [139.7, 35.7], [151.2, -33.9], [-43.2, -22.9], [18.4, -33.9], [55.5, -21.1], [12.5, 41.9], [-122.4, 37.8], [72.8, 19.1], [-0.1, 51.5], [100.5, 13.8]];
const D2R = Math.PI / 180;
let raf = 0, last = 0, lam0 = 20, running = false, io: IntersectionObserver | null = null, W = 0, H = 0, dpr = 1;
let nextPop = 0, popIdx = 0; const timers: number[] = [];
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
function pop(now: number) {
  if (!props.popups || now < nextPop) return;
  const g = geom(); nextPop = now + 1600;
  let best = -1, bd = 1e9;
  VOYAGES.forEach(([lo, la], k) => { const p = project(lo, la, g); if (p.z > 0.1 && p.sy > 120 && p.sy < H - 40 && shots.value.every((s) => !(s.on && s.i === k))) { const d = Math.abs(p.sx - g.cx); if (d < bd) { bd = d; best = k; } } });
  const slot = shots.value.find((s) => !s.on); if (best < 0 || !slot) return;
  const p = project(VOYAGES[best][0], VOYAGES[best][1], g);
  slot.i = best; slot.x = p.sx; slot.y = p.sy; slot.on = true;
  timers.push(window.setTimeout(() => { slot.on = false; }, 2900));
  popIdx++;
}
function frame(t: number) {
  if (!running) return;
  if (last) lam0 -= ((t - last) / 1000) * (props.spin ?? 2.5);   // vers l'ouest : les terres défilent vers la droite... puis la gauche, lentement
  last = t; draw(); pop(t); raf = requestAnimationFrame(frame);
}
function size() {
  const r = host.value!.getBoundingClientRect(); W = r.width; H = r.height; dpr = Math.min(2, devicePixelRatio || 1);
  const c = canvas.value!; c.width = Math.round(W * dpr); c.height = Math.round(H * dpr); draw();
}
const popSrc = (i: number) => `/img/paysage-${i % 10}-480.webp`;
onMounted(() => {
  size(); addEventListener('resize', size);
  if (props.still || reduced()) { lam0 = 10; draw(); return; }
  io = new IntersectionObserver(([e]) => { running = e.isIntersecting; if (running) { last = 0; raf = requestAnimationFrame(frame); } else cancelAnimationFrame(raf); });
  io.observe(host.value!);
});
onBeforeUnmount(() => { running = false; cancelAnimationFrame(raf); io?.disconnect(); removeEventListener('resize', size); timers.forEach(clearTimeout); });
</script>
<template>
  <div ref="host" class="globe" aria-hidden="true">
    <canvas ref="canvas" />
    <div v-for="(s, k) in shots" :key="k" class="gpop" :class="{ on: s.on }" :style="{ left: s.x - 66 + 'px', top: s.y - 108 + 'px' }">
      <img :src="popSrc(s.i * 3 + k)" width="132" height="88" alt="" />
    </div>
  </div>
</template>
<style>
.globe{position:absolute;inset:0;pointer-events:none}.globe canvas{position:absolute;inset:0;width:100%;height:100%}
.gpop{position:absolute;width:132px;height:88px;border:3px solid #fff;border-radius:6px;overflow:hidden;opacity:0;transform:scale(.6);transform-origin:50% 100%;transition:opacity .4s,transform .5s var(--ease)}
.gpop.on{opacity:1;transform:scale(1)}.gpop img{display:block;width:100%;height:100%;object-fit:cover}
</style>
