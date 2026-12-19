<script setup lang="ts">
import { computed, onMounted, onBeforeUnmount, ref } from 'vue';
import { useData } from 'vitepress';
import { t, type Lang } from '../data/texts';
import { BASE } from '../composables/base';
const props = defineProps<{ light?: boolean; transparentTop?: boolean }>();
const { lang, page } = useData();
const L = computed<Lang>(() => (lang.value.startsWith('en') ? 'en' : 'fr'));
const T = computed(() => t(L.value).nav);
const pre = computed(() => (BASE + (L.value === 'en' ? '/en' : '')));
const solid = ref(!props.transparentTop);
const open = ref(false);
const inReste = ref(false);   // sur la home : la section « Et tout le reste » occupe le milieu de l'écran
function onScroll() {
  solid.value = !props.transparentTop || scrollY > innerHeight * 0.8;
  const el = document.getElementById('reste');
  if (!el) { inReste.value = false; return; }
  const r = el.getBoundingClientRect(); inReste.value = r.top < innerHeight * 0.5 && r.bottom > innerHeight * 0.5;
}
onMounted(() => { onScroll(); addEventListener('scroll', onScroll, { passive: true }); });
onBeforeUnmount(() => removeEventListener('scroll', onScroll));
const here = computed(() => page.value.relativePath.replace(/^en\//, '').split('/')[0]);   // première partie du chemin : confidentialite, documentation, telecharger…
const other = computed(() => {
  const p = page.value.relativePath.replace(/index\.md$/, '').replace(/\.md$/, '');
  return L.value === 'fr' ? BASE + '/en/' + p : BASE + '/' + p.replace(/^en\//, '');
});
</script>
<template>
  <header class="snav" :class="{ solid, light }">
    <a class="brand" :href="pre + '/'"><img :src="BASE + '/icon-64.png'" width="26" height="26" alt="" /><span>PicAtlas</span></a>
    <nav class="mid" aria-label="Principal">
      <a :href="pre + '/#reste'" :class="{ on: inReste }" :aria-current="inReste ? 'location' : undefined">{{ T.features }}</a>
      <a :href="pre + '/confidentialite/'" :class="{ on: here === 'confidentialite' }" :aria-current="here === 'confidentialite' ? 'page' : undefined">{{ T.privacy }}</a>
      <a :href="pre + '/documentation/'" :class="{ on: here === 'documentation' }" :aria-current="here === 'documentation' ? 'page' : undefined">{{ T.docs }}</a>
    </nav>
    <div class="right">
      <span class="lang"><template v-if="L === 'fr'"><b class="cur" aria-current="true">FR</b> | <a :href="other" hreflang="en">EN</a></template><template v-else><a :href="other" hreflang="fr">FR</a> | <b class="cur" aria-current="true">EN</b></template></span>
      <a class="dl" :class="{ on: here === 'telecharger' }" :href="pre + '/telecharger/'" :aria-current="here === 'telecharger' ? 'page' : undefined">{{ T.download }}</a>
      <button class="burger" :aria-expanded="open" :aria-label="T.menu" @click="open = !open"><span /><span /></button>
    </div>
    <div v-if="open" class="sheet" @click="open = false">
      <a :href="pre + '/#reste'" :class="{ on: inReste }">{{ T.features }}</a><a :href="pre + '/confidentialite/'" :class="{ on: here === 'confidentialite' }">{{ T.privacy }}</a><a :href="pre + '/documentation/'" :class="{ on: here === 'documentation' }">{{ T.docs }}</a><a :href="other">{{ T.lang }}</a>
    </div>
  </header>
</template>
<style>
.snav{position:fixed;inset:0 0 auto 0;height:var(--nav-h);z-index:50;display:flex;align-items:center;justify-content:space-between;padding:0 var(--pad);color:#fff;font:500 15px var(--sans);transition:background .3s,border-color .3s;border-bottom:1px solid transparent}
.snav.solid{background:rgb(13 16 22/.82);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border-color:rgb(255 255 255/.1)}
.snav.light{color:var(--ink)}.snav.light.solid{background:rgb(247 242 232/.82);border-color:rgb(32 28 22/.1)}
.snav a{color:inherit;text-decoration:none}.snav a:hover{text-decoration:underline}
.snav .mid a{position:relative;padding:6px 2px}
.snav .mid a.on{color:var(--glow)}.snav.light .mid a.on{color:var(--accent)}
.snav .mid a.on::after{content:"";position:absolute;left:0;right:0;bottom:-2px;height:2px;border-radius:2px;background:currentColor}
.snav .dl.on{box-shadow:0 0 0 2px var(--night),0 0 0 4px var(--glow)}.snav.light .dl.on{box-shadow:0 0 0 2px var(--paper),0 0 0 4px var(--ink)}
.snav .sheet a.on{color:var(--glow)}.snav.light .sheet a.on{color:var(--accent)}
.snav .brand{display:flex;align-items:center;gap:10px;font:500 19px var(--serif)}
.snav .mid{display:flex;gap:40px;position:absolute;left:50%;transform:translateX(-50%)}
.snav .right{display:flex;align-items:center;gap:24px}
.snav .lang{font-size:13px}.snav .lang a{opacity:.75}.snav .lang .cur{color:var(--glow);font-weight:600}.snav.light .lang .cur{color:var(--accent)}
.snav .dl{display:inline-flex;align-items:center;height:36px;padding:0 20px;border-radius:99px;background:var(--glow);color:#14161b;font-weight:500}
.snav.light .dl{background:var(--ink);color:var(--paper)}.snav .dl:hover{text-decoration:none;filter:brightness(1.08)}
.snav .burger{display:none;width:36px;height:36px;background:none;border:0;position:relative;color:inherit}
.snav .burger span{position:absolute;left:8px;right:8px;height:2px;background:currentColor}.snav .burger span:first-child{top:13px}.snav .burger span:last-child{top:21px}
.snav .sheet{position:fixed;inset:var(--nav-h) 0 0 0;background:var(--night);display:flex;flex-direction:column;gap:24px;padding:40px var(--pad);font:300 40px var(--serif)}
.snav.light .sheet{background:var(--paper)}
@media (max-width:980px){.snav .lang{display:none}}
@media (max-width:860px){.snav .mid,.snav .lang,.snav .dl{display:none}.snav .burger{display:block}}
</style>
