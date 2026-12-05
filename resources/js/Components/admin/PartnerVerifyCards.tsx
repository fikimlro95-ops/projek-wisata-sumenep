import { useState } from "react";
import { router } from "@inertiajs/react";
import {
  CheckCircle2, XCircle, MapPin, FileText, Loader2, Search,
  Sailboat, CalendarRange, Clock, Users, ExternalLink, Star, Eye, Landmark
} from "lucide-react";
import { toast } from "sonner";
import { Card, Badge, Button, Input, EmptyState } from "@/components/ui/primitives";
import { formatCompactIDR, formatIDR, CATEGORY_LABELS } from "@/lib/utils";

interface ActivityItem {
  id: string;
  name: string;
  slug: string;
  category: string;
  description: string;
  price: number;
  durationMin: number;
  capacityPerSlot: number;
  minParticipants: number;
  rating: number;
  reviewCount: number;
  images: string[] | null;
  destinationName: string;
  destinationCity: string;
  created_at: string | null;
  todaySchedules?: { time: string; capacity: number; booked: number; status: string }[];
}

interface P {
  id: string;
  name: string;
  ownerName: string;
  email: string;
  phone: string;
  location: string;
  description: string;
  status: string;
  rating: number;
  documentUrl: string;
  bankName?: string;
  bankAccountNumber?: string;
  bankAccountName?: string;
  activityCount: number;
  activities?: ActivityItem[];
  revenue: number;
  partnerShare?: number;
  totalWithdrawn?: number;
  availableBalance?: number;
  bookings?: {
    id: number;
    code: string;
    status: string;
    customerName: string;
    activityName: string;
    total: number;
    date: string;
    created_at: string;
  }[];
}

const STATUS_VARIANT: Record<string, "success" | "warning" | "danger"> = {
  VERIFIED: "success",
  PENDING: "warning",
  REJECTED: "danger"
};

const FILTERS = [
  { id: "all", label: "Semua" },
  { id: "PENDING", label: "Pending" },
  { id: "VERIFIED", label: "Verified" },
  { id: "REJECTED", label: "Rejected" },
] as const;

export function PartnerVerifyCards({ partners }: { partners: P[] }) {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["id"]>("all");
  const [q, setQ] = useState("");
  const [busy, setBusy] = useState<string | null>(null);
  const [selectedPartnerActivities, setSelectedPartnerActivities] = useState<P | null>(null);
  const [selectedPartnerHistory, setSelectedPartnerHistory] = useState<P | null>(null);

  const list = partners.filter((p) =>
    (filter === "all" || p.status === filter) &&
    (!q || p.name.toLowerCase().includes(q.toLowerCase()) || p.ownerName.toLowerCase().includes(q.toLowerCase())));

  function act(id: string, name: string, status: "VERIFIED" | "REJECTED") {
    setBusy(id + status);
    
    router.put(`/admin/partners/${id}/verify`, { status }, {
      preserveScroll: true,
      onSuccess: () => {
        toast.success(status === "VERIFIED" ? `${name} diverifikasi ✓` : `${name} ditolak`);
      },
      onError: () => {
        toast.error("Gagal memperbarui status.");
      },
      onFinish: () => setBusy(null)
    });
  }

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <div className="flex gap-1.5 rounded-2xl bg-muted p-1.5">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              aria-pressed={filter === f.id}
              className={`rounded-xl px-4 py-2 text-sm font-bold transition ${filter === f.id ? "bg-card shadow-md text-foreground" : "text-muted-foreground hover:text-foreground"}`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <div className="relative ml-auto max-w-xs flex-1">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari partner…" className="pl-10" aria-label="Cari partner" />
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {list.map((p) => (
          <Card key={p.id} className="p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="gradient-ocean flex h-12 w-12 items-center justify-center rounded-2xl font-display text-lg font-extrabold text-white">
                    {p.name.charAt(0)}
                  </span>
                  <div>
                    <p className="font-display font-extrabold text-base">{p.name}</p>
                    <p className="text-xs text-muted-foreground">{p.ownerName} · {p.email}</p>
                  </div>
                </div>
                <Badge variant={STATUS_VARIANT[p.status]}>{p.status}</Badge>
              </div>

              <p className="mt-3 line-clamp-2 text-xs text-muted-foreground leading-relaxed">{p.description || "Tidak ada deskripsi partner."}</p>

              <div className="mt-4 grid gap-2 text-xs sm:grid-cols-2 bg-muted/30 p-3 rounded-xl border border-border/50">
                <span className="flex items-center gap-1.5 text-muted-foreground truncate">
                  <MapPin size={13} className="text-secondary shrink-0" /> {p.location || "-"}
                </span>
                <span className="flex items-center gap-1.5 text-muted-foreground">
                  <FileText size={13} className="text-secondary shrink-0" /> {p.documentUrl ? "Dokumen terunggah" : "Tanpa dokumen"}
                </span>

                {/* Interactive Activity Count Link */}
                <button
                  type="button"
                  onClick={() => setSelectedPartnerActivities(p)}
                  className="flex items-center gap-1.5 font-bold text-primary hover:underline text-left cursor-pointer"
                >
                  <Sailboat size={13} className="shrink-0" />
                  <span>{p.activityCount} Wahana</span>
                  <span className="rounded bg-primary/10 px-1 py-0.2 text-[10px] text-primary">Detail</span>
                </button>

                <div className="flex flex-col text-right justify-center">
                  <span className="font-bold text-secondary text-xs">
                    {formatCompactIDR(p.revenue)} Gross
                  </span>
                  <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold">
                    Saldo: {formatCompactIDR(p.availableBalance ?? 0)}
                  </span>
                </div>

                {/* Bank Account Info for Admin */}
                <div className="sm:col-span-2 pt-2 mt-1 border-t border-border/50 flex items-center justify-between text-[11px]">
                  <span className="flex items-center gap-1.5 font-medium text-foreground truncate">
                    <Landmark size={12} className="text-secondary shrink-0" />
                    {p.bankAccountNumber ? (
                      <span>
                        <strong className="text-secondary">{p.bankName || "Bank"}</strong> {p.bankAccountNumber} <span className="text-muted-foreground">({p.bankAccountName || p.ownerName})</span>
                      </span>
                    ) : (
                      <span className="text-muted-foreground italic">Rekening bank belum diisi</span>
                    )}
                  </span>
                  {p.bankAccountNumber && (
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard.writeText(p.bankAccountNumber || "");
                        toast.success(`No. Rekening ${p.bankAccountNumber} (${p.bankName}) disalin! ✓`);
                      }}
                      className="text-[10px] text-primary hover:underline font-bold shrink-0 ml-2 cursor-pointer"
                    >
                      Salin Rekening
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-4 pt-4 border-t border-border flex flex-col gap-2">
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  className="flex-1 font-bold text-xs gap-1.5 h-9"
                  onClick={() => setSelectedPartnerActivities(p)}
                >
                  <Sailboat size={14} className="text-primary" />
                  Daftar Wahana ({p.activityCount})
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="flex-1 font-bold text-xs gap-1.5 h-9"
                  onClick={() => setSelectedPartnerHistory(p)}
                >
                  <CalendarRange size={14} className="text-secondary" />
                  Booking ({p.bookings?.length || 0})
                </Button>
              </div>

              {p.status !== "VERIFIED" && (
                <div className="flex gap-2 pt-1">
                  <Button
                    size="sm"
                    className="flex-1 font-bold text-xs h-9 gap-1.5"
                    onClick={() => act(p.id, p.name, "VERIFIED")}
                    disabled={busy === p.id + "VERIFIED"}
                  >
                    {busy === p.id + "VERIFIED" ? <Loader2 size={13} className="animate-spin" /> : <CheckCircle2 size={14} />} Verifikasi
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1 font-bold text-xs h-9 gap-1.5 text-destructive hover:bg-destructive/10"
                    onClick={() => act(p.id, p.name, "REJECTED")}
                    disabled={busy === p.id + "REJECTED"}
                  >
                    {busy === p.id + "REJECTED" ? <Loader2 size={13} className="animate-spin" /> : <XCircle size={14} />} Tolak
                  </Button>
                </div>
              )}
            </div>
          </Card>
        ))}

        {list.length === 0 && (
          <p className="col-span-full rounded-2xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
            Tidak ada partner yang cocok dengan filter ini.
          </p>
        )}
      </div>

      {/* Modal 1: Daftar Wahana Milik Partner */}
      {selectedPartnerActivities && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <Card className="w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 shadow-2xl">
            <div className="flex items-center justify-between border-b p-5 bg-card">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Sailboat size={20} />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold">Wahana Milik: {selectedPartnerActivities.name}</h3>
                  <p className="text-xs text-muted-foreground">
                    Memiliki <strong>{selectedPartnerActivities.activityCount} wahana</strong> terdaftar · Lokasi: {selectedPartnerActivities.location || "-"}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setSelectedPartnerActivities(null)}
                className="rounded-full p-2 hover:bg-muted transition text-muted-foreground hover:text-foreground"
                aria-label="Tutup modal"
              >
                <XCircle size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 bg-muted/20">
              {!selectedPartnerActivities.activities || selectedPartnerActivities.activities.length === 0 ? (
                <EmptyState
                  icon={<Sailboat size={32} />}
                  title="Belum Ada Wahana"
                  description={`Partner ${selectedPartnerActivities.name} belum memiliki wahana yang didaftarkan ke sistem.`}
                />
              ) : (
                <div className="space-y-4">
                  {selectedPartnerActivities.activities.map((act) => {
                    const imgUrl = (act.images && act.images.length > 0) ? act.images[0] : '/images/boat-default.jpg';
                    const categoryLabel = CATEGORY_LABELS[act.category as keyof typeof CATEGORY_LABELS] || act.category;

                    return (
                      <div key={act.id} className="bg-card border border-border rounded-2xl p-4 shadow-sm flex flex-col sm:flex-row gap-4 items-start transition hover:border-primary/40">
                        {/* Thumbnail */}
                        <div className="relative h-28 w-full sm:w-36 rounded-xl overflow-hidden bg-muted shrink-0 border border-border/50">
                          <img src={imgUrl} alt={act.name} className="h-full w-full object-cover" />
                          <span className="absolute top-2 left-2 rounded-full bg-black/60 backdrop-blur px-2 py-0.5 text-[10px] font-bold text-white">
                            {categoryLabel}
                          </span>
                        </div>

                        {/* Details */}
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h4 className="font-display font-bold text-base text-foreground leading-snug">{act.name}</h4>
                            <span className="font-mono font-extrabold text-sm text-secondary bg-secondary/10 px-2.5 py-1 rounded-lg">
                              {formatIDR(act.price)} / pax
                            </span>
                          </div>

                          <p className="mt-1 text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                            {act.description}
                          </p>

                          {/* Meta specs */}
                          <div className="mt-2.5 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1 font-semibold text-foreground">
                              <MapPin size={12} className="text-secondary" /> {act.destinationName}
                            </span>
                            <span className="flex items-center gap-1">
                              <Users size={12} /> {act.capacityPerSlot} Pax/Slot
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock size={12} /> {act.durationMin} Menit
                            </span>
                            <span className="flex items-center gap-1 text-amber-500 font-bold">
                              <Star size={12} className="fill-amber-500" /> {act.rating > 0 ? act.rating.toFixed(1) : "Baru"} ({act.reviewCount} review)
                            </span>
                          </div>

                          {/* Today's slots if any */}
                          {act.todaySchedules && act.todaySchedules.length > 0 && (
                            <div className="mt-2.5 flex flex-wrap items-center gap-1.5 pt-2 border-t border-border/60">
                              <span className="text-[11px] text-muted-foreground flex items-center gap-1">
                                <Clock size={11} className="text-secondary" /> Slot Hari Ini:
                              </span>
                              {act.todaySchedules.map((s, idx) => (
                                <span
                                  key={idx}
                                  className={`rounded-md px-1.5 py-0.5 text-[10px] font-mono font-bold border ${
                                    s.status === 'FULL' || s.booked >= s.capacity
                                      ? 'border-destructive/30 bg-destructive/10 text-destructive'
                                      : 'border-border bg-muted/50 text-foreground'
                                  }`}
                                >
                                  {s.time} ({s.booked}/{s.capacity})
                                </span>
                              ))}
                            </div>
                          )}

                          {/* Public link */}
                          <div className="mt-3 pt-2 border-t border-border/40 flex justify-end">
                            <a
                              href={`/activity/${act.slug}`}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline"
                            >
                              <ExternalLink size={12} /> Buka Halaman Wahana
                            </a>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </Card>
        </div>
      )}

      {/* Modal 2: Riwayat Booking Partner */}
      {selectedPartnerHistory && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <Card className="w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 shadow-2xl">
            <div className="flex items-center justify-between border-b p-5 bg-card">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary/10 text-secondary">
                  <CalendarRange size={20} />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold">Riwayat Booking: {selectedPartnerHistory.name}</h3>
                  <p className="text-xs text-muted-foreground">Menampilkan pesanan yang masuk ke layanan partner ini.</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedPartnerHistory(null)}
                className="rounded-full p-2 hover:bg-muted transition text-muted-foreground hover:text-foreground"
                aria-label="Tutup modal"
              >
                <XCircle size={20} />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-5 bg-muted/20">
              {!selectedPartnerHistory.bookings || selectedPartnerHistory.bookings.length === 0 ? (
                <EmptyState
                  icon={<CalendarRange size={32} />}
                  title="Belum Ada Pesanan"
                  description="Belum ada transaksi pemesanan tiket untuk partner ini."
                />
              ) : (
                <div className="space-y-3">
                  {selectedPartnerHistory.bookings.map((b) => (
                    <div key={b.id} className="bg-card border rounded-xl p-4 shadow-xs flex items-start justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-mono text-xs font-bold text-secondary bg-secondary/10 px-2 py-0.5 rounded-md">{b.code}</span>
                          <span className="text-xs text-muted-foreground">{new Date(b.created_at).toLocaleDateString('id-ID', {day: 'numeric', month: 'short', year: 'numeric'})}</span>
                        </div>
                        <p className="font-bold text-sm">{b.customerName}</p>
                        <p className="text-xs text-muted-foreground">Wahana: <strong className="text-foreground">{b.activityName}</strong></p>
                      </div>
                      <div className="text-right">
                        <Badge variant={b.status === "COMPLETED" ? "default" : b.status === "PAID" ? "success" : "warning"}>{b.status}</Badge>
                        <p className="mt-1 font-bold text-sm text-secondary">{formatCompactIDR(b.total)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
