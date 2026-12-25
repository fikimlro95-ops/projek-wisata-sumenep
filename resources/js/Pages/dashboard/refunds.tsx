import { useState } from "react";
import { Head, router, usePage } from "@inertiajs/react";
import {
  LifeBuoy, LayoutDashboard, Ticket, History, Settings, Star,
  CheckCircle2, Clock, XCircle, Send, AlertCircle, Calendar
} from "lucide-react";
import { DashboardShell, DashHeader, type NavItem } from "@/components/dashboard/DashboardShell";
import { Card, Badge, Button, EmptyState, ButtonLink } from "@/components/ui/primitives";
import { formatIDR, formatDateID } from "@/lib/utils";
import { toast } from "sonner";

const customerNav: NavItem[] = [
  { href: "/dashboard", label: "Dashboard", icon: <LayoutDashboard size={20} /> },
  { href: "/dashboard/bookings", label: "E-Ticket", icon: <Ticket size={20} /> },
  { href: "/dashboard/history", label: "Riwayat", icon: <History size={20} /> },
  { href: "/dashboard/reviews", label: "Ulasan Saya", icon: <Star size={20} /> },
  { href: "/dashboard/refunds", label: "Refund", icon: <LifeBuoy size={20} /> },
  { href: "/profile", label: "Pengaturan", icon: <Settings size={20} /> },
];

const REASONS = [
  "Cuaca buruk / gelombang tinggi di lokasi",
  "Perubahan jadwal mendadak dari wisatawan",
  "Kondisi darurat / kesehatan peserta",
  "Kendala operasional mitra di lapangan",
  "Lainnya",
];

export default function CustomerRefundsPage({
  eligibleBookings = [],
  myRefunds = [],
  selectedBookingCode = null,
}: {
  eligibleBookings: any[];
  myRefunds: any[];
  selectedBookingCode?: string | null;
}) {
  const { auth } = usePage().props as any;
  const user = auth.user;

  const [bookingCode, setBookingCode] = useState<string>(() => {
    if (selectedBookingCode && eligibleBookings.some((b) => b.code === selectedBookingCode)) {
      return selectedBookingCode;
    }
    return eligibleBookings[0]?.code || "";
  });
  const [reason, setReason] = useState<string>(REASONS[0]);
  const [detail, setDetail] = useState<string>("");
  const [submitting, setSubmitting] = useState(false);

  const selectedBooking = eligibleBookings.find((b) => b.code === bookingCode);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingCode) {
      toast.error("Pilih booking yang ingin diajukan refund.");
      return;
    }
    if (detail.trim().length < 10) {
      toast.error("Mohon jelaskan alasan refund minimal 10 karakter.");
      return;
    }

    setSubmitting(true);
    router.post(
      "/api/refunds",
      { bookingCode, reason, detail },
      {
        preserveScroll: true,
        onSuccess: () => {
          toast.success("Pengajuan refund berhasil dikirim!");
          setDetail("");
          setSubmitting(false);
        },
        onError: (errors: any) => {
          toast.error(errors?.message || errors?.detail || "Gagal mengirim pengajuan refund.");
          setSubmitting(false);
        },
      }
    );
  };

  const statusBadge = (status: string) => {
    if (status === "APPROVED") {
      return <Badge variant="success"><CheckCircle2 size={12} /> Disetujui</Badge>;
    }
    if (status === "REJECTED") {
      return <Badge variant="danger"><XCircle size={12} /> Ditolak</Badge>;
    }
    return <Badge variant="warning"><Clock size={12} /> Menunggu Admin</Badge>;
  };

  return (
    <DashboardShell user={user} items={customerNav} title="Pengajuan Refund">
      <Head title="Pengajuan Refund | PantaiGo" />
      <DashHeader
        title="Pengajuan & Status Refund"
        subtitle="Ajukan pengembalian dana untuk tiket lunas yang berhalangan hadir atau terdampak cuaca."
      />

      <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr]">
        {/* Form Pengajuan */}
        <div>
          <h2 className="mb-3 font-display text-lg font-extrabold flex items-center gap-2">
            <LifeBuoy size={18} className="text-secondary" />
            Formulir Pengajuan Refund
          </h2>

          {eligibleBookings.length === 0 ? (
            <EmptyState
              icon={<LifeBuoy size={28} />}
              title="Tidak ada tiket yang memenuhi syarat refund"
              description="Hanya pesanan berstatus PAID (Lunas) yang belum pernah diajukan refund yang dapat diproses di sini."
              action={<ButtonLink href="/dashboard/bookings" size="sm">Lihat E-Ticket Saya</ButtonLink>}
            />
          ) : (
            <Card className="p-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1.5">
                    Pilih Pesanan (Berstatus PAID)
                  </label>
                  <select
                    value={bookingCode}
                    onChange={(e) => setBookingCode(e.target.value)}
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm font-semibold focus:border-secondary focus:outline-none"
                  >
                    {eligibleBookings.map((b) => (
                      <option key={b.id} value={b.code}>
                        {b.code} — {b.activity?.name || "Wahana"} ({formatIDR(b.total)})
                      </option>
                    ))}
                  </select>
                </div>

                {selectedBooking && (
                  <div className="rounded-2xl bg-muted/50 border border-border p-4 text-xs space-y-1">
                    <div className="font-bold text-sm text-foreground">{selectedBooking.activity?.name}</div>
                    <div className="text-muted-foreground flex items-center gap-2">
                      <Calendar size={13} /> {formatDateID(selectedBooking.date)} • Pukul {selectedBooking.time} WIB • {selectedBooking.participants} orang
                    </div>
                    <div className="pt-1 font-bold text-secondary">
                      Estimasi Dana Refund: {formatIDR(selectedBooking.total)}
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1.5">
                    Alasan Utama
                  </label>
                  <select
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm font-semibold focus:border-secondary focus:outline-none"
                  >
                    {REASONS.map((r) => (
                      <option key={r} value={r}>{r}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1.5">
                    Keterangan Detail
                  </label>
                  <textarea
                    rows={4}
                    value={detail}
                    onChange={(e) => setDetail(e.target.value)}
                    placeholder="Jelaskan kendala atau alasan pembatalan Anda secara singkat dan jelas (minimal 10 karakter)..."
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm focus:border-secondary focus:outline-none"
                    required
                  />
                </div>

                <div className="flex items-start gap-2 rounded-xl bg-amber-500/10 border border-amber-500/20 p-3 text-xs text-amber-700 dark:text-amber-300">
                  <AlertCircle size={16} className="shrink-0 mt-0.5" />
                  <span>Jika disetujui Admin, tiket QR otomatis dinonaktifkan (VOID) dan kuota jadwal dikembalikan.</span>
                </div>

                <Button type="submit" disabled={submitting} className="w-full">
                  <Send size={15} />
                  {submitting ? "Mengirim Pengajuan..." : "Kirim Pengajuan Refund"}
                </Button>
              </form>
            </Card>
          )}
        </div>

        {/* Riwayat Refund */}
        <div>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-display text-lg font-extrabold">Riwayat Pengajuan Saya</h2>
            <Badge variant="info">{myRefunds.length} Pengajuan</Badge>
          </div>

          {myRefunds.length === 0 ? (
            <Card className="p-8 text-center text-sm text-muted-foreground">
              Belum ada riwayat pengajuan refund.
            </Card>
          ) : (
            <div className="space-y-3">
              {myRefunds.map((ref) => (
                <Card key={ref.id} className="p-4 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-xs font-mono font-bold text-secondary">
                        {ref.booking?.code || "-"}
                      </div>
                      <div className="font-display font-bold text-sm">
                        {ref.booking?.activity?.name || "Wahana Wisata"}
                      </div>
                    </div>
                    {statusBadge(ref.status)}
                  </div>
                  <p className="text-xs font-semibold text-foreground">{ref.reason}</p>
                  <p className="text-xs text-muted-foreground">{ref.detail}</p>
                  <div className="flex items-center justify-between pt-2 border-t border-border text-xs">
                    <span className="text-muted-foreground">Nominal Refund</span>
                    <span className="font-extrabold text-foreground">{formatIDR(ref.amount)}</span>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </DashboardShell>
  );
}
