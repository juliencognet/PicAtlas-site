<script setup lang="ts">
// Scène 5. Les proches : douze portraits se rangent en trois cercles de relations (cahier § 5, forme de la carte des cercles).
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue';
import SceneFrame from '../components/SceneFrame.vue';
import Picture from '../components/Picture.vue';
import { useLang } from '../composables/useLang';
import { seg, lerp, isPhone, reduced } from '../composables/useScene';
import { rng } from '../composables/seeded';
const { T } = useLang();
// personne -> cercles (le troisième portrait est commun aux deux premiers cercles, le sixième aux deux derniers)
const CIRCLES = [[0, 1, 2, 3], [3, 4, 5, 6], [6, 7, 8, 9]];
const COLORS = ['var(--cc-family)', 'var(--cc-friends)', 'var(--cc-colleagues)'];
const els = ref<HTMLElement[]>([]); const names = ref<HTMLElement[]>([]); const labels = ref<HTMLElement[]>([]); const rings = ref<SVGElement[]>([]); const link = ref<SVGLineElement>();
const title = ref<HTMLElement>(); const svg = ref<SVGElement>();
let start: { x: number; y: number; s: number }[] = [], endp: { x: number; y: number }[] = [], centers: { x: number; y: number; r: number }[] = [];
let W = 0, H = 0, last = 0;
const count = () => (isPhone() ? 8 : 10);
function layout() {
  W = innerWidth; H = innerHeight; const phone = isPhone(); const rnd = rng(77);
  const r = phone ? Math.min(W * 0.34, H * 0.17) : Math.min(W * 0.14, H * 0.27);
  centers = phone ? [{ x: W / 2, y: H * 0.38, r }, { x: W / 2, y: H * 0.38 + r * 1.5, r }, { x: -999, y: -999, r }] : [
    { x: W / 2 - r * 1.8, y: H * 0.54, r }, { x: W / 2, y: H * 0.54, r }, { x: W / 2 + r * 1.8, y: H * 0.54, r }];
  const nodes = phone ? 8 : 10; endp = new Array(10).fill(null).map(() => ({ x: W / 2, y: H / 2 }));
  // portraits sur l'anneau : les personnes communes à l'intersection de deux anneaux
  const place = (ci: number, ids: number[], a0: number) => ids.forEach((id, k) => { const a = a0 + (k * 2 * Math.PI) / ids.length; endp[id] = { x: centers[ci].x + r * Math.cos(a), y: centers[ci].y + r * Math.sin(a) }; });
  const shared = (c1: number, c2: number) => { const dx = centers[c2].x - centers[c1].x, dy = centers[c2].y - centers[c1].y, d = Math.hypot(dx, dy), a = Math.atan2(dy, dx), h = Math.acos(d / (2 * r)); return [a + h, a - h]; };
  if (!phone) {
    const s01 = shared(0, 1)[1], s12 = shared(1, 2)[1];   // vers le haut (angles négatifs)
    place(0, [3, 0, 1, 2], s01 + 0); const pt = (c: number, a: number) => ({ x: centers[c].x + r * Math.cos(a), y: centers[c].y + r * Math.sin(a) });
    endp[3] = pt(0, s01);
    [0, 1, 2].forEach((id, k) => (endp[id] = pt(0, s01 + (k + 1) * (Math.PI * 2 * 0.2 + 0.3) * 1.15)));
    endp[4] = pt(1, s01 + Math.PI * 0.55 * -1 + Math.PI * 1.2); endp[5] = pt(1, Math.PI * 0.5); endp[6] = pt(1, s12);
    endp[7] = pt(2, s12 + 1.5); endp[8] = pt(2, s12 + 3.0); endp[9] = pt(2, s12 + 4.5);
    link.value?.setAttribute('x1', String(centers[0].x)); link.value?.setAttribute('x2', String(centers[1].x)); link.value?.setAttribute('y1', String(centers[0].y - r - 28)); link.value?.setAttribute('y2', String(centers[1].y - r - 28));
  } else {
    const s = shared(0, 1)[0];
    place(0, [3, 0, 1, 2], s); place(1, [3, 4, 5, 6], s + Math.PI);
    const pt = (c: number, a: number) => ({ x: centers[c].x + r * Math.cos(a), y: centers[c].y + r * Math.sin(a) }); endp[3] = pt(0, s);
    endp[6] = pt(1, s + Math.PI + 1.2); endp[7] = pt(1, s + Math.PI + 2.4);
  }
  start = Array.from({ length: 10 }, (_, i) => {
    const sz = 88 + rnd() * 60; let x = 0, y = 0;
    for (let t = 0; t < 30; t++) { x = rnd() * (W - sz); y = rnd() * (H - sz); if (Math.abs(x + sz / 2 - W / 2) > W * 0.2 || Math.abs(y + sz / 2 - H * 0.2) > H * 0.2) break; }
    return { x, y, s: sz };
  });
  rings.value.forEach((rg, c) => { if (!rg) return; rg.setAttribute('cx', String(centers[c].x)); rg.setAttribute('cy', String(centers[c].y)); rg.setAttribute('r', String(r)); });
  void nodes; apply(last);
}
const SZ = 96;
function apply(p: number) {
  last = p; const phone = isPhone();
  title.value!.style.opacity = String(1 - seg(p, 0.1, 0.25) * 0.0);
  const sh = phone ? [3] : [3, 6];
  for (let i = 0; i < 10; i++) {
    const el = els.value[i]; if (!el) continue;
    if (phone && i > 7) { el.style.opacity = '0'; continue; }
    const t = seg(p, 0.15 + i * 0.02, 0.55); const s0 = start[i]; const e = endp[i];
    const sz = lerp(s0.s, SZ, t); const x = lerp(s0.x + s0.s / 2, e.x, t), y = lerp(s0.y + s0.s / 2, e.y, t);
    el.style.width = el.style.height = SZ + 'px'; el.style.transform = `translate(${x - SZ / 2}px,${y - SZ / 2}px) scale(${sz / SZ})`;
    const lit = seg(p, 0.72, 0.9); const isShared = sh.includes(i);
    el.style.boxShadow = isShared && lit > 0 ? `0 0 0 ${3 * lit}px #ffb98f` : 'none'; el.style.opacity = '1';
    const nm = names.value[i]; if (nm) { nm.style.opacity = String(seg(p, 0.55, 0.7)); nm.style.transform = `translate(${x - 40}px,${y + SZ / 2 + 6}px)`; }
  }
  rings.value.forEach((rg, c) => { if (!rg) return; const on = !(phone && c === 2); rg.style.opacity = on ? String(seg(p, 0.15, 0.55)) : '0'; });
  labels.value.forEach((lb, c) => { if (!lb) return; const o = seg(p, 0.55, 0.7); lb.style.opacity = String(phone && c === 2 ? 0 : o); const cc = centers[c]; lb.style.transform = `translate(${cc.x - 80}px,${cc.y - cc.r - 52}px)`; });
  if (link.value) link.value.style.opacity = String(phone ? 0 : seg(p, 0.72, 0.9));
}
function onResize() { layout(); }
onMounted(async () => { await nextTick(); layout(); apply(reduced() ? 1 : 0); addEventListener('resize', onResize); });
onBeforeUnmount(() => removeEventListener('resize', onResize));
</script>
<template>
  <SceneFrame :h="2.6" :h-phone="2.6" @progress="apply">
    <svg ref="svg" class="s5-svg" aria-hidden="true">
      <circle v-for="(c, k) in CIRCLES" :key="k" :ref="(e) => { if (e) rings[k] = e as SVGElement; }" class="s5-ring" :style="{ stroke: COLORS[k] }" :cx="0" :cy="0" :r="0" />
      <line ref="link" class="s5-link" x1="0" y1="0" x2="0" y2="0" />
    </svg>
    <div v-for="i in 10" :key="i" :ref="(e) => { if (e) els[i - 1] = e as HTMLElement; }" class="s5-p" :style="{ zIndex: 3 }"><Picture :name="'visage-' + (i - 1)" sizes="150px" alt="" /></div>
    <span v-for="(n, i) in T.s5.names" :key="'n' + i" :ref="(e) => { if (e) names[i] = e as HTMLElement; }" class="s5-n">{{ n }}</span>
    <span v-for="(n, i) in T.s5.circles" :key="'c' + i" :ref="(e) => { if (e) labels[i] = e as HTMLElement; }" class="s5-l" :style="{ color: COLORS[i] }">{{ n }}</span>
    <div ref="title" class="s5-title"><h2 class="t-scene" v-html="T.s5.title" /><p class="lede">{{ T.s5.lede }}</p></div>
  </SceneFrame>
</template>
<style>
.s5-svg{position:absolute;inset:0;width:100%;height:100%}
.s5-ring{fill:none;stroke-width:1.5;opacity:0}
.s5-link{stroke:var(--glow);stroke-width:1.5;opacity:0}
.s5-p{position:absolute;left:0;top:0;border-radius:50%;overflow:hidden;will-change:transform;background:#2a2d33}
.s5-n{position:absolute;left:0;top:0;width:80px;text-align:center;font:500 15px var(--sans);opacity:0}
.s5-l{position:absolute;left:0;top:0;width:160px;text-align:center;font:400 28px var(--serif);opacity:0}
.s5-title{position:absolute;left:0;right:0;top:7%;text-align:center;padding:0 var(--pad);z-index:1;pointer-events:none}
.s5-title .lede{margin-left:auto;margin-right:auto}.s5-title .t-scene{margin:0 auto;font-size:clamp(34px,4.6vw,72px)}
</style>
