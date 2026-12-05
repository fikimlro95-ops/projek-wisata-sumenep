import { FormEventHandler } from "react";
import { Head, Link, useForm } from "@inertiajs/react";
import GuestLayout from "@/Layouts/GuestLayout";
import { Mail, ArrowRight, Loader2, CheckCircle2, ArrowLeft } from "lucide-react";
import { toast } from "sonner";

export default function ForgotPassword({ status }: { status?: string }) {
  const { data, setData, post, processing, errors } = useForm({
    email: "",
  });

  const submit: FormEventHandler = (e) => {
    e.preventDefault();

    post(route("password.email"), {
      onSuccess: () => toast.success("Tautan reset kata sandi telah dikirim ke email Anda!"),
      onError: () => toast.error("Alamat email tidak ditemukan."),
    });
  };

  return (
    <GuestLayout
      heroHeadline="Pemulihan Akses Akun PantaiGo"
      heroTagline="Jangan khawatir, masukkan alamat email terdaftar Anda dan kami akan mengirimkan tautan untuk membuat kata sandi baru."
      badgeText="Pemulihan Kata Sandi"
      heroImage="/images/sumenep/09-pantai-slopeng_1.jpg"
    >
      <Head title="Lupa Kata Sandi | PantaiGo" />

      {/* Header Info */}
      <div className="mb-6 space-y-1.5">
        <h2 className="font-display text-2xl font-black tracking-tight text-foreground sm:text-3xl">
          Lupa Kata Sandi? 🔑
        </h2>
        <p className="text-sm text-muted-foreground">
          Masukkan alamat email akun Anda. Kami akan mengirimkan tautan untuk mengatur ulang kata sandi.
        </p>
      </div>

      {/* Flash Status Alert */}
      {status && (
        <div className="mb-5 flex items-center gap-2 rounded-2xl bg-emerald-500/10 p-3.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
          <CheckCircle2 size={16} className="shrink-0" />
          <span>{status}</span>
        </div>
      )}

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

        {/* Submit Button */}
        <button
          type="submit"
          disabled={processing}
          className="group relative mt-2 flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-highlight font-display text-sm font-bold text-white shadow-lg shadow-highlight/25 transition-all duration-200 hover:scale-[1.01] hover:brightness-105 active:scale-[0.99] disabled:opacity-60"
        >
          {processing ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              <span>Mengirim Email...</span>
            </>
          ) : (
            <>
              <span>Kirim Tautan Pemulihan</span>
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </>
          )}
        </button>

        {/* Back to Login */}
        <div className="pt-4 text-center">
          <Link
            href={route("login")}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-secondary transition hover:underline"
          >
            <ArrowLeft size={13} />
            <span>Kembali ke halaman masuk</span>
          </Link>
        </div>
      </form>
    </GuestLayout>
  );
}
