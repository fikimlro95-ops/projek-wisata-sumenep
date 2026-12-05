import { FormEventHandler } from "react";
import { Head, Link, useForm } from "@inertiajs/react";
import GuestLayout from "@/Layouts/GuestLayout";
import { MailCheck, RefreshCw, LogOut, Loader2, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

export default function VerifyEmail({ status }: { status?: string }) {
  const { post, processing } = useForm({});

  const submit: FormEventHandler = (e) => {
    e.preventDefault();

    post(route("verification.send"), {
      onSuccess: () => toast.success("Tautan verifikasi baru berhasil dikirim ke email Anda!"),
    });
  };

  return (
    <GuestLayout
      heroHeadline="Verifikasi Akun PantaiGo Anda"
      heroTagline="Cek kotak masuk atau folder spam email Anda untuk mengaktifkan akun secara penuh."
      badgeText="Verifikasi Email"
      heroImage="/images/sumenep/14-pantai-sembilan_2.jpg"
    >
      <Head title="Verifikasi Email | PantaiGo" />

      {/* Header Info */}
      <div className="mb-6 space-y-1.5">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary/15 text-secondary">
          <MailCheck size={24} />
        </div>
        <h2 className="mt-3 font-display text-2xl font-black tracking-tight text-foreground sm:text-3xl">
          Verifikasi Email Anda ✉️
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Terima kasih telah mendaftar di PantaiGo! Sebelum memulai, silakan klik tautan verifikasi yang baru saja kami kirimkan ke email Anda.
        </p>
      </div>

      {status === "verification-link-sent" && (
        <div className="mb-5 flex items-center gap-2 rounded-2xl bg-emerald-500/10 p-3.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
          <CheckCircle2 size={16} className="shrink-0" />
          <span>Tautan verifikasi baru telah dikirimkan ke email terdaftar Anda.</span>
        </div>
      )}

      <form onSubmit={submit} className="space-y-4">
        <button
          type="submit"
          disabled={processing}
          className="flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-highlight font-display text-sm font-bold text-white shadow-lg shadow-highlight/25 transition-all duration-200 hover:scale-[1.01] hover:brightness-105 active:scale-[0.99] disabled:opacity-60"
        >
          {processing ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              <span>Mengirim Ulang...</span>
            </>
          ) : (
            <>
              <RefreshCw size={16} />
              <span>Kirim Ulang Email Verifikasi</span>
            </>
          )}
        </button>

        <div className="pt-2 text-center">
          <Link
            href={route("logout")}
            method="post"
            as="button"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-muted-foreground transition hover:text-destructive"
          >
            <LogOut size={13} />
            <span>Keluar dari Akun (Log Out)</span>
          </Link>
        </div>
      </form>
    </GuestLayout>
  );
}
