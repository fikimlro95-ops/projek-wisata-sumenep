import { FormEventHandler, useState } from "react";
import { Head, Link, useForm } from "@inertiajs/react";
import GuestLayout from "@/Layouts/GuestLayout";
import {
  User, Mail, Lock, Eye, EyeOff, Sparkles, Loader2,
  Compass, Sailboat, ShieldCheck, CheckCircle2, ArrowRight
} from "lucide-react";
import { toast } from "sonner";

const ROLE_OPTIONS = [
  {
    value: "CUSTOMER",
    label: "Wisatawan",
    desc: "Pesan tiket wahana, watersport & nikmati liburan pantai",
    icon: <Compass size={18} />,
  },
  {
    value: "PARTNER",
    label: "Partner Operator",
    desc: "Daftarkan wahana, kelola slot jam & terima pembayaran",
    icon: <Sailboat size={18} />,
  },
  {
    value: "ADMIN",
    label: "Admin Pengelola",
    desc: "Verifikasi mitra & pengawasan transaksi platform",
    icon: <ShieldCheck size={18} />,
  },
];

export default function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const { data, setData, post, processing, errors, reset } = useForm({
    name: "",
    email: "",
    password: "",
    password_confirmation: "",
    role: "CUSTOMER",
  });

  const submit: FormEventHandler = (e) => {
    e.preventDefault();

    post(route("register"), {
      onFinish: () => reset("password", "password_confirmation"),
      onError: () => toast.error("Periksa kembali data pendaftaran Anda."),
    });
  };

  return (
    <GuestLayout
      heroHeadline="Mulai Petualangan Bahari Anda Bersama PantaiGo"
      badgeText="Daftar Akun Baru PantaiGo"
      heroImage="/images/sumenep/21-gili-labak_1.jpg"
    >
      <Head title="Daftar Akun Baru | PantaiGo" />

      {/* Header Info */}
      <div className="mb-6 space-y-1.5">
        <h2 className="font-display text-2xl font-black tracking-tight text-foreground sm:text-3xl">
          Buat Akun Baru 🏝️
        </h2>
        <p className="text-sm text-muted-foreground">
          Pilih peran akun Anda dan isi formulir di bawah ini untuk memulai.
        </p>
      </div>

      <form onSubmit={submit} className="space-y-4">
        {/* Role Selection Cards */}
        <div className="space-y-2">
          <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground">
            Daftar Sebagai Peran
          </label>

          <div className="grid gap-2">
            {ROLE_OPTIONS.map((opt) => {
              const isSelected = data.role === opt.value;
              return (
                <label
                  key={opt.value}
                  className={`relative flex cursor-pointer items-start gap-3 rounded-2xl border-2 p-3 transition-all ${
                    isSelected
                      ? "border-secondary bg-secondary/10 shadow-sm shadow-secondary/10"
                      : "border-border bg-card/60 hover:border-secondary/40 hover:bg-card"
                  }`}
                >
                  <input
                    type="radio"
                    name="role"
                    value={opt.value}
                    checked={isSelected}
                    onChange={(e) => setData("role", e.target.value)}
                    className="sr-only"
                  />
                  <div
                    className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl transition ${
                      isSelected
                        ? "bg-secondary text-white shadow-sm"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {opt.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className={`text-xs font-bold ${isSelected ? "text-secondary" : "text-foreground"}`}>
                        {opt.label}
                      </span>
                      {isSelected && (
                        <CheckCircle2 size={15} className="text-secondary" />
                      )}
                    </div>
                    <p className="mt-0.5 text-[11px] leading-tight text-muted-foreground">
                      {opt.desc}
                    </p>
                  </div>
                </label>
              );
            })}
          </div>
          {errors.role && (
            <p className="text-xs font-medium text-destructive">{errors.role}</p>
          )}
        </div>

        {/* Name Field */}
        <div className="space-y-1.5 pt-1">
          <label
            htmlFor="name"
            className="block text-xs font-bold uppercase tracking-wider text-muted-foreground"
          >
            Nama Lengkap / Nama Bisnis
          </label>
          <div className="relative">
            <User
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground"
            />
            <input
              id="name"
              type="text"
              name="name"
              value={data.name}
              autoComplete="name"
              placeholder="Contoh: Budi Santoso / Slopeng Watersport"
              required
              onChange={(e) => setData("name", e.target.value)}
              className="h-11 w-full rounded-2xl border border-input bg-card pl-10 pr-4 text-sm text-foreground shadow-sm outline-none transition placeholder:text-muted-foreground focus:border-secondary focus:ring-2 focus:ring-secondary/20"
            />
          </div>
          {errors.name && (
            <p className="text-xs font-medium text-destructive">{errors.name}</p>
          )}
        </div>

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
          <label
            htmlFor="password"
            className="block text-xs font-bold uppercase tracking-wider text-muted-foreground"
          >
            Kata Sandi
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
            Konfirmasi Kata Sandi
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
              placeholder="Ulangi kata sandi Anda"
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
          className="group relative mt-3 flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-highlight font-display text-sm font-bold text-white shadow-lg shadow-highlight/25 transition-all duration-200 hover:scale-[1.01] hover:brightness-105 active:scale-[0.99] disabled:opacity-60"
        >
          {processing ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              <span>Membuat Akun Baru...</span>
            </>
          ) : (
            <>
              <Sparkles size={16} />
              <span>Daftar Akun Sekarang</span>
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </>
          )}
        </button>

        {/* Switch to Login */}
        <div className="pt-3 text-center">
          <p className="text-xs text-muted-foreground">
            Sudah memiliki akun PantaiGo?{" "}
            <Link
              href={route("login")}
              className="font-bold text-secondary transition hover:underline"
            >
              Masuk di sini &rarr;
            </Link>
          </p>
        </div>
      </form>
    </GuestLayout>
  );
}
