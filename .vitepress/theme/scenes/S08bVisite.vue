<script setup lang="ts">
// Scène 8 bis. La visite : une galerie que l'on fait glisser soi-même (seule exception à l'absence d'accroche : elle est horizontale).
import { ref } from 'vue';
import Picture from '../components/Picture.vue';
import { useLang } from '../composables/useLang';
import { useReveal } from '../composables/useReveal';
const { T } = useLang();
useReveal();
// une capture de l'application par carte, dans l'ordre des textes (texts.ts, s8b.cards)
const CAPS = ['cap-explorer', 'cap-phototheque', 'cap-crans', 'cap-retouche', 'cap-themes', 'cap-recherche', 'cap-activites', 'cap-famille', 'cap-carte-cercles', 'cap-modifier', 'cap-detection', 'cap-menu'];
const rail = ref<HTMLElement>();
function go(d: number) { const r = rail.value!; r.scrollBy({ left: d * Math.min(1300, r.clientWidth * 0.8), behavior: 'smooth' }); }
function key(e: KeyboardEvent) { if (e.key === 'ArrowRight') { go(1); e.preventDefault(); } else if (e.key === 'ArrowLeft') { go(-1); e.preventDefault(); } }
</script>
<template>
  <section id="reste" class="scene light s8b" aria-labelledby="s8bt">
    <div class="s8b-head rv"><h2 id="s8bt" class="t-scene" v-html="T.s8b.title" /><p class="lede">{{ T.s8b.lede }}</p></div>
    <div class="s8b-wrap">
      <button class="s8b-nav l" :aria-label="T.s8b.prev" @click="go(-1)">‹</button>
      <div ref="rail" class="s8b-rail" tabindex="0" role="region" :aria-label="T.s8b.title.replace(/<[^>]+>/g, '')" @keydown="key">
        <figure v-for="(c, k) in CAPS" :key="c" class="s8b-card">
          <div class="s8b-shot"><Picture :name="c" sizes="(min-width:760px) 960px, 86vw" :alt="T.s8b.cards[k][0]" /></div>
          <figcaption><b>{{ T.s8b.cards[k][0] }}</b><span>{{ T.s8b.cards[k][1] }}</span></figcaption>
        </figure>
      </div>
      <button class="s8b-nav r" :aria-label="T.s8b.next" @click="go(1)">›</button>
    </div>
    <div class="s8b-also rv"><b>{{ T.s8b.also }}</b><ul><li v-for="c in T.s8b.chips" :key="c">{{ c }}</li></ul></div>
  </section>
</template>
<style>
.s8b{padding:clamp(96px,16vh,200px) 0}
.s8b-head{padding:0 var(--pad) 64px;max-width:1200px;margin:0 auto}
.s8b-wrap{position:relative}
.s8b-rail{display:flex;gap:24px;overflow-x:auto;scroll-snap-type:x mandatory;padding:0 var(--pad) 24px;scrollbar-width:none;scroll-padding:0 var(--pad)}
.s8b-rail::-webkit-scrollbar{display:none}
.s8b{scroll-margin-top:0}
.s8b-card{flex:none;width:min(680px,86vw);margin:0;scroll-snap-align:start}
.s8b-also{max-width:1200px;margin:48px auto 0;padding:0 var(--pad)}
.s8b-also b{display:block;font:400 26px var(--serif);color:var(--ink);margin-bottom:16px}
.s8b-also ul{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:10px}
.s8b-also li{padding:9px 18px;border:1px solid rgb(32 28 22/.2);border-radius:99px;font:500 15px var(--sans);color:var(--ink-2)}
.s8b-shot{aspect-ratio:16/10;border-radius:14px;overflow:hidden;background:#14161b;box-shadow:0 24px 60px rgb(32 28 22/.18)}
.s8b-card figcaption{padding:24px 4px 0;display:grid;gap:8px}
.s8b-card b{font:400 28px/1.2 var(--serif);color:var(--ink)}.s8b-card span{font:400 17px/1.5 var(--sans);color:var(--ink-2);max-width:34em}
.s8b-card b{font-size:24px}
.s8b-nav{position:absolute;top:calc(min(680px,86vw) * .3);width:52px;height:52px;border-radius:50%;border:0;background:var(--ink);color:var(--paper);font:300 30px/1 var(--serif);cursor:pointer;z-index:2}
.s8b-nav.l{left:16px}.s8b-nav.r{right:16px}
@media (max-width:760px){.s8b-nav{display:none}}
</style>
