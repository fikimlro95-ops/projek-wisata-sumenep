import { Head, Link, usePage, router } from "@inertiajs/react";
import { ArrowLeft, CalendarDays, Clock, MapPin, Users, CheckCircle2, ShieldCheck, Waves, Wallet, CreditCard, ChevronRight } from "lucide-react";
import { QRCodeImage } from "@/components/ticket/QRCode";
import { TicketActions } from "@/components/ticket/TicketActions";
import { StatusBadge } from "@/components/dashboard/StatusBadge";
import { formatIDR, formatDateID } from "@/lib/utils";

export default function TicketPage({ booking, ticket, activity, review }: any) {
  const { auth } = usePage().props as any;
  const destination = activity?.destination;
  const partner = activity?.partner;
  const isOperator = auth?.user?.role === "PARTNER" || auth?.user?.role === "ADMIN";
  // Always use clean PANTAIGO:CODE format so scanner can always read it reliably
  const qrData = `PANTAIGO:${booking.code}`;
  const isPayOnSite = booking.status === "PENDING_PAYMENT";
  const isCompleted = booking.status === "COMPLETED";

  return (
    <div className="min-h-screen bg-muted/40 py-8 px-4 sm:px-6 lg:px-8">
      <Head title={`E-Ticket - ${booking.code}`} />

      <div className="mx-auto max-w-xl">
        {/* Back navigation */}
        <div className="mb-4 flex items-center justify-between">
          <Link
            href="/dashboard/bookings"
            className="inline-flex items-center gap-2 rounded-xl bg-card border border-border px-3.5 py-2 text-xs font-bold text-foreground transition hover:bg-muted"
          >
            <ArrowLeft size={14} /> Daftar Booking Saya
          </Link>
          <Link
            href="/dashboard"
            className="text-xs font-bold text-secondary hover:underline"
          >
            Ke Dashboard &rarr;
          </Link>
        </div>

        {/* E-Ticket Card */}
        <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-xl">
          {/* Header Banner */}
          <div className="gradient-ocean p-6 text-white text-center relative overflow-hidden">
            <div className="flex items-center justify-center gap-2 mb-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/20 backdrop-blur">
                <Waves size={18} className="text-white" />
              </span>
              <span className="font-display font-black text-xl tracking-wider">PANTAI<span className="text-accent">go</span></span>
            </div>
            <p className="text-xs uppercase tracking-widest font-bold opacity-80">Official E-Ticket & Boarding Pass</p>
            <h1 className="mt-2 font-display text-2xl font-black">{activity?.name || "Aktivitas Watersport"}</h1>
            {destination && (
              <p className="mt-1 text-xs opacity-90 flex items-center justify-center gap-1">
                <MapPin size={12} /> {destination.name}, {destination.city}
              </p>
            )}
          </div>

          {/* Ticket Body */}
          <div className="p-6 sm:p-8 space-y-6">
            {/* Status & Code */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-5">
              <div>
                <p className="text-xs text-muted-foreground uppercase font-semibold">Kode Booking</p>
                <p className="font-mono text-lg font-black text-foreground">{booking.code}</p>
                {ticket?.ticketCode && (
                  <p className="text-xs font-mono text-secondary font-bold">Tiket: {ticket.ticketCode}</p>
                )}
              </div>
              <div className="text-right">
                <StatusBadge status={booking.status} />
                <p className="mt-1 text-sm font-extrabold text-foreground">{formatIDR(booking.total)}</p>
              </div>
            </div>

            {/* Operator Quick Action (ACC / Check-in) */}
            {isOperator && !isCompleted && (
              <div className="rounded-2xl border-2 border-primary/40 bg-primary/10 p-4 text-foreground shadow-sm">
                <div className="flex items-center justify-between gap-3 flex-wrap">
                  <div>
                    <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-primary text-white">
                      Panel Petugas Loket / Operator
                    </span>
                    <p className="font-display font-extrabold text-sm mt-1 text-foreground">
                      {isPayOnSite ? "Status: Pembayaran di Lokasi (Cash / Tunai)" : "Status: Sudah Lunas Online"}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {isPayOnSite 
                        ? `Terima uang kas sebesar ${formatIDR(booking.total)} dari wisatawan, lalu klik tombol untuk konfirmasi & check-in.` 
                        : "Tiket telah dibayar lunas online. Klik tombol untuk validasi check-in naik wahana."}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      router.post('/partner/scanner/process', { code: booking.code }, {
                        preserveScroll: true,
                      });
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-primary text-white px-4 py-2.5 text-xs font-bold shadow-md hover:bg-primary/90 transition shrink-0"
                  >
                    <CheckCircle2 size={15} />
                    {isPayOnSite ? "Terima Kas & Check-In" : "Validasi & Check-In"}
                  </button>
                </div>
              </div>
            )}

            {/* Completed celebration & review banner */}
            {isCompleted && (
              <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-foreground">
                <div className="flex items-center gap-2 font-bold text-sm text-emerald-700 dark:text-emerald-300">
                  <CheckCircle2 size={18} className="text-emerald-500 shrink-0" />
                  Aktivitas Telah Selesai Dimainkan! 🎉
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  Tiket ini telah divalidasi oleh petugas loket/kapal. Terima kasih telah berpetualang bersama PantaiGo!
                </p>
                {review ? (
                  <div className="mt-3 rounded-xl bg-card p-3 border border-emerald-500/20 text-xs shadow-sm">
                    <p className="font-bold text-highlight flex items-center gap-1">
                      {"★".repeat(review.rating)} <span className="text-foreground">Ulasanmu telah terbit</span>
                    </p>
                    <p className="mt-1 text-muted-foreground italic">"{review.comment}"</p>
                  </div>
                ) : (
                  <div className="mt-3">
                    <Link
                      href={`/dashboard/reviews?booking=${booking.code}`}
                      className="inline-flex items-center gap-2 rounded-xl bg-secondary text-white px-4 py-2 text-xs font-bold shadow-md hover:bg-secondary/90 transition"
                    >
                      ⭐ Tulis Ulasan & Bagikan Pengalamanmu
                    </Link>
                  </div>
                )}
              </div>
            )}

            {/* Pay on site notice */}
            {isPayOnSite && (
              <div className="space-y-2.5">
                <div className="rounded-2xl border border-amber-500/40 bg-amber-500/10 p-3.5 text-xs text-amber-900 dark:text-amber-200 flex items-center gap-3">
                  <Wallet size={20} className="text-amber-600 dark:text-amber-400 shrink-0" />
                  <div>
                    <p className="font-bold">Opsi 1: Bayar di Lokasi (Cash)</p>
                    <p className="opacity-90 text-[11px] mt-0.5">
                      Tunjukkan QR code ini ke petugas kapal. Pembayaran sebesar <strong>{formatIDR(booking.total)}</strong> dapat dibayar langsung di dermaga saat check-in.
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-3 rounded-2xl border border-secondary/30 bg-secondary/10 p-3.5">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-secondary text-white shrink-0">
                      <CreditCard size={18} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-foreground">Opsi 2: Bayar Online Sekarang</p>
                      <p className="text-[11px] text-muted-foreground">Tersedia QRIS (GoPay, OVO, Dana) & Virtual Account via Midtrans.</p>
                    </div>
                  </div>
                  <Link
                    href={`/payment?booking=${booking.code}`}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 rounded-xl bg-secondary px-3.5 py-2 text-xs font-bold text-white shadow-sm hover:bg-secondary/90 transition shrink-0"
                  >
                    Bayar Online ({formatIDR(booking.total)}) <ChevronRight size={14} />
                  </Link>
                </div>
              </div>
            )}

            {/* QR Code Section */}
            <div className="flex flex-col items-center justify-center py-4 bg-muted/40 rounded-2xl border border-dashed border-border p-4 text-center">
              <div className="rounded-2xl bg-white p-4 shadow-md inline-block border border-neutral-200">
                <QRCodeImage payload={qrData} size={220} className="mx-auto" />
              </div>
              <p className="mt-3 text-sm font-black font-mono tracking-wider text-foreground">{booking.code}</p>
              <p className="text-xs font-bold text-foreground">Arahkan kamera scanner ke QR Code di atas</p>
              <p className="text-[11px] text-muted-foreground">Petugas loket/kapal akan memindai QR code ini untuk check-in pesanan Anda.</p>
            </div>

            {/* Schedule & Pax details */}
            <div className="grid grid-cols-2 gap-4 text-sm bg-muted/20 p-4 rounded-2xl border border-border">
              <div>
                <p className="text-xs text-muted-foreground font-semibold flex items-center gap-1">
                  <CalendarDays size={13} className="text-secondary" /> Tanggal
                </p>
                <p className="font-bold text-foreground mt-0.5">{formatDateID(booking.date, { withDay: true })}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-semibold flex items-center gap-1">
                  <Clock size={13} className="text-secondary" /> Waktu Slot
                </p>
                <p className="font-bold text-foreground mt-0.5">{booking.time} WIB</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-semibold flex items-center gap-1">
                  <Users size={13} className="text-secondary" /> Peserta
                </p>
                <p className="font-bold text-foreground mt-0.5">{booking.participants} Orang</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-semibold flex items-center gap-1">
                  <ShieldCheck size={13} className="text-accent" /> Asuransi
                </p>
                <p className="font-bold text-foreground mt-0.5">{booking.insurance ? "Termasuk (All-Risk)" : "Tidak"}</p>
              </div>
            </div>

            {/* Customer Details */}
            <div className="border-t border-border pt-4 text-xs space-y-1">
              <p className="text-muted-foreground">Nama Pemesan: <span className="font-bold text-foreground">{booking.contactName || booking.user?.name}</span></p>
              <p className="text-muted-foreground">Kontak: <span className="font-bold text-foreground">{booking.contactPhone}</span> • {booking.contactEmail}</p>
              {partner && (
                <div className="flex items-center gap-2 pt-1">
                  {partner.avatarUrl ? (
                    <img src={partner.avatarUrl} alt={partner.name} className="h-5 w-5 rounded-md object-cover border border-border shrink-0" />
                  ) : null}
                  <p className="text-muted-foreground">Operator: <span className="font-bold text-foreground">{partner.name}</span></p>
                </div>
              )}
            </div>

            {/* Ticket Actions: Print, Share, Calendar */}
            <TicketActions
              code={booking.code}
              title={activity?.name || "Aktivitas"}
              date={booking.date}
              time={booking.time}
              location={destination ? `${destination.name}, ${destination.city}` : "Lokasi Aktivitas"}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
