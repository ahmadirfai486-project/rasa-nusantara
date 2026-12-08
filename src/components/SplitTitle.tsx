import { createElement, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface Props {
  /** Kata berawalan * akan ditebalkan sebagai aksen, contoh: "Dari *Sabang*" */
  text: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  /** true = langsung animasi saat load (hero); false = animasi mengikuti scroll */
  onLoad?: boolean;
}

/** Judul yang muncul per kata. Memakai GSAP + ScrollTrigger (scrub saat discroll). */
export default function SplitTitle({ text, as = "h2", className = "", onLoad = false }: Props) {
  const ref = useRef<HTMLElement>(null);
  const words = text.split(" ");

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const targets = el.querySelectorAll(".word");
      if (onLoad) {
        gsap.fromTo(
          targets,
          { yPercent: 115, rotate: 5 },
          { yPercent: 0, rotate: 0, duration: 1.1, stagger: 0.09, ease: "power4.out", delay: 0.25 }
        );
      } else {
        gsap.fromTo(
          targets,
          { yPercent: 115, rotate: 5, opacity: 0.2 },
          {
            yPercent: 0,
            rotate: 0,
            opacity: 1,
            ease: "none",
            stagger: 0.2,
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              end: "bottom 55%",
              scrub: 0.6,
            },
          }
        );
      }
    }, el);

    return () => ctx.revert();
  }, [text, onLoad]);

  return createElement(
    as,
    { ref, className: `split-title ${className}`, "aria-label": text.replace(/\*/g, "") },
    words.map((w, i) => {
      const accent = w.startsWith("*");
      const clean = accent ? w.slice(1) : w;
      return (
        <span key={i} aria-hidden="true">
          <span className="word-mask">
            <span className={`word ${accent ? "accent" : ""}`}>{clean}</span>
          </span>
          {i < words.length - 1 ? " " : ""}
        </span>
      );
    })
  );
}
