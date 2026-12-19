<script setup lang="ts">
import { computed } from 'vue';
import { img, srcset, fallback } from '../data/photos';
const props = defineProps<{ name: string; alt?: string; sizes?: string; eager?: boolean; fit?: string; pos?: string }>();
const meta = computed(() => img[props.name]);
</script>
<template>
  <picture v-if="meta" class="pic">
    <source type="image/avif" :srcset="srcset(name, 'avif')" :sizes="sizes || '100vw'" />
    <source type="image/webp" :srcset="srcset(name, 'webp')" :sizes="sizes || '100vw'" />
    <img :src="fallback(name)" :alt="alt || ''" :width="meta.w" :height="meta.h" :loading="eager ? 'eager' : 'lazy'" :fetchpriority="eager ? 'high' : undefined" decoding="async"
      :style="{ objectFit: (fit as any) || 'cover', objectPosition: pos }" draggable="false" />
  </picture>
</template>
<style>
.pic{display:contents}.pic img{display:block;width:100%;height:100%}
</style>
