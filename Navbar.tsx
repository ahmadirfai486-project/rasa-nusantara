import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { scrollToId } from "../lib/smoothScroll";

const links = [
  { id: "beranda", label: "Beranda" },
  { id: "tentang", label: "Tentang" },
  { id: "jelajah", label: "Jelajah" },
];

export default function Navbar() {
  const [solid, setSolid] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-500 ${
        solid ? "bg-ink/85 shadow-lg backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
        <button
          onClick={() => scrollToId("beranda")}
          className="flex cursor-pointer items-center gap-3 text-cream"
          aria-label="Ke beranda"
        >
          <span className="grid h-9 w-9 place-items-center rounded-full border border-gold text-lg">🌶️</span>
          <span className="font-display text-xl font-semibold tracking-wide">
            Rasa <span className="text-gold italic">Nusantara</span>
          </span>
        </button>
        <nav className="flex items-center gap-6 text-sm text-cream/80 md:gap-9">
          {links.map((l) => (
            <button
              key={l.id}
              onClick={() => scrollToId(l.id)}
              className="group relative hidden cursor-pointer py-1 tracking-wide transition-colors hover:text-gold sm:block"
            >
              {l.label}
              <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
            </button>
          ))}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => scrollToId("jelajah")}
            className="cursor-pointer rounded-full bg-gold px-5 py-2 text-xs font-semibold uppercase tracking-widest text-ink"
          >
            Resep
          </motion.button>
        </nav>
      </div>
      <motion.div style={{ scaleX }} className="h-[2px] origin-left bg-gold" />
    </motion.header>
  );
}
