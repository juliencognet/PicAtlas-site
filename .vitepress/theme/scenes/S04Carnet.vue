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
  { cap: 'cap-carnet', s: 1.9, fx: .27, fy: .40, a: .32, b: .52 },   // le panneau de gauche : le voyage, ses jours, ses temps forts (jamais la carte, trop chargée)
  { cap: 'cap-etapes', s: 1.12, fx: .5, fy: .55, a: .52, b: .72 },   // une étape, et sa bulle seule allumée sur la carte
  { cap: 'cap-photo', s: 1, fx: .5, fy: .5, a: .72, b: .88 },
];
const CAPS = ['cap-carnet', 'cap-etapes', 'cap-photo'];
const ease = (t: number) => t * t * (3 - 2 * t);
// trajectoire de la caméra : plan large, zoom sur le panneau, retour au large pendant le fondu, zoom sur l'étape, retour, photo
const KEYS = [
  { p: 0, s: 1, fx: .5, fy: .5 }, { p: 0.30, s: 1, fx: .5, fy: .5 },
  { p: 0.42, s: 1.9, fx: .27, fy: .40 }, { p: 0.52, s: 1.9, fx: .27, fy: .40 },
  { p: 0.64, s: 1, fx: .5, fy: .5 }, { p: 0.68, s: 1, fx: .5, fy: .5 },
  { p: 0.76, s: 1.12, fx: .5, fy: .55 }, { p: 0.80, s: 1.12, fx: .5, fy: .55 },
  { p: 0.88, s: 1, fx: .5, fy: .5 }, { p: 1, s: 1, fx: .5, fy: .5 },
];
const CAPW = [[0.15, 0.28], [0.43, 0.50], [0.69, 0.78], [0.86, 0.9]];   // fenêtres d'affichage des quatre légendes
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
  // caméra continue : une seule trajectoire, adoucie, appliquée à toutes les captures (jamais de saut de cadrage)
  let ki = 0;
  for (let i = 0; i < KEYS.length - 1; i++) if (p >= KEYS[i].p) ki = i;
  const k0 = KEYS[ki], k1 = KEYS[Math.min(ki + 1, KEYS.length - 1)];
  const m = ease(seg(p, k0.p, k1.p));
  const C = cam({ s: lerp(k0.s, k1.s, m), fx: lerp(k0.fx, k1.fx, m), fy: lerp(k0.fy, k1.fy, m) } as typeof PLANS[number], 0);
  const f1 = ease(seg(p, 0.54, 0.66)), f2 = ease(seg(p, 0.78, 0.88));
  const ops = [f1 < 1 ? 1 : 0, f2 < 1 ? f1 : 0, f2];   // la capture du dessous reste pleine jusqu'à ce que celle du dessus la recouvre
  CAPS.forEach((c, k) => { const el = imgs.value[k]; if (!el) return; el.style.opacity = String(ops[k]);
    el.style.transform = `translate(${C.tx}px,${C.ty}px) scale(${C.s})`; });
  caps.value.forEach((el, k) => { if (!el) return; const [a, b] = CAPW[k];
    el.style.opacity = String(Math.min(ease(seg(p, a, a + 0.05)), 1 - ease(seg(p, b, b + 0.04)))); });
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
  <SceneFrame light :h="5" :h-phone="4" @progress="apply">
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
