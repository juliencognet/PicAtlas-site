<script setup lang="ts">
// Scène 1. L'ouverture : un globe en points, vingt-quatre voyages, leurs photos qui tournent avec lui (cahier § 5).
import { onBeforeUnmount, onMounted, ref } from 'vue';
import Globe from '../components/Globe.vue';
import { useLang } from '../composables/useLang';
import { clamp01, reduced } from '../composables/useScene';
const { T, pre } = useLang();
const text = ref<HTMLElement>(); const globe = ref<HTMLElement>(); const btns = ref<HTMLElement>(); const cue = ref<HTMLElement>();
function onScroll() {
  const p = clamp01(scrollY / innerHeight);
  if (text.value) text.value.style.opacity = String(1 - clamp01(p / 0.4));
  if (cue.value) cue.value.style.opacity = String(1 - clamp01(p / 0.12));
  if (globe.value) globe.value.style.transform = `translateY(${p * 12}%)`;
}
function go(e: Event) { const el = document.getElementById('decouvrir'); if (!el) return; e.preventDefault(); el.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' }); }
onMounted(() => { if (!reduced()) { addEventListener('scroll', onScroll, { passive: true }); onScroll(); } });
onBeforeUnmount(() => removeEventListener('scroll', onScroll));
</script>
<template>
  <section class="s1" aria-labelledby="s1t">
    <div ref="globe" class="s1-globe"><Globe popups :avoid="() => btns" /></div>
    <div ref="text" class="s1-text">
      <h1 id="s1t" class="t-open s1-in a1" v-html="T.s1.title" />
      <p class="lede s1-in a2">{{ T.s1.lede }}</p>
      <p ref="btns" class="s1-btns s1-in a3"><a class="btn" :href="pre + '/telecharger/'">{{ T.s1.cta }}</a><a class="link down" href="#decouvrir" @click="go">{{ T.s1.more }}</a></p>
    </div>
    <a ref="cue" class="s1-cue s1-in a4" href="#decouvrir" :aria-label="T.s1.scroll" @click="go"><span>{{ T.s1.scroll }}</span><i aria-hidden="true" /></a>
  </section>
</template>
<style>
.s1{position:relative;height:100svh;min-height:620px;background:var(--night);overflow:hidden}
.s1-globe{position:absolute;inset:0;animation:s1g 1.2s ease both}
.s1-text{position:absolute;left:0;right:0;top:19%;text-align:center;padding:0 var(--pad);display:flex;flex-direction:column;align-items:center;transform:translateY(-12%)}
.s1-text .lede{margin-left:auto;margin-right:auto;text-align:center}
.s1-btns{margin:36px 0 0;display:flex;gap:32px;align-items:center}
.link.down::after{content:" ↓"}
.s1-in{opacity:0;animation:s1in .9s var(--ease) both}.s1-in.a1{animation-delay:.3s}.s1-in.a2{animation-delay:.5s}.s1-in.a3{animation-delay:.7s}.s1-in.a4{animation-delay:1.4s}
.s1-cue{position:absolute;left:50%;bottom:22px;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:8px;color:#fff;text-decoration:none;font:500 13px var(--sans);letter-spacing:.08em;text-transform:uppercase;z-index:3;text-shadow:0 1px 8px rgb(0 0 0/.7)}
.s1-cue span{opacity:.85}
.s1-cue i{width:26px;height:42px;border:2px solid rgb(255 255 255/.8);border-radius:14px;position:relative;background:rgb(13 16 22/.45);box-shadow:0 2px 14px rgb(0 0 0/.5)}
.s1-cue i::after{content:'';position:absolute;left:50%;top:8px;width:4px;height:8px;margin-left:-2px;border-radius:2px;background:var(--glow);animation:s1wheel 1.6s ease-in-out infinite}
@keyframes s1wheel{0%{opacity:0;transform:translateY(0)}30%{opacity:1}100%{opacity:0;transform:translateY(16px)}}
@keyframes s1g{from{opacity:0}to{opacity:1}}@keyframes s1in{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:none}}
.s1-cue.s1-in{animation-name:s1cue}@keyframes s1cue{from{opacity:0}to{opacity:1}}
@media (max-width:760px){.s1-text{top:15%}.s1-btns{flex-direction:column;gap:20px}.s1-cue{bottom:14px}}
@media (prefers-reduced-motion:reduce){.s1-in,.s1-globe{animation:none;opacity:1}.s1-cue i::after{animation:none;opacity:1}}
.no-js .s1-in{opacity:1;animation:none}
</style>
