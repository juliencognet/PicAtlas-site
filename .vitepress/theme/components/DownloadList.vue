<script setup lang="ts">
// Page Télécharger : le système du visiteur en grand, les autres en lignes, empreintes repliées. Tout vient de manifest.json.
import { computed, onMounted, ref } from 'vue';
import { useData } from 'vitepress';
import manifest from '../data/manifest.json';
import dl from '../data/download.json';
import { BASE } from '../composables/base';
const { lang } = useData();
const fr = computed(() => !lang.value.startsWith('en'));
const m = manifest as any;
const rawBase = (dl as any).base as string;
const base = /^https?:/.test(rawBase) ? rawBase : BASE + rawBase;
const files = m.files as { name: string; target: string; arch: string; kind: string; size: number; sha256: string }[];
const os = ref('other');
onMounted(() => { const ua = navigator.userAgent; os.value = /Windows/i.test(ua) ? 'windows' : /Linux/i.test(ua) && !/Android/i.test(ua) ? 'linux' : 'other'; });
const mb = (n: number) => (n >= 1073741824 ? (n / 1073741824).toFixed(1) + '\u00a0Go' : Math.round(n / 1048576) + '\u00a0Mo');
const KIND: Record<string, [string, string]> = { installer: ['Installeur', 'Installer'], zip: ['Archive portable', 'Portable archive'], appimage: ['AppImage', 'AppImage'], archive: ['Archive (sans FUSE)', 'Archive (no FUSE)'], image: ['Image', 'Image'], compose: ['Fichiers de déploiement', 'Deployment files'], addon: ['Dépôt du module', 'Add-on repository'] };
const TARGETS = [['windows', 'Windows'], ['linux', 'Linux'], ['docker', 'Docker'], ['homeassistant', 'Home Assistant']];
const req = (t: string) => m.requirements?.[t] ?? '';
const by = (t: string) => files.filter((f) => f.target === t);
const mainFile = computed(() => by(os.value).find((f) => /installer|appimage/.test(f.kind)));
const warn = computed(() => (fr.value ? 'PicAtlas n’est pas signé : Windows affichera « Windows a protégé votre ordinateur ». Cliquez sur « Informations complémentaires », puis « Exécuter quand même ». Vérifiez l’empreinte SHA-256 ci-dessous si vous voulez être certain du fichier.' : 'PicAtlas is not code-signed: Windows will show “Windows protected your PC”. Click “More info”, then “Run anyway”. Check the SHA-256 checksum below if you want to be sure of the file.'));
const guide = (t: string) => BASE + (fr.value ? '' : '/en') + '/documentation/installer/' + (t === 'homeassistant' ? 'home-assistant' : t) + '/';
const fix = (s: string) => { try { return decodeURIComponent(escape(s)); } catch { return s; } };
</script>
<template>
  <div class="dl">
    <div v-if="mainFile" class="dl-main">
      <a class="btn" :href="base + mainFile.name">{{ fr ? 'Télécharger pour ' : 'Download for ' }}{{ os === 'windows' ? 'Windows' : 'Linux' }}</a>
      <p class="note">{{ fr ? 'Version' : 'Version' }} {{ m.version }} · {{ mb(mainFile.size) }} · {{ fr ? 'Gratuit' : 'Free' }}</p>
    </div>
    <p v-if="os === 'windows'" class="warn">{{ warn }}</p>
    <section v-for="[t, label] in TARGETS" :id="t" :key="t" class="dl-sec">
      <h2>{{ label }}</h2>
      <p v-if="t === 'windows' && os !== 'windows'" class="warn">{{ warn }}</p>
      <p class="req">{{ fix(req(t)) }} · <a :href="guide(t)">{{ fr ? 'Guide d’installation' : 'Installation guide' }}</a></p>
      <ul>
        <li v-for="f in by(t)" :key="f.name">
          <a :href="base + f.name">{{ f.name }}</a><span>{{ KIND[f.kind]?.[fr ? 0 : 1] }} · {{ f.arch }} · {{ mb(f.size) }}</span>
          <details><summary>SHA-256</summary><code>{{ f.sha256 }}</code></details>
        </li>
        <li v-if="!by(t).length" class="none">{{ fr ? 'Pas encore disponible.' : 'Not available yet.' }}</li>
      </ul>
    </section>
    <p class="note">{{ fr ? 'macOS : pas encore disponible.' : 'macOS: not available yet.' }}</p>
  </div>
</template>
<style>
.dl .dl-main{margin:32px 0 40px}.dl .btn{height:56px}
.dl .warn{padding:16px 20px;border-left:3px solid var(--accent);background:rgb(180 80 43/.08);font-size:16px!important;color:var(--ink-2)}
.dl-sec{margin-top:64px;padding-top:24px;border-top:1px solid rgb(32 28 22/.15)}.dl-sec h2{font:400 32px var(--serif);margin:0 0 8px;border:0;padding:0}
.dl .req{margin:0 0 16px;font-size:15px}.dl ul{list-style:none;padding:0}.dl li{padding:12px 0;border-bottom:1px solid rgb(32 28 22/.08);display:grid;gap:4px}
.dl li a{font:500 16px var(--sans);color:var(--ink)}.dl li span{font-size:14px;color:var(--ink-3)}.dl details{font-size:13px;color:var(--ink-3)}.dl code{display:block;word-break:break-all;font-size:12px}
</style>
