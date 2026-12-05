import { Head, usePage } from "@inertiajs/react";
import { History, LayoutDashboard, Ticket, Settings, Star } from "lucide-react";
import { DashboardShell, DashHeader, type NavItem } from "@/components/dashboard/DashboardShell";
import { BookingRow } from "@/components/dashboard/BookingRow";
import { EmptyState, ButtonLink } from "@/components/ui/primitives";

const customerNav: NavItem[] = [
  { href: "/dashboard", label: "Dashboard", icon: <LayoutDashboard size={20} /> },
  { href: "/dashboard/bookings", label: "E-Ticket", icon: <Ticket size={20} /> },
  { href: "/dashboard/history", label: "Riwayat", icon: <History size={20} /> },
  { href: "/dashboard/reviews", label: "Ulasan Saya", icon: <Star size={20} /> },
  { href: "/profile", label: "Pengaturan", icon: <Settings size={20} /> },
];

export default function HistoryPage({ bookings = [] }: { bookings: any[] }) {
  const { auth } = usePage().props as any;
  const user = auth.user;
  
  const today = new Date().toISOString().slice(0, 10);
  const pastBookings = bookings.filter((b: any) => 
    b.status === "COMPLETED" || 
    b.status === "CANCELLED" || 
    b.status === "REFUNDED" || 
    b.date < today
  );

  return (
    <DashboardShell user={user} items={customerNav} title="Riwayat">
      <Head title="Riwayat Booking" />
      <DashHeader title="Riwayat Perjalanan" subtitle="Daftar aktivitas yang sudah berlalu." />
      
      {pastBookings.length === 0 ? (
        <EmptyState
          icon={<History size={30} />}
          title="Belum ada riwayat"
          description="Kamu belum memiliki riwayat aktivitas. Yuk, mulai eksplorasi!"
          action={<ButtonLink href="/explore">Jelajahi Wahana</ButtonLink>}
        />
      ) : (
        <div className="space-y-3">
          {pastBookings.map((b: any) => (
            <BookingRow key={b.id} booking={b} />
          ))}
        </div>
      )}
    </DashboardShell>
  );
}
