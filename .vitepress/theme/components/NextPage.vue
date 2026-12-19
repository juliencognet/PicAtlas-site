<script setup lang="ts">
import { BASE } from '../composables/base';
defineProps<{ href: string }>();
</script>
<template><a class="next-page" :href="BASE + href"><slot /></a></template>
