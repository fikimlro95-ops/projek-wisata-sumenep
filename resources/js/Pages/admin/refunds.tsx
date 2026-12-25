import { useState, useMemo } from "react";
import { Head, router } from "@inertiajs/react";
import {
  LayoutDashboard, Users, Building2, MapPin, Sailboat, CalendarRange,
  CreditCard, LifeBuoy, Star, BarChart3, Settings, Search, CheckCircle2,
  Clock, XCircle, Check, X, Wallet, User, Mail, Phone
} from "lucide-react";
import { DashboardShell, DashHeader, type NavItem } from "@/components/dashboard/DashboardShell";
import { Card, Badge, Button, Input, StatCard, EmptyState } from "@/components/ui/primitives";
import { formatIDR } from "@/lib/utils";
import { toast } from "sonner";

const NAV_ITEMS: NavItem[] = [
  { href: "/admin", label: "Overview", icon: <LayoutDashboard size={17} /> },
  { href: "/admin/users", label: "Users", icon: <Users size={17} /> },
  { href: "/admin/partners", label: "Partners", icon: <Building2 size={17} /> },
  { href: "/admin/destinations", label: "Destinations", icon: <MapPin size={17} /> },
  { href: "/admin/activities", label: "Activities", icon: <Sailboat size={17} /> },
  { href: "/admin/bookings", label: "Bookings", icon: <CalendarRange size={17} /> },
  { href: "/admin/payments", label: "Payments", icon: <CreditCard size={17} /> },
  { href: "/admin/refunds", label: "Refunds", icon: <LifeBuoy size={17} /> },
  { href: "/admin/reviews", label: "Reviews", icon: <Star size={17} /> },
  { href: "/admin/analytics", label: "Analytics", icon: <BarChart3 size={17} /> },
  { href: "/admin/settings", label: "Settings", icon: <Settings size={17} /> },
];

interface RefundItem {
  id: string;
  bookingId: string;
  bookingCode: string;
  bookingStatus: string;
  bookingDate: string;
  bookingTime: string;
  participants: number;
  activityName: string;
  destinationName: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  reason: string;
  detail: string;
  amount: number;
  status: "PENDING" | "APPROVED" | "REJECTED" | string;
  resolvedAt: string | null;
  created_at: string | null;
}

interface Props {
  refunds: RefundItem[];
  stats: {
    totalCount: number;
    pendingCount: number;
    approvedCount: number;
    rejectedCount: number;
    approvedAmount: number;
  };
  user: any;
}

type TabKey = "ALL" | "PENDING" | "APPROVED" | "REJECTED";

export default function AdminRefundsPage({ refunds = [], stats, user }: Props) {
  const [tab, setTab] = useState<TabKey>("ALL");
  const [search, setSearch] = useState("");
  const [loadingId, setLoadingId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return refunds.filter((r) => {
      if (tab !== "ALL" && r.status !== tab) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          r.bookingCode.toLowerCase().includes(q) ||
          r.customerName.toLowerCase().includes(q) ||
          r.activityName.toLowerCase().includes(q) ||
          r.reason.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [refunds, tab, search]);

  const handleAction = (id: string, action: "approve" | "reject", code: string) => {
    const label = action === "approve" ? `Setujui refund untuk booking ${code}? Tiket akan di-VOID dan kuota dikembalikan.` : `Tolak pengajuan refund untuk booking ${code}?`;
    if (!confirm(label)) return;

    setLoadingId(id);
    router.post(
      `/admin/refunds/${id}/${action}`,
      {},
      {
        preserveScroll: true,
        onSuccess: () => {
          toast.success(action === "approve" ? `Refund ${code} berhasil disetujui.` : `Refund ${code} telah ditolak.`);
          setLoadingId(null);
        },
        onError: (err: any) => {
          toast.error(err?.message || "Gagal memproses refund.");
          setLoadingId(null);
        },
      }
    );
  };

  return (
    <DashboardShell user={user} items={NAV_ITEMS} title="Manajemen Refund">
      <Head title="Refunds | Admin PantaiGo" />
      <DashHeader
        title="Manajemen Pengajuan Refund"
        subtitle="Tinjau dan proses permintaan pengembalian dana wisatawan secara transparan."
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4 mb-6">
        <StatCard label="Total Pengajuan" value={String(stats?.totalCount ?? 0)} icon={<LifeBuoy size={20} />} accent="primary" />
        <StatCard label="Menunggu Keputusan" value={String(stats?.pendingCount ?? 0)} icon={<Clock size={20} />} accent="highlight" />
        <StatCard label="Disetujui" value={String(stats?.approvedCount ?? 0)} icon={<CheckCircle2 size={20} />} accent="accent" />
        <StatCard label="Total Dana Refund" value={formatIDR(stats?.approvedAmount ?? 0)} icon={<Wallet size={20} />} accent="secondary" />
      </div>

      <Card className="p-4 mb-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-1.5">
            {(["ALL", "PENDING", "APPROVED", "REJECTED"] as TabKey[]).map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                  tab === t ? "bg-secondary text-white shadow-sm" : "bg-muted text-muted-foreground hover:text-foreground"
                }`}
              >
                {t === "ALL" ? "Semua" : t === "PENDING" ? "Pending" : t === "APPROVED" ? "Disetujui" : "Ditolak"}
              </button>
            ))}
          </div>
          <div className="relative w-full sm:w-72">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari kode booking, nama, alasan..."
              className="pl-9"
            />
          </div>
        </div>
      </Card>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<LifeBuoy size={28} />}
          title="Tidak ada data pengajuan refund"
          description="Belum ada pengajuan refund pada filter status yang dipilih."
        />
      ) : (
        <div className="space-y-4">
          {filtered.map((item) => (
            <Card key={item.id} className="p-5">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                <div className="space-y-2 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-lg bg-secondary/10 px-2.5 py-1 font-mono text-xs font-extrabold text-secondary">
                      {item.bookingCode}
                    </span>
                    {item.status === "APPROVED" && <Badge variant="success"><CheckCircle2 size={12} /> APPROVED</Badge>}
                    {item.status === "REJECTED" && <Badge variant="danger"><XCircle size={12} /> REJECTED</Badge>}
                    {item.status === "PENDING" && <Badge variant="warning"><Clock size={12} /> PENDING</Badge>}
                    <span className="text-xs text-muted-foreground">Diajukan: {item.created_at || "-"}</span>
                  </div>

                  <div>
                    <h3 className="font-display text-base font-extrabold">{item.activityName}</h3>
                    <p className="text-xs text-muted-foreground">
                      {item.destinationName} • Jadwal: {item.bookingDate} {item.bookingTime} ({item.participants} orang)
                    </p>
                  </div>

                  <div className="rounded-xl bg-muted/50 border border-border p-3 text-xs space-y-1">
                    <div className="font-bold text-foreground">Alasan: {item.reason}</div>
                    <div className="text-muted-foreground">{item.detail}</div>
                  </div>

                  <div className="flex flex-wrap gap-4 text-xs text-muted-foreground pt-1">
                    <span className="inline-flex items-center gap-1"><User size={13} /> {item.customerName}</span>
                    <span className="inline-flex items-center gap-1"><Mail size={13} /> {item.customerEmail}</span>
                    {item.customerPhone && <span className="inline-flex items-center gap-1"><Phone size={13} /> {item.customerPhone}</span>}
                  </div>
                </div>

                <div className="flex flex-col items-start lg:items-end justify-between gap-3 border-t lg:border-t-0 pt-3 lg:pt-0 border-border min-w-[200px]">
                  <div className="lg:text-right">
                    <div className="text-xs text-muted-foreground">Nominal Refund</div>
                    <div className="font-display text-xl font-extrabold text-primary dark:text-foreground">
                      {formatIDR(item.amount)}
                    </div>
                    {item.resolvedAt && (
                      <div className="text-[11px] text-muted-foreground mt-0.5">Diproses: {item.resolvedAt}</div>
                    )}
                  </div>

                  {item.status === "PENDING" && (
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        disabled={loadingId === item.id}
                        onClick={() => handleAction(item.id, "approve", item.bookingCode)}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white"
                      >
                        <Check size={14} /> Setujui
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        disabled={loadingId === item.id}
                        onClick={() => handleAction(item.id, "reject", item.bookingCode)}
                        className="border-rose-300 text-rose-600 hover:bg-rose-50"
                      >
                        <X size={14} /> Tolak
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </DashboardShell>
  );
}
