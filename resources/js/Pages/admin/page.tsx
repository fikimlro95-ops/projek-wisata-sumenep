import { Head, Link } from "@inertiajs/react";
import { DashboardShell, DashHeader, type NavItem } from "@/components/dashboard/DashboardShell";
import { Users, Building2, CalendarRange, Wallet, AlertTriangle, LayoutDashboard, MapPin, Sailboat, CreditCard, LifeBuoy, Star, BarChart3, Settings, CalendarCheck, Clock, CheckCircle2 } from "lucide-react";
import { StatCard, Card, Badge, EmptyState } from "@/components/ui/primitives";
import { AdminCharts } from "@/components/admin/AdminCharts";
import { BookingRow } from "@/components/dashboard/BookingRow";
import { formatIDR, formatCompactIDR } from "@/lib/utils";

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

export default function AdminOverview({ stats, pending = [], pendingRefunds = [], bookings = [], user }: any) {
  const adminName = user?.name || "Admin";
  const firstName = adminName.split(" ")[0];

  return (
    <DashboardShell user={user} items={NAV_ITEMS} title="Admin">
      <Head title="Admin Dashboard | PantaiGo" />

      <DashHeader
        title={`Halo, ${firstName} 👋`}
        subtitle="Ringkasan ekosistem PantaiGo hari ini."
        action={<Badge variant="success">LIVE</Badge>}
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total Users" value={String(stats?.totalUsers ?? 0)} icon={<Users size={22} />} accent="secondary" />
        <StatCard label="Total Partners" value={String(stats?.totalPartners ?? 0)} sub={`${stats?.pendingPartners ?? 0} pending`} icon={<Building2 size={22} />} accent="accent" />
        <StatCard label="Total Bookings" value={String(stats?.totalBookings ?? 0)} sub={`${stats?.pendingBookings ?? 0} perlu di-ACC`} icon={<CalendarRange size={22} />} accent="highlight" />
        <StatCard label="Gross Transaction" value={formatCompactIDR(Number(stats?.gtv ?? 0))} sub={`Komisi ~${formatIDR(Number(stats?.commission ?? 0))}`} icon={<Wallet size={22} />} accent="primary" />
      </div>

      {((pending?.length ?? 0) > 0 || (pendingRefunds?.length ?? 0) > 0 || (stats?.pendingBookings ?? 0) > 0) && (
        <Card className="mt-6 border-highlight/50 p-5">
          <h2 className="flex items-center gap-2 font-display font-extrabold text-highlight">
            <AlertTriangle size={17} /> Perlu Tindakan Admin
          </h2>
          <div className="mt-3 flex flex-wrap gap-3">
            {stats.pendingBookings > 0 && (
              <Link href="/admin/payments" className="inline-flex items-center gap-2 rounded-xl bg-amber-500/10 px-4 py-2.5 text-sm font-bold text-amber-600 dark:text-amber-400 transition hover:bg-amber-500/20">
                <Clock size={15} /> {stats.pendingBookings} pembayaran/tiket menunggu ACC &rarr;
              </Link>
            )}
            {pending.length > 0 && (
              <Link href="/admin/partners" className="inline-flex items-center gap-2 rounded-xl bg-highlight/10 px-4 py-2.5 text-sm font-bold text-highlight transition hover:bg-highlight/20">
                {pending.length} partner menunggu verifikasi &rarr;
              </Link>
            )}
            {pendingRefunds.length > 0 && (
              <Link href="/admin/refunds" className="inline-flex items-center gap-2 rounded-xl bg-secondary/10 px-4 py-2.5 text-sm font-bold text-secondary transition hover:bg-secondary/20">
                {pendingRefunds.length} refund menunggu keputusan &rarr;
              </Link>
            )}
            <Link href="/admin/payments" className="inline-flex items-center gap-2 rounded-xl bg-sky-500/10 px-4 py-2.5 text-sm font-bold text-sky-600 dark:text-sky-400 transition hover:bg-sky-500/20">
              <CreditCard size={15} /> Kelola Semua Pembayaran &rarr;
            </Link>
          </div>
        </Card>
      )}

      {/* Status & Daftar Booking Terbaru */}
      <section className="mt-8" aria-label="Status & Booking Terbaru">
        <div className="mb-3 flex items-center justify-between">
          <div>
            <h2 className="font-display text-lg font-extrabold">Status & Booking Terbaru</h2>
            <p className="text-xs text-muted-foreground">Transaksi booking wisatawan terkini. Anda bisa langsung melakukan ACC tiket di sini.</p>
          </div>
          <Link href="/admin/bookings" className="text-xs font-bold text-secondary hover:underline">
            Lihat semua booking &rarr;
          </Link>
        </div>

        {/* Status badges summary */}
        <div className="mb-4 flex flex-wrap gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-muted px-3 py-1 font-bold">
            Total: <strong className="text-foreground">{stats.totalBookings}</strong>
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400 px-3 py-1 font-bold">
            Perlu di-ACC: <strong>{stats.pendingBookings ?? 0}</strong>
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 px-3 py-1 font-bold">
            Lunas: <strong>{stats.paidBookings ?? 0}</strong>
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 px-3 py-1 font-bold">
            Selesai: <strong>{stats.completedBookings ?? 0}</strong>
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-rose-500/10 text-rose-600 dark:text-rose-400 px-3 py-1 font-bold">
            Dibatalkan: <strong>{stats.cancelledBookings ?? 0}</strong>
          </span>
        </div>

        {bookings.length === 0 ? (
          <EmptyState
            icon={<CalendarCheck size={28} />}
            title="Belum ada transaksi booking"
            description="Pesanan dari akun customer akan otomatis tampil di sini secara real-time."
          />
        ) : (
          <div className="space-y-3">
            {bookings.map((b: any) => (
              <BookingRow key={b.id} booking={b} role="admin" />
            ))}
          </div>
        )}
      </section>

      <div className="mt-8">
        <AdminCharts />
      </div>
    </DashboardShell>
  );
}
