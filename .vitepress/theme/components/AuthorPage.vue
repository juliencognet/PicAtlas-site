<script setup lang="ts">
// La page de l'auteur : présentation, témoignage, conférences, et le crédit à Claude Code.
import Testimony from './Testimony.vue';
import { BASE } from '../composables/base';
import { useLang } from '../composables/useLang';
import { useReveal } from '../composables/useReveal';
const { T } = useLang();
useReveal();
</script>
<template>
  <div class="auth">
    <header class="auth-head rv">
      <picture class="auth-photo"><source type="image/webp" :srcset="BASE + '/img/auteur-julien-cognet.webp'" /><img :src="BASE + '/img/auteur-julien-cognet.jpg'" width="380" height="380" alt="Julien COGNET" /></picture>
      <div>
        <p class="auth-eyebrow">{{ T.auth.eyebrow }}</p>
        <h1>Julien <em>COGNET</em></h1>
        <p class="auth-tag">{{ T.auth.tagline }}</p>
        <ul class="auth-chips"><li v-for="p in T.auth.passions" :key="p">{{ p }}</li></ul>
      </div>
    </header>
    <section class="auth-sec rv">
      <p class="auth-bio">{{ T.auth.bio }}</p>
      <div class="auth-talks"><b>{{ T.auth.talks }}</b><p>{{ T.auth.talksText }}</p></div>
    </section>
    <section class="auth-why rv" :aria-label="T.auth.why"><Testimony /></section>
    <aside class="auth-built rv">
      <p>{{ T.auth.builtText }} <a class="link" href="https://claude.com/claude-code">{{ T.auth.builtLink }}</a></p>
    </aside>
  </div>
</template>
<style>
.page .auth{max-width:900px;margin:0 auto;display:grid;gap:clamp(36px,5vh,56px)}
.auth-head{display:flex;align-items:center;gap:clamp(28px,5vw,64px)}
.auth-photo{flex:none;display:block;width:clamp(110px,12vw,160px);aspect-ratio:1;border-radius:50%;overflow:hidden;box-shadow:0 18px 44px rgb(32 28 22/.2)}
.auth-photo img{display:block;width:100%;height:100%;object-fit:cover}
.page .auth{max-width:1040px;margin-top:-56px}
.auth .testi{max-width:none}
.auth .testi-mark{font-size:clamp(90px,9vw,130px)}
.auth .testi blockquote{gap:18px}
.auth .testi blockquote p.testi-a{font-size:clamp(21px,2vw,28px);line-height:1.35}
.auth .testi blockquote p.testi-b{font-size:clamp(16px,1.3vw,19px);max-width:none}
.auth .testi figcaption{margin-top:24px;padding-top:16px}
@media (max-width:760px){.auth-head{flex-direction:column;align-items:flex-start}}
.auth-eyebrow{margin:0 0 10px;font:500 13px var(--sans);letter-spacing:.14em;text-transform:uppercase;color:var(--ink-3)}
.page .auth h1{margin:0;font:300 clamp(36px,4.4vw,60px)/1.02 var(--serif);letter-spacing:-.03em}
.page .auth .auth-tag{margin:14px 0 0;font:300 clamp(18px,1.7vw,24px)/1.3 var(--serif);color:var(--ink-2);max-width:22em}
.auth-chips{list-style:none;margin:20px 0 0;padding:0;display:flex;flex-wrap:wrap;gap:10px}
.auth-chips li{padding:6px 14px;border:1px solid rgb(32 28 22/.22);border-radius:99px;font:500 15px var(--sans);color:var(--ink-2)}
.auth-sec{display:grid;grid-template-columns:1.3fr 1fr;gap:clamp(32px,6vw,88px);align-items:start}
.page .auth .auth-bio{margin:0;font:400 clamp(18px,1.5vw,21px)/1.5 var(--serif);color:var(--ink)}
.auth-talks b{display:block;margin-bottom:10px;font:500 13px var(--sans);letter-spacing:.14em;text-transform:uppercase;color:var(--ink-3)}
.page .auth .auth-talks p{margin:0;font-size:17px}
.auth-why{padding:0}
.auth-built{padding:18px 24px;border-radius:14px;background:var(--card);border:1px solid rgb(32 28 22/.1)}
.auth-built b{font:500 17px var(--sans);color:var(--ink)}
.page .auth .auth-built p{margin:8px 0 0;font-size:16px}
.auth-built .link{color:var(--ink);font-size:15px;margin-left:6px}
@media (max-width:760px){.auth-sec{grid-template-columns:1fr}}
</style>
