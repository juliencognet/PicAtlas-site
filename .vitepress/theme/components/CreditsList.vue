<script setup lang="ts">
import credits from '../data/credits.json';
const list = credits as { id: string; author: string }[];
const name = (a: string) => a.split('-').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
</script>
<template>
  <ul class="credits">
    <li v-for="c in list" :key="c.id"><a :href="'https://unsplash.com/photos/' + c.id" rel="noopener">{{ name(c.author) }}</a> · Unsplash</li>
  </ul>
</template>
<style>.credits{columns:2;column-gap:48px;list-style:none;padding:0;font-size:16px;line-height:2}.credits a{color:var(--ink)}@media(max-width:700px){.credits{columns:1}}</style>
