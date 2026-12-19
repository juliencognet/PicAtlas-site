<script setup lang="ts">
import { BASE } from '../composables/base';
import { computed } from 'vue';
import { useData } from 'vitepress';
import { t, type Lang } from '../data/texts';
const { lang } = useData();
const L = computed<Lang>(() => (lang.value.startsWith('en') ? 'en' : 'fr'));
const T = computed(() => t(L.value).foot);
const pre = computed(() => (BASE + (L.value === 'en' ? '/en' : '')));
</script>
<template>
  <footer class="foot">
    <nav aria-label="Pied de page">
      <a :href="pre + '/documentation/'">{{ T.docs }}</a><a :href="pre + '/confidentialite/'">{{ T.privacy }}</a>
      <a :href="pre + '/notes-de-version/'">{{ T.notes }}</a><a :href="pre + '/licences/'">{{ T.licenses }}</a><a :href="pre + '/credits/'">{{ T.credits }}</a><a :href="pre + '/auteur/'">{{ T.author }}</a>
    </nav>
  </footer>
</template>
<style>
.foot{background:var(--night);color:rgb(255 255 255/.66);padding:44px var(--pad) 32px;font:400 14px var(--sans);display:grid;gap:24px;border-top:1px solid rgb(255 255 255/.08)}
.foot nav{display:flex;flex-wrap:wrap;gap:16px 40px}.foot a{color:#fff;text-decoration:none}.foot a:hover{text-decoration:underline}.foot p{margin:0}
</style>
