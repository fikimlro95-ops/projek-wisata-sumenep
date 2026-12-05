import { Head, useForm, usePage, router } from "@inertiajs/react";
import { useState, useRef } from "react";
import {
  LayoutDashboard, Ticket, History, Star, Settings, UserRound,
  Camera, Loader2, Save, Lock, ShieldCheck, Mail, Phone, User as UserIcon
} from "lucide-react";
import { DashboardShell, DashHeader, type NavItem } from "@/components/dashboard/DashboardShell";
import { Card, Button, Input, Label, Badge } from "@/components/ui/primitives";
import { toast } from "sonner";
import UpdatePasswordForm from "./Partials/UpdatePasswordForm";
import DeleteUserForm from "./Partials/DeleteUserForm";

const customerNav: NavItem[] = [
  { href: "/dashboard", label: "Dashboard", icon: <LayoutDashboard size={20} /> },
  { href: "/dashboard/bookings", label: "E-Ticket", icon: <Ticket size={20} /> },
  { href: "/dashboard/history", label: "Riwayat", icon: <History size={20} /> },
  { href: "/dashboard/reviews", label: "Ulasan Saya", icon: <Star size={20} /> },
  { href: "/profile", label: "Pengaturan", icon: <Settings size={20} /> },
];

export default function EditProfilePage({ mustVerifyEmail, status, user }: any) {
  const pageUser = user || (usePage().props as any).auth?.user;
  const avatarInputRef = useRef<HTMLInputElement>(null);

  const [avatarPreview, setAvatarPreview] = useState<string | null>(pageUser?.avatar || null);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);

  const { data, setData, patch, processing, errors } = useForm({
    name: pageUser?.name || "",
    email: pageUser?.email || "",
    phone: pageUser?.phone || "",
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

    // Instant local preview
    const previewUrl = URL.createObjectURL(file);
    setAvatarPreview(previewUrl);

    // Upload to server
    const formData = new FormData();
    formData.append("avatar", file);

    setUploadingAvatar(true);
    router.post(route('profile.avatar'), formData, {
      preserveScroll: true,
      onSuccess: () => {
        toast.success("Foto profil berhasil diperbarui! ✓");
      },
      onError: (errs) => {
        toast.error(errs.avatar || "Gagal memperbarui foto profil.");
        setAvatarPreview(pageUser?.avatar || null);
      },
      onFinish: () => {
        setUploadingAvatar(false);
        if (avatarInputRef.current) avatarInputRef.current.value = "";
      }
    });
  };

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    patch(route('profile.update'), {
      preserveScroll: true,
      onSuccess: () => {
        toast.success("Informasi profil berhasil disimpan! ✓");
      },
      onError: () => {
        toast.error("Gagal menyimpan profil, periksa kembali input Anda.");
      }
    });
  };

  return (
    <DashboardShell user={pageUser} items={customerNav} title="Pengaturan Profil">
      <Head title="Pengaturan Profil | PantaiGo" />

      <DashHeader
        title="Pengaturan Akun & Profil"
        subtitle="Kelola foto profil Anda, perbarui data kontak, dan amankan kata sandi akun."
      />

      <div className="space-y-6">
        {/* Card 1: Informasi Profil & Foto */}
        <Card className="p-6">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 pb-6 border-b border-border">
            {/* Avatar Circle with Upload Trigger */}
            <div className="relative group shrink-0">
              {avatarPreview ? (
                <img
                  src={avatarPreview}
                  alt={data.name || "User Avatar"}
                  className="h-28 w-28 rounded-full object-cover shadow-lg border-4 border-card ring-2 ring-primary/40"
                />
              ) : (
                <div
                  className="flex h-28 w-28 items-center justify-center rounded-full font-display text-4xl font-extrabold text-white shadow-lg ring-2 ring-primary/20"
                  style={{ backgroundColor: pageUser?.avatarColor || '#087E8B' }}
                >
                  {data.name ? data.name.charAt(0).toUpperCase() : "U"}
                </div>
              )}

              {/* Camera Icon Button */}
              <button
                type="button"
                onClick={() => avatarInputRef.current?.click()}
                disabled={uploadingAvatar}
                aria-label="Upload Foto Profil"
                className="absolute bottom-0 right-0 flex h-9 w-9 items-center justify-center rounded-full bg-primary text-white shadow-xl hover:scale-110 active:scale-95 transition disabled:opacity-60 cursor-pointer"
                title="Ganti Foto Profil"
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

            {/* User Meta Information */}
            <div className="text-center sm:text-left flex-1 min-w-0">
              <div className="flex items-center justify-center sm:justify-start gap-2 flex-wrap">
                <h2 className="font-display font-extrabold text-2xl truncate">{data.name}</h2>
                <Badge variant="info">
                  {pageUser?.role === 'CUSTOMER' ? 'Wisatawan' : pageUser?.role === 'PARTNER' ? 'Partner Operator' : 'Admin'}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground mt-1 flex items-center justify-center sm:justify-start gap-1.5">
                <Mail size={14} className="text-secondary" /> {data.email}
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
                  {uploadingAvatar ? "Mengunggah…" : "Ganti Foto Profil"}
                </Button>
                {avatarPreview && (
                  <span className="text-[11px] text-muted-foreground">
                    Format: JPG, PNG, WEBP (Maks 5MB)
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Form Biodata */}
          <form onSubmit={handleProfileSubmit} className="mt-6 space-y-4">
            <h3 className="font-display font-bold text-base">Data Akun</h3>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="name" className="text-xs font-bold">Nama Lengkap</Label>
                <Input
                  id="name"
                  value={data.name}
                  onChange={(e) => setData("name", e.target.value)}
                  placeholder="Nama Anda"
                  className="text-xs"
                  required
                />
                {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="phone" className="text-xs font-bold">Nomor WhatsApp / HP</Label>
                <Input
                  id="phone"
                  value={data.phone}
                  onChange={(e) => setData("phone", e.target.value)}
                  placeholder="Contoh: 08123456789"
                  className="text-xs"
                />
                {errors.phone && <p className="text-xs text-destructive">{errors.phone}</p>}
              </div>

              <div className="sm:col-span-2 space-y-1.5">
                <Label htmlFor="email" className="text-xs font-bold text-muted-foreground">
                  Alamat Email (Akun Login)
                </Label>
                <Input
                  id="email"
                  value={data.email}
                  disabled
                  className="text-xs opacity-70 bg-muted cursor-not-allowed"
                />
                <p className="text-[11px] text-muted-foreground">Email terikat pada akun Anda.</p>
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <Button type="submit" disabled={processing} className="text-xs font-bold gap-1.5 h-10 px-6">
                {processing ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
                Simpan Perubahan
              </Button>
            </div>
          </form>
        </Card>

        {/* Card 2: Keamanan Sandi */}
        <Card className="p-6">
          <UpdatePasswordForm />
        </Card>

        {/* Card 3: Hapus Akun */}
        <Card className="p-6 border-destructive/20 bg-destructive/5">
          <DeleteUserForm />
        </Card>
      </div>
    </DashboardShell>
  );
}
