<script setup lang="ts">
// Scène 9 bis. Pourquoi PicAtlas : le témoignage de l'auteur, une page calme avant le téléchargement.
import Testimony from '../components/Testimony.vue';
import { useLang } from '../composables/useLang';
import { useReveal } from '../composables/useReveal';
const { T } = useLang();
useReveal();
</script>
<template>
  <section id="pourquoi" class="scene light s9b" aria-labelledby="s9bt">
    <div class="s9b-in rv">
      <h2 id="s9bt" class="s9b-t" v-html="T.s9b.title" />
      <Testimony link />
    </div>
  </section>
</template>
<style>
.s9b{padding:clamp(140px,24vh,280px) var(--pad)}
.s9b-in{max-width:1000px;margin:0 auto}
.s9b-t{margin:0 0 clamp(96px,14vh,140px);font:500 14px var(--sans);letter-spacing:.14em;text-transform:uppercase;color:var(--ink-3)}
.s9b-t em{font-style:normal;color:var(--accent)}
</style>
