import { useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import About from "./components/About";
import Explorer from "./components/Explorer";
import Footer from "./components/Footer";
import { destroySmoothScroll, initSmoothScroll } from "./lib/smoothScroll";

export default function App() {
  useEffect(() => {
    initSmoothScroll();
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    return () => {
      window.removeEventListener("load", refresh);
      destroySmoothScroll();
    };
  }, []);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Explorer />
      </main>
      <Footer />
    </>
  );
}
