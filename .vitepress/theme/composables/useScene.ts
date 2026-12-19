// Une seule écoute du défilement pour toute la page, un calcul par image au plus (cahier de design § 3).
export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
/** la part [a, b] de la scène, ramenée à 0…1 puis adoucie */
export const seg = (p: number, a: number, b: number) => {
  const t = clamp01((p - a) / (b - a));
  return t * t * (3 - 2 * t);
};
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const reduced = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
export const isPhone = () => typeof innerWidth !== 'undefined' && innerWidth < 760;

type Scene = { el: HTMLElement; fn: (p: number) => void; visible: boolean; top: number; span: number };
const scenes = new Set<Scene>();
let ticking = false, bound = false, io: IntersectionObserver | null = null;

function measure(s: Scene) {
  const r = s.el.getBoundingClientRect();
  s.top = r.top + scrollY;
  s.span = Math.max(1, r.height - innerHeight);
}
function run() {
  ticking = false;
  for (const s of scenes) if (s.visible) s.fn(clamp01((scrollY - s.top) / s.span));
}
function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(run); } }
function remeasure() { for (const s of scenes) measure(s); onScroll(); }

/** Enregistre une scène haute : `fn(p)` est appelée tant qu'elle est à l'écran. Renvoie la fonction qui la retire. */
export function registerScene(el: HTMLElement, fn: (p: number) => void) {
  const s: Scene = { el, fn, visible: false, top: 0, span: 1 };
  measure(s);
  scenes.add(s);
  if (!bound) {
    bound = true;
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', remeasure);
    io = new IntersectionObserver((es) => { for (const e of es) for (const sc of scenes) if (sc.el === e.target) { sc.visible = e.isIntersecting; if (sc.visible) { measure(sc); onScroll(); } } }, { rootMargin: '100px 0px' });
  }
  io!.observe(el);
  requestAnimationFrame(() => { measure(s); onScroll(); });
  return () => { io?.unobserve(el); scenes.delete(s); };
}
export function remeasureAll() { remeasure(); }

/** Scène non fixe : fn(p) avec p de 0 (le haut de la scène entre en bas de l'écran) à 1 (elle sort par le haut). */
export function registerPass(el: HTMLElement, fn: (p: number) => void) {
  let vis = false, pending = false;
  const calc = () => { pending = false; if (!vis) return; const r = el.getBoundingClientRect(); fn(clamp01((innerHeight - r.top) / (innerHeight + r.height))); };
  const on = () => { if (!pending) { pending = true; requestAnimationFrame(calc); } };
  const o = new IntersectionObserver(([e]) => { vis = e.isIntersecting; on(); }, { rootMargin: '100px 0px' });
  o.observe(el); addEventListener('scroll', on, { passive: true }); addEventListener('resize', on); on();
  return () => { o.disconnect(); removeEventListener('scroll', on); removeEventListener('resize', on); };
}