"use client";

import { useState } from "react";
import { router } from "@inertiajs/react";
import { Check, X, Banknote, Clock, Loader2, CloudRain, Ban, Wrench, HelpCircle } from "lucide-react";
import { toast } from "sonner";
import { Card, Badge, Button } from "@/components/ui/primitives";
import { formatIDR, REFUND_REASONS, timeAgo } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface R {
  id: string; bookingCode: string; userName: string; activityName: string;
  reason: string; detail: string; amount: number; status: string; createdAt: string;
}

const REASON_ICONS: Record<string, React.ReactNode> = {
  cuaca_buruk: <CloudRain size={15} className="text-secondary" />,
  dibatalkan_operator: <Ban size={15} className="text-destructive" />,
  masalah_teknis: <Wrench size={15} className="text-highlight" />,
  lainnya: <HelpCircle size={15} className="text-muted-foreground" />,
};

const STEPS = ["PENDING", "APPROVED", "REFUNDED"];

function Timeline({ status }: { status: string }) {
  if (status === "REJECTED") return <Badge variant="danger">Ditolak</Badge>;
  const idx = STEPS.indexOf(status);
  return (
    <div className="flex items-center gap-1">
      {STEPS.map((s, i) => (
        <span key={s} className="flex items-center gap-1">
          <span className={cn("flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-extrabold",
            i < idx ? "bg-accent text-white" : i === idx ? "bg-secondary text-white" : "bg-muted text-muted-foreground")}>
            {i < idx ? <Check size={11} strokeWidth={3.5} /> : i === idx ? <Clock size={11} /> : i + 1}
          </span>
          {i < STEPS.length - 1 && <span className={cn("h-0.5 w-4", i < idx ? "bg-accent" : "bg-border")} />}
        </span>
      ))}
    </div>
  );
}

export function AdminRefundList({ refunds }: { refunds: R[] }) {
  const [busy, setBusy] = useState<string | null>(null);

  async function decide(id: string, status: "APPROVED" | "REJECTED" | "REFUNDED") {
    setBusy(id + status);
    const res = await fetch(`/api/admin/refunds/${id}`, {
      method: "PUT", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    const data = await res.json();
    setBusy(null);
    if (res.ok) { toast.success(`Refund ${status.toLowerCase()}`); router.reload(); }
    else toast.error(data.error ?? "Gagal");
  }

  return (
    <div className="space-y-4">
      {refunds.map((r) => (
        <Card key={r.id} className="p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="flex items-center gap-2 font-display font-extrabold">
                {REASON_ICONS[r.reason]} {REFUND_REASONS[r.reason] ?? r.reason}
                <Badge variant={r.status === "REFUNDED" ? "success" : r.status === "REJECTED" ? "danger" : "warning"}>{r.status}</Badge>
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                {r.userName} · {r.activityName} · <span className="font-mono text-xs">{r.bookingCode}</span> · {timeAgo(r.createdAt)}
              </p>
              <p className="mt-2 max-w-xl text-sm">{r.detail}</p>
            </div>
            <div className="text-right">
              <p className="font-display text-xl font-extrabold text-secondary">{formatIDR(r.amount)}</p>
              <div className="mt-2"><Timeline status={r.status} /></div>
            </div>
          </div>
          {r.status === "PENDING" && (
            <div className="mt-4 flex flex-wrap gap-2 border-t border-border pt-4">
              <Button size="sm" variant="outline" onClick={() => decide(r.id, "APPROVED")} disabled={!!busy}>
                {busy === r.id + "APPROVED" ? <Loader2 size={13} className="animate-spin" /> : <Check size={13} />} Setujui
              </Button>
              <Button size="sm" variant="outline" className="text-destructive" onClick={() => decide(r.id, "REJECTED")} disabled={!!busy}>
                {busy === r.id + "REJECTED" ? <Loader2 size={13} className="animate-spin" /> : <X size={13} />} Tolak
              </Button>
              <Button size="sm" onClick={() => decide(r.id, "REFUNDED")} disabled={!!busy}>
                {busy === r.id + "REFUNDED" ? <Loader2 size={13} className="animate-spin" /> : <Banknote size={13} />} Tandai Sudah Ditransfer
              </Button>
            </div>
          )}
        </Card>
      ))}
    </div>
  );
}
