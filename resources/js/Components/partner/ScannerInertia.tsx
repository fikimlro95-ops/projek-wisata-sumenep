"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { router, usePage } from "@inertiajs/react";
import {
  ScanLine,
  Camera,
  Keyboard,
  CheckCircle2,
  XCircle,
  Loader2,
  RotateCcw,
  AlertTriangle,
  Upload,
  SwitchCamera,
  Volume2,
} from "lucide-react";
import { toast } from "sonner";
import jsQR from "jsqr";
import { Card, Button, Input } from "@/components/ui/primitives";

type Mode = "idle" | "scanning";

interface CameraDevice {
  deviceId: string;
  label: string;
}

function playScanBeep() {
  try {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(880, ctx.currentTime); // 880Hz (A5)
    gain.gain.setValueAtTime(0.2, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.18);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.18);
  } catch {
    // Ignore audio permission or playback restrictions
  }
}

export function ScannerInertia({ operatorName }: { operatorName: string }) {
  const { flash, errors } = usePage().props as any;
  const [inputCode, setInputCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<Mode>("idle");
  const [lastResult, setLastResult] = useState<{ type: "success" | "error"; message: string } | null>(null);

  const [cameras, setCameras] = useState<CameraDevice[]>([]);
  const [selectedDeviceId, setSelectedDeviceId] = useState<string>("");

  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number>(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const stopCamera = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
  }, []);

  useEffect(() => () => stopCamera(), [stopCamera]);

  // Load available camera devices
  const updateCameraList = useCallback(async () => {
    if (!navigator.mediaDevices?.enumerateDevices) return;
    try {
      const devices = await navigator.mediaDevices.enumerateDevices();
      const videoInputs = devices
        .filter((d) => d.kind === "videoinput")
        .map((d, idx) => ({
          deviceId: d.deviceId,
          label: d.label || `Kamera ${idx + 1}`,
        }));
      setCameras(videoInputs);
      if (videoInputs.length > 0 && !selectedDeviceId) {
        setSelectedDeviceId(videoInputs[0].deviceId);
      }
    } catch {
      // Ignore enumeration error
    }
  }, [selectedDeviceId]);

  // Handle flash and errors from server response
  useEffect(() => {
    if (flash?.success) {
      toast.success(flash.success);
      setLastResult({ type: "success", message: flash.success });
      setMode("idle");
      setInputCode("");
    }
    if (errors?.message) {
      toast.error(errors.message);
      setLastResult({ type: "error", message: errors.message });
      setMode("idle");
    }
  }, [flash, errors]);

  const verify = useCallback(
    (scanCode: string) => {
      const clean = scanCode.trim();
      if (!clean) {
        toast.error("Kode tiket tidak boleh kosong");
        return;
      }

      playScanBeep();
      stopCamera();
      setLoading(true);
      setLastResult(null);

      router.post(
        "/partner/scanner/process",
        { code: clean },
        {
          preserveScroll: true,
          onFinish: () => setLoading(false),
          onError: (err: any) => {
            setLoading(false);
            const msg = err.message || "Gagal memvalidasi tiket di sistem.";
            toast.error(msg);
            setLastResult({ type: "error", message: msg });
          },
        }
      );
    },
    [stopCamera]
  );

  const startCamera = useCallback(
    async (overrideDeviceId?: string) => {
      try {
        stopCamera();
        setLastResult(null);

        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
          toast.error("Browser memblokir kamera. Gunakan HTTPS atau localhost untuk membuka kamera.");
          setMode("idle");
          return;
        }

        const targetDeviceId = overrideDeviceId || selectedDeviceId;
        const videoConstraints: MediaTrackConstraints = targetDeviceId
          ? { deviceId: { exact: targetDeviceId } }
          : { facingMode: { ideal: "environment" } };

        let stream: MediaStream;
        try {
          stream = await navigator.mediaDevices.getUserMedia({
            video: videoConstraints,
          });
        } catch {
          // Fallback tanpa constraint jika deviceId tertentu bermasalah
          stream = await navigator.mediaDevices.getUserMedia({
            video: true,
          });
        }

        streamRef.current = stream;
        setMode("scanning");

        // Perbarui daftar nama kamera setelah izin diberikan
        await updateCameraList();

        setTimeout(async () => {
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
            try {
              await videoRef.current.play();
            } catch {
              // Ignore play error
            }
          }
        }, 100);

        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d", { willReadFrequently: true });
        let lastScanTimestamp = 0;

        const tick = (timestamp: number) => {
          if (!streamRef.current || !ctx || !videoRef.current) return;

          const video = videoRef.current;
          if (video.readyState === video.HAVE_ENOUGH_DATA) {
            // Scan setiap ~80ms (sekitar 12 frame per detik) agar tidak membebani CPU
            if (timestamp - lastScanTimestamp >= 80) {
              lastScanTimestamp = timestamp;

              // Scale ke max width 640px untuk kecepatan dan ketajaman jsQR optimal
              const maxDim = 640;
              let w = video.videoWidth || 640;
              let h = video.videoHeight || 480;
              if (w > maxDim) {
                h = Math.round((h * maxDim) / w);
                w = maxDim;
              }

              if (canvas.width !== w || canvas.height !== h) {
                canvas.width = w;
                canvas.height = h;
              }

              ctx.drawImage(video, 0, 0, w, h);
              const imgData = ctx.getImageData(0, 0, w, h);

              try {
                // Pass imgData.data (Uint8ClampedArray)
                const code = jsQR(imgData.data, imgData.width, imgData.height, {
                  inversionAttempts: "attemptBoth",
                });

                if (code && code.data && code.data.trim()) {
                  verify(code.data.trim());
                  return;
                }
              } catch {
                // Ignore per-frame decode error
              }
            }
          }

          rafRef.current = requestAnimationFrame(tick);
        };

        rafRef.current = requestAnimationFrame(tick);
      } catch {
        toast.error("Kamera tidak dapat diakses — silakan gunakan input kode manual atau unggah foto QR di bawah.");
        setMode("idle");
      }
    },
    [selectedDeviceId, stopCamera, updateCameraList, verify]
  );

  const handleDeviceChange = (deviceId: string) => {
    setSelectedDeviceId(deviceId);
    if (mode === "scanning") {
      startCamera(deviceId);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const c = document.createElement("canvas");
        const maxDim = 800;
        let w = img.width;
        let h = img.height;
        if (w > maxDim) {
          h = Math.round((h * maxDim) / w);
          w = maxDim;
        }
        c.width = w;
        c.height = h;
        const context = c.getContext("2d", { willReadFrequently: true });
        if (context) {
          context.drawImage(img, 0, 0, w, h);
          const imgData = context.getImageData(0, 0, w, h);
          try {
            const hit = jsQR(imgData.data, imgData.width, imgData.height, {
              inversionAttempts: "attemptBoth",
            });
            if (hit && hit.data && hit.data.trim()) {
              toast.success("QR Code berhasil dideteksi dari foto!");
              verify(hit.data.trim());
            } else {
              toast.error("QR Code tidak ditemukan di foto tersebut. Pastikan foto QR terlihat tajam dan tidak terpotong.");
            }
          } catch {
            toast.error("Gagal memproses gambar QR.");
          }
        }
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
    // Reset file input agar bisa upload file yang sama jika perlu
    e.target.value = "";
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
      <div className="space-y-4">
        <Card className="overflow-hidden">
          {/* Header Kamera & Pemilih Perangkat */}
          {cameras.length > 1 && (
            <div className="flex items-center justify-between border-b border-border bg-muted/30 px-4 py-2 text-xs">
              <span className="flex items-center gap-1.5 font-bold text-muted-foreground">
                <SwitchCamera size={14} className="text-secondary" /> Pilih Kamera:
              </span>
              <select
                value={selectedDeviceId}
                onChange={(e) => handleDeviceChange(e.target.value)}
                className="max-w-[220px] rounded-lg border border-border bg-card px-2.5 py-1 text-xs font-semibold text-foreground focus:outline-none focus:ring-1 focus:ring-secondary"
              >
                {cameras.map((c) => (
                  <option key={c.deviceId} value={c.deviceId}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="relative aspect-[4/3] bg-neutral-900">
            {mode === "idle" && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-8 text-center text-white">
                <span className="flex h-20 w-20 items-center justify-center rounded-full bg-white/10 shadow-inner">
                  <ScanLine size={36} className="text-secondary" />
                </span>
                <div>
                  <h4 className="text-base font-bold text-white">Pemindai QR E-Ticket</h4>
                  <p className="mt-1 max-w-xs text-xs text-white/70">
                    {loading
                      ? "Sedang memverifikasi tiket ke server..."
                      : "Arahkan kamera ke QR Code e-ticket wisatawan atau upload foto tiket."}
                  </p>
                </div>

                {!loading && (
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <Button onClick={() => startCamera()} className="gap-2 bg-secondary text-white hover:bg-secondary/90">
                      <Camera size={16} /> Buka Kamera & Mulai Scan
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => fileInputRef.current?.click()}
                      className="gap-2 border-white/20 bg-white/10 text-white hover:bg-white/20"
                    >
                      <Upload size={15} /> Upload Foto QR
                    </Button>
                  </div>
                )}

                {loading && (
                  <div className="flex items-center gap-2 text-sm font-bold text-secondary">
                    <Loader2 size={18} className="animate-spin" /> Memeriksa Tiket...
                  </div>
                )}
              </div>
            )}

            {mode === "scanning" && (
              <>
                <video ref={videoRef} className="h-full w-full object-cover" muted playsInline />
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden>
                  <div className="relative h-60 w-60 rounded-3xl border-2 border-secondary/80 shadow-[0_0_0_9999px_rgba(4,22,29,0.7)]">
                    <span className="absolute -left-1 -top-1 h-8 w-8 rounded-tl-2xl border-l-4 border-t-4 border-secondary" />
                    <span className="absolute -right-1 -top-1 h-8 w-8 rounded-tr-2xl border-r-4 border-t-4 border-secondary" />
                    <span className="absolute -bottom-1 -left-1 h-8 w-8 rounded-bl-2xl border-b-4 border-l-4 border-secondary" />
                    <span className="absolute -bottom-1 -right-1 h-8 w-8 rounded-br-2xl border-b-4 border-r-4 border-secondary" />
                    <span className="absolute inset-x-6 top-1/2 h-0.5 animate-pulse bg-secondary shadow-[0_0_8px_#00c0f0]" />
                  </div>
                </div>

                {/* Tombol kontrol dalam mode scan */}
                <div className="absolute left-4 top-4 flex items-center gap-2">
                  <button
                    onClick={() => {
                      stopCamera();
                      setMode("idle");
                    }}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-black/65 text-white backdrop-blur transition hover:bg-black/85"
                    aria-label="Tutup kamera"
                    title="Tutup Kamera"
                  >
                    <XCircle size={22} />
                  </button>
                  {cameras.length > 1 && (
                    <button
                      onClick={() => {
                        const curIdx = cameras.findIndex((c) => c.deviceId === selectedDeviceId);
                        const nextIdx = (curIdx + 1) % cameras.length;
                        handleDeviceChange(cameras[nextIdx].deviceId);
                      }}
                      className="flex h-10 items-center gap-1.5 rounded-full bg-black/65 px-3 text-xs font-semibold text-white backdrop-blur transition hover:bg-black/85"
                      title="Ganti Kamera"
                    >
                      <SwitchCamera size={15} /> Ganti Kamera
                    </button>
                  )}
                </div>

                <div className="absolute bottom-4 inset-x-0 flex justify-center pointer-events-none">
                  <span className="rounded-full bg-black/75 px-4 py-1.5 text-[11px] font-semibold text-white/90 backdrop-blur">
                    Arahkan QR Code ke dalam kotak scanner
                  </span>
                </div>
              </>
            )}
          </div>

          <div className="flex items-center justify-between border-t border-border bg-card px-5 py-3.5 text-xs text-muted-foreground">
            <span>
              Operator: <strong className="text-foreground">{operatorName || "Petugas Loket"}</strong>
            </span>
            <span className="flex items-center gap-1">
              <Volume2 size={13} className="text-secondary" /> Suara Beep Aktif
            </span>
          </div>
        </Card>

        {/* Input file upload tersembunyi */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFileUpload}
        />

        {/* Status result banner */}
        {lastResult && (
          <Card
            className={`border p-5 ${
              lastResult.type === "success"
                ? "border-emerald-500/50 bg-emerald-500/10 text-emerald-950 dark:text-emerald-200"
                : "border-rose-500/50 bg-rose-500/10 text-rose-950 dark:text-rose-200"
            }`}
          >
            <div className="flex items-start gap-3">
              {lastResult.type === "success" ? (
                <CheckCircle2 size={24} className="mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
              ) : (
                <AlertTriangle size={24} className="mt-0.5 shrink-0 text-rose-600 dark:text-rose-400" />
              )}
              <div className="min-w-0 flex-1">
                <p className="text-sm font-extrabold">{lastResult.type === "success" ? "Hasil Validasi:" : "Gagal Validasi:"}</p>
                <p className="mt-1 text-xs leading-relaxed">{lastResult.message}</p>
                <div className="mt-3 flex gap-2">
                  <Button
                    size="sm"
                    variant={lastResult.type === "success" ? "primary" : "outline"}
                    onClick={() => {
                      setLastResult(null);
                      startCamera();
                    }}
                    className="gap-1.5 text-xs"
                  >
                    <RotateCcw size={13} /> Scan Tiket Berikutnya
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        )}
      </div>

      <div className="space-y-4">
        {/* Manual Input Card */}
        <Card className="p-5">
          <h3 className="flex items-center gap-2 font-display text-sm font-extrabold">
            <Keyboard size={16} className="text-secondary" /> Input Manual Kode Tiket
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            Masukkan kode booking (cth: <strong>PG-2026-USXGBU</strong>) atau kode tiket jika kamera tidak memungkinkan.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (inputCode.trim().length >= 3) {
                verify(inputCode.trim());
              } else {
                toast.error("Masukkan minimal 3 karakter kode booking / tiket");
              }
            }}
            className="mt-4 space-y-3"
          >
            <Input
              value={inputCode}
              onChange={(e) => setInputCode(e.target.value.toUpperCase())}
              placeholder="cth. PG-2026-XXXXXX"
              className="font-mono text-sm tracking-wider uppercase"
              disabled={loading}
              autoFocus
            />
            <Button
              type="submit"
              className="w-full gap-2 font-bold"
              disabled={loading || inputCode.trim().length < 3}
            >
              {loading ? (
                <>
                  <Loader2 size={15} className="animate-spin" /> Memeriksa Tiket...
                </>
              ) : (
                "Validasi & Check-in Tiket"
              )}
            </Button>
          </form>

          <div className="mt-3 pt-3 border-t border-border">
            <Button
              variant="outline"
              size="sm"
              onClick={() => fileInputRef.current?.click()}
              className="w-full gap-2 text-xs"
              disabled={loading}
            >
              <Upload size={14} /> Upload Foto / Screenshot QR
            </Button>
          </div>
        </Card>

        {/* Petunjuk Operator */}
        <Card className="space-y-2 bg-muted/40 p-4 text-xs text-muted-foreground">
          <p className="font-bold text-foreground">💡 Panduan Cepat:</p>
          <ul className="list-disc space-y-1 pl-4">
            <li>
              Jika menggunakan <strong>Phone Link</strong> atau webcam eksternal, klik tombol <strong>Ganti Kamera</strong> untuk memilih kamera yang tepat.
            </li>
            <li>
              Anda juga bisa memilih <strong>Upload Foto / Screenshot QR</strong> jika ada kendala fokus kamera.
            </li>
            <li>
              Tiket <strong>Bayar di Tempat</strong> otomatis menjadi <strong>LUNAS (ACC)</strong> saat pertama kali di-scan.
            </li>
          </ul>
        </Card>
      </div>
    </div>
  );
}
