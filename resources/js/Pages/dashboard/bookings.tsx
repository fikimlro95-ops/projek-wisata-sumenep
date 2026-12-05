import { Head, usePage } from "@inertiajs/react";
import { CalendarRange, LayoutDashboard, Ticket, History, Settings, Star } from "lucide-react";
import { DashboardShell, DashHeader, type NavItem } from "@/components/dashboard/DashboardShell";
import { BookingTabs } from "@/components/dashboard/BookingTabs";
import { ButtonLink, EmptyState } from "@/components/ui/primitives";

const customerNav: NavItem[] = [
  { href: "/dashboard", label: "Dashboard", icon: <LayoutDashboard size={20} /> },
  { href: "/dashboard/bookings", label: "E-Ticket", icon: <Ticket size={20} /> },
  { href: "/dashboard/history", label: "Riwayat", icon: <History size={20} /> },
  { href: "/dashboard/reviews", label: "Ulasan Saya", icon: <Star size={20} /> },
  { href: "/profile", label: "Pengaturan", icon: <Settings size={20} /> },
];

export default function BookingsPage({ bookings = [] }: { bookings: any[] }) {
  const { auth } = usePage().props as any;
  const user = auth.user;
  
  const today = new Date().toISOString().slice(0, 10);
  const upcoming = bookings.filter((b: any) => (b.status === "PAID" || b.status === "PENDING_PAYMENT") && b.date >= today);
  const completed = bookings.filter((b: any) => b.status === "COMPLETED");
  const cancelled = bookings.filter((b: any) => b.status === "CANCELLED" || b.status === "REFUNDED");

  return (
    <DashboardShell user={user} items={customerNav} title="Booking Saya">
      <Head title="Booking Saya" />
      <DashHeader title="Booking Saya" subtitle="Riwayat & trip mendatang dalam satu tempat." />
      {bookings.length === 0 ? (
        <EmptyState
          icon={<CalendarRange size={30} />}
          title="Belum ada booking"
          description="Mulai petualangan baharimu dengan booking wahana pertama."
          action={<ButtonLink href="/explore">Jelajahi Wahana</ButtonLink>}
        />
      ) : (
        <BookingTabs upcoming={upcoming} completed={completed} cancelled={cancelled} />
      )}
    </DashboardShell>
  );
}
