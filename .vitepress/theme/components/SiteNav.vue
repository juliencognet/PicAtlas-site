<script setup lang="ts">
import { computed, onMounted, onBeforeUnmount, ref } from 'vue';
import { useData } from 'vitepress';
import { t, type Lang } from '../data/texts';
const props = defineProps<{ light?: boolean; transparentTop?: boolean }>();
const { lang, page } = useData();
const L = computed<Lang>(() => (lang.value.startsWith('en') ? 'en' : 'fr'));
const T = computed(() => t(L.value).nav);
const pre = computed(() => (L.value === 'en' ? '/en' : ''));
const solid = ref(!props.transparentTop);
const open = ref(false);
function onScroll() { solid.value = !props.transparentTop || scrollY > innerHeight * 0.8; }
onMounted(() => { onScroll(); addEventListener('scroll', onScroll, { passive: true }); });
onBeforeUnmount(() => removeEventListener('scroll', onScroll));
const other = computed(() => {
  const p = page.value.relativePath.replace(/index\.md$/, '').replace(/\.md$/, '');
  return L.value === 'fr' ? '/en/' + p : '/' + p.replace(/^en\//, '');
});
</script>
<template>
  <header class="nav" :class="{ solid, light }">
    <a class="brand" :href="pre + '/'"><img src="/icon-64.png" width="26" height="26" alt="" /><span>PicAtlas</span></a>
    <nav class="mid" aria-label="Principal">
      <a :href="pre + '/fonctionnalites/'">{{ T.features }}</a>
      <a :href="pre + '/confidentialite/'">{{ T.privacy }}</a>
      <a :href="pre + '/documentation/'">{{ T.docs }}</a>
    </nav>
    <div class="right">
      <a class="lang" :href="other" :hreflang="L === 'fr' ? 'en' : 'fr'">FR | EN</a>
      <a class="dl" :href="pre + '/telecharger/'">{{ T.download }}</a>
      <button class="burger" :aria-expanded="open" :aria-label="T.menu" @click="open = !open"><span /><span /></button>
    </div>
    <div v-if="open" class="sheet" @click="open = false">
      <a :href="pre + '/fonctionnalites/'">{{ T.features }}</a><a :href="pre + '/confidentialite/'">{{ T.privacy }}</a><a :href="pre + '/documentation/'">{{ T.docs }}</a><a :href="other">{{ T.lang }}</a>
    </div>
  </header>
</template>
<style>
.nav{position:fixed;inset:0 0 auto 0;height:var(--nav-h);z-index:50;display:flex;align-items:center;justify-content:space-between;padding:0 var(--pad);color:#fff;font:500 15px var(--sans);transition:background .3s,border-color .3s;border-bottom:1px solid transparent}
.nav.solid{background:rgb(13 16 22/.82);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border-color:rgb(255 255 255/.1)}
.nav.light{color:var(--ink)}.nav.light.solid{background:rgb(247 242 232/.82);border-color:rgb(32 28 22/.1)}
.nav a{color:inherit;text-decoration:none}.nav a:hover{text-decoration:underline}
.nav .brand{display:flex;align-items:center;gap:10px;font:500 19px var(--serif)}
.nav .mid{display:flex;gap:40px;position:absolute;left:50%;transform:translateX(-50%)}
.nav .right{display:flex;align-items:center;gap:24px}
.nav .lang{font-size:13px;opacity:.75}
.nav .dl{display:inline-flex;align-items:center;height:36px;padding:0 20px;border-radius:99px;background:var(--glow);color:#14161b;font-weight:500}
.nav.light .dl{background:var(--ink);color:var(--paper)}.nav .dl:hover{text-decoration:none;filter:brightness(1.08)}
.nav .burger{display:none;width:36px;height:36px;background:none;border:0;position:relative;color:inherit}
.nav .burger span{position:absolute;left:8px;right:8px;height:2px;background:currentColor}.nav .burger span:first-child{top:13px}.nav .burger span:last-child{top:21px}
.nav .sheet{position:fixed;inset:var(--nav-h) 0 0 0;background:var(--night);display:flex;flex-direction:column;gap:24px;padding:40px var(--pad);font:300 40px var(--serif)}
.nav.light .sheet{background:var(--paper)}
@media (max-width:760px){.nav .mid,.nav .lang{display:none}.nav .burger{display:block}}
</style>
