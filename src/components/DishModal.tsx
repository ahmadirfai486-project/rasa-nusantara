import { useEffect, useState } from "react";
import { motion } from "motion/react";
import type { Dish } from "../data/dishes";
import { regionGradient, Spice } from "./DishCard";

interface Props {
  dish: Dish;
  onClose: () => void;
}

export default function DishModal({ dish, onClose }: Props) {
  const [checked, setChecked] = useState<Set<number>>(new Set());

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const toggle = (i: number) =>
    setChecked((prev) => {
      const next = new Set(prev);
      next.has(i) ? next.delete(i) : next.add(i);
      return next;
    });

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-modal="true"
      aria-label={dish.nama}
    >
      <div className="absolute inset-0 bg-ink/80 backdrop-blur-sm" onClick={onClose} />

      <motion.div
        initial={{ y: 80, opacity: 0, scale: 0.97 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 60, opacity: 0, scale: 0.97 }}
        transition={{ type: "spring", stiffness: 220, damping: 26 }}
        className="relative flex max-h-[94vh] w-full max-w-4xl flex-col overflow-hidden rounded-t-3xl bg-cream shadow-2xl sm:rounded-3xl"
      >
        <div
          className="relative shrink-0 px-6 pb-8 pt-8 text-cream md:px-10"
          style={{ backgroundImage: regionGradient[dish.wilayah] }}
        >
          <div className="batik absolute inset-0 opacity-40" />
          <button
            onClick={onClose}
            aria-label="Tutup"
            className="absolute right-4 top-4 z-10 grid h-10 w-10 cursor-pointer place-items-center rounded-full bg-cream/15 text-xl backdrop-blur transition hover:rotate-90 hover:bg-cream/30"
          >
            ✕
          </button>
          <div className="relative flex items-center gap-5">
            <motion.span
              initial={{ scale: 0, rotate: -40 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", delay: 0.15, stiffness: 200, damping: 12 }}
              className="text-6xl md:text-7xl"
            >
              {dish.emoji}
            </motion.span>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-gold">
                {dish.provinsi} · {dish.wilayah}
              </p>
              <h3 className="mt-1 font-display text-3xl font-semibold md:text-5xl">{dish.nama}</h3>
            </div>
          </div>
          <div className="relative mt-6 flex flex-wrap gap-x-8 gap-y-3 text-sm text-cream/85">
            <span>⏱ {dish.waktu}</span>
            <span>🍽 {dish.porsi}</span>
            <span className="flex items-center gap-2">
              Pedas <Spice level={dish.pedas} />
            </span>
            <span className="rounded-full border border-cream/30 px-3 py-0.5 text-xs">{dish.jenis}</span>
          </div>
        </div>

        <div data-lenis-prevent className="thin-scroll overflow-y-auto overscroll-contain p-6 md:p-10">
          <p className="max-w-2xl font-display text-xl italic leading-relaxed text-bark/80">{dish.deskripsi}</p>

          <div className="mt-10 grid gap-10 md:grid-cols-[1fr_1.4fr]">
            <div>
              <h4 className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-terra">
                Bahan-bahan
                <span className="text-bark/40">
                  {checked.size}/{dish.bahan.length}
                </span>
              </h4>
              <ul className="space-y-1">
                {dish.bahan.map((b, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15 + i * 0.04 }}
                  >
                    <button
                      onClick={() => toggle(i)}
                      className="flex w-full cursor-pointer items-start gap-3 rounded-lg px-2 py-2 text-left text-[15px] transition hover:bg-gold/10"
                    >
                      <span
                        className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border text-[11px] transition ${
                          checked.has(i) ? "border-jungle bg-jungle text-cream" : "border-bark/30"
                        }`}
                      >
                        {checked.has(i) && "✓"}
                      </span>
                      <span className={checked.has(i) ? "text-bark/40 line-through" : "text-bark"}>{b}</span>
                    </button>
                  </motion.li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-terra">Cara membuat</h4>
              <ol className="space-y-5">
                {dish.langkah.map((l, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 + i * 0.07 }}
                    className="flex gap-4"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ink font-display text-base text-gold">
                      {i + 1}
                    </span>
                    <p className="pt-1.5 text-[15px] leading-relaxed text-bark/90">{l}</p>
                  </motion.li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
