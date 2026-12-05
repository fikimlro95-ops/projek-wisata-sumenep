import { Head } from "@inertiajs/react";
import { DashboardShell, DashHeader, type NavItem } from "@/components/dashboard/DashboardShell";
import { ScannerInertia } from "@/components/partner/ScannerInertia";
import { LayoutDashboard, CalendarRange, Sailboat, ScanLine, UserRound } from "lucide-react";

const NAV_ITEMS: NavItem[] = [
  { href: "/partner", label: "Overview", icon: <LayoutDashboard size={17} /> },
  { href: "/partner/bookings", label: "Bookings", icon: <CalendarRange size={17} /> },
  { href: "/partner/activities", label: "Activities", icon: <Sailboat size={17} /> },
  { href: "/partner/scanner", label: "Scanner", icon: <ScanLine size={17} /> },
  { href: "/partner/profile", label: "Profile", icon: <UserRound size={17} /> },
];

export default function ScannerPage({ user }: any) {
  return (
    <DashboardShell user={user} items={NAV_ITEMS} title="Scan E-Ticket">
      <Head title="Scan E-Ticket" />
      <DashHeader title="Scan E-Ticket" subtitle="Arahkan kamera ke QR e-ticket wisatawan." />
      <ScannerInertia operatorName={user.name} />
    </DashboardShell>
  );
}
