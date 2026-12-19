<script setup lang="ts">
// Scène 7. Les livres : six univers se succèdent par balayage, comme une page que l'on tourne (cahier § 5).
import { ref } from 'vue';
import SceneFrame from '../components/SceneFrame.vue';
import Picture from '../components/Picture.vue';
import { useLang } from '../composables/useLang';
import { seg, lerp } from '../composables/useScene';
const { T } = useLang();
const BOOKS = ['album-nomade', 'album-epure', 'album-flow', 'album-instants', 'album-expo', 'album-bd'];
const els = ref<HTMLElement[]>([]); const names = ref<HTMLElement[]>([]); const ticks = ref<HTMLElement[]>([]);
function apply(p: number) {
  const n = BOOKS.length; const q = Math.min(0.9999, Math.max(0, (p - 0.04) / 0.92)) * n;   // une pause en tête et en queue
  const i = Math.floor(q); const f = q - i;
  const mv = seg(f, 0.6, 1);   // 60 % du temps à l'arrêt, 40 % en mouvement
  BOOKS.forEach((_, k) => {
    const el = els.value[k]; if (!el) return;
    let clip = 100, tx = 0, z = 1, vis = 1;
    if (k === i) { z = 1; clip = 0; tx = i < n - 1 ? -8 * mv : 0; }
    else if (k === i + 1) { z = 2; clip = 100 * (1 - mv); tx = 0; if (mv === 0) vis = 0; }
    else if (k < i) { vis = 0; } else { vis = 0; }
    el.style.clipPath = `inset(0 0 0 ${clip}%)`; el.style.transform = `translateX(${tx}%)`; el.style.zIndex = String(z); el.style.visibility = vis ? 'visible' : 'hidden';
    const nm = names.value[k]; if (nm) { const a = k === i ? 1 - mv : k === i + 1 ? mv : 0; nm.style.opacity = String(a); nm.style.transform = `translateY(${(1 - a) * 12}px)`; }
    const tk = ticks.value[k]; if (tk) tk.classList.toggle('on', (mv > 0.5 && k === i + 1) || (mv <= 0.5 && k === i));
  });
  void lerp;
}
</script>
<template>
  <SceneFrame :h="4" :h-phone="3.4" @progress="apply">
    <div class="s7">
      <div class="s7-stage">
        <div v-for="(b, k) in BOOKS" :key="b" :ref="(e) => { if (e) els[k] = e as HTMLElement; }" class="s7-img"><Picture :name="b" sizes="(min-width:760px) 1100px, 100vw" fit="contain" :alt="T.s7.worlds[k]" /></div>
      </div>
      <div class="s7-veil" />
      <div class="s7-text"><h2 class="t-scene" v-html="T.s7.title" /><p class="lede">{{ T.s7.lede }}</p></div>
      <div class="s7-side">
        <span v-for="(w, k) in T.s7.worlds" :key="w" :ref="(e) => { if (e) names[k] = e as HTMLElement; }" class="s7-name">{{ w }}</span>
        <i v-for="(w, k) in T.s7.worlds" :key="'t' + k" :ref="(e) => { if (e) ticks[k] = e as HTMLElement; }" class="s7-tick" />
      </div>
    </div>
  </SceneFrame>
</template>
<style>
.s7{position:absolute;inset:0;background:var(--night)}
.s7-stage{position:absolute;left:50%;top:44%;width:min(1100px,94vw);aspect-ratio:2/1;transform:translate(-50%,-56%)}
.s7-img{position:absolute;inset:0;will-change:clip-path,transform}
.s7-img img{object-fit:contain}
.s7-veil{position:absolute;inset:auto 0 0 0;height:60%;background:linear-gradient(to top,var(--night) 0%,rgb(13 16 22/.85) 25%,transparent 100%);pointer-events:none}
.s7-text{position:absolute;left:var(--pad);bottom:9%;max-width:min(640px,60vw)}
.s7-text .t-scene{font-size:clamp(34px,4.6vw,72px)}
.s7-side{position:absolute;right:var(--pad);bottom:9%;display:flex;flex-direction:column;align-items:flex-end;gap:12px;min-width:240px}
.s7-name{position:absolute;right:0;bottom:30px;font:italic 300 44px/1 var(--serif);color:#fff;opacity:0;white-space:nowrap}
.s7-side{flex-direction:row;gap:8px;align-items:flex-end;justify-content:flex-end;height:80px}
.s7-tick{display:block;width:22px;height:2px;background:rgb(255 255 255/.3);transition:background .3s}.s7-tick.on{background:var(--glow)}
@media (max-width:760px){.s7-stage{top:26%}.s7-text{max-width:none;right:var(--pad);bottom:16%}.s7-side{left:var(--pad);right:auto;bottom:6%;justify-content:flex-start}.s7-name{left:0;right:auto;font-size:32px}}
</style>
