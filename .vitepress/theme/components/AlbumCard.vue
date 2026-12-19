<script setup lang="ts">
// La carte d'album de l'application (carnet.css : .album-card, .album) : trois photos de même proportion dans un cadre 16:9.
import Picture from './Picture.vue';
defineProps<{ name: string; month: string; shots: [string, string, string]; slots?: boolean }>();
</script>
<template>
  <div class="acard">
    <div class="album">
      <div class="ashot big"><Picture v-if="!slots" :name="shots[0]" sizes="(min-width:760px) 30vw, 70vw" /></div>
      <div class="ashot sa"><Picture v-if="!slots" :name="shots[1]" sizes="15vw" /></div>
      <div class="ashot sb"><Picture v-if="!slots" :name="shots[2]" sizes="15vw" /></div>
    </div>
    <p class="ptitle"><b>{{ name }}</b><span>{{ month }}</span></p>
  </div>
</template>
<style>
.acard{position:relative;display:flex;flex-direction:column;min-width:0;border-radius:14px;overflow:hidden;background:rgb(255 255 255/.05);border:1px solid rgb(255 255 255/.1);color:#fff;container-type:inline-size}
.acard .album{display:grid;grid-template-columns:2fr 1fr;grid-template-rows:1fr 1fr;aspect-ratio:16/9;gap:2px;overflow:hidden;background:#1b1d21}
.acard .ashot{min-width:0;min-height:0;overflow:hidden;background:#2a2d33}
.acard .ashot.big{grid-row:1/3}
.acard .ptitle{position:relative;display:grid;gap:2px;margin:0;padding:12px 44px 14px 16px;line-height:1.3;font-family:var(--sans)}
.acard .ptitle b{font:400 clamp(14px,6cqi,20px)/1.25 var(--serif);color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.acard .ptitle span{font-size:clamp(11px,4.2cqi,13px);color:rgb(255 255 255/.66)}
.acard .ptitle::after{content:"→";position:absolute;right:16px;bottom:14px;font-size:15px;opacity:.6}
</style>
