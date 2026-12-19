<script setup lang="ts">
// Scène 3. Les albums : on recule d'un seul album à seize, le vrai geste du − + de l'application (cahier § 5).
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue';
import SceneFrame from '../components/SceneFrame.vue';
import AlbumCard from '../components/AlbumCard.vue';
import { albums } from '../data/albums';
import { useLang } from '../composables/useLang';
import { seg, lerp, isPhone, reduced } from '../composables/useScene';
const { L, T } = useLang();
const wall = ref<HTMLElement>(); const veil = ref<HTMLElement>(); const txt = ref<HTMLElement>();
const FOCUS = 5;   // l'album du milieu de la scène 2
let geo = { wallW: 0, wallH: 0, ax: 0, ay: 0, cw: 0 }; let vw = 0, vh = 0, last = 0;
const list = () => (isPhone() ? albums.slice(0, 8) : albums);
function measure() {
  vw = innerWidth; vh = innerHeight; const w = wall.value!;
  const k = isPhone() ? FOCUS % 2 : FOCUS;
  const card = w.children[Math.min(k, w.children.length - 1)] as HTMLElement;
  geo = { wallW: w.offsetWidth, wallH: w.offsetHeight, ax: card.offsetLeft + card.offsetWidth / 2, ay: card.offsetTop + card.offsetHeight / 2, cw: card.offsetWidth };
}
function apply(p: number) {
  last = p; if (!wall.value || !geo.cw) return;
  const u = seg(p, 0.1, 0.75);
  const s0 = (vw * 0.92) / geo.cw, s1 = 1;
  const s = Math.exp(lerp(Math.log(s0), Math.log(s1), u));
  const tx0 = vw / 2 - s0 * geo.ax, ty0 = vh / 2 - s0 * geo.ay;
  const tx1 = vw / 2 - geo.wallW / 2, ty1 = vh / 2 - geo.wallH / 2;
  const glide = seg(p, 0.8, 1) * 0.06 * vh;
  wall.value.style.transform = `translate(${lerp(tx0, tx1, u)}px,${lerp(ty0, ty1, u) - glide}px) scale(${s})`;
  veil.value!.style.opacity = String(0.55 * seg(p, 0.45, 0.6));
  const o = seg(p, 0.45, 0.6); txt.value!.style.opacity = String(o); txt.value!.style.transform = `translateY(${(1 - o) * 24}px)`;
}
function again() { measure(); apply(last); }
onMounted(async () => { await nextTick(); measure(); apply(reduced() ? 1 : 0); addEventListener('resize', again); });
onBeforeUnmount(() => removeEventListener('resize', again));
</script>
<template>
  <SceneFrame id="albums" :h="2.6" :h-phone="2.6" @progress="apply">
    <div ref="wall" class="s3-wall">
      <AlbumCard v-for="(a, i) in list()" :key="i" :name="a.name[L]" :month="a.month[L]" :shots="a.shots" />
    </div>
    <div ref="veil" class="s3-veil" />
    <div ref="txt" class="s3-text">
      <h2 class="t-scene" v-html="T.s3.title" />
      <p class="lede">{{ T.s3.lede }}</p>
    </div>
  </SceneFrame>
</template>
<style>
.s3-wall{position:absolute;left:0;top:0;width:94vw;display:grid;grid-template-columns:repeat(4,1fr);gap:18px;transform-origin:0 0;will-change:transform}
.s3-veil{position:absolute;inset:0;background:var(--night);opacity:0;pointer-events:none}
.s3-text{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:0 var(--pad);opacity:0}
.s3-text .lede{margin-left:auto;margin-right:auto}
@media (max-width:760px){.s3-wall{grid-template-columns:repeat(2,1fr);width:92vw}}
</style>
