import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { dishes, REGIONS, type Dish } from "../data/dishes";
import SplitTitle from "./SplitTitle";
import DishCard from "./DishCard";
import DishModal from "./DishModal";
import { getLenis } from "../lib/smoothScroll";

export default function Explorer() {
  const [region, setRegion] = useState<(typeof REGIONS)[number]>("Semua");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Dish | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return dishes.filter((d) => {
      const okRegion = region === "Semua" || d.wilayah === region;
      const okQuery =
        !q ||
        d.nama.toLowerCase().includes(q) ||
        d.provinsi.toLowerCase().includes(q) ||
        d.jenis.toLowerCase().includes(q) ||
        d.bahan.some((b) => b.toLowerCase().includes(q));
      return okRegion && okQuery;
    });
  }, [region, query]);

  // Hitung ulang posisi ScrollTrigger saat tinggi halaman berubah
  useEffect(() => {
    const t = setTimeout(() => ScrollTrigger.refresh(), 700);
    return () => clearTimeout(t);
  }, [filtered.length]);

  // Kunci scroll halaman saat modal terbuka
  useEffect(() => {
    const lenis = getLenis();
    if (selected) lenis?.stop();
    else lenis?.start();
    return () => lenis?.start();
  }, [selected]);

  return (
    <section id="jelajah" className="relative bg-ivory py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <p className="mb-6 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.35em] text-terra">
          <span className="h-px w-10 bg-terra" /> Jelajah Hidangan
        </p>
        <SplitTitle
          text="Dari *barat* ke *timur*, satu piring demi satu piring."
          className="max-w-4xl font-display text-4xl font-semibold leading-[1.1] md:text-6xl"
        />

        {/* Filter */}
        <div className="sticky top-[62px] z-30 -mx-6 mt-12 border-y border-ink/10 bg-ivory/90 px-6 py-4 backdrop-blur-md md:-mx-10 md:px-10">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="chip-scroll -mx-1 flex gap-2 overflow-x-auto px-1">
              {REGIONS.map((r) => {
                const active = r === region;
                return (
                  <button
                    key={r}
                    onClick={() => setRegion(r)}
                    className={`relative shrink-0 cursor-pointer rounded-full px-5 py-2 text-sm font-medium transition-colors ${
                      active ? "text-cream" : "text-bark/70 hover:text-ink"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="region-pill"
                        className="absolute inset-0 rounded-full bg-ink"
                        transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      />
                    )}
                    <span className="relative">{r}</span>
                  </button>
                );
              })}
            </div>
            <label className="relative block lg:w-80">
              <span className="sr-only">Cari hidangan</span>
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-bark/50">🔍</span>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari hidangan, provinsi, bahan…"
                className="w-full rounded-full border border-ink/15 bg-cream py-2.5 pl-11 pr-4 text-sm outline-none transition focus:border-terra focus:ring-2 focus:ring-terra/20"
              />
            </label>
          </div>
        </div>

        <p className="mt-6 text-sm text-bark/60">
          Menampilkan <strong className="text-ink">{filtered.length}</strong> dari {dishes.length} hidangan
          {region !== "Semua" && <> · wilayah {region}</>}
        </p>

        {/* Grid */}
        <motion.div layout className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((d, i) => (
              <DishCard
                key={d.id}
                dish={d}
                index={i}
                number={dishes.findIndex((x) => x.id === d.id) + 1}
                onOpen={setSelected}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="py-24 text-center"
          >
            <div className="text-6xl">🍽️</div>
            <p className="mt-4 font-display text-2xl">Hidangan tidak ditemukan</p>
            <p className="mt-2 text-bark/60">Coba kata kunci lain atau pilih wilayah berbeda.</p>
            <button
              onClick={() => {
                setQuery("");
                setRegion("Semua");
              }}
              className="mt-6 cursor-pointer rounded-full bg-ink px-6 py-3 text-sm font-medium text-cream"
            >
              Atur ulang
            </button>
          </motion.div>
        )}
      </div>

      <AnimatePresence>
        {selected && <DishModal key={selected.id} dish={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  );
}
