"use client";

import { useState } from "react";
import { CheckCircle2, ScanLine } from "lucide-react";
import { toast } from "sonner";
import { BookingRow } from "@/components/dashboard/BookingRow";
import { Button } from "@/components/ui/primitives";
import type { BookingWithMeta } from "@/lib/store";

const TABS = [
  { id: "all", label: "Semua" },
  { id: "PAID", label: "Akan datang" },
  { id: "COMPLETED", label: "Selesai" },
  { id: "CANCELLED", label: "Dibatalkan" },
] as const;

export function PartnerBookingsTable({ bookings }: { bookings: BookingWithMeta[] }) {
  const [tab, setTab] = useState<(typeof TABS)[number]["id"]>("all");
  const filtered = tab === "all" ? bookings : bookings.filter((b) => b.status === tab);

  async function quickCheckIn(code: string) {
    const res = await fetch("/api/tickets/checkin", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code }),
    });
    const data = await res.json();
    if (res.ok) toast.success(`Tiket ${code} check-in berhasil ✓`);
    else toast.error(data.reason === "already_used" ? "Tiket sudah dipakai" : "Check-in gagal");
  }

  return (
    <div>
      <div className="mb-5 flex flex-wrap gap-1.5 rounded-2xl bg-muted p-1.5">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            aria-pressed={tab === t.id}
            className={`rounded-xl px-4 py-2 text-sm font-bold transition ${tab === t.id ? "bg-card shadow-md" : "text-muted-foreground hover:text-foreground"}`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="space-y-3">
        {filtered.map((b) => (
          <div key={b.id} className="flex flex-col gap-2">
            <BookingRow booking={b} role="partner" />
            {b.status === "PAID" && (
              <div className="pl-1">
                <Button size="sm" variant="outline" onClick={() => quickCheckIn(b.code)}>
                  <CheckCircle2 size={13} /> Check-in cepat ({b.code})
                </Button>
              </div>
            )}
          </div>
        ))}
        {filtered.length === 0 && <p className="rounded-2xl border border-dashed border-border p-6 text-sm text-muted-foreground">Tidak ada booking pada kategori ini.</p>}
      </div>
      <p className="mt-4 flex items-center gap-1.5 text-xs text-muted-foreground">
        <ScanLine size={13} /> Gunakan Scanner untuk memindai QR di loket.
      </p>
    </div>
  );
}
