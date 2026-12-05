import { FormEventHandler, useState } from "react";
import { Head, Link, useForm } from "@inertiajs/react";
import GuestLayout from "@/Layouts/GuestLayout";
import { Mail, Lock, Eye, EyeOff, ArrowRight, Loader2, KeyRound, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

export default function Login({
  status,
  canResetPassword,
}: {
  status?: string;
  canResetPassword: boolean;
}) {
  const [showPassword, setShowPassword] = useState(false);

  const { data, setData, post, processing, errors, reset } = useForm({
    email: "",
    password: "",
    remember: false as boolean,
  });

  const submit: FormEventHandler = (e) => {
    e.preventDefault();

    post(route("login"), {
      onFinish: () => reset("password"),
      onError: () => toast.error("Email atau kata sandi tidak sesuai."),
    });
  };

  // Demo account quick filler
  const fillDemoAccount = (email: string, roleName: string) => {
    setData({
      email,
      password: "password",
      remember: true,
    });
    toast.info(`Akun ${roleName} dipilih (${email})`);
  };

  return (
    <GuestLayout
      heroHeadline="Selamat Datang di Portal Wisata Bahari PantaiGo"
      badgeText="Masuk ke Akun PantaiGo"
    >
      <Head title="Masuk ke Akun | PantaiGo" />

      {/* Header Info */}
      <div className="mb-6 space-y-1.5">
        <h2 className="font-display text-2xl font-black tracking-tight text-foreground sm:text-3xl">
          Masuk ke Akun 👋
        </h2>
        <p className="text-sm text-muted-foreground">
          Silakan masukkan kredensial akun PantaiGo Anda untuk melanjutkan.
        </p>
      </div>

      {/* Flash Status Alert */}
      {status && (
        <div className="mb-5 flex items-center gap-2 rounded-2xl bg-emerald-500/10 p-3.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
          <CheckCircle2 size={16} className="shrink-0" />
          <span>{status}</span>
        </div>
      )}

      {/* Quick Demo Accounts Helper */}
      <div className="mb-6 rounded-2xl border border-border/80 bg-muted/40 p-3 text-xs">
        <div className="mb-2 flex items-center gap-1.5 font-bold text-muted-foreground text-[11px] uppercase tracking-wider">
          <KeyRound size={12} className="text-secondary" />
          <span>Uji Coba Cepat (Akun Demo):</span>
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          <button
            type="button"
            onClick={() => fillDemoAccount("customer@pantaigo.id", "Wisatawan")}
            className="rounded-xl border border-border bg-card px-2.5 py-1.5 text-center font-bold text-foreground transition hover:border-secondary hover:bg-secondary/10 hover:text-secondary active:scale-95 text-[11px]"
          >
            Wisatawan
          </button>
          <button
            type="button"
            onClick={() => fillDemoAccount("partner@pantaigo.id", "Partner Operator")}
            className="rounded-xl border border-border bg-card px-2.5 py-1.5 text-center font-bold text-foreground transition hover:border-secondary hover:bg-secondary/10 hover:text-secondary active:scale-95 text-[11px]"
          >
            Operator Mitra
          </button>
          <button
            type="button"
            onClick={() => fillDemoAccount("admin@pantaigo.id", "Admin Platform")}
            className="rounded-xl border border-border bg-card px-2.5 py-1.5 text-center font-bold text-foreground transition hover:border-secondary hover:bg-secondary/10 hover:text-secondary active:scale-95 text-[11px]"
          >
            Admin Platform
          </button>
        </div>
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
              placeholder="nama@email.com"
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
          <div className="flex items-center justify-between">
            <label
              htmlFor="password"
              className="block text-xs font-bold uppercase tracking-wider text-muted-foreground"
            >
              Kata Sandi
            </label>
            {canResetPassword && (
              <Link
                href={route("password.request")}
                className="text-xs font-semibold text-secondary hover:underline"
              >
                Lupa sandi?
              </Link>
            )}
          </div>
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
              autoComplete="current-password"
              placeholder="••••••••"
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

        {/* Remember Me */}
        <div className="flex items-center pt-1">
          <label className="flex cursor-pointer items-center gap-2.5">
            <input
              type="checkbox"
              name="remember"
              checked={data.remember}
              onChange={(e) => setData("remember", e.target.checked)}
              className="h-4 w-4 rounded-md border-input bg-card text-secondary focus:ring-secondary"
            />
            <span className="text-xs font-medium text-muted-foreground">
              Ingat saya di perangkat ini
            </span>
          </label>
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
              <span>Memproses Masuk...</span>
            </>
          ) : (
            <>
              <span>Masuk ke Akun</span>
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </>
          )}
        </button>

        {/* Switch to Register */}
        <div className="pt-4 text-center">
          <p className="text-xs text-muted-foreground">
            Belum memiliki akun PantaiGo?{" "}
            <Link
              href={route("register")}
              className="font-bold text-secondary transition hover:underline"
            >
              Daftar Sekarang &rarr;
            </Link>
          </p>
        </div>
      </form>
    </GuestLayout>
  );
}
