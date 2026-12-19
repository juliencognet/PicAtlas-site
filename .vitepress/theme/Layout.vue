<script setup lang="ts">
import DefaultTheme from 'vitepress/theme';
import { useData } from 'vitepress';
import { computed, onMounted } from 'vue';
import SiteNav from './components/SiteNav.vue';
import SiteFooter from './components/SiteFooter.vue';
import S01 from './scenes/S01Ouverture.vue';
import S02 from './scenes/S02Vrac.vue';
import S03 from './scenes/S03Albums.vue';
import S04 from './scenes/S04Carnet.vue';
import S05 from './scenes/S05Proches.vue';
import S06 from './scenes/S06Retrouver.vue';
import S07 from './scenes/S07Livres.vue';
import S08 from './scenes/S08Atelier.vue';
import S08b from './scenes/S08bVisite.vue';
import S09 from './scenes/S09Maison.vue';
import S09b from './scenes/S09bPourquoi.vue';
import S10 from './scenes/S10Telecharger.vue';
const { frontmatter, lang, isDark } = useData();
const kind = computed(() => frontmatter.value.layout);
// Outil de revue : ?y=<pixels> amène la page à cette hauteur (tableau revue/index.html).
onMounted(() => { const y = new URLSearchParams(location.search).get('y'); if (y) setTimeout(() => scrollTo(0, +y), 900); });
</script>
<template>
  <template v-if="kind === 'vitrine'">
    <a class="sr" href="#main">Contenu</a>
    <SiteNav transparent-top />
    <main id="main" class="vitrine">
      <S01 /><S02 /><S03 /><S04 /><S05 /><S06 /><S07 /><S08 /><S08b /><S09 /><S09b /><S10 />
    </main>
    <SiteFooter />
  </template>
  <template v-else-if="kind === 'page'">
    <SiteNav light />
    <main class="page" :lang="lang"><Content /></main>
    <SiteFooter />
  </template>
  <template v-else>
    <SiteNav :light="!isDark" />
    <DefaultTheme.Layout />
  </template>
</template>
