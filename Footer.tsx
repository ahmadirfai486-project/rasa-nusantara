import { motion } from "motion/react";
import SplitTitle from "./SplitTitle";
import { scrollToId } from "../lib/smoothScroll";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink py-28 text-cream md:py-36">
      <div className="batik absolute inset-0 opacity-20" />
      <div className="relative mx-auto max-w-6xl px-6 text-center md:px-10">
        <SplitTitle
          text="Selamat *makan*, dan selamat memasak!"
          className="on-dark font-display text-4xl font-semibold leading-tight md:text-7xl"
        />
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mx-auto mt-8 max-w-xl text-cream/60"
        >
          Dibuat dengan cinta untuk kekayaan rasa Indonesia. Bagikan resep ini ke keluarga dan sahabat.
        </motion.p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => scrollToId("beranda")}
          className="mt-10 cursor-pointer rounded-full border border-gold px-8 py-3 text-sm font-semibold tracking-wide text-gold transition-colors hover:bg-gold hover:text-ink"
        >
          ↑ Kembali ke atas
        </motion.button>
        <div className="mt-20 flex flex-col items-center justify-between gap-3 border-t border-cream/10 pt-8 text-xs text-cream/40 sm:flex-row">
          <span>© {new Date().getFullYear()} Rasa Nusantara</span>
          <span>Sabang ✦ Merauke</span>
        </div>
      </div>
    </footer>
  );
}
