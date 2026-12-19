<script setup lang="ts">
// Scène 4. Le carnet : la vraie application, quatre plans de « caméra » dans une fenêtre fixe (cahier § 5).
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue';
import SceneFrame from '../components/SceneFrame.vue';
import Picture from '../components/Picture.vue';
import { useLang } from '../composables/useLang';
import { seg, lerp, reduced } from '../composables/useScene';
const { T } = useLang();
// plan : capture, zoom, centre du cadrage (en part de l'image), début et fin (p)
const PLANS = [
  { cap: 'cap-carnet', s: 1, fx: .5, fy: .5, a: .14, b: .32 },
  { cap: 'cap-carnet', s: 1.8, fx: .76, fy: .45, a: .32, b: .52 },
  { cap: 'cap-etapes', s: 1.5, fx: .30, fy: .62, a: .52, b: .72 },
  { cap: 'cap-photo', s: 1, fx: .5, fy: .5, a: .72, b: .88 },
];
const CAPS = ['cap-carnet', 'cap-etapes', 'cap-photo'];
const imgs = ref<HTMLElement[]>([]); const win = ref<HTMLElement>(); const title = ref<HTMLElement>(); const caps = ref<HTMLElement[]>([]); const out = ref<HTMLElement>(); const out2 = ref<HTMLElement>();
let ww = 0, wh = 0, wl = 0, wt = 0, vw = 0, vh = 0;
function measure() { vw = innerWidth; vh = innerHeight; ww = Math.min(1240, vw * (vw < 760 ? 1 : 0.78)); wh = ww * (vw < 760 ? 1.25 : 0.625); wl = (vw - ww) / 2; wt = Math.max(24, (vh - wh) / 2 - 20); }
function cam(plan: typeof PLANS[number], i: number) {
  // l'image est ww x wh ; on la met à l'échelle s autour de (fx, fy) pour que ce point reste au centre de la fenêtre
  const s = plan.s; const tx = (0.5 - plan.fx) * ww * s, ty = (0.5 - plan.fy) * wh * s;
  return { s, tx: Math.max(-(s - 1) * ww / 2, Math.min((s - 1) * ww / 2, tx)), ty: Math.max(-(s - 1) * wh / 2, Math.min((s - 1) * wh / 2, ty)) };
}
function apply(p: number) {
  measure();
  const e = seg(p, 0.0, 0.12);   // le titre occupe d'abord tout l'écran, puis monte
  title.value!.style.opacity = String(1 - seg(p, 0.1, 0.16)); title.value!.style.transform = `translateY(${-seg(p, 0.08, 0.2) * 40}vh)`;
  const enter = seg(p, 0.0, 0.14);
  win.value!.style.transform = `translateY(${(1 - enter) * 100}vh)`;
  // caméra : interpolation entre plans consécutifs (60 % à l'arrêt, le reste en mouvement)
  let cur = PLANS[0]; let idx = 0;
  for (let i = 0; i < PLANS.length; i++) if (p >= PLANS[i].a) { cur = PLANS[i]; idx = i; }
  const next = PLANS[idx + 1];
  const mv = next ? seg(p, cur.b - (cur.b - cur.a) * 0.4, cur.b) : 0;
  const A = cam(cur, idx);
  const B = next && next.cap === cur.cap ? cam(next, idx + 1) : A;
  const ss = lerp(A.s, B.s, mv), tx = lerp(A.tx, B.tx, mv), ty = lerp(A.ty, B.ty, mv);
  // fondus entre captures : au moment où les cadrages coïncident (zoom 1)
  const show = (name: string) => {
    if (idx >= 3) return name === 'cap-photo' ? 1 : 0;
    if (name === cur.cap) return next && next.cap !== cur.cap ? 1 - seg(p, cur.b - 0.01, cur.b + 0.02) : 1;
    if (next && name === next.cap) return seg(p, cur.b - 0.01, cur.b + 0.02);
    return 0;
  };
  CAPS.forEach((c, k) => { const el = imgs.value[k]; if (!el) return; el.style.opacity = String(show(c)); const z = c === (next && next.cap !== cur.cap ? next.cap : cur.cap) && c !== cur.cap ? 1 : 1; void z;
    el.style.transform = c === cur.cap || idx >= 3 ? `translate(${tx}px,${ty}px) scale(${ss})` : 'none'; });
  caps.value.forEach((el, k) => { if (el) el.style.opacity = String(k === idx && p > 0.14 && p < 0.9 ? Math.min(seg(p, PLANS[k].a, PLANS[k].a + 0.04), 1 - seg(p, PLANS[k].b, PLANS[k].b + 0.02) * (k === 3 ? 0 : 1)) : 0); });
  // fin : la photo sort de la fenêtre et remplit l'écran
  const o = seg(p, 0.88, 1);
  const lay = out.value!;
  lay.style.opacity = o > 0 ? '1' : '0';
  const l = wl, t = wt, r = vw - wl - ww, b = vh - wt - wh;
  lay.style.clipPath = `inset(${lerp(t, 0, o)}px ${lerp(r, 0, o)}px ${lerp(b, 0, o)}px ${lerp(l, 0, o)}px round ${lerp(12, 0, o)}px)`;
  const k = Math.max(1, (vw / (ww * 0.62)) * 0.9);
  out2.value!.style.transform = `scale(${lerp(1, k, o)})`;
  out2.value!.style.transformOrigin = `${wl + ww * 0.31}px ${wt + wh * 0.47}px`;
  void e;
}
onMounted(async () => { await nextTick(); measure(); apply(reduced() ? 1 : 0); addEventListener('resize', measure); });
onBeforeUnmount(() => removeEventListener('resize', measure));
</script>
<template>
  <SceneFrame light :h="4.2" :h-phone="3.2" @progress="apply">
    <div ref="title" class="s4-title">
      <h2 class="t-scene" v-html="T.s4.title" />
      <p class="lede">{{ T.s4.lede }}</p>
    </div>
    <div ref="win" class="s4-win">
      <div class="s4-view">
        <div v-for="(c, k) in CAPS" :key="c" :ref="(e) => { if (e) imgs[k] = e as HTMLElement; }" class="s4-img"><Picture :name="c" sizes="(min-width:760px) 78vw, 100vw" fit="cover" :alt="T.s4.caps[k][0]" /></div>
      </div>
    </div>
    <p v-for="(c, k) in T.s4.caps" :key="k" :ref="(e) => { if (e) caps[k] = e as HTMLElement; }" class="s4-cap"><b>{{ c[0] }}</b>{{ c[1] }}</p>
    <div ref="out" class="s4-out"><div ref="out2" class="s4-out2"><div class="s4-view s4-view2"><Picture name="cap-photo" sizes="100vw" fit="cover" alt="" /></div></div></div>
  </SceneFrame>
</template>
<style>
.s4-title{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:0 var(--pad);z-index:3;pointer-events:none}
.s4-title .lede{margin-left:auto;margin-right:auto}
.s4-win{position:absolute;left:50%;top:50%;width:min(1240px,78vw);aspect-ratio:16/10;transform:translateY(100vh);margin-left:calc(min(1240px,78vw) / -2);margin-top:calc(min(1240px,78vw) * -0.3125 - 20px);will-change:transform}
.s4-view{position:relative;width:100%;height:100%;overflow:hidden;border-radius:12px;box-shadow:0 24px 60px rgb(32 28 22/.18);background:#14161b}
.s4-img{position:absolute;inset:0;opacity:0;will-change:transform,opacity}.s4-img:first-child{opacity:1}
.s4-cap{position:absolute;left:0;right:0;bottom:6vh;margin:0;text-align:center;font:400 17px/1.4 var(--sans);color:var(--ink-2);opacity:0}.s4-cap b{font:500 17px var(--sans);color:var(--ink)}
.s4-out{position:absolute;inset:0;opacity:0;pointer-events:none;background:transparent;z-index:2}
.s4-out2{position:absolute;inset:0}
.s4-view2{position:absolute;left:50%;top:50%;width:min(1240px,78vw);aspect-ratio:16/10;height:auto;margin-left:calc(min(1240px,78vw) / -2);margin-top:calc(min(1240px,78vw) * -0.3125 - 20px);border-radius:0;box-shadow:none}
@media (max-width:760px){.s4-win,.s4-view2{width:100vw;aspect-ratio:4/5;margin-left:-50vw;margin-top:-62.5vw}.s4-win .s4-view{border-radius:0}}
@media (prefers-reduced-motion:reduce){.s4-win{transform:none}}
</style>
