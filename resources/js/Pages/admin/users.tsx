import { Head } from "@inertiajs/react";
import { DashboardShell, DashHeader, type NavItem } from "@/components/dashboard/DashboardShell";
import { Building2, LayoutDashboard, Users, MapPin, Sailboat, CalendarRange, CreditCard, LifeBuoy, Star, BarChart3, Settings } from "lucide-react";
import { EmptyState } from "@/components/ui/primitives";
import { UsersTable } from "@/components/admin/UsersTable";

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

export default function AdminUsersPage({ users, totalUsersCount, user }: any) {
  return (
    <DashboardShell user={user} items={NAV_ITEMS} title="Users">
      <Head title="Users | Admin PantaiGo" />

      <DashHeader 
        title="Daftar Pengguna" 
        subtitle="Kelola pengguna dan pantau riwayat pemesanan mereka." 
        action={
          <div className="flex items-center gap-2 rounded-xl bg-card px-4 py-2 text-sm font-bold shadow-sm border border-border">
            Total Akun: <span className="text-secondary">{totalUsersCount}</span>
          </div>
        }
      />
      
      {users.length === 0 ? (
        <EmptyState icon={<Users size={30} />} title="Belum ada pengguna" />
      ) : (
        <div className="mt-6">
          <UsersTable users={users} />
        </div>
      )}
    </DashboardShell>
  );
}
