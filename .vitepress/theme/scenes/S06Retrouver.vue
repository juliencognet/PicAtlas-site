<script setup lang="ts">
// Scène 6. Retrouver : une mosaïque de 24 photos ; quatre temps allument une pastille, les autres photos s'effacent (cahier § 5).
// Les étiquettes sont écrites à la main, en regardant chaque photo.
import { ref } from 'vue';
import SceneFrame from '../components/SceneFrame.vue';
import Picture from '../components/Picture.vue';
import { useLang } from '../composables/useLang';
const { T } = useLang();
// paysage-k : 0 montagne · 1 montagne+lac · 2 mer+coucher · 3 montagne · 4 montagne · 5 mer · 6 montagne+lac · 7 mer (dunes) · 8 montagne · 9 mer+coucher
const TAGS: Record<string, string[]> = {
  'paysage-0': ['m'], 'paysage-1': ['m', 'l'], 'paysage-2': ['s', 'c'], 'paysage-3': ['m'], 'paysage-4': ['m'], 'paysage-5': ['s'],
  'paysage-6': ['m', 'l'], 'paysage-7': ['s'], 'paysage-8': ['m'], 'paysage-9': ['s', 'c'],
};
// 3 rangées de 8 ; [photo, recadrage, proportion]
const ROWS: [string, string, number][][] = [
  [['paysage-2', '50% 40%', 1.5], ['visage-0', '50% 40%', 1], ['paysage-3', '30% 50%', 1.5], ['paysage-7', '70% 50%', 1.5], ['visage-2', '50% 40%', 1], ['paysage-1', '60% 50%', 1.5], ['paysage-9', '50% 60%', 1.5], ['visage-4', '50% 40%', 1]],
  [['paysage-0', '50% 50%', 1.5], ['paysage-5', '40% 50%', 1.5], ['visage-6', '50% 40%', 1], ['paysage-8', '50% 40%', 1.5], ['paysage-2', '20% 50%', 1.5], ['visage-1', '50% 40%', 1], ['paysage-6', '30% 50%', 1.5], ['paysage-7', '30% 60%', 1.5]],
  [['visage-3', '50% 40%', 1], ['paysage-4', '70% 50%', 1.5], ['paysage-9', '80% 50%', 1.5], ['paysage-1', '20% 50%', 1.5], ['visage-5', '50% 40%', 1], ['paysage-5', '80% 50%', 1.5], ['paysage-3', '80% 50%', 1.5], ['visage-7', '50% 40%', 1]],
];
const tagsOf = (n: string) => (n.startsWith('visage') ? ['p'] : TAGS[n]);
const PHASES = ['m', 's', 'p', 'c'];   // Montagne, Mer, Portraits, Coucher de soleil
const KEY = ['m', 's', 'c', 'p', 'l'];   // ordre des pastilles
const phase = ref(-1);
function apply(p: number) { phase.value = p < 0.12 ? -1 : p < 0.34 ? 0 : p < 0.56 ? 1 : p < 0.78 ? 2 : 3; }
const active = () => PHASES[phase.value];
</script>
<template>
  <SceneFrame light :h="2.8" :h-phone="2.8" @progress="apply">
    <div class="s6">
      <h2 class="t-scene s6-t" v-html="T.s6.title" />
      <p class="lede s6-l">{{ T.s6.lede }}</p>
      <div class="s6-pills" role="list"><span v-for="(n, i) in T.s6.pills" :key="i" role="listitem" :class="{ on: active() === KEY[i] }">{{ n }}</span></div>
      <div class="s6-grid">
        <div v-for="(row, r) in ROWS" :key="r" class="s6-row">
          <figure v-for="(c, i) in row" :key="i" class="s6-tile" :class="{ off: phase >= 0 && !tagsOf(c[0]).includes(active()) }" :style="{ flex: c[2] + ' 1 0', display: (r * 8 + i) >= 0 ? '' : 'none' }">
            <Picture :name="c[0]" :pos="c[1]" sizes="(min-width:760px) 14vw, 30vw" alt="" />
          </figure>
        </div>
      </div>
    </div>
  </SceneFrame>
</template>
<style>
.s6{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;padding:calc(var(--nav-h) + 8px) 0 24px;gap:12px}
.s6-t{text-align:center;padding:0 var(--pad);margin:0 auto;font-size:clamp(30px,4.2vw,64px)}
.s6-l{text-align:center;margin:0 auto;padding:0 var(--pad);font-size:clamp(16px,1.3vw,20px)}
.s6-pills{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;padding:4px var(--pad)}
.s6-pills span{padding:7px 16px;border-radius:99px;border:1px solid rgb(32 28 22/.2);font:500 15px var(--sans);color:var(--ink-2);transition:background .4s,color .4s,border-color .4s}
.s6-pills span.on{background:var(--ink);color:var(--paper);border-color:var(--ink)}
.s6-grid{display:flex;flex-direction:column;gap:6px;padding:0 6px;flex:1;min-height:0;max-height:54svh}
.s6-row{display:flex;gap:6px;flex:1;min-height:0}
.s6-tile{margin:0;min-width:0;overflow:hidden;transition:opacity .5s,transform .5s var(--ease);position:relative}
.s6-tile.off{opacity:.12;transform:scale(.94)}
.s6-tile .pic img{position:absolute;inset:0}
@media (max-width:760px){.s6-row .s6-tile:nth-child(n+5){display:none}.s6-grid{max-height:44svh}}
</style>
