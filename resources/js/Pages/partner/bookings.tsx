import { Head, Link } from "@inertiajs/react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LayoutDashboard, CalendarRange, Sailboat, ScanLine, UserRound, CalendarCheck, Clock, CheckCircle2 } from "lucide-react";
import { DashboardShell, DashHeader, type NavItem } from "@/components/dashboard/DashboardShell";
import { BookingRow } from "@/components/dashboard/BookingRow";
import { EmptyState, Card } from "@/components/ui/primitives";

const NAV_ITEMS: NavItem[] = [
  { href: "/partner", label: "Overview", icon: <LayoutDashboard size={17} /> },
  { href: "/partner/bookings", label: "Bookings", icon: <CalendarRange size={17} /> },
  { href: "/partner/activities", label: "Activities", icon: <Sailboat size={17} /> },
  { href: "/partner/scanner", label: "Scanner", icon: <ScanLine size={17} /> },
  { href: "/partner/profile", label: "Profile", icon: <UserRound size={17} /> },
];

type FilterTab = "ALL" | "PENDING_PAYMENT" | "PAID" | "COMPLETED" | "CANCELLED";

export default function PartnerBookingsPage({ partner, bookings = [], counts, currentStatus = "ALL", user }: any) {
  const [activeTab, setActiveTab] = useState<FilterTab>(currentStatus as FilterTab);

  const TABS: { id: FilterTab; label: string; count: number }[] = [
    { id: "ALL", label: "Semua", count: counts?.ALL ?? bookings.length },
    { id: "PENDING_PAYMENT", label: "Perlu di-ACC", count: counts?.PENDING_PAYMENT ?? 0 },
    { id: "PAID", label: "Siap Berlayar (Lunas)", count: counts?.PAID ?? 0 },
    { id: "COMPLETED", label: "Selesai", count: counts?.COMPLETED ?? 0 },
    { id: "CANCELLED", label: "Dibatalkan", count: counts?.CANCELLED ?? 0 },
  ];

  const filteredBookings = activeTab === "ALL" 
    ? bookings 
    : bookings.filter((b: any) => {
        if (activeTab === "CANCELLED") return b.status === "CANCELLED" || b.status === "REFUNDED";
        return b.status === activeTab;
      });

  return (
    <DashboardShell user={user} items={NAV_ITEMS} title="Daftar Booking">
      <Head title="Manajemen Booking | Partner PantaiGo" />

      <DashHeader
        title="Manajemen Booking Wisatawan"
        subtitle="Lihat status pesanan wisatawan dan konfirmasi (ACC) pembayaran tiket."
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
                  layoutId="partner-booking-tab"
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
              title="Tidak ada booking pada kategori ini"
              description="Booking wisatawan baru akan langsung muncul di sini secara real-time."
            />
          ) : (
            <div className="space-y-3">
              {filteredBookings.map((b: any) => (
                <BookingRow key={b.id} booking={b} role="partner" />
              ))}
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </DashboardShell>
  );
}
