<script setup lang="ts">
// Un bloc des pages Fonctionnalités : image sur 7 colonnes, texte sur 4, en alternance (cahier § 8).
import Picture from './Picture.vue';
defineProps<{ image: string; title: string; flip?: boolean; alt?: string }>();
</script>
<template>
  <section class="fb" :class="{ flip }">
    <div class="fb-img rv"><Picture :name="image" sizes="(min-width:960px) 58vw, 100vw" :alt="alt || title" /></div>
    <div class="fb-txt rv d1"><h3>{{ title }}</h3><p><slot /></p></div>
  </section>
</template>
<style>
.fb{display:grid;grid-template-columns:7fr 4fr;gap:clamp(24px,5vw,64px);align-items:center;margin:160px 0}
.fb.flip{grid-template-columns:4fr 7fr}.fb.flip .fb-img{order:2}
.fb-img{aspect-ratio:16/10;border-radius:14px;overflow:hidden;background:#14161b;box-shadow:0 24px 60px rgb(32 28 22/.18)}
.fb-txt h3{font:300 clamp(26px,2.6vw,38px)/1.1 var(--serif);letter-spacing:-.02em;margin:0 0 16px;color:var(--ink)}
.fb-txt p{margin:0;font-size:18px;line-height:1.55;color:var(--ink-2)}
@media (max-width:860px){.fb,.fb.flip{grid-template-columns:1fr;margin:96px 0}.fb.flip .fb-img{order:0}}
.hero-img{margin:48px calc(var(--pad) * -1) 0;aspect-ratio:16/8;overflow:hidden;background:#14161b}
.next-page{display:block;margin-top:200px;font:300 clamp(40px,6vw,96px)/1 var(--serif);letter-spacing:-.03em;color:var(--ink);text-decoration:none}
.next-page::after{content:" →";color:var(--accent)}
</style>
