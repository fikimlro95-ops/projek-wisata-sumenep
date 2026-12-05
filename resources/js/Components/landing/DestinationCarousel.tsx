"use client";

;
import { Link } from "@inertiajs/react";
import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { MapPin, ChevronLeft, ChevronRight, Compass } from "lucide-react";

export interface DestinationData {
  slug: string; name: string; city: string; island: string; image: string;
  rating: number; activityCount: number;
}

export function DestinationCarousel({ destinations }: { destinations: DestinationData[] }) {
  const scroller = useRef<HTMLDivElement>(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(true);

  const update = () => {
    const el = scroller.current;
    if (!el) return;
    setCanLeft(el.scrollLeft > 8);
    setCanRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 8);
  };
  useEffect(() => { update(); }, []);

  const scrollBy = (dir: number) => scroller.current?.scrollBy({ left: dir * 360, behavior: "smooth" });

  return (
    <div className="relative">
      <div className="mb-4 flex justify-end gap-2">
        <button
          onClick={() => scrollBy(-1)} disabled={!canLeft} aria-label="Geser kiri"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card transition hover:bg-muted disabled:opacity-35"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          onClick={() => scrollBy(1)} disabled={!canRight} aria-label="Geser kanan"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card transition hover:bg-muted disabled:opacity-35"
        >
          <ChevronRight size={18} />
        </button>
      </div>
      <div
        ref={scroller}
        onScroll={update}
        onWheel={(e) => {
          // horizontal scroll on shift/wheel; vertical untouched
          if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) { e.preventDefault(); scroller.current?.scrollBy({ left: e.deltaX }); }
        }}
        className="hscroll no-scrollbar cursor-grab active:cursor-grabbing"
        role="region"
        aria-label="Destinasi favorit — geser untuk melihat"
        style={{ scrollbarWidth: "none" }}
      >
        {destinations.map((d, i) => (
          <motion.div
            key={d.slug}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="w-[270px] sm:w-[300px]"
          >
            <Link href={`/explore?destination=${d.slug}`} className="card-hover group relative block overflow-hidden rounded-3xl shadow-[var(--shadow-card)]" draggable={false}>
              <div className="relative aspect-[3/4]">
                <img src={d.image} alt={d.name} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" draggable={false} />
                <div className="absolute inset-0 bg-gradient-to-t from-[#04161df0] via-[#04161d55] to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <span className="mb-2 inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-bold backdrop-blur">
                    <Compass size={11} /> {d.island}
                  </span>
                  <h3 className="font-display text-xl font-extrabold">{d.name}</h3>
                  <p className="mt-0.5 flex items-center gap-1 text-xs text-white/75">
                    <MapPin size={11} /> {d.city}
                  </p>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-xs font-semibold text-white/85">⭐ {d.rating.toFixed(1)} · {d.activityCount} aktivitas</span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-highlight px-3 py-1.5 text-[11px] font-extrabold text-white transition group-hover:scale-105">
                      Eksplor
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
