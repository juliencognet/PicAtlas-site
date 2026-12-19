<script setup lang="ts">
// Scène 10. Télécharger : le bouton nomme le système du visiteur ; version et taille viennent de manifest.json (cahier § 5).
import { computed, onMounted, ref } from 'vue';
import Globe from '../components/Globe.vue';
import manifest from '../data/manifest.json';
import { useLang } from '../composables/useLang';
import { useReveal } from '../composables/useReveal';
const { T, pre } = useLang();
useReveal();
const os = ref<'windows' | 'linux' | 'other'>('other');
onMounted(() => { const ua = navigator.userAgent; os.value = /Windows/i.test(ua) ? 'windows' : /Linux/i.test(ua) && !/Android/i.test(ua) ? 'linux' : 'other'; });
const files = (manifest as any).files as { name: string; target: string; size: number }[];
const mb = (n: number) => Math.round(n / 1048576) + '\u00a0Mo';
const main = computed(() => { const t = os.value === 'other' ? null : files.find((f) => f.target === os.value && /installer|appimage/i.test((f as any).kind)); return t || null; });
const label = computed(() => (main.value ? T.value.s10.dl(os.value === 'windows' ? 'Windows' : 'Linux') : T.value.s10.other));
const meta = computed(() => (main.value ? T.value.s10.meta((manifest as any).version, mb(main.value.size)) : `Version ${(manifest as any).version}`));
const page = computed(() => pre.value + '/telecharger/');
const rowLinks = ['windows', 'linux', 'docker', 'homeassistant'];
</script>
<template>
  <section class="scene s10" aria-labelledby="s10t">
    <div class="s10-in">
      <h2 id="s10t" class="t-scene rv" v-html="T.s10.title" />
      <p class="s10-cta rv d1"><a class="btn" :href="page + (main ? '#' + os : '')">{{ label }}</a></p>
      <p class="note rv d1">{{ meta }}</p>
      <ul class="s10-rows">
        <li v-for="(r, k) in T.s10.rows" :key="k" class="rv"><b>{{ r[0] }}</b><span>{{ r[1] }}</span><a class="link" :href="page + '#' + rowLinks[k]">{{ T.s10.install }}</a></li>
      </ul>
      <p class="note">{{ T.s10.mac }}</p>
    </div>
    <div class="s10-globe"><Globe still :horizon="0.12" :phone-horizon="0.2" /></div>
  </section>
</template>
<style>
.s10{position:relative;overflow:hidden;padding:clamp(96px,16vh,200px) var(--pad) 360px;background:var(--night)}
.s10-in{position:relative;z-index:1;max-width:1200px;margin:0 auto}
.s10-cta{margin:40px 0 16px}
.s10-rows{list-style:none;margin:80px 0 24px;padding:0;max-width:900px}
.s10-rows li{display:grid;grid-template-columns:200px 1fr auto;gap:24px;align-items:baseline;padding:24px 0;border-top:1px solid rgb(255 255 255/.12)}
.s10-rows li:last-child{border-bottom:1px solid rgb(255 255 255/.12)}
.s10-rows b{font:400 32px/1.1 var(--serif);color:#fff}.s10-rows span{color:rgb(255 255 255/.72);font-size:17px}
.s10-globe{position:absolute;left:0;right:0;bottom:0;height:340px;opacity:.9}
.s10-globe .globe{inset:auto 0 0 0;height:1000px;transform:translateY(0)}
@media (max-width:760px){.s10-rows li{grid-template-columns:1fr;gap:6px}}
</style>
