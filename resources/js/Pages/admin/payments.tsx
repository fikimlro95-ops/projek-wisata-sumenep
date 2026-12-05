import { useState, useMemo } from "react";
import { Head, Link, router } from "@inertiajs/react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard, Users, Building2, MapPin, Sailboat, CalendarRange,
  CreditCard, LifeBuoy, Star, BarChart3, Settings, Search, CheckCircle2,
  Clock, XCircle, AlertCircle, Eye, ExternalLink, Ticket, ArrowUpRight,
  Filter, Check, X, ShieldCheck, Landmark, DollarSign, RefreshCw, Calendar,
  User, Phone, Mail, ChevronRight
} from "lucide-react";
import { DashboardShell, DashHeader, type NavItem } from "@/components/dashboard/DashboardShell";
import { Card, Badge, Button, Input, EmptyState } from "@/components/ui/primitives";
import { formatIDR, formatCompactIDR } from "@/lib/utils";
import { toast } from "sonner";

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

interface BookingInfo {
  id: number;
  code: string;
  status: string;
  total: number;
  amount: number;
  adminFee: number;
  insuranceFee: number;
  participants: number;
  date: string;
  time: string;
  contactName: string;
  contactPhone: string;
  contactEmail: string;
  activityName: string;
  destinationName: string;
  partnerName: string;
  customerName: string;
  customerEmail: string;
}

interface PaymentItem {
  id: string;
  reference: string;
  method: string;
  amount: number;
  status: "PAID" | "PENDING" | "FAILED" | "EXPIRED" | "CANCELLED" | string;
  paidAt: string | null;
  expiresAt: string | null;
  created_at: string | null;
  booking: BookingInfo | null;
}

interface PaymentStats {
  totalVolume: number;
  paidCount: number;
  pendingCount: number;
  failedCount: number;
  totalCount: number;
}

interface Props {
  payments: PaymentItem[];
  stats: PaymentStats;
  currentStatus: string;
  currentMethod: string;
  searchQuery: string;
  user: any;
}

type TabKey = "ALL" | "PAID" | "PENDING" | "FAILED";

export default function AdminPaymentsPage({
  payments = [],
  stats,
  currentStatus = "ALL",
  user,
}: Props) {
  const [activeTab, setActiveTab] = useState<TabKey>("ALL");
  const [methodFilter, setMethodFilter] = useState<string>("ALL");
  const [search, setSearch] = useState("");
  const [selectedPayment, setSelectedPayment] = useState<PaymentItem | null>(null);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  // Filter list
  const filteredPayments = useMemo(() => {
    return payments.filter((item) => {
      // Status filter
      if (activeTab === "PAID" && item.status !== "PAID") return false;
      if (activeTab === "PENDING" && item.status !== "PENDING") return false;
      if (activeTab === "FAILED" && !["FAILED", "EXPIRED", "CANCELLED"].includes(item.status)) return false;

      // Method filter
      if (methodFilter !== "ALL") {
        if (!item.method?.toLowerCase().includes(methodFilter.toLowerCase())) return false;
      }

      // Search query
      if (search.trim()) {
        const q = search.toLowerCase();
        const refMatch = item.reference?.toLowerCase().includes(q);
        const codeMatch = item.booking?.code?.toLowerCase().includes(q);
        const customerMatch = item.booking?.customerName?.toLowerCase().includes(q) || item.booking?.contactName?.toLowerCase().includes(q);
        const emailMatch = item.booking?.customerEmail?.toLowerCase().includes(q) || item.booking?.contactEmail?.toLowerCase().includes(q);
        const activityMatch = item.booking?.activityName?.toLowerCase().includes(q);

        if (!refMatch && !codeMatch && !customerMatch && !emailMatch && !activityMatch) {
          return false;
        }
      }

      return true;
    });
  }, [payments, activeTab, methodFilter, search]);

  const tabs: { key: TabKey; label: string; count: number; colorClass: string }[] = [
    { key: "ALL", label: "Semua", count: stats?.totalCount ?? payments.length, colorClass: "text-foreground" },
    { key: "PAID", label: "Lunas / Berhasil", count: stats?.paidCount ?? 0, colorClass: "text-emerald-500" },
    { key: "PENDING", label: "Menunggu (Pending)", count: stats?.pendingCount ?? 0, colorClass: "text-amber-500" },
    { key: "FAILED", label: "Batal / Gagal", count: stats?.failedCount ?? 0, colorClass: "text-rose-500" },
  ];

  // Manual payment confirmation
  const handleConfirmManual = (payment: PaymentItem) => {
    if (!confirm(`Konfirmasi pembayaran ${payment.reference} senilai ${formatIDR(payment.amount)} sebagai LUNAS (PAID) manual? Tiket otomatis akan diaktifkan.`)) {
      return;
    }

    setActionLoading(payment.id);
    router.post(`/admin/payments/${payment.id}/confirm`, {}, {
      preserveScroll: true,
      onSuccess: () => {
        toast.success(`Pembayaran ${payment.reference} berhasil diset LUNAS!`);
        if (selectedPayment?.id === payment.id) {
          setSelectedPayment((prev) => prev ? { ...prev, status: "PAID" } : null);
        }
      },
      onError: () => {
        toast.error("Gagal mengonfirmasi pembayaran.");
      },
      onFinish: () => setActionLoading(null),
    });
  };

  // Payment cancellation
  const handleCancelPayment = (payment: PaymentItem) => {
    if (!confirm(`Batalkan transaksi pembayaran ${payment.reference}? Status booking juga akan diubah ke CANCELLED.`)) {
      return;
    }

    setActionLoading(payment.id);
    router.post(`/admin/payments/${payment.id}/cancel`, {}, {
      preserveScroll: true,
      onSuccess: () => {
        toast.success(`Pembayaran ${payment.reference} berhasil dibatalkan.`);
        if (selectedPayment?.id === payment.id) {
          setSelectedPayment((prev) => prev ? { ...prev, status: "FAILED" } : null);
        }
      },
      onError: () => {
        toast.error("Gagal membatalkan pembayaran.");
      },
      onFinish: () => setActionLoading(null),
    });
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "PAID":
        return (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
            <CheckCircle2 size={13} className="shrink-0" />
            Lunas
          </span>
        );
      case "PENDING":
        return (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 px-3 py-1 text-xs font-bold text-amber-600 dark:text-amber-400 border border-amber-500/20">
            <span className="h-2 w-2 rounded-full bg-amber-500 animate-pulse" />
            Pending
          </span>
        );
      case "FAILED":
      case "CANCELLED":
      case "EXPIRED":
        return (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-500/15 px-3 py-1 text-xs font-bold text-rose-600 dark:text-rose-400 border border-rose-500/20">
            <XCircle size={13} className="shrink-0" />
            Batal
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1 text-xs font-bold text-muted-foreground border border-border">
            {status}
          </span>
        );
    }
  };

  const getMethodBadge = (method: string) => {
    const isMidtrans = method?.toLowerCase().includes("midtrans");
    const isCash = method?.toLowerCase().includes("cash") || method?.toLowerCase().includes("loket");
    
    if (isMidtrans) {
      return (
        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-sky-600 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/40 px-2 py-0.5 rounded-md border border-sky-200 dark:border-sky-800">
          <CreditCard size={11} />
          Midtrans Online
        </span>
      );
    }
    if (isCash) {
      return (
        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded-md border border-emerald-200 dark:border-emerald-800">
          <Landmark size={11} />
          Cash di Loket
        </span>
      );
    }
    return (
      <span className="text-[11px] font-medium text-muted-foreground">
        {method || "Online"}
      </span>
    );
  };

  return (
    <DashboardShell user={user} items={NAV_ITEMS} title="Payments">
      <Head title="Manajemen Transaksi & Pembayaran | Admin PantaiGo" />

      <DashHeader
        title="Manajemen Pembayaran & Transaksi"
        subtitle="Pantau alur kas masuk, filter status lunas/pending/batal, dan lakukan konfirmasi pembayaran manual jika diperlukan."
        action={
          <div className="flex items-center gap-2">
            <button
              onClick={() => router.reload({ only: ["payments", "stats"] })}
              className="flex items-center gap-2 rounded-xl border border-border bg-card px-3.5 py-2 text-xs font-bold text-muted-foreground shadow-sm transition hover:bg-muted hover:text-foreground"
            >
              <RefreshCw size={13} />
              Sync Data
            </button>
          </div>
        }
      />

      {/* 4 Metric Cards */}
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {/* Total GTV Volume */}
        <Card className="relative overflow-hidden p-5 border border-border/80 shadow-sm bg-gradient-to-br from-card via-card to-emerald-500/5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Total Volume Lunas
            </span>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
              <DollarSign size={18} />
            </div>
          </div>
          <div className="mt-3 text-2xl font-black tracking-tight text-foreground">
            {formatIDR(stats?.totalVolume ?? 0)}
          </div>
          <div className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
            <span className="font-semibold text-emerald-600 dark:text-emerald-400">
              {stats?.paidCount ?? 0}
            </span>{" "}
            transaksi berhasil diselesaikan
          </div>
        </Card>

        {/* Paid Count */}
        <Card className="relative overflow-hidden p-5 border border-border/80 shadow-sm bg-gradient-to-br from-card via-card to-emerald-500/5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Transaksi Lunas
            </span>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 size={18} />
            </div>
          </div>
          <div className="mt-3 text-2xl font-black tracking-tight text-foreground">
            {stats?.paidCount ?? 0}
          </div>
          <div className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
            Tiket aktif & siap check-in
          </div>
        </Card>

        {/* Pending Count */}
        <Card className="relative overflow-hidden p-5 border border-border/80 shadow-sm bg-gradient-to-br from-card via-card to-amber-500/5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Menunggu Bayar (Pending)
            </span>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-400">
              <Clock size={18} />
            </div>
          </div>
          <div className="mt-3 text-2xl font-black tracking-tight text-amber-600 dark:text-amber-400">
            {stats?.pendingCount ?? 0}
          </div>
          <div className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
            {stats?.pendingCount > 0 ? "Butuh perhatian / konfirmasi manual" : "Tidak ada antrian pending"}
          </div>
        </Card>

        {/* Cancelled / Failed Count */}
        <Card className="relative overflow-hidden p-5 border border-border/80 shadow-sm bg-gradient-to-br from-card via-card to-rose-500/5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Batal / Expired
            </span>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-500/15 text-rose-600 dark:text-rose-400">
              <XCircle size={18} />
            </div>
          </div>
          <div className="mt-3 text-2xl font-black tracking-tight text-foreground">
            {stats?.failedCount ?? 0}
          </div>
          <div className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
            Batas bayar habis / dibatalkan
          </div>
        </Card>
      </div>

      {/* Filter and Search Bar */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        {/* Status Tabs */}
        <div className="flex flex-wrap gap-1.5 rounded-2xl bg-muted p-1.5">
          {tabs.map((tab) => {
            const isSelected = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`relative flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition ${
                  isSelected ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="admin-payment-tab"
                    className="absolute inset-0 rounded-xl bg-card shadow-sm"
                    transition={{ duration: 0.2 }}
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
                <span
                  className={`relative z-10 rounded-full px-2 py-0.5 text-[10px] font-black ${
                    tab.key === "PENDING" && tab.count > 0
                      ? "bg-amber-500 text-white"
                      : isSelected
                      ? "bg-secondary/15 text-secondary"
                      : "bg-muted-foreground/15 text-muted-foreground"
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Search & Method Controls */}
        <div className="flex items-center gap-2.5">
          {/* Method selector */}
          <select
            value={methodFilter}
            onChange={(e) => setMethodFilter(e.target.value)}
            className="h-10 rounded-xl border border-input bg-card px-3 text-xs font-semibold text-foreground shadow-sm outline-none transition focus:border-secondary focus:ring-2 focus:ring-secondary/20"
          >
            <option value="ALL">Semua Metode</option>
            <option value="midtrans">Midtrans Online</option>
            <option value="cash">Cash Loket</option>
          </select>

          {/* Search box */}
          <div className="relative w-full sm:w-64">
            <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari order, pemesan, wahana..."
              className="h-10 pl-9 pr-8 text-xs"
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                <X size={12} />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Table / List */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab + methodFilter}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.15 }}
        >
          {filteredPayments.length === 0 ? (
            <EmptyState
              icon={<CreditCard size={32} />}
              title="Tidak ada transaksi yang cocok"
              description="Coba ubah filter status atau kata kunci pencarian transaksi Anda."
            />
          ) : (
            <Card className="overflow-hidden border border-border/80 shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-border bg-muted/40 font-bold uppercase tracking-wider text-muted-foreground">
                    <tr>
                      <th className="py-3.5 pl-6 pr-3">Ref Transaksi & Booking</th>
                      <th className="px-3 py-3.5">Wisatawan</th>
                      <th className="px-3 py-3.5">Wahana & Destinasi</th>
                      <th className="px-3 py-3.5">Nominal (IDR)</th>
                      <th className="px-3 py-3.5">Metode Bayar</th>
                      <th className="px-3 py-3.5">Status</th>
                      <th className="px-3 py-3.5">Waktu</th>
                      <th className="py-3.5 pl-3 pr-6 text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/60">
                    {filteredPayments.map((p) => {
                      const isPending = p.status === "PENDING";
                      const isPaid = p.status === "PAID";
                      const isFailed = ["FAILED", "EXPIRED", "CANCELLED"].includes(p.status);
                      const isActionBusy = actionLoading === p.id;

                      return (
                        <tr
                          key={p.id}
                          className="group transition-colors hover:bg-muted/30"
                        >
                          {/* Ref & Booking Code */}
                          <td className="py-4 pl-6 pr-3">
                            <div className="font-mono font-bold text-foreground">
                              {p.reference}
                            </div>
                            {p.booking && (
                              <div className="mt-0.5 flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
                                <Ticket size={11} className="text-secondary" />
                                <span>{p.booking.code}</span>
                              </div>
                            )}
                          </td>

                          {/* Customer */}
                          <td className="px-3 py-4">
                            <div className="font-bold text-foreground">
                              {p.booking?.customerName || "Wisatawan"}
                            </div>
                            <div className="text-[11px] text-muted-foreground">
                              {p.booking?.customerEmail || "-"}
                            </div>
                            {p.booking?.contactPhone && (
                              <div className="text-[10px] text-muted-foreground/80 font-mono">
                                {p.booking.contactPhone}
                              </div>
                            )}
                          </td>

                          {/* Wahana */}
                          <td className="px-3 py-4">
                            <div className="font-semibold text-foreground line-clamp-1 max-w-[200px]">
                              {p.booking?.activityName || "-"}
                            </div>
                            <div className="text-[11px] text-muted-foreground line-clamp-1">
                              {p.booking?.destinationName} • {p.booking?.partnerName}
                            </div>
                            {p.booking?.date && (
                              <div className="mt-0.5 text-[10px] text-muted-foreground font-mono">
                                {p.booking.date} ({p.booking.participants} Tiket)
                              </div>
                            )}
                          </td>

                          {/* Nominal */}
                          <td className="px-3 py-4">
                            <div className="font-bold text-foreground text-sm">
                              {formatIDR(p.amount)}
                            </div>
                            {p.booking && (
                              <div className="text-[10px] text-muted-foreground">
                                Pokok: {formatCompactIDR(p.booking.amount)}
                              </div>
                            )}
                          </td>

                          {/* Method */}
                          <td className="px-3 py-4">
                            {getMethodBadge(p.method)}
                          </td>

                          {/* Status */}
                          <td className="px-3 py-4">
                            {getStatusBadge(p.status)}
                          </td>

                          {/* Waktu */}
                          <td className="px-3 py-4 text-muted-foreground">
                            {p.paidAt ? (
                              <div>
                                <div className="text-[11px] font-semibold text-foreground">Lunas:</div>
                                <div className="text-[10px] font-mono">{p.paidAt}</div>
                              </div>
                            ) : (
                              <div>
                                <div className="text-[11px] font-semibold text-muted-foreground">Dibuat:</div>
                                <div className="text-[10px] font-mono">{p.created_at || "-"}</div>
                              </div>
                            )}
                          </td>

                          {/* Aksi */}
                          <td className="py-4 pl-3 pr-6 text-right">
                            <div className="flex items-center justify-end gap-1.5">
                              {/* Detail Modal trigger */}
                              <button
                                onClick={() => setSelectedPayment(p)}
                                title="Lihat Rincian Transaksi"
                                className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground transition hover:bg-muted hover:text-foreground"
                              >
                                <Eye size={14} />
                              </button>

                              {/* If Pending, allow manual confirm (ACC) */}
                              {isPending && (
                                <>
                                  <button
                                    onClick={() => handleConfirmManual(p)}
                                    disabled={isActionBusy}
                                    title="Konfirmasi Lunas Manual (ACC)"
                                    className="flex items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-1.5 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-500 active:scale-95 disabled:opacity-50"
                                  >
                                    <CheckCircle2 size={13} />
                                    <span>ACC Lunas</span>
                                  </button>
                                  <button
                                    onClick={() => handleCancelPayment(p)}
                                    disabled={isActionBusy}
                                    title="Batalkan Pembayaran"
                                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-rose-200 text-rose-600 hover:bg-rose-50 dark:border-rose-900/40 dark:text-rose-400 dark:hover:bg-rose-950/40 transition active:scale-95 disabled:opacity-50"
                                  >
                                    <X size={14} />
                                  </button>
                                </>
                              )}

                              {/* If Paid, quick link to ticket */}
                              {isPaid && p.booking?.code && (
                                <a
                                  href={`/ticket/${p.booking.code}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  title="Lihat E-Tiket"
                                  className="flex items-center gap-1 rounded-lg border border-border bg-card px-2.5 py-1.5 text-xs font-bold text-secondary transition hover:bg-muted active:scale-95"
                                >
                                  <Ticket size={13} />
                                  <span>E-Tiket</span>
                                  <ArrowUpRight size={11} className="opacity-70" />
                                </a>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </Card>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Transaction Detail Modal */}
      <AnimatePresence>
        {selectedPayment && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-lg rounded-3xl border border-border bg-card p-6 shadow-2xl"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedPayment(null)}
                className="absolute right-5 top-5 rounded-full p-1.5 text-muted-foreground transition hover:bg-muted hover:text-foreground"
              >
                <X size={18} />
              </button>

              {/* Modal Header */}
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-secondary/15 text-secondary">
                  <CreditCard size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-foreground">
                    Detail Tagihan & Pembayaran
                  </h3>
                  <div className="font-mono text-xs text-muted-foreground">
                    {selectedPayment.reference}
                  </div>
                </div>
              </div>

              {/* Status and Method Banner */}
              <div className="mt-5 flex items-center justify-between rounded-2xl bg-muted/60 p-3.5 border border-border">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-muted-foreground">Status:</span>
                  {getStatusBadge(selectedPayment.status)}
                </div>
                <div>
                  {getMethodBadge(selectedPayment.method)}
                </div>
              </div>

              {/* Booking Information */}
              {selectedPayment.booking && (
                <div className="mt-4 space-y-3 rounded-2xl border border-border bg-card p-4 text-xs">
                  <div className="flex items-center justify-between border-b border-border/60 pb-2">
                    <span className="font-bold text-muted-foreground uppercase text-[10px] tracking-wider">
                      Informasi Pesanan
                    </span>
                    <span className="font-mono font-bold text-foreground">
                      Kode: {selectedPayment.booking.code}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-foreground">
                    <div>
                      <div className="text-[10px] text-muted-foreground">Wahana</div>
                      <div className="font-bold text-xs">{selectedPayment.booking.activityName}</div>
                    </div>
                    <div>
                      <div className="text-[10px] text-muted-foreground">Destinasi</div>
                      <div className="font-medium text-xs">{selectedPayment.booking.destinationName}</div>
                    </div>
                    <div>
                      <div className="text-[10px] text-muted-foreground">Mitra / Partner</div>
                      <div className="font-medium text-xs">{selectedPayment.booking.partnerName}</div>
                    </div>
                    <div>
                      <div className="text-[10px] text-muted-foreground">Jadwal Kunjungan</div>
                      <div className="font-medium text-xs">
                        {selectedPayment.booking.date} {selectedPayment.booking.time ? `• ${selectedPayment.booking.time}` : ""}
                      </div>
                    </div>
                  </div>

                  {/* Customer details */}
                  <div className="border-t border-border/60 pt-2 grid grid-cols-2 gap-2">
                    <div>
                      <div className="text-[10px] text-muted-foreground">Nama Wisatawan</div>
                      <div className="font-semibold text-xs">{selectedPayment.booking.customerName}</div>
                    </div>
                    <div>
                      <div className="text-[10px] text-muted-foreground">Kontak / HP</div>
                      <div className="font-mono text-xs">{selectedPayment.booking.contactPhone || "-"}</div>
                    </div>
                    <div className="col-span-2">
                      <div className="text-[10px] text-muted-foreground">Email</div>
                      <div className="font-medium text-xs">{selectedPayment.booking.customerEmail || "-"}</div>
                    </div>
                  </div>
                </div>
              )}

              {/* Price Breakdown */}
              <div className="mt-4 space-y-2 rounded-2xl bg-muted/40 p-4 text-xs">
                <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                  Rincian Pembayaran
                </div>
                {selectedPayment.booking && (
                  <>
                    <div className="flex justify-between text-muted-foreground">
                      <span>Harga Tiket ({selectedPayment.booking.participants || 1} orang)</span>
                      <span className="font-semibold text-foreground">{formatIDR(selectedPayment.booking.amount)}</span>
                    </div>
                    <div className="flex justify-between text-muted-foreground">
                      <span>Biaya Layanan Platform</span>
                      <span className="font-semibold text-foreground">{formatIDR(selectedPayment.booking.adminFee || 0)}</span>
                    </div>
                    <div className="flex justify-between text-muted-foreground">
                      <span>Premi Asuransi Keselamatan</span>
                      <span className="font-semibold text-foreground">{formatIDR(selectedPayment.booking.insuranceFee || 0)}</span>
                    </div>
                  </>
                )}
                <div className="border-t border-border pt-2 flex justify-between text-sm font-black text-foreground">
                  <span>Total Tagihan</span>
                  <span className="text-secondary">{formatIDR(selectedPayment.amount)}</span>
                </div>
              </div>

              {/* Timestamps */}
              <div className="mt-3 grid grid-cols-2 gap-2 text-[11px] text-muted-foreground px-1">
                <div>
                  <span className="block font-medium">Dibuat:</span>
                  <span className="font-mono text-[10px]">{selectedPayment.created_at || "-"}</span>
                </div>
                <div>
                  <span className="block font-medium">Lunas Pada:</span>
                  <span className="font-mono text-[10px]">{selectedPayment.paidAt || "Belum Lunas"}</span>
                </div>
              </div>

              {/* Modal Actions */}
              <div className="mt-6 flex flex-wrap items-center justify-end gap-2.5">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setSelectedPayment(null)}
                >
                  Tutup
                </Button>

                {selectedPayment.status === "PENDING" && (
                  <>
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => handleCancelPayment(selectedPayment)}
                      disabled={actionLoading === selectedPayment.id}
                    >
                      <XCircle size={14} />
                      Batalkan Transaksi
                    </Button>
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => handleConfirmManual(selectedPayment)}
                      disabled={actionLoading === selectedPayment.id}
                      className="bg-emerald-600 hover:bg-emerald-500 shadow-emerald-600/25"
                    >
                      <CheckCircle2 size={14} />
                      ACC Lunas Manual
                    </Button>
                  </>
                )}

                {selectedPayment.status === "PAID" && selectedPayment.booking?.code && (
                  <a
                    href={`/ticket/${selectedPayment.booking.code}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-4 py-2 text-xs font-bold text-secondary-foreground shadow-sm hover:brightness-105"
                  >
                    <Ticket size={14} />
                    Lihat E-Tiket
                    <ExternalLink size={12} />
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </DashboardShell>
  );
}
