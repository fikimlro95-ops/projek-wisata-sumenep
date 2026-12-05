import { Head, Link, router, useForm } from "@inertiajs/react";
import { useEffect, useState } from "react";
import {
  QrCode, CreditCard, Wallet, Banknote, ShieldCheck, MessageCircle,
  Sparkles, CheckCircle2, ArrowLeft, Loader2, Info, ExternalLink, RefreshCw
} from "lucide-react";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { BookingProgress } from "@/components/booking/BookingProgress";
import { Button, Card } from "@/components/ui/primitives";
import { formatIDR, formatDateID } from "@/lib/utils";
import { toast } from "sonner";

interface PaymentPageProps {
  booking: {
    code: string;
    total: number;
    amount: number;
    adminFee: number;
    insuranceFee: number;
    participants: number;
    date: string;
    time: string;
    status: string;
    activityName: string;
    destinationName: string;
    contactName: string;
    contactPhone: string;
    contactEmail: string;
  };
  snapToken?: string;
  isSimulated?: boolean;
  clientKey?: string;
  isProduction?: boolean;
  isConfigured?: boolean;
  flash?: Record<string, any>;
}

export default function PaymentPage({
  booking,
  snapToken,
  isSimulated = false,
  clientKey = "",
  isProduction = false,
  isConfigured = false,
  flash,
}: PaymentPageProps) {
  const [selectedMethod, setSelectedMethod] = useState<string>("midtrans");
  const [isProcessing, setIsProcessing] = useState(false);
  const [snapLoaded, setSnapLoaded] = useState(false);

  // Load Midtrans Snap.js script dynamically
  useEffect(() => {
    const snapScriptUrl = isProduction
      ? "https://app.midtrans.com/snap/snap.js"
      : "https://app.sandbox.midtrans.com/snap/snap.js";

    // Check if script already exists
    const existingScript = document.querySelector(`script[src="${snapScriptUrl}"]`);
    if (!existingScript) {
      const script = document.createElement("script");
      script.src = snapScriptUrl;
      script.setAttribute("data-client-key", clientKey || "SB-Mid-client-test");
      script.async = true;
      script.onload = () => setSnapLoaded(true);
      script.onerror = () => {
        console.warn("Midtrans Snap script failed to load. Simulation mode will be available.");
      };
      document.body.appendChild(script);
    } else {
      setSnapLoaded(true);
    }
  }, [clientKey, isProduction]);

  const handlePayWithMidtrans = () => {
    setIsProcessing(true);

    const triggerSnap = () => {
      if (typeof window !== "undefined" && (window as any).snap && snapToken) {
        (window as any).snap.pay(snapToken, {
          onSuccess: function (result: any) {
            setIsProcessing(false);
            toast.success("🎉 Pembayaran Berhasil! Tiket Anda sekarang aktif.");
            router.visit(`/ticket/${booking.code}`);
          },
          onPending: function (result: any) {
            setIsProcessing(false);
            toast.info("⏳ Pembayaran sedang diproses. Silakan selesaikan pembayaran sesuai petunjuk.");
            router.visit(`/ticket/${booking.code}`);
          },
          onError: function (result: any) {
            setIsProcessing(false);
            toast.error("❌ Pembayaran gagal atau dibatalkan.");
          },
          onClose: function () {
            setIsProcessing(false);
            toast.info("Jendela pembayaran ditutup.");
          },
        });
        return true;
      }
      return false;
    };

    if (triggerSnap()) return;

    // If snap script is still loading in background
    toast.info("Sedang memuat sistem Midtrans...");
    setTimeout(() => {
      if (!triggerSnap()) {
        setIsProcessing(false);
        toast.error("Jendela Midtrans belum siap. Silakan refresh halaman dan coba kembali.");
      }
    }, 1000);
  };

  const handleSimulatePayment = () => {
    setIsProcessing(true);
    router.post(
      "/payment/simulate",
      { bookingCode: booking.code },
      {
        onSuccess: () => {
          setIsProcessing(false);
          toast.success("🎉 Pembayaran simulasi berhasil! E-Tiket Anda kini berstatus LUNAS.");
        },
        onError: () => {
          setIsProcessing(false);
          toast.error("Gagal memproses simulasi pembayaran.");
        },
      }
    );
  };

  const handleWhatsAppPayment = () => {
    const text = `Halo Admin PantaiGo, saya ingin mengonfirmasi pembayaran tiket *${booking.activityName}* (${booking.destinationName}) dengan:\n\n• Kode Booking: *${booking.code}*\n• Nama: *${booking.contactName}*\n• Tanggal & Waktu: *${formatDateID(booking.date)}* jam *${booking.time} WIB*\n• Total Tagihan: *${formatIDR(booking.total)}*\n\nBerikut saya lampirkan bukti transfer saya. Mohon dibantu konfirmasi tiket saya. Terima kasih! 🙏`;
    window.open(`https://wa.me/6289501943441?text=${encodeURIComponent(text)}`, "_blank");
    toast.success("Membuka chat WhatsApp Admin PantaiGo...");
  };

  return (
    <>
      <Head title={`Pembayaran Tiket: ${booking.code} | PantaiGo`} />
      <Navbar />

      <main className="container-x max-w-4xl pb-24 pt-28">
        <div className="mb-6">
          <Link
            href={`/ticket/${booking.code}`}
            className="inline-flex items-center gap-2 text-xs font-bold text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft size={14} /> Kembali ke E-Tiket
          </Link>
        </div>

        <BookingProgress current={3} />

        {flash?.success && (
          <div className="mt-6 rounded-2xl bg-emerald-500/15 p-4 text-sm font-semibold text-emerald-800 dark:text-emerald-300 border border-emerald-500/30 flex items-center gap-2.5">
            <CheckCircle2 size={18} className="shrink-0 text-emerald-600" />
            <span>{flash.success}</span>
          </div>
        )}

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
          {/* Sisi Kiri: Opsi Pembayaran */}
          <div className="space-y-6">
            <div>
              <h1 className="font-display text-2xl font-extrabold text-foreground">Pilih Metode Pembayaran</h1>
              <p className="mt-1 text-sm text-muted-foreground">
                Selesaikan pembayaran untuk mengamankan slot wahana <strong className="text-foreground">{booking.activityName}</strong>.
              </p>
            </div>

            {/* Banner Sandbox Info */}
            <div className="rounded-2xl border border-secondary/30 bg-secondary/5 p-4 text-xs text-foreground">
              <div className="flex items-start gap-2.5">
                <Sparkles size={18} className="text-secondary shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="font-bold text-secondary">
                    {isConfigured ? "Mode Midtrans Sandbox Terhubung" : "Mode Uji Coba Payment Gateway (Sandbox Ready)"}
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    Sistem pembayaran ini terintegrasi dengan <strong>Midtrans Payment Gateway</strong>. Anda dapat menguji bayar menggunakan QRIS, Virtual Account bank, atau melakukan simulasi pembayaran instan tanpa uang sungguhan.
                  </p>
                </div>
              </div>
            </div>

            {/* List Metode Pembayaran */}
            <div className="space-y-3">
              {/* Opsi 1: Midtrans Snap Gateway (Rekomendasi) */}
              <label
                onClick={() => setSelectedMethod("midtrans")}
                className={`flex cursor-pointer items-start gap-4 rounded-2xl border p-4.5 transition-all ${
                  selectedMethod === "midtrans"
                    ? "border-secondary bg-secondary/5 ring-2 ring-secondary/20 shadow-sm"
                    : "border-border bg-card hover:bg-muted/40"
                }`}
              >
                <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl transition-colors ${
                  selectedMethod === "midtrans" ? "bg-secondary text-white shadow-md shadow-secondary/20" : "bg-muted text-muted-foreground"
                }`}>
                  <QrCode size={22} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-display text-sm font-bold text-foreground">Midtrans Payment (QRIS & Virtual Account)</h3>
                    <span className="rounded-full bg-secondary/15 px-2 py-0.5 text-[10px] font-extrabold text-secondary">
                      Rekomendasi
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Bayar instan via QRIS (GoPay, OVO, Dana, ShopeePay), BCA VA, Mandiri, BNI, BRI, Kartu Kredit.
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-1.5">
                    {["QRIS", "BCA", "Mandiri", "BNI", "BRI", "GoPay"].map((badge) => (
                      <span key={badge} className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-[10px] font-semibold text-muted-foreground">
                        {badge}
                      </span>
                    ))}
                  </div>
                </div>
                <div className={`mt-1 h-5 w-5 rounded-full border-2 transition-all shrink-0 ${
                  selectedMethod === "midtrans" ? "border-secondary bg-secondary ring-4 ring-secondary/20" : "border-muted-foreground/30"
                }`} />
              </label>

              {/* Opsi 2: Simulasi Sandbox 1-Klik */}
              <label
                onClick={() => setSelectedMethod("simulate")}
                className={`flex cursor-pointer items-start gap-4 rounded-2xl border p-4.5 transition-all ${
                  selectedMethod === "simulate"
                    ? "border-emerald-600 bg-emerald-500/5 ring-2 ring-emerald-500/20 shadow-sm"
                    : "border-border bg-card hover:bg-muted/40"
                }`}
              >
                <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl transition-colors ${
                  selectedMethod === "simulate" ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/20" : "bg-muted text-muted-foreground"
                }`}>
                  <Sparkles size={22} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-display text-sm font-bold text-foreground">Simulasi Instan 1-Klik (Uji Coba Cepat)</h3>
                    <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-extrabold text-emerald-700 dark:text-emerald-400">
                      Sandbox Demo
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Langsung lunaskan tiket seketika untuk menguji proses check-in scanner partner tanpa perlu buka m-banking.
                  </p>
                </div>
                <div className={`mt-1 h-5 w-5 rounded-full border-2 transition-all shrink-0 ${
                  selectedMethod === "simulate" ? "border-emerald-600 bg-emerald-600 ring-4 ring-emerald-500/20" : "border-muted-foreground/30"
                }`} />
              </label>

              {/* Opsi 3: WhatsApp Manual */}
              <label
                onClick={() => setSelectedMethod("wa")}
                className={`flex cursor-pointer items-start gap-4 rounded-2xl border p-4.5 transition-all ${
                  selectedMethod === "wa"
                    ? "border-primary bg-primary/5 ring-2 ring-primary/20 shadow-sm"
                    : "border-border bg-card hover:bg-muted/40"
                }`}
              >
                <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl transition-colors ${
                  selectedMethod === "wa" ? "bg-[#25D366] text-white shadow-md shadow-[#25D366]/20" : "bg-muted text-muted-foreground"
                }`}>
                  <MessageCircle size={22} />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-display text-sm font-bold text-foreground">Transfer Manual & Konfirmasi WhatsApp</h3>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Kirim bukti transfer bank secara manual ke admin resmi PantaiGo via WhatsApp.
                  </p>
                </div>
                <div className={`mt-1 h-5 w-5 rounded-full border-2 transition-all shrink-0 ${
                  selectedMethod === "wa" ? "border-primary bg-primary ring-4 ring-primary/20" : "border-muted-foreground/30"
                }`} />
              </label>
            </div>
          </div>

          {/* Sisi Kanan: Ringkasan Tagihan & Tombol Bayar */}
          <div>
            <Card className="sticky top-28 p-6 border border-border shadow-md">
              <h3 className="font-display text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Ringkasan Pemesanan
              </h3>

              <div className="mt-4 pb-4 border-b border-border space-y-1.5">
                <p className="font-display text-base font-extrabold text-foreground leading-snug">
                  {booking.activityName}
                </p>
                <p className="text-xs text-muted-foreground">
                  📍 {booking.destinationName}
                </p>
                <div className="text-[11px] text-muted-foreground flex items-center justify-between pt-1">
                  <span>📅 {formatDateID(booking.date)}</span>
                  <span>⏰ {booking.time} WIB</span>
                </div>
                <div className="text-[11px] text-muted-foreground">
                  👥 Jumlah Penumpang: <strong className="text-foreground">{booking.participants} Orang</strong>
                </div>
              </div>

              {/* Rincian Harga */}
              <div className="mt-4 space-y-2 text-xs">
                <div className="flex justify-between text-muted-foreground">
                  <span>Tiket Wahana ({booking.participants}x)</span>
                  <span className="font-medium text-foreground">{formatIDR(booking.amount)}</span>
                </div>
                {booking.adminFee > 0 && (
                  <div className="flex justify-between text-muted-foreground">
                    <span>Biaya Layanan Platform</span>
                    <span className="font-medium text-foreground">{formatIDR(booking.adminFee)}</span>
                  </div>
                )}
                {booking.insuranceFee > 0 && (
                  <div className="flex justify-between text-muted-foreground">
                    <span>Premi Asuransi Wisata</span>
                    <span className="font-medium text-foreground">{formatIDR(booking.insuranceFee)}</span>
                  </div>
                )}
                <div className="pt-3 border-t border-border flex items-baseline justify-between">
                  <span className="font-display text-sm font-extrabold text-foreground">Total Tagihan</span>
                  <span className="font-display text-2xl font-black text-secondary">{formatIDR(booking.total)}</span>
                </div>
              </div>

              <div className="mt-5 flex items-start gap-2 rounded-xl bg-blue-500/10 p-3 text-[11px] text-blue-700 dark:text-blue-300">
                <ShieldCheck size={16} className="mt-0.5 shrink-0" />
                <p>Enkripsi 256-bit SSL. E-Tiket QR Anda akan langsung aktif setelah pembayaran terverifikasi.</p>
              </div>

              {/* Tombol Aksi Pembayaran */}
              <div className="mt-5 space-y-2.5">
                {selectedMethod === "midtrans" ? (
                  <Button
                    type="button"
                    onClick={handlePayWithMidtrans}
                    size="lg"
                    className="w-full h-12 rounded-xl font-bold text-sm bg-secondary hover:bg-secondary/90 shadow-md shadow-secondary/20 transition-all flex items-center justify-center gap-2"
                    disabled={isProcessing}
                  >
                    {isProcessing ? (
                      <><Loader2 className="h-4 w-4 animate-spin" /> Membuka Pembayaran...</>
                    ) : (
                      <><QrCode size={18} /> Bayar via Midtrans ({formatIDR(booking.total)})</>
                    )}
                  </Button>
                ) : selectedMethod === "simulate" ? (
                  <Button
                    type="button"
                    onClick={handleSimulatePayment}
                    size="lg"
                    className="w-full h-12 rounded-xl font-bold text-sm bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-600/20 transition-all flex items-center justify-center gap-2"
                    disabled={isProcessing}
                  >
                    {isProcessing ? (
                      <><Loader2 className="h-4 w-4 animate-spin" /> Mengonfirmasi Tiket...</>
                    ) : (
                      <><Sparkles size={18} /> Lunaskan via Simulasi Sandbox</>
                    )}
                  </Button>
                ) : (
                  <Button
                    type="button"
                    onClick={handleWhatsAppPayment}
                    size="lg"
                    className="w-full h-12 rounded-xl font-bold text-sm bg-[#25D366] hover:bg-[#1EBE5D] text-white shadow-md shadow-[#25D366]/20 transition-all flex items-center justify-center gap-2"
                  >
                    <MessageCircle size={18} /> Kirim Bukti via WhatsApp
                  </Button>
                )}

                <Link href={`/ticket/${booking.code}`} className="block">
                  <Button type="button" variant="ghost" className="w-full text-xs text-muted-foreground hover:text-foreground">
                    Bayar Nanti di Lokasi (Cash)
                  </Button>
                </Link>
              </div>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
