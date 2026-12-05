"use client";

import { useMemo, useState } from "react";
import { router, useForm } from "@inertiajs/react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, Info, Loader2, ChevronRight, Users, Phone, Mail, User } from "lucide-react";
import { toast } from "sonner";
import { Button, Input, Label, Textarea, Card } from "@/components/ui/primitives";
import { formatIDR } from "@/lib/utils";

const ADMIN_FEE = 3000;
const INSURANCE_FEE_PER_PAX = 5000;

interface Props {
  activity: { id: string; name: string; image: string; price: number; slug: string; destinationName: string };
  slot: { date: string; time: string };
  initialPax: number;
  user: { name: string; email: string };
}

export function BookingForm({ activity, slot, initialPax, user }: Props) {
  const { data, setData, post, processing, errors } = useForm({
    activityId: activity.id,
    date: slot.date,
    time: slot.time,
    participants: Math.max(1, initialPax),
    contactName: user.name,
    contactPhone: "",
    contactEmail: user.email,
    notes: "",
    insurance: true
  });

  const amount = activity.price * data.participants;
  const insuranceFee = data.insurance ? INSURANCE_FEE_PER_PAX * data.participants : 0;
  const total = amount + ADMIN_FEE + insuranceFee;

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!data.contactName.trim() || data.contactPhone.trim().length < 9) {
      toast.error("Lengkapi nama & nomor telepon (min. 9 digit)");
      return;
    }
    const text = `Halo Admin PANTAIgo, saya memesan tiket ${activity.name} untuk ${data.participants} orang pada ${slot.date}. Total yang harus ditransfer: *${formatIDR(total)}*. Mohon panduan pembayarannya.`;
    window.open(`https://wa.me/6289501943441?text=${encodeURIComponent(text)}`, "_blank");

    post('/booking', {
      onError: (err: Record<string, string>) => {
         toast.error(err.message || "Gagal membuat booking, periksa form!");
      }
    });
  }

  return (
    <form onSubmit={submit} className="mt-8 grid gap-8 lg:grid-cols-[1fr_340px]">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }} className="space-y-6">
        {/* participants */}
        <Card className="p-6">
          <h2 className="flex items-center gap-2 font-display text-base font-extrabold"><Users size={17} className="text-secondary" /> Jumlah Peserta</h2>
          <div className="mt-4 flex items-center gap-4">
            <button type="button" onClick={() => setData("participants", Math.max(1, data.participants - 1))}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-muted font-display text-xl font-extrabold transition hover:bg-secondary/10 disabled:opacity-40"
              disabled={data.participants <= 1} aria-label="Kurangi peserta">−</button>
            <span className="w-10 text-center font-display text-2xl font-extrabold">{data.participants}</span>
            <button type="button" onClick={() => setData("participants", Math.min(20, data.participants + 1))}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-muted font-display text-xl font-extrabold transition hover:bg-secondary/10 disabled:opacity-40"
              disabled={data.participants >= 20} aria-label="Tambah peserta">+</button>
            <span className="text-xs text-muted-foreground">orang</span>
          </div>
        </Card>

        {/* contact */}
        <Card className="p-6">
          <h2 className="font-display text-base font-extrabold">Data Pemesan</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="contactName"><span className="inline-flex items-center gap-1"><User size={11} /> Nama lengkap</span></Label>
              <Input id="contactName" value={data.contactName} onChange={(e) => setData("contactName", e.target.value)} placeholder="cth. Rizky Pratama" required />
            </div>
            <div>
              <Label htmlFor="contactPhone"><span className="inline-flex items-center gap-1"><Phone size={11} /> No. WhatsApp</span></Label>
              <Input id="contactPhone" value={data.contactPhone} onChange={(e) => setData("contactPhone", e.target.value.replace(/\D/g, ''))} placeholder="08xxxxxxxxxx" inputMode="tel" required />
              <p className="mt-1 text-[10px] text-muted-foreground">*Hanya bisa diisi angka</p>
            </div>
            <div className="sm:col-span-2">
              <Label htmlFor="contactEmail"><span className="inline-flex items-center gap-1"><Mail size={11} /> Email e-ticket</span></Label>
              <Input id="contactEmail" type="email" value={data.contactEmail} onChange={(e) => setData("contactEmail", e.target.value)} required />
            </div>
            <div className="sm:col-span-2">
              <Label htmlFor="notes">Catatan untuk operator (opsional)</Label>
              <Textarea id="notes" value={data.notes} onChange={(e) => setData("notes", e.target.value)} rows={2} placeholder="cth. Datang 30 menit sebelum jadwal" maxLength={300} />
            </div>
          </div>
        </Card>

        {/* insurance */}
        <Card className={`relative overflow-hidden p-6 transition ${data.insurance ? "border-accent/60" : ""}`}>
          <label className="flex cursor-pointer items-start gap-4">
            <input type="checkbox" checked={data.insurance} onChange={(e) => setData("insurance", e.target.checked)} className="peer sr-only" />
            <span className={`mt-0.5 flex h-6 w-11 shrink-0 items-center rounded-full p-0.5 transition peer-checked:bg-accent ${data.insurance ? "bg-accent" : "bg-border"}`}>
              <motion.span layout className={`h-5 w-5 rounded-full bg-white shadow ${data.insurance ? "ml-auto" : ""}`} />
            </span>
            <span>
              <span className="flex items-center gap-2 font-display text-base font-extrabold">
                <ShieldCheck size={17} className="text-accent" /> Tambah Perlindungan Aktivitas
                <span className="rounded-full bg-accent/15 px-2 py-0.5 text-[10px] font-extrabold text-[#0a9d78] dark:text-accent">Rp5.000/orang</span>
              </span>
              <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">
                Ganti rugi hingga Rp10.000.000 jika aktivitas dibatalkan karena cuaca, cedera saat aktivitas,
                atau kehilangan gear sewaan. Klik untuk detail klaim di halaman bantuan.
              </span>
            </span>
          </label>
        </Card>
      </motion.div>

      {/* summary */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, delay: 0.1 }}>
        <Card className="sticky top-24 overflow-hidden">
          <div className="relative h-28">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={activity.image} alt={activity.name} className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-2.5 left-4 text-white">
              <p className="font-display text-sm font-extrabold">{activity.name}</p>
              <p className="text-xs text-white/80">{activity.destinationName}</p>
            </div>
          </div>
          <div className="space-y-2.5 p-5 text-sm">
            <div className="flex justify-between"><span className="text-muted-foreground">Aktivitas × {data.participants}</span><span className="font-bold">{formatIDR(amount)}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Biaya admin</span><span className="font-bold">{formatIDR(ADMIN_FEE)}</span></div>
            {data.insurance && <div className="flex justify-between"><span className="text-muted-foreground">Perlindungan</span><span className="font-bold">{formatIDR(insuranceFee)}</span></div>}
            <div className="flex justify-between border-t border-dashed border-border pt-3 text-base">
              <span className="font-extrabold">Total</span><span className="font-display font-extrabold text-secondary">{formatIDR(total)}</span>
            </div>
            <p className="flex items-start gap-1.5 rounded-xl bg-secondary/8 p-2.5 text-[11px] leading-relaxed text-muted-foreground">
              <Info size={13} className="mt-0.5 shrink-0 text-secondary" />
              Refund 100% jika dibatalkan karena cuaca buruk sesuai kebijakan.
            </p>
            <Button type="submit" size="lg" className="w-full" disabled={processing}>
              {processing ? <><Loader2 size={17} className="animate-spin" /> Sedang Mengarahkan…</> : <>Booking & Lanjut WA <ChevronRight size={16} /></>}
            </Button>
          </div>
        </Card>
      </motion.div>
    </form>
  );
}
