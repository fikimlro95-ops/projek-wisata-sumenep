import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const formatIDR = (n: number) =>
  new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(n);

export const formatCompactIDR = (n: number) =>
  n >= 1_000_000_000
    ? `Rp ${(n / 1_000_000_000).toFixed(1)} M`
    : n >= 1_000_000
      ? `Rp ${(n / 1_000_000).toFixed(1)} jt`
      : formatIDR(n);

const DAYS = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];
const MONTHS = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];

export function formatDateID(dateStr: string, opts?: { withDay?: boolean }): string {
  const d = new Date(dateStr + "T00:00:00");
  const base = `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
  return opts?.withDay ? `${DAYS[d.getDay()]}, ${base}` : base;
}

export function formatDateTimeID(iso: string): string {
  const d = new Date(iso);
  return `${DAYS[d.getDay()]}, ${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()} • ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}

export function timeAgo(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "baru saja";
  if (mins < 60) return `${mins} menit lalu`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours} jam lalu`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days} hari lalu`;
  return formatDateID(iso.slice(0, 10));
}

export const CATEGORY_LABELS: Record<string, string> = {
  JETSKI: "Jetski",
  BANANA_BOAT: "Banana Boat",
  PADDLE_BOARD: "Paddle Board",
  ATV: "ATV Pantai",
  SNORKELING: "Snorkeling",
  BOAT: "Sewa Kapal",
  WATER_SPORT: "Watersport",
  TOUR: "Tur Bahari",
  DIVING: "Diving",
};

export const CATEGORY_ICONS: Record<string, string> = {
  JETSKI: "🏍️",
  BANANA_BOAT: "🛟",
  PADDLE_BOARD: "🏄",
  ATV: "🚙",
  SNORKELING: "🤿",
  BOAT: "⛵",
  WATER_SPORT: "🌊",
  TOUR: "🏝️",
  DIVING: "🤿",
};

export const REFUND_REASONS: Record<string, string> = {
  cuaca_buruk: "Cuaca buruk",
  dibatalkan_operator: "Aktivitas dibatalkan operator",
  masalah_teknis: "Masalah teknis pembayaran",
  lainnya: "Lainnya",
};

export const BOOKING_STATUS_LABELS: Record<string, string> = {
  PENDING_PAYMENT: "Bayar di Lokasi",
  PAID: "Lunas (Siap Berlayar)",
  COMPLETED: "Selesai",
  CANCELLED: "Dibatalkan",
  REFUNDED: "Refund",
};

export function slugToTitle(slug: string): string {
  return slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}
