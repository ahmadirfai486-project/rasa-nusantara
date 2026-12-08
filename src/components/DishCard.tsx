import { motion, type Variants } from "motion/react";
import type { Dish, Region } from "../data/dishes";

export const regionGradient: Record<Region, string> = {
  Sumatra: "linear-gradient(135deg,#b4472b 0%,#7a2615 100%)",
  Jawa: "linear-gradient(135deg,#2f4a3a 0%,#18291f 100%)",
  "Bali & Nusa Tenggara": "linear-gradient(135deg,#c79a3b 0%,#8a6417 100%)",
  Kalimantan: "linear-gradient(135deg,#3c5a63 0%,#1f333a 100%)",
  Sulawesi: "linear-gradient(135deg,#8a3b52 0%,#511f30 100%)",
  Maluku: "linear-gradient(135deg,#a6612a 0%,#5f3410 100%)",
  Papua: "linear-gradient(135deg,#4d4a2a 0%,#25230f 100%)",
};

export function Spice({ level }: { level: number }) {
  return (
    <span className="flex items-center gap-1" title={level === 0 ? "Tidak pedas" : `Pedas ${level}/3`}>
      {[1, 2, 3].map((i) => (
        <span key={i} className={`h-1.5 w-4 rounded-full ${i <= level ? "bg-terra" : "bg-current opacity-20"}`} />
      ))}
    </span>
  );
}

const card: Variants = {
  rest: { y: 0, boxShadow: "0 8px 24px -14px rgba(27,20,17,0.35)" },
  hover: { y: -10, boxShadow: "0 28px 50px -18px rgba(27,20,17,0.5)" },
};
const emoji: Variants = {
  rest: { scale: 1, rotate: 0 },
  hover: { scale: 1.25, rotate: -10 },
};
const arrow: Variants = {
  rest: { x: 0, opacity: 0.5 },
  hover: { x: 6, opacity: 1 },
};

interface Props {
  dish: Dish;
  index: number;
  number: number;
  onOpen: (d: Dish) => void;
}

export default function DishCard({ dish, index, number, onOpen }: Props) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 60, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.button
        variants={card}
        initial="rest"
        animate="rest"
        whileHover="hover"
        whileTap={{ scale: 0.98 }}
        onClick={() => onOpen(dish)}
        className="group flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-3xl bg-cream text-left ring-1 ring-ink/5"
      >
        <div
          className="relative flex h-44 items-center justify-center overflow-hidden"
          style={{ backgroundImage: regionGradient[dish.wilayah] }}
        >
          <div className="batik absolute inset-0 opacity-40" />
          <span className="absolute left-5 top-4 font-display text-sm italic text-cream/70">
            No. {String(number).padStart(2, "0")}
          </span>
          <span className="absolute right-4 top-4 rounded-full bg-cream/15 px-3 py-1 text-[10px] font-medium uppercase tracking-widest text-cream backdrop-blur">
            {dish.jenis}
          </span>
          <motion.span variants={emoji} transition={{ type: "spring", stiffness: 260, damping: 14 }} className="text-7xl drop-shadow-xl">
            {dish.emoji}
          </motion.span>
          <span className="pointer-events-none absolute -bottom-10 -right-6 font-display text-[9rem] font-bold leading-none text-cream/5">
            {dish.nama.charAt(0)}
          </span>
        </div>

        <div className="flex flex-1 flex-col p-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-terra">{dish.provinsi}</p>
          <h3 className="mt-2 font-display text-2xl font-semibold leading-tight text-ink">{dish.nama}</h3>
          <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-bark/70">{dish.deskripsi}</p>

          <div className="mt-5 flex items-center justify-between border-t border-ink/10 pt-4 text-xs text-bark/70">
            <div className="flex items-center gap-4">
              <span>⏱ {dish.waktu}</span>
              <Spice level={dish.pedas} />
            </div>
            <motion.span variants={arrow} className="font-semibold text-terra">
              Resep →
            </motion.span>
          </div>
        </div>
      </motion.button>
    </motion.article>
  );
}
