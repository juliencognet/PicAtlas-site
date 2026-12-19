import { computed } from 'vue';
import { useData } from 'vitepress';
import { t, type Lang } from '../data/texts';
export function useLang() {
  const { lang } = useData();
  const L = computed<Lang>(() => (lang.value.startsWith('en') ? 'en' : 'fr'));
  const T = computed(() => t(L.value));
  const pre = computed(() => (L.value === 'en' ? '/en' : ''));
  return { L, T, pre };
}
