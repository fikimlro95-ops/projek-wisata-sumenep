"use client";

import { useState } from "react";
import { router } from "@inertiajs/react";
import { MapPin, Calendar, Clock, Search, Sparkles, ChevronDown } from "lucide-react";

interface Option { value: string; label: string }

export function SearchBox({ destinations, categories }: { destinations: Option[]; categories: Option[] }) {
  const [destination, setDestination] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const today = new Date().toISOString().slice(0, 10);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (destination) params.set("destination", destination);
    if (category) params.set("category", category);
    if (date) params.set("date", date);
    if (time) params.set("time", time);
    router.visit(`/explore${params.size ? `?${params.toString()}` : ""}`);
  }

  const fieldCls =
    "w-full appearance-none rounded-xl border border-white/30 bg-white/95 py-3 pl-10 pr-9 text-sm font-semibold text-neutral-800 shadow-sm outline-none transition-colors duration-150 cursor-pointer focus:border-accent focus:bg-white focus:ring-2 focus:ring-accent/30";

  return (
    <form
      onSubmit={submit}
      className="glass mx-auto w-full max-w-5xl rounded-[24px] p-4 shadow-[var(--shadow-float)] transition-shadow duration-300 hover:shadow-2xl sm:p-5"
      aria-label="Cari wahana"
    >
      <p className="mb-3 flex items-center gap-2 px-1 font-display text-sm font-extrabold text-white drop-shadow">
        <Sparkles size={15} className="text-accent" /> Ke mana kamu ingin bermain?
      </p>
      <div className="grid gap-3 md:grid-cols-[1fr_1fr_1fr_0.8fr_auto]">
        <label className="relative block min-w-0">
          <MapPin size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-secondary" />
          <span className="sr-only">Pilih Pantai</span>
          <select value={destination} onChange={(e) => setDestination(e.target.value)} className={fieldCls}>
            <option value="">Semua Pantai</option>
            {destinations.map((d) => <option key={d.value} value={d.value}>{d.label}</option>)}
          </select>
          <ChevronDown size={15} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500" />
        </label>
        <label className="relative block min-w-0">
          <Sparkles size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-secondary" />
          <span className="sr-only">Pilih Aktivitas</span>
          <select value={category} onChange={(e) => setCategory(e.target.value)} className={fieldCls}>
            <option value="">Semua Aktivitas</option>
            {categories.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
          </select>
          <ChevronDown size={15} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500" />
        </label>
        <label className="relative block min-w-0">
          <Calendar size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-secondary" />
          <span className="sr-only">Pilih Tanggal</span>
          <input
            type="date"
            min={today}
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full min-w-0 rounded-xl border border-white/30 bg-white/95 py-3 pl-10 pr-3 text-sm font-semibold text-neutral-800 shadow-sm outline-none transition-colors duration-150 cursor-pointer focus:border-accent focus:bg-white focus:ring-2 focus:ring-accent/30"
          />
        </label>
        <label className="relative block min-w-0">
          <Clock size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-secondary" />
          <span className="sr-only">Pilih Jam</span>
          <select value={time} onChange={(e) => setTime(e.target.value)} className={fieldCls}>
            <option value="">Jam bebas</option>
            {["09:00", "10:00", "11:00", "13:00", "14:00", "15:00"].map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
          <ChevronDown size={15} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500" />
        </label>
        <button
          type="submit"
          className="inline-flex h-[46px] items-center justify-center gap-2 rounded-xl bg-highlight px-6 font-display text-sm font-extrabold text-white shadow-lg shadow-highlight/40 transition hover:scale-[1.02] hover:brightness-105 active:scale-[0.98] md:h-auto"
        >
          <Search size={17} strokeWidth={2.5} /> Cari Wahana
        </button>
      </div>
    </form>
  );
}
