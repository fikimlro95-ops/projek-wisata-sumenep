"use client";

import axios from "axios";
import { useState } from "react";
import { Link } from "@inertiajs/react";
import { motion, AnimatePresence } from "framer-motion";
import { XCircle, LifeBuoy, Ticket as TicketIcon, CalendarRange, Star } from "lucide-react";
import { toast } from "sonner";
import { BookingRow } from "./BookingRow";
import { Button, EmptyState } from "@/components/ui/primitives";
import type { BookingWithMeta } from "@/lib/store";

type Tab = "upcoming" | "completed" | "cancelled";

export function BookingTabs({ upcoming, completed, cancelled }: {
  upcoming: BookingWithMeta[]; completed: BookingWithMeta[]; cancelled: BookingWithMeta[];
}) {
  const [tab, setTab] = useState<Tab>("upcoming");
  const [cancelledIds, setCancelledIds] = useState<Set<string>>(new Set());

  const counts = { upcoming: upcoming.length, completed: completed.length, cancelled: cancelled.length };

  async function cancel(code: string) {
    if (!confirm(`Batalkan booking ${code}? Refund mengikuti kebijakan.`)) return;
    try {
      await axios.post(`/api/bookings/${code}/cancel`);
      toast.success("Booking dibatalkan");
      setCancelledIds((s) => new Set(s).add(code));
    } catch (e: any) {
      toast.error(e.response?.data?.error ?? "Gagal membatalkan");
    }
  }

  const TABS: { id: Tab; label: string }[] = [
    { id: "upcoming", label: "Upcoming" },
    { id: "completed", label: "Completed" },
    { id: "cancelled", label: "Cancelled" },
  ];

  const list = tab === "upcoming" ? upcoming : tab === "completed" ? completed : cancelled;

  return (
    <div>
      <div className="mb-5 flex gap-1.5 rounded-2xl bg-muted p-1.5" role="tablist" aria-label="Filter booking">
        {TABS.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className={`relative flex-1 rounded-xl px-3 py-2 text-sm font-bold transition sm:flex-none sm:px-5 ${tab === t.id ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}
          >
            {tab === t.id && (
              <motion.span layoutId="booking-tab" className="absolute inset-0 rounded-xl bg-card shadow-md" transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }} />
            )}
            <span className="relative">{t.label} ({counts[t.id]})</span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={tab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}>
          {list.length === 0 ? (
            <EmptyState
              icon={<CalendarRange size={28} />}
              title={`Tidak ada booking ${TABS.find((t) => t.id === tab)?.label.toLowerCase()}`}
              description="Semua yang kamu booking akan muncul di sini."
            />
          ) : (
            <div className="space-y-3">
              {list.map((b) => (
                <div key={b.id} className="relative">
                  <BookingRow booking={b} />
                  {tab === "upcoming" && !cancelledIds.has(b.code) && (
                    <div className="mt-2 flex gap-2 pl-1 max-sm:flex-wrap">
                      <button
                        onClick={() => cancel(b.code)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-destructive/30 px-3.5 py-1.5 text-xs font-bold text-destructive transition hover:bg-destructive/10"
                      >
                        <XCircle size={13} /> Batalkan
                      </button>
                      <Link
                        href={`/dashboard/refunds?booking=${b.code}`}
                        className="inline-flex items-center gap-1.5 rounded-full border border-border px-3.5 py-1.5 text-xs font-bold transition hover:bg-muted"
                      >
                        <LifeBuoy size={13} /> Ajukan Refund
                      </Link>
                    </div>
                  )}
                  {tab === "completed" && (
                    <div className="mt-2 pl-1">
                      {(b as any).review ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                          ✓ Sudah Diulas (★ {(b as any).review.rating}/5)
                        </span>
                      ) : (
                        <Link
                          href={`/dashboard/reviews?booking=${b.code}`}
                          className="inline-flex items-center gap-1.5 rounded-full bg-secondary text-white hover:bg-secondary/90 px-3.5 py-1 text-xs font-bold shadow-sm transition"
                        >
                          <Star size={13} className="fill-amber-300 text-amber-300" /> Tulis Review Aktivitas Ini
                        </Link>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
