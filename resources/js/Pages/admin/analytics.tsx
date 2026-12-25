import { useEffect, useState } from "react";
import { Head } from "@inertiajs/react";
import {
  LayoutDashboard, Users, Building2, MapPin, Sailboat, CalendarRange,
  CreditCard, LifeBuoy, Star, BarChart3, Settings, Wallet, TrendingUp,
  Percent, Award
} from "lucide-react";
import { DashboardShell, DashHeader, type NavItem } from "@/components/dashboard/DashboardShell";
import { Card, StatCard, Skeleton } from "@/components/ui/primitives";
import { AdminCharts } from "@/components/admin/AdminCharts";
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

export default function AdminAnalyticsPage({ user }: { user: any }) {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    fetch("/api/admin/analytics")
      .then((r) => r.json())
      .then(setData)
      .catch(() => {});
  }, []);

  const bi = data?.biSummary;

  return (
    <DashboardShell user={user} items={NAV_ITEMS} title="Business Intelligence">
      <Head title="Analytics & BI | Admin PantaiGo" />
      <DashHeader
        title="Analitik & Business Intelligence"
        subtitle="Monitoring performa GTV, komisi 12%, hak mitra 88%, conversion rate, dan tren destinasi."
      />

      {!bi ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4 mb-6">
          {[0, 1, 2, 3].map((i) => <Skeleton key={i} className="h-28" />)}
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4 mb-6">
          <StatCard
            label="Gross Transaction Value"
            value={formatCompactIDR(bi.gtv ?? 0)}
            sub={`${bi.paidBookings} dari ${bi.totalBookings} booking lunas`}
            icon={<Wallet size={20} />}
            accent="primary"
          />
          <StatCard
            label="Komisi Platform (12%)"
            value={formatIDR(bi.commission ?? 0)}
            sub={`Hak Mitra 88%: ${formatCompactIDR(bi.partnerNet ?? 0)}`}
            icon={<TrendingUp size={20} />}
            accent="accent"
          />
          <StatCard
            label="Conversion Rate"
            value={`${bi.conversionRate ?? 0}%`}
            sub="Rasio booking lunas / total"
            icon={<Percent size={20} />}
            accent="secondary"
          />
          <StatCard
            label="Rata-Rata Rating"
            value={`${bi.averageRating ?? 4.9} / 5`}
            sub="Kepuasan wisatawan"
            icon={<Award size={20} />}
            accent="highlight"
          />
        </div>
      )}

      <div className="mb-8">
        <AdminCharts />
      </div>

      {data && (
        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="p-5">
            <h3 className="font-display text-sm font-extrabold mb-3">Top 5 Destinasi Berdasarkan Omzet Lunas</h3>
            {(!data.topDestinations || data.topDestinations.length === 0) ? (
              <p className="text-xs text-muted-foreground">Belum ada transaksi lunas.</p>
            ) : (
              <div className="space-y-2.5">
                {data.topDestinations.map((d: any, i: number) => (
                  <div key={d.name} className="flex items-center justify-between rounded-xl bg-muted/40 px-3.5 py-2.5 text-sm">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-secondary/15 text-xs font-extrabold text-secondary">
                        {i + 1}
                      </span>
                      <div>
                        <div className="font-bold">{d.name}</div>
                        <div className="text-xs text-muted-foreground">{d.bookings} transaksi</div>
                      </div>
                    </div>
                    <div className="font-display font-extrabold">{formatIDR(Number(d.revenue))}</div>
                  </div>
                ))}
              </div>
            )}
          </Card>

          <Card className="p-5">
            <h3 className="font-display text-sm font-extrabold mb-3">Komposisi Metode Pembayaran</h3>
            {(!data.paymentMethods || data.paymentMethods.length === 0) ? (
              <p className="text-xs text-muted-foreground">Belum ada data pembayaran.</p>
            ) : (
              <div className="space-y-2.5">
                {data.paymentMethods.map((m: any) => (
                  <div key={m.method} className="flex items-center justify-between rounded-xl bg-muted/40 px-3.5 py-2.5 text-sm">
                    <div>
                      <div className="font-bold uppercase">{m.method || "midtrans"}</div>
                      <div className="text-xs text-muted-foreground">{m.count} transaksi</div>
                    </div>
                    <div className="font-display font-extrabold">{formatIDR(Number(m.volume))}</div>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>
      )}
    </DashboardShell>
  );
}
