import { PropsWithChildren, useState, useEffect } from "react";
import { Link, usePage } from "@inertiajs/react";
import { Waves, ArrowLeft, Sun, Moon, ShieldCheck, Sparkles, Compass, Star } from "lucide-react";
import { useTheme } from "next-themes";
import { motion } from "framer-motion";

interface GuestProps extends PropsWithChildren {
  heroImage?: string;
  heroHeadline?: string;
  heroTagline?: string;
  badgeText?: string;
}

export default function GuestLayout({
  children,
  heroImage = "/images/sumenep/10-pantai-lombang_1.jpg",
  heroHeadline = "Jelajahi Surga Bahari Sumenep Tanpa Hambatan",
  heroTagline,
  badgeText = "Platform Wisata Bahari Resmi #1 di Sumenep",
}: GuestProps) {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const { platformStats } = usePage().props as any;

  const totalActivities = platformStats?.totalActivities ?? 0;
  const verifiedPartners = platformStats?.verifiedPartners ?? platformStats?.totalPartners ?? 0;
  const averageRating = platformStats?.averageRating ? Number(platformStats.averageRating).toFixed(1) : "5.0";
  const totalPaidBookings = platformStats?.totalPaidBookings ?? platformStats?.totalBookings ?? 0;

  const effectiveTagline =
    heroTagline ||
    `Platform booking wisata bahari terpercaya. Tersedia ${totalActivities} wahana aktif dari ${verifiedPartners} operator lokal di pesisir Sumenep.`;

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground antialiased selection:bg-secondary/20 selection:text-secondary">
      <div className="grid min-h-screen lg:grid-cols-12">
        {/* Left Form Column */}
        <div className="flex flex-col justify-between p-6 sm:p-8 md:p-12 lg:col-span-6 xl:col-span-5 lg:p-14">
          {/* Top Bar: Brand Logo & Navigation Actions */}
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="group flex items-center gap-2.5 transition-transform hover:scale-105"
            >
              <span className="gradient-ocean flex h-10 w-10 items-center justify-center rounded-2xl shadow-md shadow-secondary/30 transition-transform group-hover:rotate-6">
                <Waves className="h-5 w-5 text-white" strokeWidth={2.5} />
              </span>
              <span className="font-display text-xl font-extrabold tracking-tight text-foreground">
                PANTAI<span className="gradient-text">go</span>
              </span>
            </Link>

            <div className="flex items-center gap-2">
              {mounted && (
                <button
                  type="button"
                  onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                  aria-label="Ganti tema"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-card/80 text-muted-foreground shadow-sm transition hover:bg-muted hover:text-foreground"
                >
                  {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
                </button>
              )}

              <Link
                href="/"
                className="flex items-center gap-1.5 rounded-xl border border-border bg-card/80 px-3.5 py-2 text-xs font-bold text-muted-foreground shadow-sm transition hover:bg-muted hover:text-foreground"
              >
                <ArrowLeft size={13} />
                <span>Beranda</span>
              </Link>
            </div>
          </div>

          {/* Form Content Area */}
          <div className="mx-auto my-auto w-full max-w-md py-8">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            >
              {children}
            </motion.div>
          </div>

          {/* Bottom Footer Info */}
          <div className="pt-4 text-center lg:text-left">
            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} <strong className="text-foreground">PANTAIgo</strong> · Ekosistem Wisata Bahari & Pemberdayaan UMKM Pesisir
            </p>
          </div>
        </div>

        {/* Right Hero Showcase Column (Visible on Desktop) */}
        <div className="relative hidden overflow-hidden lg:col-span-6 xl:col-span-7 lg:flex lg:flex-col lg:justify-between p-12 xl:p-16">
          {/* Background Image with Dark & Coastal Gradient Overlay */}
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-1000 scale-105"
            style={{ backgroundImage: `url('${heroImage}')` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#04161d] via-[#04161d]/60 to-[#04161d]/40 backdrop-blur-[2px]" />
          <div className="absolute inset-0 bg-radial-gradient from-secondary/20 via-transparent to-transparent opacity-70" />

          {/* Top Glass Badge */}
          <div className="relative z-10 flex items-center justify-between">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-bold text-white shadow-lg backdrop-blur-md">
              <Sparkles size={13} className="text-accent" />
              <span>{badgeText}</span>
            </div>

            <div className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-semibold text-white/90 shadow-md backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Sistem Online 24/7</span>
            </div>
          </div>

          {/* Center / Bottom Floating Content */}
          <div className="relative z-10 mt-auto space-y-6">
            <div className="space-y-3 max-w-xl">
              <h1 className="font-display text-3xl font-black leading-tight text-white xl:text-4xl">
                {heroHeadline}
              </h1>
              <p className="text-sm font-medium leading-relaxed text-white/80 xl:text-base">
                {effectiveTagline}
              </p>
            </div>

            {/* Feature Highlights Pills (Dynamic from Database) */}
            <div className="grid grid-cols-2 gap-3 xl:grid-cols-3 max-w-xl pt-2">
              <div className="rounded-2xl border border-white/10 bg-white/10 p-3.5 backdrop-blur-md shadow-sm">
                <div className="flex items-center gap-2 text-accent">
                  <Compass size={16} />
                  <span className="text-xs font-bold text-white">
                    {totalActivities > 0 ? `${totalActivities} Wahana Aktif` : "Wahana Bahari"}
                  </span>
                </div>
                <p className="mt-1 text-[11px] text-white/70">
                  {verifiedPartners > 0
                    ? `Dikelola ${verifiedPartners} operator resmi`
                    : "Jetski, Banana Boat & ATV"}
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/10 p-3.5 backdrop-blur-md shadow-sm">
                <div className="flex items-center gap-2 text-amber-300">
                  <ShieldCheck size={16} />
                  <span className="text-xs font-bold text-white">Asuransi Resmi</span>
                </div>
                <p className="mt-1 text-[11px] text-white/70">
                  Proteksi keselamatan tiap tiket
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/10 p-3.5 backdrop-blur-md shadow-sm col-span-2 xl:col-span-1">
                <div className="flex items-center gap-1.5 text-yellow-300">
                  <Star size={14} className="fill-yellow-300" />
                  <span className="text-xs font-bold text-white">{averageRating} / 5.0</span>
                </div>
                <p className="mt-1 text-[11px] text-white/70">
                  {totalPaidBookings > 0
                    ? `${totalPaidBookings} transaksi tiket terbit`
                    : "Kepuasan wisatawan terjamin"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
