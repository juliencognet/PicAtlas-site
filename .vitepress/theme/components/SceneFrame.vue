<script setup lang="ts">
// Section haute + cadre collant : `progress` (p de 0 à 1). Mouvement réduit : 100svh et état final (p = 1).
import { onBeforeUnmount, onMounted, ref } from 'vue';
import { registerScene, reduced, isPhone } from '../composables/useScene';
const props = defineProps<{ h: number; hPhone?: number; light?: boolean; label?: string }>();
const emit = defineEmits<{ (e: 'progress', p: number): void }>();
const root = ref<HTMLElement>();
const height = ref(props.h * 100);   // en svh
let off = () => {};
onMounted(() => {
  if (reduced()) { height.value = 100; emit('progress', 1); return; }
  if (isPhone() && props.hPhone) height.value = props.hPhone * 100;
  requestAnimationFrame(() => { off = registerScene(root.value!, (p) => emit('progress', p)); });
});
onBeforeUnmount(() => off());
</script>
<template>
  <section ref="root" class="scene" :class="{ light }" :style="{ height: height + 'svh' }" :aria-label="label">
    <div class="frame"><slot /></div>
  </section>
</template>
<style>
.scene{position:relative;background:var(--night);color:#fff}
.scene.light{background:var(--paper);color:var(--ink)}
.scene .frame{position:sticky;top:0;height:100svh;overflow:hidden}
.no-js .scene{height:auto!important}.no-js .scene .frame{position:static;height:auto;min-height:100svh}
</style>
