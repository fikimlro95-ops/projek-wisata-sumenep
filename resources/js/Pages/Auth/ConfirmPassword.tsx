import { FormEventHandler, useState } from "react";
import { Head, useForm } from "@inertiajs/react";
import GuestLayout from "@/Layouts/GuestLayout";
import { Lock, Eye, EyeOff, ShieldCheck, ArrowRight, Loader2 } from "lucide-react";

export default function ConfirmPassword() {
  const [showPassword, setShowPassword] = useState(false);

  const { data, setData, post, processing, errors, reset } = useForm({
    password: "",
  });

  const submit: FormEventHandler = (e) => {
    e.preventDefault();

    post(route("password.confirm"), {
      onFinish: () => reset("password"),
    });
  };

  return (
    <GuestLayout
      heroHeadline="Area Keamanan Tingkat Tinggi"
      heroTagline="Harap konfirmasi kata sandi Anda untuk memastikan identitas sebelum mengakses pengaturan sensitif."
      badgeText="Konfirmasi Keamanan"
      heroImage="/images/sumenep/14-pantai-sembilan_2.jpg"
    >
      <Head title="Konfirmasi Kata Sandi | PantaiGo" />

      {/* Header Info */}
      <div className="mb-6 space-y-1.5">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary/15 text-secondary">
          <ShieldCheck size={24} />
        </div>
        <h2 className="mt-3 font-display text-2xl font-black tracking-tight text-foreground sm:text-3xl">
          Konfirmasi Keamanan 🔒
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Ini adalah area aman platform. Harap masukkan kata sandi Anda saat ini sebelum melanjutkan.
        </p>
      </div>

      <form onSubmit={submit} className="space-y-4">
        {/* Password Field */}
        <div className="space-y-1.5">
          <label
            htmlFor="password"
            className="block text-xs font-bold uppercase tracking-wider text-muted-foreground"
          >
            Kata Sandi Anda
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
              autoComplete="current-password"
              placeholder="••••••••"
              required
              autoFocus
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

        {/* Submit Button */}
        <button
          type="submit"
          disabled={processing}
          className="group relative mt-2 flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-highlight font-display text-sm font-bold text-white shadow-lg shadow-highlight/25 transition-all duration-200 hover:scale-[1.01] hover:brightness-105 active:scale-[0.99] disabled:opacity-60"
        >
          {processing ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              <span>Memverifikasi...</span>
            </>
          ) : (
            <>
              <span>Konfirmasi & Lanjutkan</span>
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
