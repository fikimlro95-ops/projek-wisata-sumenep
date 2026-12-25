import { useState } from "react";
import { Head, router } from "@inertiajs/react";
import {
  LayoutDashboard, Users, Building2, MapPin, Sailboat, CalendarRange,
  CreditCard, LifeBuoy, Star, BarChart3, Settings, Save, ShieldCheck, Server
} from "lucide-react";
import { DashboardShell, DashHeader, type NavItem } from "@/components/dashboard/DashboardShell";
import { Card, Badge, Button, Input } from "@/components/ui/primitives";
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

export default function AdminSettingsPage({ settings: initialSettings, diagnostics, user }: any) {
  const [form, setForm] = useState(initialSettings);
  const [saving, setSaving] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    router.post("/admin/settings", form, {
      preserveScroll: true,
      onSuccess: () => {
        toast.success("Pengaturan platform berhasil disimpan!");
        setSaving(false);
      },
      onError: () => {
        toast.error("Gagal menyimpan pengaturan. Periksa input Anda.");
        setSaving(false);
      },
    });
  };

  return (
    <DashboardShell user={user} items={NAV_ITEMS} title="Pengaturan Platform">
      <Head title="Settings | Admin PantaiGo" />
      <DashHeader
        title="Pengaturan Platform PantaiGo"
        subtitle="Konfigurasi parameter tarif e-business, cache cuaca, kontak dukungan, dan status integrasi sistem."
      />

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <Card className="p-6">
          <h2 className="font-display text-base font-extrabold mb-4">Parameter Bisnis & Operasional</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="block text-xs font-bold mb-1">Komisi Platform (%)</label>
                <Input
                  type="number"
                  value={form.platformCommissionPercent}
                  onChange={(e) => setForm({ ...form, platformCommissionPercent: Number(e.target.value) })}
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Biaya Layanan Admin (Rp)</label>
                <Input
                  type="number"
                  value={form.bookingAdminFee}
                  onChange={(e) => setForm({ ...form, bookingAdminFee: Number(e.target.value) })}
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Asuransi Bahari / Pax (Rp)</label>
                <Input
                  type="number"
                  value={form.insuranceFeePerPax}
                  onChange={(e) => setForm({ ...form, insuranceFeePerPax: Number(e.target.value) })}
                  required
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-bold mb-1">Email Dukungan</label>
                <Input
                  type="email"
                  value={form.supportEmail}
                  onChange={(e) => setForm({ ...form, supportEmail: e.target.value })}
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Nomor WhatsApp / Telepon</label>
                <Input
                  value={form.supportPhone}
                  onChange={(e) => setForm({ ...form, supportPhone: e.target.value })}
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold mb-1">Durasi Cache Cuaca Open-Meteo (Menit)</label>
              <Input
                type="number"
                value={form.weatherCacheMinutes}
                onChange={(e) => setForm({ ...form, weatherCacheMinutes: Number(e.target.value) })}
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold mb-1">Catatan Pemeliharaan (Opsional)</label>
              <textarea
                rows={3}
                value={form.maintenanceNotice || ""}
                onChange={(e) => setForm({ ...form, maintenanceNotice: e.target.value })}
                placeholder="Catatan internal atau pengumuman jadwal pemeliharaan..."
                className="w-full rounded-xl border border-border bg-background px-3 py-2 text-sm"
              />
            </div>

            <Button type="submit" disabled={saving}>
              <Save size={15} /> {saving ? "Menyimpan..." : "Simpan Pengaturan"}
            </Button>
          </form>
        </Card>

        <div className="space-y-4">
          <Card className="p-6 space-y-3">
            <h2 className="font-display text-base font-extrabold flex items-center gap-2">
              <ShieldCheck size={18} className="text-secondary" /> Status Integrasi API
            </h2>
            <div className="flex items-center justify-between text-sm py-2 border-b border-border">
              <span className="text-muted-foreground">Midtrans Server Key</span>
              {diagnostics?.midtransConfigured ? (
                <Badge variant="success">Terhubung</Badge>
              ) : (
                <Badge variant="warning">Mode Simulasi</Badge>
              )}
            </div>
            <div className="flex items-center justify-between text-sm py-2 border-b border-border">
              <span className="text-muted-foreground">Environment Midtrans</span>
              <Badge variant="info">{diagnostics?.midtransProduction ? "Production" : "Sandbox"}</Badge>
            </div>
            <div className="flex items-center justify-between text-sm py-2">
              <span className="text-muted-foreground">Open-Meteo Marine API</span>
              <Badge variant="success">Aktif (Cache {form.weatherCacheMinutes}m)</Badge>
            </div>
          </Card>

          <Card className="p-6 space-y-3">
            <h2 className="font-display text-base font-extrabold flex items-center gap-2">
              <Server size={18} className="text-secondary" /> Informasi Runtime
            </h2>
            <div className="flex items-center justify-between text-sm py-1.5">
              <span className="text-muted-foreground">Laravel Version</span>
              <span className="font-mono font-bold">{diagnostics?.laravelVersion}</span>
            </div>
            <div className="flex items-center justify-between text-sm py-1.5">
              <span className="text-muted-foreground">PHP Version</span>
              <span className="font-mono font-bold">{diagnostics?.phpVersion}</span>
            </div>
          </Card>
        </div>
      </div>
    </DashboardShell>
  );
}
