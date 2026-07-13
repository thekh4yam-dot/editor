"use client";

import { motion } from "framer-motion";

export default function VideoCard({
  youtubeId,
  title,
  tag,
  index,
}: {
  youtubeId: string;
  title: string;
  tag: string;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="group relative"
    >
      {/* Corner brackets — viewfinder motif, tightens on hover */}
      <div className="pointer-events-none absolute -inset-2 z-10">
        <span className="absolute top-0 left-0 h-4 w-4 border-t border-l border-[--color-fg]/40 transition-all duration-300 group-hover:h-6 group-hover:w-6 group-hover:border-[--color-fg]" />
        <span className="absolute top-0 right-0 h-4 w-4 border-t border-r border-[--color-fg]/40 transition-all duration-300 group-hover:h-6 group-hover:w-6 group-hover:border-[--color-fg]" />
        <span className="absolute bottom-0 left-0 h-4 w-4 border-b border-l border-[--color-fg]/40 transition-all duration-300 group-hover:h-6 group-hover:w-6 group-hover:border-[--color-fg]" />
        <span className="absolute bottom-0 right-0 h-4 w-4 border-b border-r border-[--color-fg]/40 transition-all duration-300 group-hover:h-6 group-hover:w-6 group-hover:border-[--color-fg]" />
      </div>

      <div className="relative aspect-video w-full overflow-hidden bg-white/5 transition-transform duration-500 ease-out group-hover:scale-[1.015]">
        <iframe
          className="h-full w-full"
          src={`https://www.youtube.com/embed/${youtubeId}?rel=0&modestbranding=1`}
          title={title}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>

      <div className="mt-4 flex items-baseline justify-between">
        <h3 className="text-lg font-medium tracking-tight text-[--color-fg]">
          {title}
        </h3>
        <span className="font-mono text-[10px] tracking-widest text-[--color-fg]/40">
          {tag}
        </span>
      </div>
    </motion.div>
  );
}
