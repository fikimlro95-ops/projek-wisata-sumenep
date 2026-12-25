import { useState, useMemo } from "react";
import { Head, router } from "@inertiajs/react";
import {
  LayoutDashboard, Users, Building2, MapPin, Sailboat, CalendarRange,
  CreditCard, LifeBuoy, Star, BarChart3, Settings, Search, Trash2,
  MessageSquare, AlertTriangle, Award
} from "lucide-react";
import { DashboardShell, DashHeader, type NavItem } from "@/components/dashboard/DashboardShell";
import { Card, Badge, Button, Input, StatCard, EmptyState } from "@/components/ui/primitives";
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

interface ReviewItem {
  id: string;
  rating: number;
  comment: string;
  photos: string[];
  customerName: string;
  customerEmail: string;
  activityName: string;
  destinationName: string;
  bookingCode: string | null;
  created_at: string | null;
}

interface Props {
  reviews: ReviewItem[];
  stats: {
    totalCount: number;
    averageRating: number;
    fiveStarCount: number;
    lowStarCount: number;
  };
  user: any;
}

export default function AdminReviewsPage({ reviews = [], stats, user }: Props) {
  const [search, setSearch] = useState("");
  const [ratingFilter, setRatingFilter] = useState<string>("ALL");

  const filtered = useMemo(() => {
    return reviews.filter((r) => {
      if (ratingFilter === "5" && r.rating !== 5) return false;
      if (ratingFilter === "LOW" && r.rating > 2) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          r.customerName.toLowerCase().includes(q) ||
          r.activityName.toLowerCase().includes(q) ||
          r.comment.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [reviews, search, ratingFilter]);

  const handleDelete = (r: ReviewItem) => {
    if (!confirm(`Hapus ulasan dari ${r.customerName} untuk ${r.activityName}? Rating wahana akan dihitung ulang.`)) return;
    router.delete(`/admin/reviews/${r.id}`, {
      preserveScroll: true,
      onSuccess: () => toast.success("Ulasan dihapus & rating wahana diperbarui."),
      onError: () => toast.error("Gagal menghapus ulasan."),
    });
  };

  return (
    <DashboardShell user={user} items={NAV_ITEMS} title="Moderasi Ulasan">
      <Head title="Reviews | Admin PantaiGo" />
      <DashHeader
        title="Moderasi Ulasan Wisatawan"
        subtitle="Pantau kepuasan pengunjung dan moderasi ulasan di seluruh wahana PantaiGo."
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4 mb-6">
        <StatCard label="Total Ulasan" value={String(stats?.totalCount ?? 0)} icon={<MessageSquare size={20} />} accent="primary" />
        <StatCard label="Rata-Rata Rating" value={`${stats?.averageRating ?? 0} / 5`} icon={<Star size={20} />} accent="highlight" />
        <StatCard label="Ulasan Bintang 5" value={String(stats?.fiveStarCount ?? 0)} icon={<Award size={20} />} accent="accent" />
        <StatCard label="Rating Rendah (≤ 2)" value={String(stats?.lowStarCount ?? 0)} icon={<AlertTriangle size={20} />} accent="secondary" />
      </div>

      <Card className="p-4 mb-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: "ALL", label: "Semua Ulasan" },
              { id: "5", label: "Bintang 5" },
              { id: "LOW", label: "Rating Rendah (≤ 2)" },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setRatingFilter(t.id)}
                className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                  ratingFilter === t.id ? "bg-secondary text-white shadow-sm" : "bg-muted text-muted-foreground hover:text-foreground"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
          <div className="relative w-full sm:w-72">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari pengulas, wahana, komentar..."
              className="pl-9"
            />
          </div>
        </div>
      </Card>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<Star size={28} />}
          title="Belum ada ulasan"
          description="Tidak ada ulasan yang cocok dengan filter pencarian."
        />
      ) : (
        <div className="space-y-3">
          {filtered.map((r) => (
            <Card key={r.id} className="p-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="space-y-1.5 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-display font-extrabold text-sm">{r.customerName}</span>
                    <span className="text-xs text-muted-foreground">({r.customerEmail})</span>
                    {r.bookingCode && <Badge variant="info">{r.bookingCode}</Badge>}
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/10 px-2.5 py-0.5 text-xs font-bold text-amber-600">
                      <Star size={12} className="fill-amber-400 text-amber-400" /> {r.rating}/5
                    </span>
                  </div>
                  <div className="text-xs font-semibold text-secondary">
                    {r.activityName} • {r.destinationName}
                  </div>
                  <p className="text-sm text-foreground pt-1">{r.comment}</p>
                  {r.created_at && (
                    <div className="text-[11px] text-muted-foreground pt-1">Dikirim: {r.created_at}</div>
                  )}
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleDelete(r)}
                  className="border-rose-300 text-rose-600 hover:bg-rose-50 shrink-0"
                >
                  <Trash2 size={14} /> Hapus Ulasan
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </DashboardShell>
  );
}
