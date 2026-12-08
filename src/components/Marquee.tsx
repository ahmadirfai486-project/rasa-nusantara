import { dishes } from "../data/dishes";

export default function Marquee() {
  const items = [...dishes, ...dishes];
  return (
    <div className="marquee overflow-hidden border-y border-gold/30 bg-ink py-5 text-cream" aria-hidden="true">
      <div className="marquee-track">
        {items.map((d, i) => (
          <span key={i} className="flex items-center whitespace-nowrap font-display text-2xl italic text-cream/80">
            <span className="px-6">{d.nama}</span>
            <span className="text-gold">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
