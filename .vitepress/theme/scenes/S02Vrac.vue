<script setup lang="ts">
// Scène 2. Le vrac : 36 photos en tas, puis neuf d'entre elles rejoignent trois cartes d'album (FLIP, cahier § 5).
import { nextTick, onMounted, onBeforeUnmount, ref } from 'vue';
import SceneFrame from '../components/SceneFrame.vue';
import AlbumCard from '../components/AlbumCard.vue';
import Picture from '../components/Picture.vue';
import { albums } from '../data/albums';
import { useLang } from '../composables/useLang';
import { seg, lerp, isPhone, reduced } from '../composables/useScene';
import { rng } from '../composables/seeded';
const { L, T } = useLang();
const frame = ref<HTMLElement>(); const ta = ref<HTMLElement>(); const tb = ref<HTMLElement>(); const row = ref<HTMLElement>();
const pile = ref<HTMLElement[]>([]); const frames = ref<HTMLElement[]>([]);
const ALB = [4, 5, 6].map((i) => albums[i]);   // l'album du milieu (5) ouvre la scène 3
type P = { src: string; w: number; asp: number; x: number; y: number; r: number; depth: number; slot: number; pos: string };
const items = ref<P[]>([]);
let end: { x: number; y: number; w: number }[] = [];
let vw = 0, vh = 0, last = 0;

function build() {
  vw = innerWidth; vh = innerHeight;
  const phone = isPhone(); const n = phone ? 18 : 36; const rnd = rng(20261219);
  const srcs: string[] = []; for (let k = 0; k < 40; k++) srcs.push(k % 20 < 10 ? `paysage-${k % 10}` : `visage-${k % 10}`);
  // les neuf photos qui rejoignent les albums : les trois photos de chacun des trois albums
  const chosen = ALB.flatMap((a) => a.shots);
  const out: P[] = [];
  for (let i = 0; i < n; i++) {
    const sel = i < 9; const src = sel ? chosen[i] : srcs[(i * 7) % srcs.length];
    const face = src.startsWith('visage');
    const w = sel ? (phone ? 120 : 150 + rnd() * 50) : 120 + rnd() * 140;
    let x = 0, y = 0, ok = false;
    for (let t = 0; t < 40 && !ok; t++) {   // un vide au centre pour le titre : ellipse 46 % × 30 %
      x = rnd() * (vw - w); y = rnd() * (vh - w * 0.8);
      const dx = (x + w / 2 - vw / 2) / (vw * 0.23), dy = (y + w * 0.4 - vh / 2) / (vh * 0.15);
      ok = dx * dx + dy * dy > 1;
    }
    out.push({ src, w, asp: sel ? 1.185 : face ? 1 : 1.4, x, y, r: (rnd() - 0.5) * 36, depth: 20 + rnd() * 40, slot: sel ? i : -1, pos: `${30 + rnd() * 40}% ${30 + rnd() * 40}%` });
  }
  items.value = out;
}
function measureEnd() {
  const f = frame.value!.getBoundingClientRect(); end = [];
  const slots = row.value!.querySelectorAll<HTMLElement>('.ashot');
  slots.forEach((s) => { const r = s.getBoundingClientRect(); end.push({ x: r.left - f.left + r.width / 2, y: r.top - f.top + r.height / 2, w: r.width }); });
}
function apply(p: number) {
  last = p;
  const phone = isPhone();
  if (ta.value) { ta.value.style.opacity = String(1 - seg(p, 0.35, 0.45)); }
  if (tb.value) { const o = seg(p, 0.55, 0.7); tb.value.style.opacity = String(o); tb.value.style.marginTop = `${(1 - o) * 24}px`; }
  const breath = seg(p, 0.1, 0.4);
  const cards = row.value; if (cards) { cards.style.opacity = String(seg(p, 0.5, 0.8)); cards.classList.toggle('named', p > 0.82); cards.style.setProperty('--tn', String(seg(p, 0.82, 0.92))); }
  items.value.forEach((it, i) => {
    const el = pile.value[i]; if (!el) return;
    const fr = frames.value[i];
    let tx = it.x, ty = it.y - breath * it.depth, rot = it.r, sc = 1, op = it.depth > 45 ? 0.45 : 1;
    if (it.slot >= 0 && end[it.slot] && end[it.slot].w > 0) {
      const t = seg(p, 0.40 + 0.015 * it.slot, 0.82);
      const e = end[it.slot]; const sc1 = e.w / it.w;
      tx = lerp(it.x, e.x - it.w / 2, t); ty = lerp(it.y - breath * it.depth, e.y - it.w / it.asp / 2, t);
      rot = lerp(it.r, 0, t); sc = lerp(1, sc1, t); op = lerp(op, 1, t);
      if (fr) fr.style.opacity = String(1 - t);
    } else {
      const t = seg(p, 0.40, 0.72); sc = lerp(1, 0.7, t); op = op * (1 - t);
    }
    el.style.transform = `translate(${tx}px,${ty}px) rotate(${rot}deg) scale(${sc})`; el.style.opacity = String(op);
  });
}
function onResize() { build(); nextTick(() => { measureEnd(); apply(last); }); }
onMounted(async () => { build(); await nextTick(); measureEnd(); apply(reduced() ? 1 : 0); addEventListener('resize', onResize); });
onBeforeUnmount(() => removeEventListener('resize', onResize));
</script>
<template>
  <SceneFrame id="decouvrir" :h="3" :h-phone="3" :label="T.s2.alt" @progress="apply">
    <div ref="frame" class="s2">
      <div ref="row" class="s2-row">
        <AlbumCard v-for="(a, k) in ALB" :key="k" :name="a.name[L]" :month="a.month[L]" :shots="a.shots" slots />
      </div>
      <div v-for="(it, i) in items" :key="i" :ref="(e) => { if (e) pile[i] = e as HTMLElement; }" class="s2-ph" :style="{ width: it.w + 'px', height: it.w / it.asp + 'px', zIndex: it.slot >= 0 ? 5 : (it.depth > 45 ? 1 : 3) }">
        <span :ref="(e) => { if (e) frames[i] = e as HTMLElement; }" class="s2-fr" />
        <Picture :name="it.src" :pos="it.pos" sizes="260px" :alt="''" />
      </div>
      <h2 ref="ta" class="t-scene s2-t s2-a"><span class="mark" v-html="T.s2.a" /></h2>
      <h2 ref="tb" class="t-scene s2-t s2-b"><span class="mark" v-html="T.s2.b" /></h2>
    </div>
  </SceneFrame>
</template>
<style>
.s2{position:absolute;inset:0}
.s2-ph{position:absolute;left:0;top:0;transform-origin:50% 50%;background:#2a2d33;will-change:transform,opacity}
.s2-ph img{position:relative;z-index:1}
.s2-ph .pic{display:contents}
.s2-fr{position:absolute;inset:-4px;background:#fff;box-shadow:0 12px 30px rgb(0 0 0/.5)}
.s2-row{position:absolute;left:50%;top:50%;transform:translate(-50%,-42%);display:flex;gap:20px;width:min(86vw,1200px);opacity:0}
.s2-row .acard{flex:1}
.s2-row .ptitle{opacity:var(--tn,0)}
.s2-t{position:absolute;left:50%;width:min(14em,92vw);text-align:center;margin:0;z-index:9;transform:translateX(-50%)}
.s2-a{top:50%;margin-top:-1em}.s2-b{top:11%;opacity:0}
/* fond « marqueur » : le titre se détache des photos qui passent dessous */
.s2-t .mark{background:rgb(13 16 22/.82);padding:.04em .28em .1em;line-height:1.3;border-radius:.12em;-webkit-box-decoration-break:clone;box-decoration-break:clone;box-shadow:0 0 0 .04em rgb(13 16 22/.82)}
@media (max-width:760px){.s2-row{flex-direction:column;width:70vw;gap:12px;transform:translate(-50%,-38%)}.s2-row .acard:nth-child(n+3){display:none}.s2-b{top:8%}}
</style>
