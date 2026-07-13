"use client";

import { motion, useScroll, useSpring, useMotionValueEvent } from "framer-motion";
import { useState } from "react";

// A thin bar across the very top of the page that fills as you scroll —
// styled like a video timeline playhead. Also drives a small fixed
// "SC. 0X — LABEL" readout in the corner, like an editing app's scene marker.

const scenes = [
  { at: 0, label: "INTRO" },
  { at: 0.15, label: "REEL STATS" },
  { at: 0.35, label: "SELECTED WORK" },
  { at: 0.65, label: "PROCESS" },
  { at: 0.85, label: "CONTACT" },
];

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 25,
    restDelta: 0.001,
  });

  const [sceneIndex, setSceneIndex] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    let idx = 0;
    for (let i = 0; i < scenes.length; i++) {
      if (latest >= scenes[i].at) idx = i;
    }
    setSceneIndex(idx);
  });

  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-50 h-[2px] bg-white/10">
        <motion.div
          style={{ scaleX, transformOrigin: "0% 50%" }}
          className="h-full w-full bg-[--color-fg]"
        />
      </div>

      <div className="fixed top-4 left-4 z-50 hidden sm:flex items-center gap-2 font-mono text-[10px] tracking-widest text-[--color-fg]/50 mix-blend-difference">
        <span className="inline-block h-1.5 w-1.5 rounded-full bg-[--color-fg]/70 animate-pulse" />
        <span>
          SC.0{sceneIndex + 1} — {scenes[sceneIndex].label}
        </span>
      </div>
    </>
  );
}
