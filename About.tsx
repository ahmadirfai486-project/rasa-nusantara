import { useEffect, useRef } from "react";
import { animate, motion, useInView } from "motion/react";
import SplitTitle from "./SplitTitle";
import { dishes } from "../data/dishes";

function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  useEffect(() => {
    if (!inView || !ref.current) return;
    const node = ref.current;
    const controls = animate(0, to, {
      duration: 2,
      ease: "easeOut",
      onUpdate: (v) => {
        node.textContent = Math.round(v).toLocaleString("id-ID") + suffix;
      },
    });
    return () => controls.stop();
  }, [inView, to, suffix]);

  return <span ref={ref}>0{suffix}</span>;
}

export default function About() {
  const stats = [
    { n: 38, label: "Provinsi", s: "" },
    { n: dishes.length, label: "Hidangan ikonik", s: "" },
    { n: 7, label: "Wilayah kuliner", s: "" },
    { n: 17000, label: "Pulau di Nusantara", s: "+" },
  ];

  return (
    <section id="tentang" className="relative bg-cream py-28 md:py-40">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <p className="mb-8 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.35em] text-terra">
          <span className="h-px w-10 bg-terra" /> Tentang
        </p>
        <SplitTitle
          text="Satu negeri, ribuan *resep*. Setiap piring menyimpan cerita tentang tanah, laut, dan *leluhur* yang merawatnya."
          className="font-display text-4xl font-semibold leading-[1.15] text-ink md:text-6xl"
        />

        <div className="mt-14 grid gap-10 md:grid-cols-2">
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8 }}
            className="text-lg leading-relaxed text-bark/80"
          >
            Rasa Nusantara mengumpulkan hidangan khas yang disusun dari ujung barat di Sabang hingga ujung
            timur di Merauke. Tiap kartu memuat asal daerah, tingkat kepedasan, bahan-bahan, dan langkah
            memasak yang bisa langsung dicoba di dapur rumah.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="text-lg leading-relaxed text-bark/80"
          >
            Koleksi ini baru sebagian kecil dari kekayaan kuliner Indonesia. Satu hidangan ikonik kami pilih
            untuk mewakili tiap provinsi, dan daftarnya akan terus bertambah. Takaran bersifat perkiraan,
            jadi sesuaikan dengan selera Anda.
          </motion.p>
        </div>

        <div className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-ink/10 md:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.7 }}
              whileHover={{ backgroundColor: "#fff7e6" }}
              className="bg-cream p-8 text-center md:p-10"
            >
              <div className="font-display text-5xl font-semibold text-terra md:text-6xl">
                <CountUp to={s.n} suffix={s.s} />
              </div>
              <div className="mt-3 text-xs font-medium uppercase tracking-[0.25em] text-bark/60">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
