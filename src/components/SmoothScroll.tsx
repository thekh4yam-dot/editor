"use client";

import { useEffect } from "react";
import Lenis from "lenis";

// Wraps the whole page and drives buttery scroll physics instead of the
// browser's default instant/step scroll. This is what makes scrolling feel
// "smooth" rather than just having scroll-behavior: smooth in CSS.
export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t: number) => Math.min(1, 1 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
