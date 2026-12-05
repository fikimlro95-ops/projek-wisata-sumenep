import { Link } from "@inertiajs/react";
import { CalendarDays, Clock, Users, ChevronRight, CheckCircle2, Ticket } from "lucide-react";
import { Card } from "@/components/ui/primitives";
import { StatusBadge } from "./StatusBadge";
import { formatIDR, formatDateID } from "@/lib/utils";
import type { BookingWithMeta } from "@/lib/store";

interface BookingRowData extends Omit<BookingWithMeta, "contactName" | "contactPhone"> {
  contactName?: string;
  contactPhone?: string;
  user?: { name: string; email?: string };
}

export function BookingRow({
  booking,
  role = "customer",
}: {
  booking: BookingRowData;
  role?: "customer" | "partner" | "admin";
}) {
  const isOperator = role === "partner" || role === "admin";
  const customerName = booking.contactName || booking.user?.name || "Wisatawan";
  const customerPhone = booking.contactPhone;

  return (
    <Card className="card-hover flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:gap-4">
      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl max-sm:hidden">
        <img
          src={booking.activity?.images?.[0] || "/images/placeholder.jpg"}
          alt=""
          sizes="64px"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <p className="font-display font-extrabold">{booking.activity?.name || "Aktivitas"}</p>
          <span className="font-mono text-xs font-semibold text-muted-foreground">({booking.code})</span>
          <StatusBadge status={booking.status} />
        </div>
        <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <CalendarDays size={12} className="text-secondary" /> {formatDateID(booking.date)}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock size={12} className="text-secondary" /> {booking.time}
          </span>
          <span className="inline-flex items-center gap-1">
            <Users size={12} className="text-secondary" /> {booking.participants} orang
          </span>
          {isOperator && (
            <span className="inline-flex items-center gap-1 rounded-md bg-muted px-2 py-0.5 font-medium text-foreground">
              👤 {customerName} {customerPhone ? `(${customerPhone})` : ""}
            </span>
          )}
        </p>
      </div>

      <div className="flex items-center justify-between gap-3 sm:flex-col sm:items-end sm:justify-center">
        <p className="font-display text-base font-extrabold text-secondary sm:text-right">
          {formatIDR(booking.total)}
        </p>

        <Link
          href={`/ticket/${booking.code}`}
          className="inline-flex items-center gap-1 text-xs font-bold text-secondary transition hover:underline"
        >
          <Ticket size={13} /> {isOperator ? "Lihat E-Tiket" : "Buka Tiket"} <ChevronRight size={13} />
        </Link>
      </div>
    </Card>
  );
}
