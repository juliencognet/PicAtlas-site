<script setup lang="ts">
// Le témoignage de l'auteur : une citation en italique, une signature. Servi sur la home et sur la page de l'auteur.
import { BASE } from '../composables/base';
import { useLang } from '../composables/useLang';
const props = defineProps<{ link?: boolean }>();
const { T, pre } = useLang();
void props;
</script>
<template>
  <figure class="testi">
    <span class="testi-mark" aria-hidden="true">“</span>
    <blockquote>
      <p class="testi-a">{{ T.s9b.a }}</p>
      <p class="testi-b">{{ T.s9b.b }}</p>
    </blockquote>
    <figcaption>
      <picture class="testi-av"><source type="image/webp" :srcset="BASE + '/img/auteur-julien-cognet.webp'" /><img :src="BASE + '/img/auteur-julien-cognet.jpg'" width="56" height="56" alt="Julien COGNET" loading="lazy" /></picture>
      <span class="testi-who"><b>Julien COGNET</b><span>{{ T.s9b.role }}</span></span>
      <a v-if="link" class="link" :href="pre + '/auteur/'">{{ T.s9b.more }}</a>
    </figcaption>
  </figure>
</template>
<style>
.testi{margin:0;position:relative;max-width:900px;padding-left:clamp(0px,4vw,64px)}
.testi-mark{position:absolute;left:-.04em;top:-.28em;font:300 clamp(120px,14vw,220px)/1 var(--serif);color:var(--accent);opacity:.28;pointer-events:none}
.testi blockquote{margin:0;display:grid;gap:clamp(28px,4vh,44px)}
.testi p{margin:0;font-family:var(--serif);font-style:italic;font-weight:300;letter-spacing:-.01em;color:var(--ink)}
.testi blockquote p{color:var(--ink)}
.testi blockquote p.testi-a{font-size:clamp(26px,3vw,44px);line-height:1.32}
.testi blockquote p.testi-b{font-size:clamp(19px,1.8vw,26px);line-height:1.5;color:var(--ink-2);max-width:30em}
.testi figcaption{margin-top:clamp(44px,7vh,72px);display:flex;align-items:center;gap:16px;flex-wrap:wrap;padding-top:28px;border-top:1px solid rgb(32 28 22/.16);font:400 15px var(--sans)}
.testi-av{flex:none;display:block;width:56px;height:56px;border-radius:50%;overflow:hidden;background:var(--ink)}
.testi-av img{display:block;width:100%;height:100%;object-fit:cover;object-position:50% 20%}
.testi-who{display:grid;gap:2px;color:var(--ink-2)}.testi-who b{font:500 17px var(--sans);color:var(--ink)}
.testi .link{margin-left:auto;color:var(--ink)}
@media (max-width:760px){.testi .link{margin-left:0;flex-basis:100%}}
</style>
