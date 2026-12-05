"use client";

import { useMemo, useState } from "react";
import { router } from "@inertiajs/react";
import { motion } from "framer-motion";
import { Calendar, Clock, Users, ChevronRight, Info } from "lucide-react";
import { Button } from "@/components/ui/primitives";
import { formatIDR } from "@/lib/utils";

export interface SlotRow { date: string; time: string; status: "AVAILABLE" | "LIMITED" | "FULL"; remaining: number }

const DAY_NAMES = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];
const MONTHS_SHORT = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

export function SlotPicker({ activityId, slots, basePrice, minParticipants }: {
  activityId: string; slots: SlotRow[]; basePrice: number; minParticipants: number;
}) {
  const dates = useMemo(() => Array.from(new Set(slots.map((s) => s.date))).sort(), [slots]);
  const [date, setDate] = useState(dates[0]);
  const [time, setTime] = useState<string | null>(null);
  const [pax, setPax] = useState(minParticipants);

  const daySlots = useMemo(() => slots.filter((s) => s.date === date), [slots, date]);
  const selected = daySlots.find((s) => s.time === time);
  const maxPax = selected ? Math.max(1, selected.remaining) : 10;

  const statusStyle = (st: string) =>
    st === "FULL"
      ? "border-border bg-muted text-muted-foreground cursor-not-allowed line-through"
      : st === "LIMITED"
        ? "border-highlight/60 bg-highlight/10 text-highlight hover:border-highlight"
        : "border-accent/50 bg-accent/10 text-[#0a9d78] dark:text-accent hover:border-accent";

  const price = basePrice * pax;

  function go() {
    router.visit(`/booking?activity=${activityId}&date=${date}&time=${time}&pax=${pax}`);
  }

  return (
    <div className="rounded-3xl border border-border bg-card p-5 shadow-[var(--shadow-card)]">
      <p className="flex items-center gap-2 font-display text-sm font-extrabold">
        <Calendar size={15} className="text-secondary" /> Jadwal Tersedia
      </p>

      {/* date strip */}
      <div className="no-scrollbar mt-4 flex gap-2 overflow-x-auto pb-1" role="listbox" aria-label="Pilih tanggal">
        {dates.slice(0, 14).map((d, i) => {
          const dt = new Date(d + "T00:00:00");
          const active = d === date;
          const allFull = slots.filter((s) => s.date === d).every((s) => s.status === "FULL");
          return (
            <button
              key={d}
              onClick={() => { setDate(d); setTime(null); }}
              aria-selected={active}
              role="option"
              className={`flex w-14 shrink-0 flex-col items-center rounded-2xl border px-2 py-2.5 text-xs font-bold transition ${
                active ? "border-secondary bg-secondary text-white shadow-md shadow-secondary/30" : allFull ? "border-border text-muted-foreground opacity-50" : "border-border hover:border-secondary/50"
              }`}
            >
              <span>{i === 0 ? "Hari ini" : DAY_NAMES[dt.getDay()]}</span>
              <span className="mt-0.5 font-display text-lg font-extrabold">{dt.getDate()}</span>
              <span className={active ? "text-white/80" : "text-muted-foreground"}>{MONTHS_SHORT[dt.getMonth()]}</span>
            </button>
          );
        })}
      </div>

      {/* time slots */}
      <p className="mt-5 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
        <Clock size={13} /> Slot waktu — {date}
      </p>
      <div className="mt-2.5 grid grid-cols-3 gap-2 sm:grid-cols-6">
        {daySlots.map((s) => (
          <button
            key={s.time}
            disabled={s.status === "FULL"}
            onClick={() => setTime(s.time)}
            aria-pressed={time === s.time}
            className={`rounded-xl border px-1 py-2.5 text-center transition ${statusStyle(s.status)} ${time === s.time ? "!border-secondary !bg-secondary !text-white shadow-md shadow-secondary/30" : ""}`}
          >
            <span className="block font-display text-sm font-extrabold">{s.time}</span>
            <span className="block text-[10px] font-semibold opacity-80">
              {s.status === "FULL" ? "Penuh" : s.status === "LIMITED" ? `Sisa ${s.remaining}` : "Tersedia"}
            </span>
          </button>
        ))}
      </div>

      {/* participants */}
      <div className="mt-5 flex items-center justify-between rounded-2xl bg-muted/70 p-4">
        <span className="flex items-center gap-2 text-sm font-bold"><Users size={15} className="text-secondary" /> Jumlah peserta</span>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setPax((v) => Math.max(minParticipants, v - 1))}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-card font-bold shadow-sm transition hover:scale-105 disabled:opacity-40"
            disabled={pax <= minParticipants}
            aria-label="Kurangi peserta"
          >−</button>
          <span className="w-6 text-center font-display font-extrabold">{pax}</span>
          <button
            onClick={() => setPax((v) => Math.min(maxPax, v + 1))}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-card font-bold shadow-sm transition hover:scale-105 disabled:opacity-40"
            disabled={!selected || pax >= maxPax}
            aria-label="Tambah peserta"
          >+</button>
        </div>
      </div>

      {/* summary + CTA */}
      <div className="mt-5 flex items-center justify-between gap-4 border-t border-border pt-4">
        <div>
          <p className="text-xs text-muted-foreground">{selected ? `${date} • ${time} • ${pax} orang` : "Pilih slot dulu ya"}</p>
          <p className="font-display text-xl font-extrabold text-secondary">{formatIDR(price)}</p>
        </div>
        <motion.div whileTap={{ scale: 0.97 }}>
          <Button size="lg" onClick={go} disabled={!selected} className="px-8">
            Booking Sekarang <ChevronRight size={17} />
          </Button>
        </motion.div>
      </div>
      {selected?.status === "LIMITED" && (
        <p className="mt-3 flex items-center gap-1.5 rounded-xl bg-highlight/10 px-3 py-2 text-xs font-semibold text-highlight">
          <Info size={13} /> Slot hampir penuh — sisa {selected.remaining} tempat!
        </p>
      )}
    </div>
  );
}
