import { Head, useForm, router } from "@inertiajs/react";
import { DashboardShell, DashHeader, type NavItem } from "@/components/dashboard/DashboardShell";
import {
  LayoutDashboard, CalendarRange, Sailboat, ScanLine, UserRound,
  Camera, Loader2, Save, MapPin, Phone, Mail, Building2, UserCheck, Landmark
} from "lucide-react";
import { Card, Button, Input, Label, Badge } from "@/components/ui/primitives";
import { useRef, useState } from "react";
import { toast } from "sonner";

const NAV_ITEMS: NavItem[] = [
  { href: "/partner", label: "Overview", icon: <LayoutDashboard size={17} /> },
  { href: "/partner/bookings", label: "Bookings", icon: <CalendarRange size={17} /> },
  { href: "/partner/activities", label: "Activities", icon: <Sailboat size={17} /> },
  { href: "/partner/scanner", label: "Scanner", icon: <ScanLine size={17} /> },
  { href: "/partner/profile", label: "Profile", icon: <UserRound size={17} /> },
];

export default function PartnerProfile({ partner, user }: any) {
  const avatarInputRef = useRef<HTMLInputElement>(null);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(partner?.avatarUrl || user?.avatar || null);

  const { data, setData, patch, processing, errors } = useForm({
    name: partner?.name || "",
    ownerName: partner?.ownerName || user?.name || "",
    phone: partner?.phone || "",
    location: partner?.location || "",
    description: partner?.description || "",
    bankName: partner?.bankName || "",
    bankAccountNumber: partner?.bankAccountNumber || "",
    bankAccountName: partner?.bankAccountName || "",
  });

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      return toast.error("File harus berupa gambar (JPG, PNG, atau WEBP)!");
    }

    if (file.size > 5 * 1024 * 1024) {
      return toast.error("Ukuran foto maksimal 5MB!");
    }

    // Set immediate preview
    const previewUrl = URL.createObjectURL(file);
    setAvatarPreview(previewUrl);

    // Upload
    const formData = new FormData();
    formData.append("avatar", file);

    setUploadingAvatar(true);
    router.post(route('partner.profile.avatar'), formData, {
      preserveScroll: true,
      onSuccess: () => {
        toast.success("Foto profil partner berhasil diperbarui! ✓");
      },
      onError: (errs) => {
        toast.error(errs.avatar || "Gagal memperbarui foto profil.");
        setAvatarPreview(partner?.avatarUrl || user?.avatar || null);
      },
      onFinish: () => {
        setUploadingAvatar(false);
        if (avatarInputRef.current) avatarInputRef.current.value = "";
      }
    });
  };

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    patch(route('partner.profile.update'), {
      preserveScroll: true,
      onSuccess: () => {
        toast.success("Profil usaha partner berhasil disimpan! ✓");
      },
      onError: () => {
        toast.error("Gagal menyimpan profil, periksa kembali formulir Anda.");
      }
    });
  };

  return (
    <DashboardShell user={user} items={NAV_ITEMS} title="Partner Profile">
      <Head title="Profile Partner | PantaiGo" />

      <DashHeader 
        title="Profil Partner" 
        subtitle="Kelola foto profil usaha, informasi kontak, dan deskripsi operasional operator Anda." 
      />

      <div className="max-w-4xl space-y-6">
        <Card className="p-6">
          {/* Header Profil & Foto */}
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 pb-6 border-b border-border">
            {/* Avatar Box with Edit/Upload button */}
            <div className="relative group shrink-0">
              {avatarPreview ? (
                <img
                  src={avatarPreview}
                  alt={partner?.name || "Partner"}
                  className="h-28 w-28 rounded-2xl object-cover shadow-lg border-2 border-primary/40 ring-4 ring-card"
                />
              ) : (
                <div
                  className="flex h-28 w-28 items-center justify-center rounded-2xl font-display text-4xl font-extrabold text-white shadow-lg ring-4 ring-card"
                  style={{ backgroundColor: partner?.logoColor || '#FF8A3D' }}
                >
                  {partner?.name ? partner.name.charAt(0).toUpperCase() : "P"}
                </div>
              )}

              {/* Upload Trigger Button */}
              <button
                type="button"
                onClick={() => avatarInputRef.current?.click()}
                disabled={uploadingAvatar}
                aria-label="Ganti Foto Profil Partner"
                className="absolute -bottom-2 -right-2 flex h-9 w-9 items-center justify-center rounded-full bg-primary text-white shadow-xl hover:scale-110 active:scale-95 transition disabled:opacity-60 cursor-pointer"
                title="Ganti Foto Profil / Logo"
              >
                {uploadingAvatar ? <Loader2 size={16} className="animate-spin" /> : <Camera size={16} />}
              </button>

              <input
                ref={avatarInputRef}
                type="file"
                accept="image/png,image/jpeg,image/jpg,image/webp"
                className="hidden"
                onChange={handleAvatarChange}
              />
            </div>

            <div className="text-center sm:text-left flex-1 min-w-0">
              <div className="flex items-center justify-center sm:justify-start gap-2 flex-wrap">
                <h2 className="font-display font-extrabold text-2xl truncate">{partner?.name}</h2>
                <Badge variant={partner?.status === 'VERIFIED' ? 'success' : 'warning'}>
                  {partner?.status || 'PENDING'}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground mt-1 flex items-center justify-center sm:justify-start gap-1.5">
                <Mail size={14} className="text-secondary" /> {partner?.email}
              </p>

              <div className="mt-4 flex flex-wrap items-center justify-center sm:justify-start gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => avatarInputRef.current?.click()}
                  disabled={uploadingAvatar}
                  className="gap-1.5 text-xs font-bold"
                >
                  {uploadingAvatar ? <Loader2 size={13} className="animate-spin" /> : <Camera size={13} />}
                  {uploadingAvatar ? "Mengunggah foto…" : "Ubah Foto Profil / Logo"}
                </Button>
                <span className="text-[11px] text-muted-foreground">
                  Format: JPG, PNG, WEBP (Maks 5MB)
                </span>
              </div>
            </div>
          </div>

          {/* Form Informasi Usaha */}
          <form onSubmit={handleProfileSubmit} className="mt-6 space-y-5">
            <h3 className="font-display font-bold text-base">Informasi Operator Usaha</h3>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="name" className="text-xs font-bold">Nama Usaha / Operator</Label>
                <Input
                  id="name"
                  value={data.name}
                  onChange={(e) => setData("name", e.target.value)}
                  placeholder="Nama Usaha (misal: Bahari Watersport)"
                  className="text-xs"
                  required
                />
                {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="ownerName" className="text-xs font-bold">Nama Pemilik / Penanggung Jawab</Label>
                <Input
                  id="ownerName"
                  value={data.ownerName}
                  onChange={(e) => setData("ownerName", e.target.value)}
                  placeholder="Nama Pemilik"
                  className="text-xs"
                  required
                />
                {errors.ownerName && <p className="text-xs text-destructive">{errors.ownerName}</p>}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="phone" className="text-xs font-bold">Nomor WhatsApp / Telepon</Label>
                <Input
                  id="phone"
                  value={data.phone}
                  onChange={(e) => setData("phone", e.target.value)}
                  placeholder="Contoh: 081234567890"
                  className="text-xs"
                />
                {errors.phone && <p className="text-xs text-destructive">{errors.phone}</p>}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="location" className="text-xs font-bold">Lokasi Operasional</Label>
                <Input
                  id="location"
                  value={data.location}
                  onChange={(e) => setData("location", e.target.value)}
                  placeholder="Contoh: Pantai Pandawa, Bali"
                  className="text-xs"
                />
                {errors.location && <p className="text-xs text-destructive">{errors.location}</p>}
              </div>

              <div className="sm:col-span-2 space-y-1.5">
                <Label htmlFor="email" className="text-xs font-bold text-muted-foreground">
                  Email Akun Partner (Login)
                </Label>
                <Input
                  id="email"
                  value={partner?.email || ""}
                  disabled
                  className="text-xs opacity-70 bg-muted cursor-not-allowed"
                />
                <p className="text-[11px] text-muted-foreground">Email akun tidak dapat diubah sendiri demi keamanan data.</p>
              </div>

              <div className="sm:col-span-2 space-y-1.5">
                <Label htmlFor="description" className="text-xs font-bold">Deskripsi Singkat Usaha</Label>
                <textarea
                  id="description"
                  rows={3}
                  value={data.description}
                  onChange={(e) => setData("description", e.target.value)}
                  placeholder="Jelaskan secara singkat mengenai layanan wisata dan wahana Anda…"
                  className="w-full rounded-xl border border-input bg-card p-3 text-xs outline-none transition placeholder:text-muted-foreground focus:border-secondary focus:ring-2 focus:ring-secondary/20"
                />
                {errors.description && <p className="text-xs text-destructive">{errors.description}</p>}
              </div>
            </div>

            {/* Bagian Rekening Bank Pencairan Dana */}
            <div className="pt-6 border-t border-border space-y-3">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-secondary/10 text-secondary">
                  <Landmark size={18} />
                </div>
                <div>
                  <h3 className="font-display font-bold text-sm">Rekening Bank Pencairan Dana (Bagi Hasil)</h3>
                  <p className="text-[11px] text-muted-foreground">
                    Digunakan manajemen PantaiGo untuk mentransfer bagi hasil pendapatan tiket online (88%) langsung ke rekening Anda.
                  </p>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3 bg-muted/20 p-4 rounded-2xl border border-border">
                <div className="space-y-1.5">
                  <Label htmlFor="bankName" className="text-xs font-bold">Nama Bank</Label>
                  <Input
                    id="bankName"
                    value={data.bankName}
                    onChange={(e) => setData("bankName", e.target.value)}
                    placeholder="Contoh: BCA, BRI, Mandiri, BSI, Bank Jatim"
                    className="text-xs bg-card"
                  />
                  {errors.bankName && <p className="text-xs text-destructive">{errors.bankName}</p>}
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="bankAccountNumber" className="text-xs font-bold">Nomor Rekening</Label>
                  <Input
                    id="bankAccountNumber"
                    value={data.bankAccountNumber}
                    onChange={(e) => setData("bankAccountNumber", e.target.value)}
                    placeholder="Nomor rekening (angka)"
                    className="text-xs bg-card font-mono"
                  />
                  {errors.bankAccountNumber && <p className="text-xs text-destructive">{errors.bankAccountNumber}</p>}
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="bankAccountName" className="text-xs font-bold">Atas Nama Pemilik Rekening</Label>
                  <Input
                    id="bankAccountName"
                    value={data.bankAccountName}
                    onChange={(e) => setData("bankAccountName", e.target.value)}
                    placeholder="Nama di buku tabungan"
                    className="text-xs bg-card"
                  />
                  {errors.bankAccountName && <p className="text-xs text-destructive">{errors.bankAccountName}</p>}
                </div>
              </div>
            </div>

            <div className="pt-3 flex justify-end">
              <Button type="submit" disabled={processing} className="text-xs font-bold gap-1.5 h-10 px-6">
                {processing ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
                Simpan Perubahan Profil & Rekening
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </DashboardShell>
  );
}
