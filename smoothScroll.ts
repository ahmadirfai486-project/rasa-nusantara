import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

let instance: Lenis | null = null;

/** Lenis smooth scroll yang disinkronkan dengan GSAP ScrollTrigger. */
export function initSmoothScroll() {
  if (instance) return instance;

  const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
  });

  lenis.on("scroll", ScrollTrigger.update);

  const tick = (time: number) => lenis.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  instance = lenis;
  (lenis as unknown as { __tick: typeof tick }).__tick = tick;
  return lenis;
}

export function destroySmoothScroll() {
  if (!instance) return;
  const tick = (instance as unknown as { __tick: (t: number) => void }).__tick;
  gsap.ticker.remove(tick);
  instance.destroy();
  instance = null;
}

export const getLenis = () => instance;

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  if (instance) instance.scrollTo(el, { offset: -70, duration: 1.4 });
  else el.scrollIntoView({ behavior: "smooth" });
}
