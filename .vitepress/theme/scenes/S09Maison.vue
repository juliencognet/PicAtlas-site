<script setup lang="ts">
// Scène 9. Chez vous : une maison au trait, un ordinateur, un disque réseau, des photos qui vont de l'un à l'autre (cahier § 5).
import { ref } from 'vue';
import SceneFrame from '../components/SceneFrame.vue';
import { useLang } from '../composables/useLang';
import { seg } from '../composables/useScene';
const { T, pre } = useLang();
const house = ref<SVGPathElement[]>([]); const inner = ref<SVGGElement>(); const dots = ref<SVGRectElement[]>([]);
const LEN = 1400;
function apply(p: number) {
  const d = seg(p, 0.1, 0.45);
  house.value.forEach((el) => { if (el) el.style.strokeDashoffset = String(LEN * (1 - d)); });
  if (inner.value) inner.value.style.opacity = String(seg(p, 0.4, 0.55));
  const f = seg(p, 0.45, 0.9);
  dots.value.forEach((el, i) => { if (!el) return; const t = (f * 3 + i / dots.value.length) % 1; const x = 205 + 100 * t; el.setAttribute('x', String(x)); el.setAttribute('y', String(264 - Math.sin(t * Math.PI) * 16)); el.style.opacity = String(f > 0 ? Math.sin(t * Math.PI) : 0); });
}
</script>
<template>
  <SceneFrame :h="1.4" :h-phone="1.4" @progress="apply">
    <div class="s9">
      <svg viewBox="0 0 520 380" class="s9-svg" role="img" :aria-label="T.s9.title.replace(/<[^>]+>/g, '')">
        <g fill="none" stroke="#f7f2e8" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">
          <path :ref="(e) => { if (e) house[0] = e as SVGPathElement; }" class="s9-p" d="M40 190 L260 30 L480 190" />
          <path :ref="(e) => { if (e) house[1] = e as SVGPathElement; }" class="s9-p" d="M70 168 V350 H450 V168" />
          <path :ref="(e) => { if (e) house[2] = e as SVGPathElement; }" class="s9-p" d="M390 78 V40 H420 V102" />
          <g ref="inner" style="opacity:0">
            <rect x="96" y="230" width="104" height="70" rx="4" /><path d="M120 330 H176 M148 300 V330" />
            <rect x="320" y="256" width="96" height="62" rx="4" /><path d="M334 272 H402 M334 286 H402 M334 300 H402" /><circle cx="400" cy="302" r="2" fill="#f7f2e8" />
            <rect v-for="i in 5" :key="i" :ref="(e) => { if (e) dots[i - 1] = e as SVGRectElement; }" width="14" height="10" rx="1.5" fill="#ffb98f" stroke="none" style="opacity:0" />
          </g>
        </g>
      </svg>
      <div class="s9-text"><h2 class="t-scene" v-html="T.s9.title" /><p class="lede">{{ T.s9.lede }}</p>
        <p class="note s9-note">{{ T.s9.note }} <a class="link" :href="pre + '/confidentialite/'">{{ T.s9.noteLink }}</a></p></div>
    </div>
  </SceneFrame>
</template>
<style>
.s9{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:40px;text-align:center;padding:var(--nav-h) var(--pad) 0}
.s9-svg{width:min(520px,80vw);height:auto;flex:none}
.s9-p{stroke-dasharray:1400;stroke-dashoffset:1400}
.s9-text .lede{margin-left:auto;margin-right:auto}.s9-text .t-scene{margin:0 auto;font-size:clamp(34px,4.6vw,72px)}
.s9-note{margin:24px auto 0;max-width:46em}.s9-note .link{font:500 13px var(--sans);color:var(--glow)}
@media (prefers-reduced-motion:reduce){.s9-p{stroke-dashoffset:0}}
</style>
