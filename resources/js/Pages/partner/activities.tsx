import { useState, useEffect } from "react";
import { Head, Link, router } from "@inertiajs/react";
import axios from "axios";
import { DashboardShell, DashHeader, type NavItem } from "@/components/dashboard/DashboardShell";
import {
  LayoutDashboard, CalendarRange, Sailboat, ScanLine, UserRound, Plus,
  RotateCcw, Users, Clock, CheckCircle2, AlertTriangle, RefreshCw, Trash2,
  Pencil
} from "lucide-react";
import { EmptyState, Card, Badge, Button } from "@/components/ui/primitives";
import { formatIDR, formatDateID } from "@/lib/utils";
import { toast } from "sonner";

const NAV_ITEMS: NavItem[] = [
  { href: "/partner", label: "Overview", icon: <LayoutDashboard size={17} /> },
  { href: "/partner/bookings", label: "Bookings", icon: <CalendarRange size={17} /> },
  { href: "/partner/activities", label: "Activities", icon: <Sailboat size={17} /> },
  { href: "/partner/scanner", label: "Scanner", icon: <ScanLine size={17} /> },
  { href: "/partner/profile", label: "Profile", icon: <UserRound size={17} /> },
];

export default function PartnerActivitiesPage({ activities = [], today = new Date().toISOString().slice(0, 10), user }: any) {
  const [items, setItems] = useState<any[]>(activities);
  const [resettingId, setResettingId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    setItems(activities);
  }, [activities]);

  async function handleDelete(act: any) {
    if (!confirm(`Hapus wahana "${act.name}"?\n\nPeringatan: Wahana beserta jadwal dan data terkait akan dihapus permanen dari sistem PantaiGo.`)) {
      return;
    }

    setDeletingId(act.id);
    try {
      const res = await axios.delete(`/partner/activities/${act.id}`);
      setItems((prev) => prev.filter((a) => a.id !== act.id));
      toast.success(res.data.message || `Wahana "${act.name}" berhasil dihapus.`);
      router.reload();
    } catch (err: any) {
      toast.error(err.response?.data?.error || "Gagal menghapus wahana.");
    } finally {
      setDeletingId(null);
    }
  }

  async function handleReset(act: any, slotTime?: string) {
    const label = slotTime
      ? `slot jam ${slotTime} pada wahana "${act.name}"`
      : `seluruh slot hari ini pada wahana "${act.name}"`;

    if (!confirm(`Reset kuota penumpang ${label}?\n\nPenumpang terisi akan dikosongkan kembali menjadi 0 sehingga customer baru dapat langsung memesan.`)) {
      return;
    }

    const key = `${act.id}-${slotTime || 'all'}`;
    setResettingId(key);

    try {
      const res = await axios.post(`/partner/activities/${act.id}/reset-passengers`, {
        date: today,
        time: slotTime || null,
      });

      toast.success(res.data.message || `Penumpang ${act.name} berhasil direset! Kuota kembali kosong.`);
      router.reload();
    } catch (err: any) {
      toast.error(err.response?.data?.error || "Gagal mereset kuota penumpang.");
    } finally {
      setResettingId(null);
    }
  }

  return (
    <DashboardShell user={user} items={NAV_ITEMS} title="Manajemen Wahana">
      <Head title="Manajemen Wahana & Kapal | Partner PantaiGo" />

      <DashHeader
        title="Daftar Wahana & Kapal"
        subtitle={`Pantau kapasitas armada dan kelola kuota penumpang hari ini (${formatDateID(today, { withDay: true })}).`}
        action={
          <Link
            href="/partner/activities/create"
            className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-bold text-primary-foreground shadow-sm hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-colors"
          >
            <Plus size={16} /> Tambah Wahana
          </Link>
        }
      />

      {items.length === 0 ? (
        <EmptyState
          icon={<Sailboat size={32} />}
          title="Belum ada wahana"
          description="Anda belum memiliki wahana atau kapal yang didaftarkan. Klik tombol Tambah Wahana untuk memulai."
        />
      ) : (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((act: any) => {
            const images = typeof act.images === 'string' ? JSON.parse(act.images) : act.images;
            const imgUrl = (images && images.length > 0) ? images[0] : '/images/boat-default.jpg';
            const schedules = act.schedules || [];
            const hasFullSlot = schedules.some((s: any) => s.status === 'FULL' || s.booked >= s.capacity);
            const totalBooked = schedules.reduce((acc: number, s: any) => acc + (s.booked || 0), 0);
            const isResettingAll = resettingId === `${act.id}-all`;

            return (
              <Card key={act.id} className="flex flex-col overflow-hidden border border-border bg-card shadow-sm hover:shadow-md transition">
                <div className="relative h-44 w-full overflow-hidden bg-muted">
                  <img src={imgUrl} alt={act.name} className="h-full w-full object-cover transition duration-300 hover:scale-105" />
                  <div className="absolute top-3 left-3 flex gap-1.5">
                    <span className="rounded-full bg-black/60 backdrop-blur px-2.5 py-1 text-[11px] font-bold text-white">
                      {act.category}
                    </span>
                  </div>
                  <div className="absolute top-3 right-3 flex items-center gap-1.5">
                    {hasFullSlot ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-destructive/90 backdrop-blur px-2.5 py-1 text-[11px] font-bold text-white shadow-sm">
                        <AlertTriangle size={12} /> Ada Slot Penuh
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-600/90 backdrop-blur px-2.5 py-1 text-[11px] font-bold text-white shadow-sm">
                        <CheckCircle2 size={12} /> Tersedia
                      </span>
                    )}
                    <Link
                      href={`/partner/activities/${act.id}/edit`}
                      className="rounded-full bg-black/60 hover:bg-black/90 text-white p-1.5 backdrop-blur transition shadow-sm hover:scale-105"
                      title="Edit Wahana & Jadwal"
                    >
                      <Pencil size={13} />
                    </Link>
                    <button
                      type="button"
                      disabled={deletingId === act.id}
                      onClick={() => handleDelete(act)}
                      className="rounded-full bg-red-600/85 hover:bg-red-600 text-white p-1.5 backdrop-blur transition shadow-sm hover:scale-105"
                      title="Hapus Wahana"
                    >
                      <Trash2 size={13} className={deletingId === act.id ? "animate-spin" : ""} />
                    </button>
                  </div>
                  <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between rounded-xl bg-black/50 backdrop-blur px-3 py-1.5 text-xs text-white">
                    <span className="font-extrabold text-secondary">{formatIDR(act.price)}</span>
                    <span className="flex items-center gap-1 text-[11px]">
                      <Users size={12} /> Kapasitas: <strong>{act.capacityPerSlot} Pax/Slot</strong>
                    </span>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col">
                  <div>
                    <h3 className="font-display font-extrabold text-base leading-snug">{act.name}</h3>
                    <p className="mt-1 text-xs text-muted-foreground line-clamp-2">{act.description}</p>
                  </div>

                  {/* Slot Schedule Status */}
                  <div className="mt-4 rounded-2xl border border-border bg-muted/30 p-3">
                    <div className="flex items-center justify-between text-xs font-bold mb-2">
                      <span className="flex items-center gap-1.5 text-foreground">
                        <Clock size={13} className="text-secondary" /> Slot Waktu Hari Ini
                      </span>
                      <span className="text-[11px] text-muted-foreground">
                        Total Terisi: <strong className={totalBooked > 0 ? "text-secondary" : ""}>{totalBooked} Orang</strong>
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      {schedules.length === 0 ? (
                        <p className="text-[11px] text-muted-foreground italic">Belum ada slot aktif hari ini.</p>
                      ) : (
                        schedules.map((s: any) => {
                          const isFull = s.status === 'FULL' || s.booked >= s.capacity;
                          const isSlotResetting = resettingId === `${act.id}-${s.time}`;

                          return (
                            <div
                              key={s.id || s.time}
                              className={`flex items-center justify-between rounded-xl px-2.5 py-1.5 text-xs border ${
                                isFull
                                  ? "border-destructive/30 bg-destructive/10 text-destructive font-bold"
                                  : s.booked > 0
                                  ? "border-amber-500/30 bg-amber-500/10 text-amber-900 dark:text-amber-200"
                                  : "border-border/60 bg-card text-muted-foreground"
                              }`}
                            >
                              <div className="flex items-center gap-2">
                                <span className="font-mono font-extrabold">{s.time}</span>
                                <span className="text-[11px]">
                                  {s.booked} / {s.capacity} pax {isFull ? "(Penuh)" : ""}
                                </span>
                              </div>

                              {s.booked > 0 && (
                                <button
                                  type="button"
                                  disabled={isSlotResetting}
                                  onClick={() => handleReset(act, s.time)}
                                  className="text-[10px] font-bold text-secondary hover:underline flex items-center gap-1 px-1.5 py-0.5 rounded bg-card/80 border border-border shadow-xs"
                                  title="Reset kuota slot jam ini ke 0"
                                >
                                  <RotateCcw size={10} className={isSlotResetting ? "animate-spin" : ""} />
                                  {isSlotResetting ? "..." : "Reset"}
                                </button>
                              )}
                            </div>
                          );
                        })
                      )}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-4 pt-3 border-t border-border flex flex-col gap-2">
                    <Link
                      href={`/partner/activities/${act.id}/edit`}
                      className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl py-2 px-3 text-xs font-bold bg-primary text-white hover:bg-primary/90 transition shadow-sm"
                    >
                      <Pencil size={13} /> Edit Informasi & Slot Waktu
                    </Link>

                    <button
                      type="button"
                      disabled={isResettingAll}
                      onClick={() => handleReset(act)}
                      className={`w-full inline-flex items-center justify-center gap-2 rounded-xl py-2 px-3 text-xs font-bold transition shadow-sm border ${
                        hasFullSlot || totalBooked > 0
                          ? "bg-secondary text-white hover:bg-secondary/90 border-secondary"
                          : "bg-muted text-muted-foreground hover:bg-muted/80 border-border"
                      }`}
                    >
                      <RotateCcw size={14} className={isResettingAll ? "animate-spin" : ""} />
                      {isResettingAll ? "Mereset Penumpang..." : "Reset Penumpang Hari Ini (Semua Slot)"}
                    </button>

                    <button
                      type="button"
                      disabled={deletingId === act.id}
                      onClick={() => handleDelete(act)}
                      className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl py-2 px-3 text-xs font-bold text-destructive hover:bg-destructive/10 border border-destructive/30 transition shadow-2xs"
                    >
                      <Trash2 size={13} className={deletingId === act.id ? "animate-spin" : ""} />
                      {deletingId === act.id ? "Menghapus Wahana..." : "Hapus Wahana"}
                    </button>
                    
                    <p className="text-[10px] text-center text-muted-foreground">
                      *Tekan reset untuk mengosongkan kuota penumpang kembali ke 0.
                    </p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </DashboardShell>
  );
}
