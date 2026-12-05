import { FormEventHandler, useState } from "react";
import { Head, useForm } from "@inertiajs/react";
import GuestLayout from "@/Layouts/GuestLayout";
import { Mail, Lock, Eye, EyeOff, ArrowRight, Loader2, KeyRound } from "lucide-react";
import { toast } from "sonner";

export default function ResetPassword({
  token,
  email,
}: {
  token: string;
  email: string;
}) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const { data, setData, post, processing, errors, reset } = useForm({
    token: token,
    email: email,
    password: "",
    password_confirmation: "",
  });

  const submit: FormEventHandler = (e) => {
    e.preventDefault();

    post(route("password.store"), {
      onFinish: () => reset("password", "password_confirmation"),
      onSuccess: () => toast.success("Kata sandi berhasil diperbarui! Silakan masuk."),
      onError: () => toast.error("Gagal memperbarui kata sandi."),
    });
  };

  return (
    <GuestLayout
      heroHeadline="Buat Kata Sandi Baru Anda"
      heroTagline="Pastikan kata sandi baru Anda kuat dan belum pernah digunakan sebelumnya."
      badgeText="Atur Ulang Sandi"
      heroImage="/images/sumenep/09-pantai-slopeng_1.jpg"
    >
      <Head title="Atur Ulang Kata Sandi | PantaiGo" />

      {/* Header Info */}
      <div className="mb-6 space-y-1.5">
        <h2 className="font-display text-2xl font-black tracking-tight text-foreground sm:text-3xl">
          Kata Sandi Baru 🔐
        </h2>
        <p className="text-sm text-muted-foreground">
          Masukkan kata sandi baru untuk akun PantaiGo Anda.
        </p>
      </div>

      <form onSubmit={submit} className="space-y-4">
        {/* Email Field */}
        <div className="space-y-1.5">
          <label
            htmlFor="email"
            className="block text-xs font-bold uppercase tracking-wider text-muted-foreground"
          >
            Alamat Email
          </label>
          <div className="relative">
            <Mail
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground"
            />
            <input
              id="email"
              type="email"
              name="email"
              value={data.email}
              autoComplete="username"
              required
              onChange={(e) => setData("email", e.target.value)}
              className="h-11 w-full rounded-2xl border border-input bg-card pl-10 pr-4 text-sm text-foreground shadow-sm outline-none transition placeholder:text-muted-foreground focus:border-secondary focus:ring-2 focus:ring-secondary/20"
            />
          </div>
          {errors.email && (
            <p className="text-xs font-medium text-destructive">{errors.email}</p>
          )}
        </div>

        {/* Password Field */}
        <div className="space-y-1.5">
          <label
            htmlFor="password"
            className="block text-xs font-bold uppercase tracking-wider text-muted-foreground"
          >
            Kata Sandi Baru
          </label>
          <div className="relative">
            <Lock
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground"
            />
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              name="password"
              value={data.password}
              autoComplete="new-password"
              placeholder="Minimal 8 karakter"
              required
              onChange={(e) => setData("password", e.target.value)}
              className="h-11 w-full rounded-2xl border border-input bg-card pl-10 pr-11 text-sm text-foreground shadow-sm outline-none transition placeholder:text-muted-foreground focus:border-secondary focus:ring-2 focus:ring-secondary/20"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground transition hover:text-foreground"
              aria-label={showPassword ? "Sembunyikan sandi" : "Tampilkan sandi"}
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
          {errors.password && (
            <p className="text-xs font-medium text-destructive">{errors.password}</p>
          )}
        </div>

        {/* Confirm Password Field */}
        <div className="space-y-1.5">
          <label
            htmlFor="password_confirmation"
            className="block text-xs font-bold uppercase tracking-wider text-muted-foreground"
          >
            Konfirmasi Kata Sandi Baru
          </label>
          <div className="relative">
            <Lock
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground"
            />
            <input
              id="password_confirmation"
              type={showConfirmPassword ? "text" : "password"}
              name="password_confirmation"
              value={data.password_confirmation}
              autoComplete="new-password"
              placeholder="Ulangi kata sandi baru"
              required
              onChange={(e) => setData("password_confirmation", e.target.value)}
              className="h-11 w-full rounded-2xl border border-input bg-card pl-10 pr-11 text-sm text-foreground shadow-sm outline-none transition placeholder:text-muted-foreground focus:border-secondary focus:ring-2 focus:ring-secondary/20"
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground transition hover:text-foreground"
              aria-label={showConfirmPassword ? "Sembunyikan sandi" : "Tampilkan sandi"}
            >
              {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
          {errors.password_confirmation && (
            <p className="text-xs font-medium text-destructive">{errors.password_confirmation}</p>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={processing}
          className="group relative mt-2 flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-highlight font-display text-sm font-bold text-white shadow-lg shadow-highlight/25 transition-all duration-200 hover:scale-[1.01] hover:brightness-105 active:scale-[0.99] disabled:opacity-60"
        >
          {processing ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              <span>Menyimpan Sandi...</span>
            </>
          ) : (
            <>
              <span>Perbarui Kata Sandi</span>
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </>
          )}
        </button>
      </form>
    </GuestLayout>
  );
}
