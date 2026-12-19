<script setup lang="ts">
// Scène 8. L'Atelier : deux bandes d'œuvres qui glissent avec le défilement, en sens opposés. Aucun style pop en vitrine.
import { onBeforeUnmount, onMounted, ref } from 'vue';
import Picture from '../components/Picture.vue';
import { img } from '../data/photos';
import { useLang } from '../composables/useLang';
import { registerPass, reduced } from '../composables/useScene';
const { T } = useLang();
const A = ['torn-strates', 'procedes-cyanotype', 'fresques-facades', 'bd-gaufrier', 'sincity-noir', 'nature-fresque', 'planches-polaroids', 'double-horizon'];
const B = ['tresse-partiel', 'torn-archipel', 'irreel-lavande', 'procedes-riso', 'fresques-ecaille', 'bd-envol', 'plis-lateral', 'planches-joiner'];
const NAMES: Record<string, string> = { 'torn-strates': 'Strates', 'procedes-cyanotype': 'Cyanotype', 'fresques-facades': 'Fresque de façades', 'bd-gaufrier': 'Gaufrier', 'sincity-noir': 'Néo-noir', 'nature-fresque': 'Fresque sur la roche', 'planches-polaroids': 'Polaroïds', 'double-horizon': 'Horizon intérieur', 'tresse-partiel': 'Portrait tressé', 'torn-archipel': 'Archipel', 'irreel-lavande': 'Paysage irréel', 'procedes-riso': 'Risographie', 'fresques-ecaille': 'Peinture qui s’écaille', 'bd-envol': 'Envol', 'plis-lateral': 'Photo en plis', 'planches-joiner': 'Joiner' };
const root = ref<HTMLElement>(); const s1 = ref<HTMLElement>(); const s2 = ref<HTMLElement>();
let off = () => {};
onMounted(() => {
  if (reduced()) return;
  off = registerPass(root.value!, (p) => {
    const a = s1.value!, b = s2.value!;
    const ex1 = Math.max(0, a.scrollWidth - innerWidth), ex2 = Math.max(0, b.scrollWidth - innerWidth);
    a.style.transform = `translateX(${-p * ex1}px)`; b.style.transform = `translateX(${-(1 - p) * ex2}px)`;
  });
});
onBeforeUnmount(() => off());
const ar = (n: string) => { const m = img['atelier-' + n]; return m ? m.w / m.h : 1; };
</script>
<template>
  <section ref="root" class="scene s8" :aria-label="T.s8.title.replace(/<[^>]+>/g, '')">
    <div class="s8-head"><h2 class="t-scene" v-html="T.s8.title" /><p class="lede">{{ T.s8.lede }}</p></div>
    <div class="s8-band"><div ref="s1" class="s8-strip"><figure v-for="n in A" :key="n" tabindex="0" :style="{ aspectRatio: ar(n) }"><Picture :name="'atelier-' + n" sizes="(min-width:760px) 420px, 280px" :alt="NAMES[n]" /><figcaption class="cap">{{ NAMES[n] }}</figcaption></figure></div></div>
    <div class="s8-band"><div ref="s2" class="s8-strip"><figure v-for="n in B" :key="n" tabindex="0" :style="{ aspectRatio: ar(n) }"><Picture :name="'atelier-' + n" sizes="(min-width:760px) 420px, 280px" :alt="NAMES[n]" /><figcaption class="cap">{{ NAMES[n] }}</figcaption></figure></div></div>
  </section>
</template>
<style>
.s8{padding:clamp(96px,16vh,200px) 0;display:flex;flex-direction:column;gap:20px;overflow:hidden}
.s8-head{padding:0 var(--pad) 64px;max-width:1200px;margin:0 auto;width:100%}
.s8-band{overflow:hidden}
.s8-strip{display:flex;gap:20px;width:max-content;will-change:transform}
.s8-strip figure{position:relative;margin:0;height:420px;flex:none;overflow:hidden}
.s8-strip figure img{width:100%;height:100%;object-fit:cover}
.s8-strip figcaption{position:absolute;left:0;right:0;bottom:0;padding:32px 16px 14px;background:linear-gradient(to top,rgb(13 16 22/.7),transparent);opacity:0;transition:opacity .25s}
.s8-strip figure:hover figcaption,.s8-strip figure:focus-visible figcaption{opacity:1}
@media (max-width:760px){.s8-strip figure{height:280px}}
@media (prefers-reduced-motion:reduce){.s8-band{overflow-x:auto}}
</style>
