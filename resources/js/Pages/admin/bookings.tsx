import { Head, Link } from "@inertiajs/react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LayoutDashboard, Users, Building2, MapPin, Sailboat, CalendarRange, CreditCard, LifeBuoy, Star, BarChart3, Settings, CalendarCheck, ShieldAlert } from "lucide-react";
import { DashboardShell, DashHeader, type NavItem } from "@/components/dashboard/DashboardShell";
import { BookingRow } from "@/components/dashboard/BookingRow";
import { EmptyState, Card } from "@/components/ui/primitives";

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

type FilterTab = "ALL" | "PENDING_PAYMENT" | "PAID" | "COMPLETED" | "CANCELLED";

export default function AdminBookingsPage({ bookings = [], counts, currentStatus = "ALL", user }: any) {
  const [activeTab, setActiveTab] = useState<FilterTab>(currentStatus as FilterTab);

  const TABS: { id: FilterTab; label: string; count: number }[] = [
    { id: "ALL", label: "Semua", count: counts?.ALL ?? bookings.length },
    { id: "PENDING_PAYMENT", label: "Menunggu ACC", count: counts?.PENDING_PAYMENT ?? 0 },
    { id: "COMPLETED", label: "Selesai (Check-in)", count: counts?.COMPLETED ?? 0 },
    { id: "CANCELLED", label: "Dibatalkan", count: counts?.CANCELLED ?? 0 },
  ];

  const filteredBookings = activeTab === "ALL" 
    ? bookings 
    : bookings.filter((b: any) => {
        if (activeTab === "CANCELLED") return b.status === "CANCELLED" || b.status === "REFUNDED";
        return b.status === activeTab;
      });

  return (
    <DashboardShell user={user} items={NAV_ITEMS} title="Bookings">
      <Head title="Manajemen Booking | Admin PantaiGo" />

      <DashHeader
        title="Daftar Status Booking Platform"
        subtitle="Pantau semua transaksi booking wisatawan dan eksekusi konfirmasi (ACC) pembayaran."
      />

      {/* Tabs Filter */}
      <div className="mb-6 flex flex-wrap gap-2 rounded-2xl bg-muted p-1.5">
        {TABS.map((tab) => {
          const isSelected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition ${
                isSelected ? "text-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {isSelected && (
                <motion.span
                  layoutId="admin-booking-tab"
                  className="absolute inset-0 rounded-xl bg-card shadow-sm"
                  transition={{ duration: 0.25 }}
                />
              )}
              <span className="relative z-10">{tab.label}</span>
              <span className={`relative z-10 rounded-full px-1.5 py-0.5 text-[10px] font-extrabold ${
                tab.id === 'PENDING_PAYMENT' && tab.count > 0 
                  ? 'bg-amber-500 text-white' 
                  : isSelected ? 'bg-secondary/15 text-secondary' : 'bg-muted-foreground/20 text-muted-foreground'
              }`}>
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Bookings List */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
        >
          {filteredBookings.length === 0 ? (
            <EmptyState
              icon={<CalendarCheck size={32} />}
              title="Tidak ada data booking pada filter ini"
              description="Transaksi baru dari wisatawan akan langsung tercatat secara otomatis."
            />
          ) : (
            <div className="space-y-3">
              {filteredBookings.map((b: any) => (
                <BookingRow key={b.id} booking={b} role="admin" />
              ))}
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </DashboardShell>
  );
}
