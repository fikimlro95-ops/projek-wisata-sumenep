import { Head } from "@inertiajs/react";
import { DashboardShell, DashHeader, type NavItem } from "@/components/dashboard/DashboardShell";
import { LayoutDashboard, Users, Building2, MapPin, Sailboat, CalendarRange, CreditCard, LifeBuoy, Star, BarChart3, Settings, HardHat } from "lucide-react";
import { Card } from "@/components/ui/primitives";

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

export default function AdminComingSoonPage({ user, title = "Fitur Segera Hadir" }: any) {
  return (
    <DashboardShell user={user} items={NAV_ITEMS} title={title}>
      <Head title={`${title} | Admin PantaiGo`} />

      <DashHeader 
        title={title}
        subtitle="Modul ini sedang dalam tahap pengembangan aktif." 
      />
      
      <Card className="flex flex-col items-center justify-center p-12 text-center min-h-[50vh] border-dashed border-2">
        <div className="h-20 w-20 rounded-full bg-secondary/10 flex items-center justify-center mb-6">
          <HardHat size={40} className="text-secondary" />
        </div>
        <h2 className="text-2xl font-display font-extrabold mb-2">Sedang Dibangun</h2>
        <p className="text-muted-foreground max-w-md mx-auto">
          Halaman <strong className="text-foreground">{title}</strong> masih dalam proses pengerjaan. Kami sedang berusaha menyelesaikannya secepat mungkin untuk Anda!
        </p>
      </Card>
    </DashboardShell>
  );
}
