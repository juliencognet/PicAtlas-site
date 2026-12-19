// Mécanisme A : apparition simple, une seule fois, quand 20 % de l'élément est visible.
import { onMounted } from 'vue';
export function useReveal() {
  onMounted(() => {
    const els = document.querySelectorAll<HTMLElement>('.rv:not(.in)');
    if (!('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('in')); return; }
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.2 });
    els.forEach((e) => io.observe(e));
  });
}