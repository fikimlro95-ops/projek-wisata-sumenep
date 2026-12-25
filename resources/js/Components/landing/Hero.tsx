"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ChevronDown, ShieldCheck, TicketCheck, BadgeCheck } from "lucide-react";
import { ButtonLink } from "@/components/ui/primitives";
import { SearchBox } from "./SearchBox";

const EASE = [0.22, 1, 0.36, 1] as const;

function WavesBackground() {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[26vh] min-h-40" aria-hidden>
      <svg viewBox="0 0 2880 180" preserveAspectRatio="none" className="absolute bottom-0 h-full w-[200%] animate-wave-x fill-white/10">
        <path d="M0 90 Q 360 20 720 90 T 1440 90 T 2160 90 T 2880 90 V 180 H 0 Z" />
      </svg>
      <svg viewBox="0 0 2880 180" preserveAspectRatio="none" className="absolute bottom-0 h-full w-[200%] animate-wave-x2 fill-white/15 [animation-delay:1.2s]">
        <path d="M0 110 Q 360 40 720 110 T 1440 110 T 2160 110 T 2880 110 V 180 H 0 Z" />
      </svg>
      <svg viewBox="0 0 2880 180" preserveAspectRatio="none" className="absolute bottom-0 h-full w-[200%] animate-wave-x3 fill-background">
        <path d="M0 130 Q 360 70 720 130 T 1440 130 T 2160 130 T 2880 130 V 180 H 0 Z" />
      </svg>
    </div>
  );
}

/* Floating 3D-ish beach elements (CSS 3D — ringan & tanpa WebGL) */
function FloatingElements() {
  const reduced = useReducedMotion();
  const items = [
    { emoji: "🏄", className: "right-[8%] top-[22%] animate-bob text-5xl sm:text-6xl", delay: 0 },
    { emoji: "🛟", className: "right-[22%] top-[58%] animate-bob-delayed text-4xl sm:text-5xl", delay: 0.8 },
    { emoji: "🌴", className: "left-[4%] top-[16%] animate-float-slow text-5xl sm:text-6xl", delay: 0.4 },
    { emoji: "🐚", className: "left-[14%] bottom-[30%] animate-float text-3xl sm:text-4xl", delay: 1.1 },
  ];
  return (
    <div className="pointer-events-none absolute inset-0 hidden md:block" aria-hidden>
      {items.map((it) => (
        <motion.span
          key={it.emoji}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={reduced ? { opacity: 0.9 } : { opacity: 0.9, scale: 1, y: [0, -12, 0] }}
          transition={
            reduced
              ? { delay: it.delay }
              : { opacity: { duration: 1, delay: it.delay }, scale: { duration: 0.8, delay: it.delay }, y: { duration: 5 + it.delay, repeat: Infinity, ease: "easeInOut" } }
          }
          className={`absolute drop-shadow-2xl ${it.className}`}
          style={{ transform: "perspective(600px) rotateY(-8deg)" }}
        >
          {it.emoji}
        </motion.span>
      ))}
    </div>
  );
}

/* floating particles */
function Particles() {
  const dots = Array.from({ length: 18 }, (_, i) => ({
    left: `${(i * 37) % 100}%`,
    top: `${(i * 53) % 70}%`,
    size: 2 + (i % 3),
    delay: (i % 6) * 0.7,
    duration: 6 + (i % 5),
  }));
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {dots.map((d, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full bg-white/40"
          style={{ left: d.left, top: d.top, width: d.size, height: d.size }}
          animate={{ y: [0, -30, 0], opacity: [0.15, 0.6, 0.15] }}
          transition={{ duration: d.duration, delay: d.delay, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}

const TRUST = [
  { icon: BadgeCheck, text: "Harga transparan" },
  { icon: TicketCheck, text: "E-ticket QR instan" },
  { icon: ShieldCheck, text: "Perlindungan aktivitas" },
];

export function Hero({ destinations, categories }: {
  destinations: { value: string; label: string }[];
  categories: { value: string; label: string }[];
}) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.08, 1.2]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={ref} className="relative flex min-h-[100svh] flex-col overflow-hidden bg-dark" aria-label="Hero">
      {/* background image w/ slow zoom + parallax */}
      <motion.div style={reduced ? undefined : { y: bgY, scale: bgScale }} className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1573843981267-be1999ff37cd?q=80&w=2400&auto=format&fit=crop"
          alt=""
          className="h-full w-full object-cover"
          fetchPriority="high"
        />
      </motion.div>
      {/* gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#04161dcc] via-[#063b4c66] to-[#04161de6]" aria-hidden />
      <div className="absolute inset-0 bg-gradient-to-r from-[#063b4c99] to-transparent" aria-hidden />

      <Particles />
      <FloatingElements />
      <WavesBackground />

      <motion.div style={reduced ? undefined : { y: contentY, opacity: contentOpacity }} className="container-x relative z-10 flex flex-1 flex-col justify-center pb-20 pt-24 sm:pb-36 sm:pt-32">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.15 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full glass-dark px-4 py-2 text-xs font-bold text-white/90"
          >
            <span className="flex h-2 w-2 rounded-full bg-accent animate-pulse-soft" />
            Platform watersport #1 pesisir Indonesia
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.28 }}
            className="font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-white text-balance sm:text-5xl md:text-6xl lg:text-7xl"
          >
            Eksplor Pantai.
            <br />
            Booking Watersport.
            <br />
            <span className="gradient-text-white">Tanpa Antre.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.42 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-white/80 text-pretty sm:text-lg"
          >
            Temukan dan pesan aktivitas wisata bahari favoritmu dengan slot waktu pasti,
            harga transparan, dan e-ticket digital.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.55 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <ButtonLink href="/explore" size="lg" className="px-8">Jelajahi Wahana</ButtonLink>
            <ButtonLink href="#cara-kerja" size="lg" variant="outline" className="border-white/30 bg-white/10 text-white backdrop-blur hover:bg-white/20">
              Cara Kerja PantaiGo
            </ButtonLink>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.75 }}
            className="mt-8 flex flex-wrap gap-x-6 gap-y-2"
          >
            {TRUST.map((t) => (
              <span key={t.text} className="inline-flex items-center gap-2 text-sm font-semibold text-white/75">
                <t.icon size={16} className="text-accent" /> {t.text}
              </span>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* floating search card */}
      <motion.div
        initial={{ opacity: 0, y: 48, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.85 }}
        className="container-x relative z-20 -mb-2 pb-10"
      >
        <SearchBox destinations={destinations} categories={categories} />
      </motion.div>

      <motion.a
        href="#statistik"
        aria-label="Scroll ke bawah"
        className="absolute bottom-40 left-1/2 z-10 hidden -translate-x-1/2 text-white/70 lg:block"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
      >
        <ChevronDown size={26} />
      </motion.a>
    </section>
  );
}
