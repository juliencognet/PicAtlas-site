<script setup lang="ts">
// Scène 5. Les proches, en deux temps : (A) PicAtlas reconnaît les visages un par un et leur donne un nom ;
// (B) ces portraits vont se ranger dans leurs cercles de relations, comme sur la carte des cercles de l'application :
// « Nous » au centre, la famille, les amis et les collègues autour ; quelques personnes sont à cheval sur deux cercles.
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue';
import SceneFrame from '../components/SceneFrame.vue';
import Picture from '../components/Picture.vue';
import { useLang } from '../composables/useLang';
import { seg, lerp, isPhone, reduced } from '../composables/useScene';
import { rng } from '../composables/seeded';
const { T } = useLang();
const N = 10;
// cercles, en rayons autour du cercle central : Nous, La famille, Les amis, Les collègues
const CENTERS: [number, number][] = [[0, 0], [-1.5, 0], [1.5, 0], [0, 1.5]];
const COLORS = ['var(--glow)', 'var(--cc-family)', 'var(--cc-friends)', 'var(--cc-colleagues)'];
// place de chaque personne dans la carte (en rayons) ; 2, 7 et 9 sont dans l'intersection de deux cercles
const SPOT: [number, number][] = [[-.2, -.38], [.2, .1], [-.75, 0], [-2.05, -.4], [-2.05, .4], [2.05, -.4], [2.05, .4], [.75, 0], [0, 1.9], [0, .78]];
const SHARED = [2, 7, 9];
const els = ref<HTMLElement[]>([]); const chips = ref<HTMLElement[]>([]); const brs = ref<HTMLElement[]>([]); const rings = ref<SVGElement[]>([]); const labels = ref<HTMLElement[]>([]);
const ta = ref<HTMLElement>(); const tb = ref<HTMLElement>();
let scatter: { x: number; y: number; s: number }[] = [], grid: { x: number; y: number }[] = [], gs = 96, fin: { x: number; y: number }[] = [], fs = 56;
let cen: { x: number; y: number }[] = [], R = 100, W = 0, H = 0, last = 0;
function layout() {
  W = innerWidth; H = innerHeight; const phone = isPhone(); const rnd = rng(77);
  // phase A : une grille de portraits, au centre
  const cols = phone ? 4 : 5; gs = phone ? Math.min(W * 0.2, 76) : Math.min(W * 0.1, H * 0.2, 132);
  const rh = gs + 46, top = H * (phone ? 0.36 : 0.4);
  grid = Array.from({ length: N }, (_, i) => {
    const r = Math.floor(i / cols), inRow = Math.min(cols, N - r * cols), c = i % cols;
    return { x: W / 2 + (c - (inRow - 1) / 2) * (gs + (phone ? 16 : 30)), y: top + gs / 2 + r * rh };
  });
  // phase B : la carte des cercles
  const topB = H * 0.35, avail = H * 0.97 - topB - 40;
  R = Math.max(48, Math.min(avail / 3.5, (W * (phone ? 0.94 : 0.8)) / 5)); fs = Math.max(34, Math.min(R * 0.46, 74));
  const cy = topB + 38 + R;
  cen = CENTERS.map(([ux, uy]) => ({ x: W / 2 + ux * R, y: cy + uy * R }));
  fin = SPOT.map(([ux, uy]) => ({ x: W / 2 + ux * R, y: cy + uy * R }));
  scatter = Array.from({ length: N }, () => {
    const sz = 80 + rnd() * 70; return { x: sz / 2 + rnd() * (W - sz), y: H * 0.34 + sz / 2 + rnd() * (H * 0.6 - sz), s: sz };
  });
  rings.value.forEach((rg, c) => { if (!rg) return; rg.setAttribute('cx', String(cen[c].x)); rg.setAttribute('cy', String(cen[c].y)); rg.setAttribute('r', String(R)); });
  apply(last);
}
function apply(p: number) {
  last = p; if (!cen.length) return;
  const A = 1 - seg(p, 0.54, 0.62), B = seg(p, 0.62, 0.7);
  if (ta.value) { ta.value.style.opacity = String(A); ta.value.style.transform = `translateY(${(1 - A) * -14}px)`; }
  if (tb.value) { tb.value.style.opacity = String(B); tb.value.style.transform = `translateY(${(1 - B) * 14}px)`; }
  for (let i = 0; i < N; i++) {
    const el = els.value[i]; if (!el) continue;
    const t0 = seg(p, 0.02 + i * 0.008, 0.18); const f = seg(p, 0.62 + i * 0.012, 0.84 + i * 0.006);
    const sA = lerp(scatter[i].s, gs, t0);
    const xA = lerp(scatter[i].x, grid[i].x, t0), yA = lerp(scatter[i].y, grid[i].y, t0);
    const x = lerp(xA, fin[i].x, f), y = lerp(yA, fin[i].y, f), sz = lerp(sA, fs, f);
    el.style.transform = `translate(${x - 50}px,${y - 50}px) scale(${sz / 100})`;
    const lit = SHARED.includes(i) ? seg(p, 0.9, 0.98) : 0;
    el.style.boxShadow = lit > 0 ? `0 0 0 ${3 / (sz / 100)}px rgba(255,185,143,${lit})` : 'none';
    // la détection : un cadre qui se pose, puis le nom
    const d0 = 0.2 + i * 0.033; const det = seg(p, d0, d0 + 0.03) * (1 - seg(p, 0.54, 0.6));
    const br = brs.value[i]; if (br) { const bs = sz + 14; br.style.width = br.style.height = bs + 'px'; br.style.transform = `translate(${x - bs / 2}px,${y - bs / 2}px) scale(${lerp(1.25, 1, det)})`; br.style.opacity = String(det); }
    const ch = chips.value[i]; if (ch) { const n = seg(p, d0 + 0.02, d0 + 0.055); ch.style.opacity = String(isPhone() ? n * (1 - f) : n); /* téléphone : les noms laissent la place aux cercles */ ch.style.transform = `translate(${x - 60}px,${y + sz / 2 + 8 + (1 - n) * 8}px)`; }
  }
  rings.value.forEach((rg, c) => { if (rg) rg.style.opacity = String(seg(p, 0.64 + c * 0.03, 0.8 + c * 0.02)); });
  labels.value.forEach((lb, c) => {
    if (!lb) return; const o = seg(p, 0.8 + c * 0.02, 0.9);
    const side = c === 3; lb.style.opacity = String(o); lb.classList.toggle('side', side);
    const cc = cen[c];
    lb.style.transform = side ? `translate(${cc.x + R + 12}px,${cc.y - 16}px)` : `translate(${cc.x - 80}px,${cc.y - R - 34}px)`;
  });
}
function onResize() { layout(); }
onMounted(async () => { await nextTick(); layout(); apply(reduced() ? 1 : 0); addEventListener('resize', onResize); });
onBeforeUnmount(() => removeEventListener('resize', onResize));
</script>
<template>
  <SceneFrame :h="4.4" :h-phone="4" @progress="apply">
    <svg class="s5-svg" aria-hidden="true">
      <circle v-for="(c, k) in CENTERS" :key="k" :ref="(e) => { if (e) rings[k] = e as SVGElement; }" class="s5-ring" :class="{ central: k === 0 }" :style="{ stroke: COLORS[k], fill: COLORS[k] }" :cx="0" :cy="0" :r="0" />
    </svg>
    <div v-for="i in 10" :key="'p' + i" :ref="(e) => { if (e) els[i - 1] = e as HTMLElement; }" class="s5-p"><Picture :name="'visage-' + (i - 1)" sizes="150px" alt="" /></div>
    <div v-for="i in 10" :key="'b' + i" :ref="(e) => { if (e) brs[i - 1] = e as HTMLElement; }" class="s5-br" aria-hidden="true" />
    <span v-for="(n, i) in T.s5.names" :key="'n' + i" :ref="(e) => { if (e) chips[i] = e as HTMLElement; }" class="s5-n">{{ n }}</span>
    <span v-for="(n, i) in T.s5.circles" :key="'c' + i" :ref="(e) => { if (e) labels[i] = e as HTMLElement; }" class="s5-l" :class="{ nous: i === 0 }" :style="{ color: COLORS[i] }">{{ n }}</span>
    <div class="s5-title">
      <div ref="ta" class="s5-ti"><h2 class="t-scene"><span class="mark" v-html="T.s5.titleA" /></h2><p class="lede">{{ T.s5.ledeA }}</p></div>
      <div ref="tb" class="s5-ti b"><h2 class="t-scene"><span class="mark" v-html="T.s5.titleB" /></h2><p class="lede">{{ T.s5.ledeB }}</p></div>
    </div>
  </SceneFrame>
</template>
<style>
.s5-svg{position:absolute;inset:0;width:100%;height:100%}
.s5-ring{fill-opacity:.07;stroke-width:1.6;opacity:0}.s5-ring.central{stroke-width:2.4;fill-opacity:.12}
.s5-p{position:absolute;left:0;top:0;width:100px;height:100px;border-radius:50%;overflow:hidden;will-change:transform;background:#2a2d33;z-index:3;transform-origin:50% 50%}
.s5-br{position:absolute;left:0;top:0;z-index:4;pointer-events:none;opacity:0;will-change:transform;
  --c:var(--glow);background:
    linear-gradient(var(--c),var(--c)) 0 0/16px 2px no-repeat,linear-gradient(var(--c),var(--c)) 0 0/2px 16px no-repeat,
    linear-gradient(var(--c),var(--c)) 100% 0/16px 2px no-repeat,linear-gradient(var(--c),var(--c)) 100% 0/2px 16px no-repeat,
    linear-gradient(var(--c),var(--c)) 0 100%/16px 2px no-repeat,linear-gradient(var(--c),var(--c)) 0 100%/2px 16px no-repeat,
    linear-gradient(var(--c),var(--c)) 100% 100%/16px 2px no-repeat,linear-gradient(var(--c),var(--c)) 100% 100%/2px 16px no-repeat}
.s5-n{position:absolute;left:0;top:0;width:120px;text-align:center;font:500 15px var(--sans);opacity:0;z-index:4;text-shadow:0 1px 6px rgb(0 0 0/.8)}
.s5-n::before{content:'';display:inline-block;width:6px;height:6px;border-radius:50%;background:var(--glow);margin-right:7px;vertical-align:1px}
.s5-l{position:absolute;left:0;top:0;width:160px;text-align:center;font:400 26px var(--serif);opacity:0;z-index:4;text-shadow:0 1px 10px rgb(13 16 22/.9)}
.s5-l.side{text-align:left;width:140px;font-size:22px}.s5-l.nous{font-style:italic;font-size:30px}
.s5-title{position:absolute;left:0;right:0;top:7%;z-index:6;pointer-events:none}
.s5-ti{position:absolute;left:0;right:0;top:0;text-align:center;padding:0 var(--pad)}.s5-ti.b{opacity:0}
.s5-ti .lede{margin-left:auto;margin-right:auto;text-align:center;font-size:clamp(15px,1.3vw,20px);margin-top:14px}
.s5-ti .t-scene{margin:0 auto;font-size:clamp(30px,3.9vw,58px);max-width:18em}
.s5-ti .mark{background:rgb(13 16 22/.8);padding:.04em .26em .1em;line-height:1.3;border-radius:.12em;-webkit-box-decoration-break:clone;box-decoration-break:clone}
@media (max-width:760px){.s5-n{font-size:12px;width:90px}.s5-n::before{display:none}.s5-l{font-size:19px;width:110px}.s5-l.side{width:100px;font-size:16px}.s5-l.nous{font-size:22px}}
</style>
