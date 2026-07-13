"use client";

import { motion } from "framer-motion";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import { portfolio } from "@/config/portfolio";
import VideoCard from "@/components/VideoCard";
import ScrollProgress from "@/components/ScrollProgress";

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0 },
};

const waLink = `https://wa.me/${portfolio.whatsappNumber}?text=${encodeURIComponent(
  portfolio.whatsappPrefilledMessage
)}`;

export default function Home() {
  return (
    <main className="relative overflow-hidden bg-[--color-bg] text-[--color-fg]">
      <ScrollProgress />

      {/* Fixed corner CTAs */}
      <div className="fixed top-4 right-4 z-50 flex items-center gap-2">
        <a
          href={portfolio.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-[--color-fg]/25 text-[--color-fg]/80 transition-all duration-300 hover:border-[--color-fg] hover:text-[--color-fg] hover:scale-110"
        >
          <FaInstagram size={15} />
        </a>
        <a
          href={waLink}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-[--color-fg]/25 text-[--color-fg]/80 transition-all duration-300 hover:border-[--color-fg] hover:text-[--color-fg] hover:scale-110"
        >
          <FaWhatsapp size={16} />
        </a>
      </div>

      {/* ---------------------------------------------------------------- */}
      {/* HERO                                                              */}
      {/* ---------------------------------------------------------------- */}
      <section className="relative flex min-h-screen flex-col justify-center px-6 sm:px-10 lg:px-16">
        <motion.div
          initial="hidden"
          animate="show"
          variants={fadeUp}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="mb-6 font-mono text-xs tracking-[0.3em] text-[--color-fg]/50">
            {portfolio.name.toUpperCase()} · {portfolio.role.toUpperCase()}
          </p>
          <h1 className="max-w-4xl font-display text-[13vw] font-extrabold uppercase leading-[0.88] tracking-tight sm:text-[8vw] lg:text-[6.5vw]">
            {portfolio.tagline}
          </h1>
          <p className="mt-8 max-w-md text-base text-[--color-fg]/60 sm:text-lg">
            {portfolio.heroSubtext}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 bg-[--color-fg] px-6 py-3 text-sm font-medium tracking-wide text-[--color-bg] transition-transform duration-300 hover:scale-[1.03]"
            >
              <FaWhatsapp size={16} />
              Message on WhatsApp
            </a>
            <a
              href={portfolio.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 border border-[--color-fg]/30 px-6 py-3 text-sm font-medium tracking-wide text-[--color-fg] transition-all duration-300 hover:border-[--color-fg]"
            >
              <FaInstagram size={16} />
              {portfolio.instagramHandle}
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="absolute bottom-8 left-6 flex items-center gap-2 font-mono text-[10px] tracking-widest text-[--color-fg]/40 sm:left-10 lg:left-16"
        >
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-[--color-fg]/50" />
          SCROLL
        </motion.div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* STATS MARQUEE                                                     */}
      {/* ---------------------------------------------------------------- */}
      <section className="border-y border-[--color-fg]/10 py-6">
        <div className="flex overflow-hidden">
          <div className="flex shrink-0 animate-marquee gap-16 pr-16">
            {[...portfolio.stats, ...portfolio.stats, ...portfolio.stats].map(
              (s, i) => (
                <div
                  key={i}
                  className="flex shrink-0 items-baseline gap-3 whitespace-nowrap"
                >
                  <span className="font-display text-2xl font-bold">
                    {s.value}
                  </span>
                  <span className="font-mono text-[10px] tracking-widest text-[--color-fg]/45">
                    {s.label.toUpperCase()}
                  </span>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* WORK                                                              */}
      {/* ---------------------------------------------------------------- */}
      <section className="px-6 py-28 sm:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="mb-16 flex items-end justify-between"
        >
          <div>
            <p className="mb-3 font-mono text-xs tracking-[0.3em] text-[--color-fg]/40">
              SC.02 — SELECTED WORK
            </p>
            <h2 className="font-display text-5xl font-bold uppercase leading-none sm:text-6xl">
              Recent Cuts
            </h2>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 gap-x-10 gap-y-20 sm:grid-cols-2">
          {portfolio.videos.map((v, i) => (
            <VideoCard
              key={i}
              index={i}
              youtubeId={v.youtubeId}
              title={v.title}
              tag={v.tag}
            />
          ))}
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* PROCESS                                                           */}
      {/* ---------------------------------------------------------------- */}
      <section className="border-t border-[--color-fg]/10 px-6 py-28 sm:px-10 lg:px-16">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 font-mono text-xs tracking-[0.3em] text-[--color-fg]/40"
        >
          SC.03 — HOW IT WORKS
        </motion.p>

        <div className="grid grid-cols-1 gap-12 sm:grid-cols-3 sm:gap-8">
          {portfolio.process.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="border-l border-[--color-fg]/15 pl-6"
            >
              <span className="font-mono text-sm text-[--color-fg]/40">
                {step.timecode}
              </span>
              <h3 className="mt-3 font-display text-2xl font-bold uppercase">
                {step.title}
              </h3>
              <p className="mt-3 text-sm text-[--color-fg]/60">{step.body}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* CTA                                                               */}
      {/* ---------------------------------------------------------------- */}
      <section className="border-t border-[--color-fg]/10 px-6 py-32 sm:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
        >
          <p className="mb-6 font-mono text-xs tracking-[0.3em] text-[--color-fg]/40">
            SC.04 — CONTACT
          </p>
          <h2 className="max-w-3xl font-display text-6xl font-extrabold uppercase leading-[0.9] sm:text-7xl">
            {portfolio.ctaHeadline}
          </h2>
          <p className="mt-6 max-w-md text-[--color-fg]/60">
            {portfolio.ctaSubtext}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[--color-fg] px-7 py-4 text-sm font-medium tracking-wide text-[--color-bg] transition-transform duration-300 hover:scale-[1.03]"
            >
              <FaWhatsapp size={17} />
              Message on WhatsApp
            </a>
            <a
              href={portfolio.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[--color-fg]/30 px-7 py-4 text-sm font-medium tracking-wide transition-all duration-300 hover:border-[--color-fg]"
            >
              <FaInstagram size={17} />
              Follow {portfolio.instagramHandle}
            </a>
          </div>
        </motion.div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* FOOTER                                                            */}
      {/* ---------------------------------------------------------------- */}
      <footer className="flex flex-col items-start justify-between gap-4 border-t border-[--color-fg]/10 px-6 py-8 text-xs text-[--color-fg]/40 sm:flex-row sm:items-center sm:px-10 lg:px-16">
        <span>
          © {new Date().getFullYear()} {portfolio.name}. {portfolio.footerNote}
        </span>
        <span className="font-mono tracking-widest">END OF REEL</span>
      </footer>
    </main>
  );
}
