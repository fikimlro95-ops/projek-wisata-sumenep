import { Head } from "@inertiajs/react";
import { DashboardShell, DashHeader, type NavItem } from "@/components/dashboard/DashboardShell";
import { Building2, LayoutDashboard, Users, MapPin, Sailboat, CalendarRange, CreditCard, LifeBuoy, Star, BarChart3, Settings } from "lucide-react";
import { EmptyState } from "@/components/ui/primitives";
import { PartnerVerifyCards } from "@/components/admin/PartnerVerifyCards";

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

export default function AdminPartnersPage({ partners, totalPartnersCount, user }: any) {
  return (
    <DashboardShell user={user} items={NAV_ITEMS} title="Partners">
      <Head title="Partners | Admin PantaiGo" />

      <DashHeader 
        title="Partners" 
        subtitle="Verifikasi operator watersport dan pantau riwayat wahana mereka." 
        action={
          <div className="flex items-center gap-2 rounded-xl bg-card px-4 py-2 text-sm font-bold shadow-sm border border-border">
            Total Akun Partner: <span className="text-secondary">{totalPartnersCount}</span>
          </div>
        }
      />
      
      {partners.length === 0 ? (
        <EmptyState icon={<Building2 size={30} />} title="Belum ada partner" />
      ) : (
        <PartnerVerifyCards partners={partners} />
      )}
    </DashboardShell>
  );
}
