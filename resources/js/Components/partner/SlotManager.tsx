"use client";

import { useState } from "react";
import { router } from "@inertiajs/react";
import { Check, Loader2, Users } from "lucide-react";
import { toast } from "sonner";
import { Card, Badge } from "@/components/ui/primitives";
import { formatDateID } from "@/lib/utils";

interface Slot { id: string; activityId: string; date: string; time: string; capacity: number; booked: number; status: string }

export function SlotManager({ activities, dates, today, slots }: {
  activities: { id: string; name: string }[]; dates: string[]; today: string; slots: Slot[];
}) {
  const [activityId, setActivityId] = useState(activities[0]?.id ?? "");
  const [date, setDate] = useState(today);
  const [savingId, setSavingId] = useState<string | null>(null);
  const [drafts, setDrafts] = useState<Record<string, number>>({});

  const daySlots = slots.filter((s) => s.activityId === activityId && s.date === date).sort((a, b) => a.time.localeCompare(b.time));

  async function saveCapacity(slot: Slot) {
    const capacity = drafts[slot.id];
    if (capacity == null || capacity === slot.capacity) return;
    setSavingId(slot.id);
    const res = await fetch(`/api/partner/activities/${slot.activityId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ scheduleId: slot.id, capacity }),
    });
    setSavingId(null);
    if (res.ok) { toast.success(`Kapasitas ${slot.time} diperbarui`); router.reload(); }
    else toast.error("Gagal memperbarui kapasitas");
  }

  const STATUS_VARIANT: Record<string, "success" | "warning" | "danger"> = { AVAILABLE: "success", LIMITED: "warning", FULL: "danger" };
  const STATUS_LABEL: Record<string, string> = { AVAILABLE: "Tersedia", LIMITED: "Terbatas", FULL: "Penuh" };

  return (
    <Card className="p-5">
      <div className="flex flex-wrap gap-3">
        <select value={activityId} onChange={(e) => setActivityId(e.target.value)} className="h-10 rounded-xl border border-input bg-card px-3 text-sm font-bold outline-none focus:border-secondary" aria-label="Pilih aktivitas">
          {activities.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}
        </select>
        <select value={date} onChange={(e) => setDate(e.target.value)} className="h-10 rounded-xl border border-input bg-card px-3 text-sm font-bold outline-none focus:border-secondary" aria-label="Pilih tanggal">
          {dates.map((d) => <option key={d} value={d}>{formatDateID(d, { withDay: true })}{d === today ? " (hari ini)" : ""}</option>)}
        </select>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {daySlots.map((s) => {
          const remaining = s.capacity - s.booked;
          const draft = drafts[s.id];
          const dirty = draft != null && draft !== s.capacity;
          return (
            <div key={s.id} className="rounded-2xl border border-border p-4">
              <div className="flex items-center justify-between">
                <p className="font-display text-lg font-extrabold">{s.time}</p>
                <Badge variant={STATUS_VARIANT[s.status]}>{STATUS_LABEL[s.status]}</Badge>
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
                <div
                  className={`h-full rounded-full transition-all ${s.status === "FULL" ? "bg-destructive" : s.status === "LIMITED" ? "bg-highlight" : "bg-accent"}`}
                  style={{ width: `${Math.min(100, (s.booked / s.capacity) * 100)}%` }}
                />
              </div>
              <p className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
                <Users size={12} /> Booked {s.booked} / {s.capacity} · sisa {remaining}
              </p>
              <div className="mt-3 flex items-center gap-2">
                <input
                  type="number" min={s.booked} max={60} value={draft ?? s.capacity}
                  onChange={(e) => setDrafts({ ...drafts, [s.id]: Number(e.target.value) })}
                  className="h-9 w-20 rounded-lg border border-input bg-card px-2.5 text-sm font-bold outline-none focus:border-secondary"
                  aria-label={`Kapasitas slot ${s.time}`}
                />
                <button
                  onClick={() => saveCapacity(s)}
                  disabled={!dirty || savingId === s.id}
                  className="inline-flex items-center gap-1 rounded-lg bg-secondary px-3 py-2 text-xs font-bold text-white transition hover:brightness-110 disabled:opacity-40"
                >
                  {savingId === s.id ? <Loader2 size={12} className="animate-spin" /> : <Check size={12} />} Simpan
                </button>
              </div>
            </div>
          );
        })}
        {daySlots.length === 0 && <p className="text-sm text-muted-foreground">Tidak ada slot pada tanggal ini.</p>}
      </div>
    </Card>
  );
}
