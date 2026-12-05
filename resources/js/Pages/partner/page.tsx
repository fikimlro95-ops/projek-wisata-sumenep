import { Head } from "@inertiajs/react";
import { CalendarCheck, Wallet, CalendarClock, Star, AlertCircle, Clock } from "lucide-react";
import { DashboardShell, DashHeader, type NavItem } from "@/components/dashboard/DashboardShell";
import { StatCard, Badge, EmptyState, Card } from "@/components/ui/primitives";
import { PartnerCharts } from "@/components/partner/PartnerCharts";
import { PartnerWalletCard } from "@/components/partner/PartnerWalletCard";
import { BookingRow } from "@/components/dashboard/BookingRow";
import { formatIDR } from "@/lib/utils";
import { Link } from "@inertiajs/react";
import { LayoutDashboard, CalendarRange, Sailboat, ScanLine, UserRound } from "lucide-react";

const NAV_ITEMS: NavItem[] = [
  { href: "/partner", label: "Overview", icon: <LayoutDashboard size={17} /> },
  { href: "/partner/bookings", label: "Bookings", icon: <CalendarRange size={17} /> },
  { href: "/partner/activities", label: "Activities", icon: <Sailboat size={17} /> },
  { href: "/partner/scanner", label: "Scanner", icon: <ScanLine size={17} /> },
  { href: "/partner/profile", label: "Profile", icon: <UserRound size={17} /> },
];

export default function PartnerOverview({ partner, stats, bookings = [], withdrawals = [], user }: any) {
  if (!partner) {
    return (
      <DashboardShell user={user} items={NAV_ITEMS} title="Partner Dashboard">
        <Head title="Partner Dashboard" />
        <DashHeader title="Partner Dashboard" />
        <EmptyState
          icon={<CalendarCheck size={30} />}
          title="Profil partner belum tersedia"
          description="Akun ini terhubung sebagai operator, namun profil mitra belum dibuat di database."
          action={<Link href="/bantuan" className="text-sm font-bold text-secondary hover:underline">Hubungi tim kami</Link>}
        />
      </DashboardShell>
    );
  }

  const ownerName = partner.ownerName || partner.name || "Partner";
  const firstName = ownerName.split(" ")[0];
  const pendingCount = stats?.pendingBookings ?? bookings.filter((b: any) => b.status === "PENDING_PAYMENT").length;

  return (
    <DashboardShell user={user} items={NAV_ITEMS} title="Partner Dashboard">
      <Head title="Partner Dashboard" />
       
      <DashHeader
        title={`Halo, ${firstName} 👋`}
        subtitle={`${partner.name || 'Mitra PantaiGo'} · ${partner.location || 'Indonesia'}`}
        action={<Badge variant={partner.status === "VERIFIED" ? "success" : "warning"}>{partner.status || "VERIFIED"}</Badge>}
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total Booking"
          value={String(stats?.totalBookings ?? bookings.length)}
          icon={<CalendarCheck size={22} />}
          accent="secondary"
          sub={stats?.todayBookings > 0 ? `+${stats.todayBookings} pesanan hari ini` : `${bookings.length} total pesanan`}
        />
        <StatCard
          label="Total Pendapatan"
          value={formatIDR(stats?.totalRevenue ?? stats?.todayRevenue ?? 0)}
          icon={<Wallet size={22} />}
          accent="accent"
          sub={stats?.todayRevenue > 0 ? `+${formatIDR(stats.todayRevenue)} hari ini` : "Bagi hasil 88% mitra"}
        />
        <StatCard
          label={pendingCount > 0 ? "Perlu di-ACC" : "Tiket Selesai"}
          value={String(pendingCount > 0 ? pendingCount : (stats?.completedBookings ?? 0))}
          icon={<Clock size={22} />}
          accent={pendingCount > 0 ? "highlight" : "secondary"}
          sub={pendingCount > 0 ? "Menunggu konfirmasi Anda" : `${stats?.completedBookings ?? 0} tiket ter-check-in`}
        />
        <StatCard
          label="Rating Operator"
          value={Number(stats?.rating ?? 4.9).toFixed(1)}
          icon={<Star size={22} />}
          accent="primary"
          sub={`${partner.name || 'patner1 Watersport'}`}
        />
      </div>

      {/* Dompet Saldo & Pencairan Dana Otomatis */}
      <PartnerWalletCard partner={partner} stats={stats} withdrawals={withdrawals} />

      {pendingCount > 0 && (
        <Card className="mt-6 border-amber-500/50 bg-amber-500/5 p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-amber-700 dark:text-amber-300 font-bold text-sm">
            <AlertCircle size={18} />
            <span>Ada <strong>{pendingCount} pesanan</strong> wisatawan yang menunggu konfirmasi (ACC) pembayaran tiket Anda!</span>
          </div>
          <Link
            href="/partner/bookings?status=PENDING_PAYMENT"
            className="rounded-xl bg-amber-500 px-3.5 py-1.5 text-xs font-extrabold text-white shadow-sm transition hover:bg-amber-600"
          >
            Lihat Tiket yang Perlu di-ACC &rarr;
          </Link>
        </Card>
      )}

      <div className="mt-8">
        <PartnerCharts partnerId={partner.id} />
      </div>

      <section className="mt-8" aria-label="Booking terbaru">
        <div className="mb-3 flex items-center justify-between">
          <div>
            <h2 className="font-display text-lg font-extrabold">Booking & Pesanan Terbaru</h2>
            <p className="text-xs text-muted-foreground">Lakukan verifikasi menggunakan Scanner agar tiket berstatus Selesai.</p>
          </div>
          <Link href="/partner/bookings" className="text-xs font-bold text-secondary hover:underline">Lihat semua booking &rarr;</Link>
        </div>
        {(!bookings || bookings.length === 0) ? (
          <EmptyState icon={<CalendarCheck size={28} />} title="Belum ada booking" description="Booking wisatawan akan muncul di sini secara real-time." />
        ) : (
          <div className="space-y-3">
            {bookings.map((b: any) => <BookingRow key={b.id} booking={b} role="partner" />)}
          </div>
        )}
      </section>
    </DashboardShell>
  );
}
