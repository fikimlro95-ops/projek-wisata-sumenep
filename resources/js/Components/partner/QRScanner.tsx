"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { ScanLine, Camera, Keyboard, CheckCircle2, XCircle, Loader2, RotateCcw } from "lucide-react";
import { toast } from "sonner";
import { Card, Button, Input, Badge } from "@/components/ui/primitives";
import { formatDateID } from "@/lib/utils";

interface VerifyResult {
  valid: boolean;
  reason?: string | null;
  booking?: {
    code: string; customerName?: string; activityName?: string; date?: string;
    time?: string; participants?: number; status?: string; insurance?: boolean;
  } | null;
}

type Mode = "idle" | "scanning" | "result";

export function QRScanner({ operatorName }: { operatorName: string }) {
  const [mode, setMode] = useState<Mode>("idle");
  const [manual, setManual] = useState("");
  const [result, setResult] = useState<VerifyResult | null>(null);
  const [checking, setChecking] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number>(0);

  const stopCamera = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
  }, []);

  useEffect(() => () => stopCamera(), [stopCamera]);

  const verify = useCallback(async (code: string) => {
    stopCamera();
    setMode("result");
    setChecking(true);
    try {
      const res = await fetch("/api/tickets/verify", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      });
      const data: VerifyResult = await res.json();
      setResult(data);
      if (data.valid) toast.success("Tiket valid ✓");
    } catch {
      setResult({ valid: false, reason: "network" });
    } finally {
      setChecking(false);
    }
  }, [stopCamera]);

  const startCamera = useCallback(async () => {
    setResult(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
      streamRef.current = stream;
      setMode("scanning");
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      const w = window as unknown as {
        BarcodeDetector?: new (o: { formats: string[] }) => { detect: (s: CanvasImageSource) => Promise<{ rawValue: string }[]> };
      };
      const detector = w.BarcodeDetector ? new w.BarcodeDetector({ formats: ["qr_code"] }) : null;

      const tick = async () => {
        if (!streamRef.current || !ctx || !videoRef.current) return;
        if (videoRef.current.readyState === videoRef.current.HAVE_ENOUGH_DATA) {
          canvas.width = videoRef.current.videoWidth;
          canvas.height = videoRef.current.videoHeight;
          ctx.drawImage(videoRef.current, 0, 0);
          if (detector) {
            const hits = await detector.detect(canvas);
            if (hits.length > 0) { verify(hits[0].rawValue); return; }
          } else {
            // fallback: jsQR dynamic import
            const mod = await import("jsqr").catch(() => null);
            if (mod) {
              const jsQR = (mod as { default?: unknown }).default ?? mod;
              const img = ctx.getImageData(0, 0, canvas.width, canvas.height);
              const hit = (jsQR as (d: ImageData, w: number, h: number) => { data: string } | null)(img, canvas.width, canvas.height);
              if (hit) { verify(hit.data); return; }
            }
          }
        }
        rafRef.current = requestAnimationFrame(tick);
      };
      rafRef.current = requestAnimationFrame(tick);
    } catch {
      toast.error("Kamera tidak tersedia — gunakan input manual");
      setMode("idle");
    }
  }, [verify]);

  async function checkIn() {
    if (!result?.booking?.code) return;
    setChecking(true);
    const res = await fetch("/api/tickets/checkin", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code: result.booking.code }),
    });
    const data = await res.json();
    setChecking(false);
    if (res.ok) { toast.success(`Check-in ${result.booking.code} berhasil 🎉`); setResult(null); setMode("idle"); }
    else toast.error(data.reason === "already_used" ? "Tiket sudah pernah dipakai" : "Check-in gagal");
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
      <Card className="overflow-hidden">
        <div className="relative aspect-[4/3] bg-dark">
          {/* scan frame */}
          {mode === "idle" && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-8 text-center text-white">
              <span className="flex h-20 w-20 items-center justify-center rounded-full bg-white/10"><ScanLine size={36} className="text-accent" /></span>
              <p className="max-w-xs text-sm text-white/70">
                Kamera siap memindai QR e-ticket wisatawan. Bisa juga pakai input manual di samping.
              </p>
              <Button onClick={startCamera}><Camera size={16} /> Mulai Scan</Button>
            </div>
          )}
          {mode === "scanning" && (
            <>
              <video ref={videoRef} className="h-full w-full object-cover" muted playsInline />
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden>
                <div className="relative h-56 w-56 rounded-3xl border-2 border-accent shadow-[0_0_0_9999px_rgba(4,22,29,0.55)]">
                  <span className="absolute -left-1 -top-1 h-7 w-7 rounded-tl-2xl border-l-4 border-t-4 border-accent" />
                  <span className="absolute -right-1 -top-1 h-7 w-7 rounded-tr-2xl border-r-4 border-t-4 border-accent" />
                  <span className="absolute -bottom-1 -left-1 h-7 w-7 rounded-bl-2xl border-b-4 border-l-4 border-accent" />
                  <span className="absolute -bottom-1 -right-1 h-7 w-7 rounded-br-2xl border-b-4 border-r-4 border-accent" />
                  <span className="absolute inset-x-6 top-1/2 h-0.5 animate-pulse-soft bg-accent" />
                </div>
              </div>
              <button onClick={() => { stopCamera(); setMode("idle"); }} className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-black/50 text-white" aria-label="Stop kamera">
                <XCircle size={18} />
              </button>
            </>
          )}
          {mode === "result" && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-8 text-center text-white">
              {checking ? (
                <Loader2 size={44} className="animate-spin text-accent" />
              ) : result?.valid ? (
                <>
                  <CheckCircle2 size={64} className="text-accent" />
                  <p className="font-display text-2xl font-extrabold">✓ TICKET VALID</p>
                  <p className="font-mono text-sm text-white/70">{result.booking?.code}</p>
                </>
              ) : (
                <>
                  <XCircle size={64} className="text-destructive" />
                  <p className="font-display text-2xl font-extrabold">✕ TICKET TIDAK VALID</p>
                  <p className="text-sm text-white/70">
                    {result?.reason === "not_found" ? "Tiket tidak ditemukan di sistem" :
                     result?.reason === "already_used" ? "Tiket sudah pernah di-check-in" :
                     result?.reason === "cancelled" ? "Booking sudah dibatalkan/di-refund" :
                     result?.reason === "expired" ? "Tiket sudah kadaluarsa" : "Terjadi kesalahan, coba lagi"}
                  </p>
                </>
              )}
              <Button variant="outline" className="mt-2 border-white/30 bg-white/10 text-white hover:bg-white/20" onClick={() => { setResult(null); setMode("idle"); }}>
                <RotateCcw size={15} /> Scan Lagi
              </Button>
            </div>
          )}
        </div>
        <div className="flex items-center justify-between px-5 py-3.5 text-xs text-muted-foreground">
          <span>Operator: <strong className="text-foreground">{operatorName}</strong></span>
          <span>Sesi aman · verifikasi server-side</span>
        </div>
      </Card>

      <div className="space-y-4">
        {/* manual input */}
        <Card className="p-5">
          <h3 className="flex items-center gap-2 font-display text-sm font-extrabold"><Keyboard size={15} className="text-secondary" /> Input Manual</h3>
          <p className="mt-1 text-xs text-muted-foreground">Masukkan kode tiket (cth. PG-2026-KX7TQP) bila QR rusak.</p>
          <form
            onSubmit={(e) => { e.preventDefault(); if (manual.trim().length >= 4) verify(manual.trim()); }}
            className="mt-3 flex gap-2"
          >
            <Input value={manual} onChange={(e) => setManual(e.target.value.toUpperCase())} placeholder="PG-2026-XXXXXX" className="font-mono" />
            <Button type="submit" size="md" className="shrink-0">Cek</Button>
          </form>
        </Card>

        {/* result detail */}
        {result?.valid && result.booking && (
          <Card className="p-5">
            <h3 className="font-display text-sm font-extrabold">Detail Pemesan</h3>
            <dl className="mt-3 space-y-2 text-sm">
              <div className="flex justify-between gap-3"><dt className="text-muted-foreground">Nama</dt><dd className="font-bold">{result.booking.customerName}</dd></div>
              <div className="flex justify-between gap-3"><dt className="text-muted-foreground">Aktivitas</dt><dd className="font-bold text-right">{result.booking.activityName}</dd></div>
              <div className="flex justify-between gap-3"><dt className="text-muted-foreground">Tanggal</dt><dd className="font-bold">{result.booking.date ? formatDateID(result.booking.date) : "-"}</dd></div>
              <div className="flex justify-between gap-3"><dt className="text-muted-foreground">Jam</dt><dd className="font-bold">{result.booking.time}</dd></div>
              <div className="flex justify-between gap-3"><dt className="text-muted-foreground">Peserta</dt><dd className="font-bold">{result.booking.participants} orang</dd></div>
              <div className="flex justify-between gap-3"><dt className="text-muted-foreground">Asuransi</dt><dd className="font-bold">{result.booking.insurance ? "✓ Aktif" : "—"}</dd></div>
            </dl>
            <Button className="mt-4 w-full" onClick={checkIn} disabled={checking}>
              {checking ? "Memproses…" : <><CheckCircle2 size={15} /> Check In</>}
            </Button>
          </Card>
        )}
      </div>
    </div>
  );
}
