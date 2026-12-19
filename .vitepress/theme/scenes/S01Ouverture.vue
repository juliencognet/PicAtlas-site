<script setup lang="ts">
// Scène 1. L'ouverture : un globe en points, douze voyages, leurs photos (cahier § 5).
import { onBeforeUnmount, onMounted, ref } from 'vue';
import Globe from '../components/Globe.vue';
import { useLang } from '../composables/useLang';
import { clamp01, reduced } from '../composables/useScene';
const { T, pre } = useLang();
const text = ref<HTMLElement>(); const globe = ref<HTMLElement>();
function onScroll() {
  const p = clamp01(scrollY / innerHeight);
  if (text.value) text.value.style.opacity = String(1 - clamp01(p / 0.4));
  if (globe.value) globe.value.style.transform = `translateY(${p * 12}%)`;
}
onMounted(() => { if (!reduced()) { addEventListener('scroll', onScroll, { passive: true }); onScroll(); } });
onBeforeUnmount(() => removeEventListener('scroll', onScroll));
</script>
<template>
  <section class="s1" aria-labelledby="s1t">
    <div ref="globe" class="s1-globe"><Globe popups /></div>
    <div ref="text" class="s1-text">
      <h1 id="s1t" class="t-open s1-in a1" v-html="T.s1.title" />
      <p class="lede s1-in a2">{{ T.s1.lede }}</p>
      <p class="s1-btns s1-in a3"><a class="btn" :href="pre + '/telecharger/'">{{ T.s1.cta }}</a><a class="link" href="#albums">{{ T.s1.more }}</a></p>
    </div>
  </section>
</template>
<style>
.s1{position:relative;height:100svh;min-height:620px;background:var(--night);overflow:hidden}
.s1-globe{position:absolute;inset:0;animation:s1g 1.2s ease both}
.s1-text{position:absolute;left:0;right:0;top:24%;text-align:center;padding:0 var(--pad);display:flex;flex-direction:column;align-items:center;transform:translateY(-12%)}
.s1-text .lede{margin-left:auto;margin-right:auto;text-align:center}
.s1-btns{margin:40px 0 0;display:flex;gap:32px;align-items:center}
.s1-in{opacity:0;animation:s1in .9s var(--ease) both}.s1-in.a1{animation-delay:.3s}.s1-in.a2{animation-delay:.5s}.s1-in.a3{animation-delay:.7s}
@keyframes s1g{from{opacity:0}to{opacity:1}}@keyframes s1in{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:none}}
@media (max-width:760px){.s1-text{top:18%}.s1-btns{flex-direction:column;gap:20px}}
@media (prefers-reduced-motion:reduce){.s1-in,.s1-globe{animation:none;opacity:1}}
.no-js .s1-in{opacity:1;animation:none}
</style>
