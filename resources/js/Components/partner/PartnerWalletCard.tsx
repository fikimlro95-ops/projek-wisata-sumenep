"use client";

import { useState } from "react";
import { router, Link } from "@inertiajs/react";
import {
  Wallet, ArrowDownToLine, Landmark, Clock, CheckCircle2,
  AlertCircle, Loader2, Sparkles, X, History, ExternalLink, ArrowRight
} from "lucide-react";
import { Card, Button, Badge } from "@/components/ui/primitives";
import { formatIDR } from "@/lib/utils";
import { toast } from "sonner";

interface PartnerWalletCardProps {
  partner: any;
  stats: {
    availableBalance?: number;
    totalWithdrawn?: number;
    totalRevenue?: number;
    [key: string]: any;
  };
  withdrawals?: Array<{
    id: string;
    referenceCode: string;
    amount: number;
    netAmount: number;
    bankName: string;
    bankAccountNumber: string;
    bankAccountName: string;
    status: string;
    notes?: string;
    disbursedAt?: string;
    created_at?: string;
  }>;
}

export function PartnerWalletCard({ partner, stats, withdrawals = [] }: PartnerWalletCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [amount, setAmount] = useState<number | string>("");
  const [isProcessing, setIsProcessing] = useState(false);

  const availableBalance = stats?.availableBalance ?? 0;
  const totalWithdrawn = stats?.totalWithdrawn ?? 0;
  const totalRevenue = stats?.totalRevenue ?? 0;

  const hasBankAccount = Boolean(partner?.bankAccountNumber && partner?.bankName);

  const handleQuickAmount = (val: number) => {
    if (val > availableBalance) {
      setAmount(availableBalance);
    } else {
      setAmount(val);
    }
  };

  const handleWithdrawSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const numAmount = Number(amount);
    if (!numAmount || numAmount < 10000) {
      return toast.error("Minimal penarikan saldo adalah Rp 10.000!");
    }

    if (numAmount > availableBalance) {
      return toast.error("Nominal penarikan melebihi saldo yang tersedia!");
    }

    if (!hasBankAccount) {
      return toast.error("Silakan lengkapi nomor rekening Anda di profil terlebih dahulu!");
    }

    setIsProcessing(true);
    router.post(
      route("partner.withdraw"),
      { amount: numAmount },
      {
        preserveScroll: true,
        onSuccess: () => {
          setIsModalOpen(false);
          setAmount("");
          toast.success(`⚡ Berhasil! Dana sebesar ${formatIDR(numAmount)} telah ditransfer otomatis ke rekening Anda.`);
        },
        onError: (errors) => {
          toast.error(errors.message || "Gagal memproses penarikan saldo.");
        },
        onFinish: () => {
          setIsProcessing(false);
        },
      }
    );
  };

  return (
    <>
      <Card className="mt-8 overflow-hidden border border-primary/20 shadow-lg">
        {/* Header Banner */}
        <div className="bg-gradient-to-r from-primary/15 via-primary/5 to-transparent p-6 border-b border-border">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-white shadow-md shadow-primary/25">
                <Wallet size={24} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="font-display font-extrabold text-lg text-foreground">Dompet Saldo & Pencairan Dana Otomatis</h2>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                    <Sparkles size={11} /> Real-time Transfer
                  </span>
                </div>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Bagi hasil 88% penjualan tiket online ditampung di sini dan dapat dicairkan langsung ke rekening bank Anda.
                </p>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsHistoryOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-card px-3.5 py-2 text-xs font-bold text-foreground shadow-sm hover:bg-muted transition cursor-pointer"
              >
                <History size={14} className="text-muted-foreground" />
                Riwayat Pencairan ({withdrawals.length})
              </button>

              <button
                type="button"
                onClick={() => {
                  if (!hasBankAccount) {
                    toast.error("Silakan atur nomor rekening bank Anda di profil sebelum menarik dana!");
                    return;
                  }
                  setIsModalOpen(true);
                }}
                disabled={availableBalance < 10000}
                className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-xs font-bold text-white shadow-md shadow-primary/20 hover:brightness-105 transition disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                <ArrowDownToLine size={15} />
                Tarik Dana Sekarang
              </button>
            </div>
          </div>
        </div>

        {/* Content Grid */}
        <div className="p-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 items-center">
          {/* 1. Saldo Siap Tarik */}
          <div className="space-y-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Saldo Siap Dicairkan</span>
            <div className="font-display font-extrabold text-2xl lg:text-3xl text-emerald-600 dark:text-emerald-400">
              {formatIDR(availableBalance)}
            </div>
            <p className="text-[11px] text-muted-foreground">
              {availableBalance >= 10000 ? "✓ Dapat ditarik kapan saja" : "Min. penarikan Rp 10.000"}
            </p>
          </div>

          {/* 2. Total Pernah Dicairkan */}
          <div className="space-y-1 sm:border-l sm:border-border sm:pl-6">
            <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Total Sudah Ditransfer</span>
            <div className="font-display font-extrabold text-xl text-foreground">
              {formatIDR(totalWithdrawn)}
            </div>
            <p className="text-[11px] text-muted-foreground">
              {withdrawals.length} kali penarikan sukses
            </p>
          </div>

          {/* 3. Total Akumulasi Omzet */}
          <div className="space-y-1 sm:border-l sm:border-border sm:pl-6">
            <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Akumulasi Hak Mitra (88%)</span>
            <div className="font-display font-extrabold text-xl text-foreground">
              {formatIDR(totalRevenue)}
            </div>
            <p className="text-[11px] text-muted-foreground">Dari seluruh tiket lunas & selesai</p>
          </div>

          {/* 4. Rekening Penerima */}
          <div className="rounded-2xl bg-muted/30 p-3.5 border border-border/60 space-y-1.5 lg:border-l lg:border-border lg:pl-4">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-muted-foreground flex items-center gap-1">
                <Landmark size={12} className="text-primary" /> Rekening Tujuan
              </span>
              <Link href="/partner/profile" className="text-[10px] font-bold text-primary hover:underline flex items-center gap-0.5">
                Ubah <ArrowRight size={10} />
              </Link>
            </div>

            {hasBankAccount ? (
              <div>
                <p className="font-bold text-xs text-foreground truncate">
                  <span className="text-secondary">{partner.bankName}</span> • <span className="font-mono">{partner.bankAccountNumber}</span>
                </p>
                <p className="text-[11px] text-muted-foreground truncate">
                  a.n {partner.bankAccountName || partner.ownerName}
                </p>
              </div>
            ) : (
              <div className="rounded-xl bg-amber-500/10 p-2 border border-amber-500/20">
                <p className="text-[11px] font-bold text-amber-600 dark:text-amber-400 flex items-center gap-1">
                  <AlertCircle size={12} /> Rekening belum diatur
                </p>
                <Link href="/partner/profile" className="text-[10px] text-amber-700 dark:text-amber-300 underline font-bold mt-0.5 block">
                  Atur nomor rekening sekarang &rarr;
                </Link>
              </div>
            )}
          </div>
        </div>
      </Card>

      {/* MODAL TARIK DANA */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="w-full max-w-lg rounded-3xl bg-card border border-border p-6 shadow-2xl relative">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="absolute top-5 right-5 text-muted-foreground hover:text-foreground cursor-pointer"
            >
              <X size={20} />
            </button>

            <div className="flex items-center gap-3 mb-5">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-white shadow-md">
                <ArrowDownToLine size={22} />
              </div>
              <div>
                <h3 className="font-display font-extrabold text-lg text-foreground">Tarik Dana ke Rekening</h3>
                <p className="text-xs text-muted-foreground">Transfer otomatis instan ke rekening bank Anda.</p>
              </div>
            </div>

            {/* Info Saldo & Rekening */}
            <div className="rounded-2xl bg-muted/40 p-4 border border-border mb-5 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Saldo Tersedia:</span>
                <span className="font-display font-extrabold text-base text-emerald-600 dark:text-emerald-400">
                  {formatIDR(availableBalance)}
                </span>
              </div>
              <div className="pt-2 border-t border-border flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Rekening Tujuan:</span>
                <span className="font-bold text-foreground text-right">
                  {partner.bankName} - {partner.bankAccountNumber}<br />
                  <span className="text-[11px] font-normal text-muted-foreground">a.n {partner.bankAccountName || partner.ownerName}</span>
                </span>
              </div>
            </div>

            <form onSubmit={handleWithdrawSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-foreground mb-1.5">
                  Nominal Penarikan (Rp)
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 font-bold text-xs text-muted-foreground">
                    Rp
                  </span>
                  <input
                    type="number"
                    min="10000"
                    max={availableBalance}
                    step="1000"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="Contoh: 100000"
                    className="w-full rounded-2xl border border-input bg-background pl-10 pr-4 py-2.5 text-sm font-bold text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                    required
                  />
                </div>
              </div>

              {/* Quick Amount Buttons */}
              <div className="flex flex-wrap gap-2">
                {[50000, 100000, 250000, 500000].map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => handleQuickAmount(val)}
                    disabled={availableBalance < val}
                    className="rounded-xl border border-border bg-card px-3 py-1.5 text-xs font-bold text-foreground shadow-sm hover:border-primary hover:text-primary transition disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                  >
                    {formatIDR(val)}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setAmount(availableBalance)}
                  disabled={availableBalance < 10000}
                  className="rounded-xl bg-secondary/10 border border-secondary/20 px-3 py-1.5 text-xs font-bold text-secondary hover:bg-secondary/20 transition disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer ml-auto"
                >
                  Tarik Semua Saldo
                </button>
              </div>

              {/* Rincian Potongan */}
              <div className="rounded-xl bg-primary/5 p-3 text-[11px] text-muted-foreground space-y-1 border border-primary/10">
                <div className="flex justify-between">
                  <span>Biaya Transfer Antar-Bank:</span>
                  <span className="font-bold text-emerald-600 dark:text-emerald-400">Rp 0 (Ditanggung PantaiGo)</span>
                </div>
                <div className="flex justify-between">
                  <span>Estimasi Masuk Rekening:</span>
                  <span className="font-bold text-foreground">Instan (Real-time Transfer)</span>
                </div>
              </div>

              <div className="pt-2 flex gap-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsModalOpen(false)}
                  disabled={isProcessing}
                  className="flex-1 text-xs"
                >
                  Batal
                </Button>
                <Button
                  type="submit"
                  disabled={isProcessing || !amount || Number(amount) < 10000 || Number(amount) > availableBalance}
                  className="flex-1 text-xs font-bold gap-1.5 bg-primary hover:brightness-105 text-white"
                >
                  {isProcessing ? <Loader2 size={14} className="animate-spin" /> : <CheckCircle2 size={15} />}
                  {isProcessing ? "Mentransfer..." : "Konfirmasi & Tarik Otomatis"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL RIWAYAT PENARIKAN */}
      {isHistoryOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="w-full max-w-2xl rounded-3xl bg-card border border-border p-6 shadow-2xl relative max-h-[85vh] flex flex-col">
            <button
              type="button"
              onClick={() => setIsHistoryOpen(false)}
              className="absolute top-5 right-5 text-muted-foreground hover:text-foreground cursor-pointer"
            >
              <X size={20} />
            </button>

            <div className="flex items-center gap-3 mb-4 shrink-0">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-secondary text-white shadow-md">
                <History size={22} />
              </div>
              <div>
                <h3 className="font-display font-extrabold text-lg text-foreground">Riwayat Pencairan Dana</h3>
                <p className="text-xs text-muted-foreground">Catatan seluruh transaksi transfer otomatis yang telah dilakukan.</p>
              </div>
            </div>

            <div className="overflow-y-auto space-y-3 flex-1 pr-1">
              {withdrawals.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground text-xs">
                  <p>Belum ada riwayat penarikan dana.</p>
                </div>
              ) : (
                withdrawals.map((w) => (
                  <div
                    key={w.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl bg-muted/20 border border-border"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-primary">{w.referenceCode}</span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                          <CheckCircle2 size={10} /> {w.status === "SUCCESS" ? "DITRANSFER (BERHASIL)" : w.status}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">
                        Ke: <strong>{w.bankName}</strong> ({w.bankAccountNumber}) a.n {w.bankAccountName}
                      </p>
                      <p className="text-[11px] text-muted-foreground mt-0.5">
                        Waktu: {w.disbursedAt || w.created_at || "-"}
                      </p>
                    </div>

                    <div className="text-left sm:text-right shrink-0">
                      <span className="font-display font-extrabold text-base text-emerald-600 dark:text-emerald-400">
                        {formatIDR(w.netAmount || w.amount)}
                      </span>
                      <p className="text-[10px] text-muted-foreground">Biaya transfer: Rp 0</p>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="pt-4 mt-2 border-t border-border flex justify-end shrink-0">
              <Button size="sm" variant="outline" onClick={() => setIsHistoryOpen(false)} className="text-xs">
                Tutup
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
