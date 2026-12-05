"use client";

import { Suspense, useState } from "react";
import { usePage, router } from "@inertiajs/react";
import { LifeBuoy, Send, CloudRain, Ban, Wrench, HelpCircle, Check, X, Clock } from "lucide-react";
import { toast } from "sonner";
import { Card, Button, Select, Label, Textarea, Badge } from "@/components/ui/primitives";
import { formatIDR, REFUND_REASONS, timeAgo } from "@/lib/utils";
import { cn } from "@/lib/utils";

const REASON_ICONS: Record<string, React.ReactNode> = {
  cuaca_buruk: <CloudRain size={15} />,
  dibatalkan_operator: <Ban size={15} />,
  masalah_teknis: <Wrench size={15} />,
  lainnya: <HelpCircle size={15} />,
};

const TIMELINE_STEPS = ["PENDING", "APPROVED", "REFUNDED"];

function RefundTimeline({ status }: { status: string }) {
  if (status === "REJECTED") {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-destructive">
        <X size={13} /> Ditolak
      </span>
    );
  }
  const idx = TIMELINE_STEPS.indexOf(status);
  return (
    <div className="flex items-center gap-1.5" aria-label={`Status refund: ${status}`}>
      {TIMELINE_STEPS.map((s, i) => (
        <span key={s} className="flex items-center gap-1.5">
          <span
            className={cn(
              "flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-extrabold",
              i < idx ? "bg-accent text-white" : i === idx ? "bg-secondary text-white" : "bg-muted text-muted-foreground",
            )}
          >
            {i < idx ? <Check size={11} strokeWidth={3.5} /> : i === idx ? <Clock size={11} /> : i + 1}
          </span>
          {i < TIMELINE_STEPS.length - 1 && <span className={cn("h-0.5 w-4", i < idx ? "bg-accent" : "bg-border")} />}
        </span>
      ))}
    </div>
  );
}

function RefundInner({ bookings, refunds }: {
  bookings: { code: string; name: string; total: number }[];
  refunds: { id: string; bookingCode: string; reason: string; detail: string; amount: number; status: string; createdAt: string }[];
}) {
  const params = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : new URLSearchParams();
  const [bookingCode, setBookingCode] = useState(params.get("booking") ?? "");
  const [reason, setReason] = useState("cuaca_buruk");
  const [detail, setDetail] = useState("");
  const [sending, setSending] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!bookingCode) { toast.error("Pilih booking dulu"); return; }
    setSending(true);
    const res = await fetch("/api/refunds", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ bookingId: bookingCode, reason, detail }),
    });
    const data = await res.json();
    setSending(false);
    if (!res.ok) { toast.error(data.error ?? "Gagal mengajukan refund"); return; }
    toast.success("Refund diajukan — kami proses 1×24 jam ⏱️");
    setDetail("");
    router.reload();
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
      <section aria-label="Pengajuan refund">
        {bookings.length === 0 ? (
          <Card className="p-6 text-sm text-muted-foreground">
            Belum ada booking yang dapat di-refund. Refund hanya untuk booking berstatus terkonfirmasi.
          </Card>
        ) : (
          <Card className="p-6">
            <h2 className="font-display text-lg font-extrabold">Ajukan Refund</h2>
            <form onSubmit={submit} className="mt-4 space-y-4">
              <div>
                <Label htmlFor="rf-booking">Pilih booking</Label>
                <Select id="rf-booking" value={bookingCode} onChange={(e) => setBookingCode(e.target.value)}>
                  <option value="">— pilih —</option>
                  {bookings.map((b) => (
                    <option key={b.code} value={b.code}>{b.code} — {b.name} ({formatIDR(b.total)})</option>
                  ))}
                </Select>
              </div>
              <div>
                <Label>Alasan</Label>
                <div className="grid gap-2 sm:grid-cols-2">
                  {Object.entries(REFUND_REASONS).map(([v, l]) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setReason(v)}
                      aria-pressed={reason === v}
                      className={cn(
                        "flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-sm font-bold transition",
                        reason === v ? "border-secondary bg-secondary/10 text-secondary" : "border-border hover:border-secondary/40",
                      )}
                    >
                      {REASON_ICONS[v]} {l}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <Label htmlFor="rf-detail">Detail kejadian</Label>
                <Textarea id="rf-detail" value={detail} onChange={(e) => setDetail(e.target.value)} rows={3}
                  placeholder="Jelaskan singkat apa yang terjadi…" maxLength={500} />
              </div>
              <Button type="submit" disabled={sending}>
                {sending ? "Mengirim…" : <>Kirim Pengajuan <Send size={14} /></>}
              </Button>
            </form>
          </Card>
        )}
      </section>

      <section aria-label="Riwayat refund">
        <h2 className="mb-3 font-display text-lg font-extrabold">Pengajuan Saya</h2>
        {refunds.length === 0 ? (
          <Card className="p-6 text-sm text-muted-foreground">Belum ada pengajuan refund.</Card>
        ) : (
          <div className="space-y-3">
            {refunds.map((r) => (
              <Card key={r.id} className="p-4">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-mono text-xs font-bold text-secondary">{r.bookingCode}</p>
                  <Badge variant={r.status === "REFUNDED" ? "success" : r.status === "REJECTED" ? "danger" : "warning"}>
                    {r.status}
                  </Badge>
                </div>
                <p className="mt-1.5 flex items-center gap-1.5 text-sm font-bold">
                  {REASON_ICONS[r.reason]} {REFUND_REASONS[r.reason] ?? r.reason}
                </p>
                <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{r.detail}</p>
                <div className="mt-3 flex items-center justify-between">
                  <span className="font-display font-extrabold text-secondary">{formatIDR(r.amount)}</span>
                  <RefundTimeline status={r.status} />
                </div>
                <p className="mt-2 text-[11px] text-muted-foreground">Diajukan {timeAgo(r.createdAt)}</p>
              </Card>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export function RefundClient(props: React.ComponentProps<typeof RefundInner>) {
  return (
    <Suspense fallback={null}>
      <RefundInner {...props} />
    </Suspense>
  );
}
