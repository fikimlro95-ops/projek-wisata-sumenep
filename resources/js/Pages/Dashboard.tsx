import { Head, Link, usePage } from "@inertiajs/react";
import { CalendarCheck, Map, Compass, Star, Ticket, ArrowRight, QrCode, LayoutDashboard, History, Settings, LifeBuoy } from "lucide-react";
import { DashboardShell, DashHeader, type NavItem } from "@/components/dashboard/DashboardShell";
import { StatCard, Card, Badge, ButtonLink, EmptyState } from "@/components/ui/primitives";
import { StatusBadge } from "@/components/dashboard/StatusBadge";
import { QRCodeImage } from "@/components/ticket/QRCode";
import { formatIDR, formatDateID } from "@/lib/utils";

const customerNav: NavItem[] = [
  { href: "/dashboard", label: "Dashboard", icon: <LayoutDashboard size={20} /> },
  { href: "/dashboard/bookings", label: "E-Ticket", icon: <Ticket size={20} /> },
  { href: "/dashboard/history", label: "Riwayat", icon: <History size={20} /> },
  { href: "/dashboard/reviews", label: "Ulasan Saya", icon: <Star size={20} /> },
  { href: "/dashboard/refunds", label: "Refund", icon: <LifeBuoy size={20} /> },
  { href: "/profile", label: "Pengaturan", icon: <Settings size={20} /> },
];

export default function Dashboard({ bookings = [], favCount = 0, recommendations = [], notifications = [] }: { bookings: any[], favCount: number, recommendations: any[], notifications: any[] }) {
  const { auth } = usePage().props as any;
  const user = auth.user;
  
  const today = new Date().toISOString().slice(0, 10);
  const upcoming = bookings.filter((b: any) => (b.status === "PAID") && b.date >= today);
  const next = upcoming[0];
  const completed = bookings.filter((b: any) => b.status === "COMPLETED").length;

  return (
    <DashboardShell user={user} items={customerNav} title="Dashboard">
      <Head title="Dashboard" />
      <DashHeader
        title={`Selamat datang kembali 👋`}
        subtitle={`Halo, ${user.name.split(" ")[0]} — siap main hari ini?`}
        action={<ButtonLink href="/explore" size="sm">Jelajahi Wahana</ButtonLink>}
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total Booking" value={String(bookings.length)} icon={<CalendarCheck size={22} />} accent="secondary" />
        <StatCard label="Upcoming Trip" value={String(upcoming.length)} icon={<Map size={22} />} accent="accent" />
        <StatCard label="Aktivitas Selesai" value={String(completed)} icon={<Star size={22} />} accent="highlight" />
        <StatCard label="Favorit Spot" value={String(favCount)} icon={<Compass size={22} />} accent="primary" />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <section aria-label="Booking mendatang">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-display text-lg font-extrabold">Upcoming Trip</h2>
            <Link href="/dashboard/bookings" className="text-xs font-bold text-secondary hover:underline">Lihat semua</Link>
          </div>
          {next ? (
            <Card className="overflow-hidden">
              <div className="relative h-36">
                <img src={next.activity.images[0]} alt={next.activity.name} className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-3 left-4 text-white">
                  <p className="font-display text-lg font-extrabold">{next.activity.name}</p>
                  <p className="text-xs text-white/85">{next.activity.destination?.name} · {formatDateID(next.date, { withDay: true })} · {next.time}</p>
                </div>
                <span className="absolute right-3 top-3"><StatusBadge status={next.status} /></span>
              </div>
              <div className="flex flex-col items-start gap-4 p-5 sm:flex-row sm:items-center">
                <div className="rounded-2xl gradient-ocean-soft p-2.5">
                  <QRCodeImage payload={next.ticket?.qrPayload ?? `PANTAIGO:${next.code}`} size={92} />
                </div>
                <div className="min-w-0 flex-1 text-sm">
                  <p className="flex items-center gap-1.5 font-bold"><QrCode size={14} className="text-secondary" /> {next.code}</p>
                  <p className="mt-1 text-muted-foreground">{next.participants} peserta · {formatIDR(next.total)}</p>
                  <Link href={`/ticket/${next.code}`} className="mt-2 inline-flex items-center gap-1 font-bold text-secondary hover:underline">
                    Buka E-Ticket <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            </Card>
          ) : (
            <EmptyState
              icon={<Ticket size={30} />}
              title="Belum ada trip mendatang"
              description="Yuk booking aktivitas watersport pertamamu — slot pagi paling sejuk!"
              action={<ButtonLink href="/explore">Cari Wahana</ButtonLink>}
            />
          )}
        </section>

        <section aria-label="Notifikasi dan rekomendasi" className="space-y-6">
          <div>
            <h2 className="mb-3 font-display text-lg font-extrabold">Notifikasi</h2>
            <div className="space-y-2.5">
              {notifications.slice(0, 3).map((n: any) => (
                <Card key={n.id} className="flex gap-3 p-4">
                  <span className={`mt-1 h-2 w-2 shrink-0 rounded-full ${n.read ? "bg-border" : "bg-accent tide-dot"}`} />
                  <div>
                    <p className="text-sm font-extrabold">{n.title}</p>
                    <p className="text-xs text-muted-foreground">{n.body}</p>
                  </div>
                </Card>
              ))}
              {notifications.length === 0 && (
                <p className="rounded-2xl border border-dashed border-border p-4 text-sm text-muted-foreground">Belum ada notifikasi.</p>
              )}
            </div>
          </div>
          <div>
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-display text-lg font-extrabold">Direkomendasikan</h2>
              <Badge variant="info">Rating tertinggi</Badge>
            </div>
            <div className="space-y-2.5">
              {recommendations.map((a: any) => (
                <Link key={a.id} href={`/activity/${a.slug}`} className="card-hover flex items-center gap-3 rounded-2xl border border-border bg-card p-3">
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl">
                    <img src={a.images[0]} alt="" className="h-full w-full object-cover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-extrabold">{a.name}</p>
                    <p className="text-xs text-muted-foreground">⭐ {a.rating.toFixed(1)} · {formatIDR(a.price)}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>
    </DashboardShell>
  );
}
