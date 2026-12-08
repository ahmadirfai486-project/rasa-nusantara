import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "motion/react";
import heroImg from "../assets/hero.jpg";
import SplitTitle from "./SplitTitle";
import { scrollToId } from "../lib/smoothScroll";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const bg = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(bg.current, {
        yPercent: 22,
        scale: 1.1,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(".hero-content", {
        yPercent: -12,
        opacity: 0.2,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom 20%", scrub: true },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="beranda" className="relative flex min-h-screen items-center overflow-hidden bg-ink text-cream">
      <div ref={bg} className="absolute inset-0 -top-10 will-change-transform">
        <img src={heroImg} alt="Hidangan Nusantara" className="h-full w-full object-cover" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-ink/80 via-ink/55 to-ink/90" />
      <div className="batik absolute inset-0 opacity-30" />

      <div className="hero-content relative mx-auto w-full max-w-7xl px-6 pt-24 pb-28 md:px-10">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.8 }}
          className="mb-6 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.35em] text-gold"
        >
          <span className="h-px w-10 bg-gold" /> Ensiklopedia Kuliner Indonesia
        </motion.p>

        <SplitTitle
          as="h1"
          onLoad
          text="Dari *Sabang* sampai *Merauke*, semua rasa ada di sini."
          className="on-dark max-w-5xl font-display text-5xl font-semibold leading-[1.05] sm:text-6xl md:text-7xl lg:text-8xl"
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.9 }}
          className="mt-8 max-w-xl text-base leading-relaxed text-cream/75 md:text-lg"
        >
          Jelajahi hidangan khas dari tiap provinsi, lengkap dengan bahan dan langkah memasaknya. Mulai dari
          rendang yang mendunia hingga papeda di ujung timur negeri.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 0.9 }}
          className="mt-10 flex flex-wrap gap-4"
        >
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => scrollToId("jelajah")}
            className="cursor-pointer rounded-full bg-terra px-8 py-4 text-sm font-semibold tracking-wide text-cream shadow-lg shadow-terra/30"
          >
            Jelajahi Hidangan
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => scrollToId("tentang")}
            className="cursor-pointer rounded-full border border-cream/40 px-8 py-4 text-sm font-semibold tracking-wide text-cream backdrop-blur"
          >
            Tentang Proyek
          </motion.button>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.35em] text-cream/60"
      >
        Scroll
        <motion.span
          animate={{ scaleY: [0.3, 1, 0.3], originY: 0 }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          className="block h-10 w-px bg-gold"
        />
      </motion.div>
    </section>
  );
}
