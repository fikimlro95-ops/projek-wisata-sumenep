import { Badge } from "@/components/ui/primitives";
import { BOOKING_STATUS_LABELS } from "@/lib/utils";

const VARIANTS: Record<string, "success" | "warning" | "danger" | "info" | "default"> = {
  PAID: "success",
  COMPLETED: "info",
  PENDING_PAYMENT: "warning",
  CANCELLED: "danger",
  REFUNDED: "warning",
  PENDING: "warning",
  APPROVED: "success",
  REJECTED: "danger",
  VERIFIED: "success",
};

export function StatusBadge({ status, label }: { status: string; label?: string }) {
  return <Badge variant={VARIANTS[status] ?? "default"}>{label ?? BOOKING_STATUS_LABELS[status] ?? status}</Badge>;
}
