"use client";

import { useEffect, useState } from "react";
import { Link, usePage } from "@inertiajs/react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, X, Sun, Moon, Waves } from "lucide-react";
import { useTheme } from "next-themes";
import { ButtonLink } from "@/components/ui/primitives";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/", label: "Beranda" },
  { href: "/explore", label: "Jelajahi" },
  { href: "/#aktivitas", label: "Wahana" },
  { href: "/#cara-kerja", label: "Cara Kerja" },
  { href: "/#tentang", label: "Tentang" },
  { href: "/bantuan", label: "Bantuan" },
];

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label="PANTAIgo — ke beranda">
      <span className="gradient-ocean flex h-9 w-9 items-center justify-center rounded-xl shadow-md shadow-secondary/30">
        <Waves className="h-5 w-5 text-white" strokeWidth={2.5} />
      </span>
      <span className={cn("font-display text-xl font-extrabold tracking-tight", dark ? "text-white" : "text-foreground")}>
        PANTAI<span className="gradient-text">go</span>
      </span>
    </Link>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();
  const { url: pathname } = usePage();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 24));
  useEffect(() => setMounted(true), []);
  useEffect(() => setOpen(false), [pathname]);

  // Over hero: landing page top = transparent
  const isLanding = pathname === "/";
  const transparent = isLanding && !scrolled && !open;

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        transparent ? "bg-transparent" : "border-b border-border/70 bg-card/80 shadow-sm backdrop-blur-xl",
      )}
    >
      <nav className="container-x flex h-16 items-center justify-between lg:h-18" aria-label="Navigasi utama">
        <Logo dark={transparent} />

        <div className="hidden items-center gap-1 lg:flex">
          {LINKS.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-semibold transition",
                transparent ? "text-white/85 hover:bg-white/10 hover:text-white" : "text-foreground/80 hover:bg-muted hover:text-foreground",
              )}
            >
              {l.label}
            </Link>
          ))}
        </div>

          <div className="hidden items-center gap-2 lg:flex">
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label="Ganti tema"
            className={cn(
              "flex h-10 w-10 items-center justify-center rounded-full transition",
              transparent ? "text-white hover:bg-white/10" : "text-foreground hover:bg-muted",
            )}
          >
            {mounted && (theme === "dark" ? <Sun size={18} /> : <Moon size={18} />)}
          </button>
          {usePage().props.auth?.user ? (
            <>
              <Link
                href={(usePage().props.auth.user as any).role === 'ADMIN' ? '/admin' : ((usePage().props.auth.user as any).role === 'PARTNER' ? '/partner' : '/dashboard')}
                className={cn("rounded-full px-4 py-2 text-sm font-bold transition", transparent ? "text-white hover:bg-white/10" : "hover:bg-muted")}
              >
                Dashboard
              </Link>
              <Link
                href="/logout"
                method="post"
                as="button"
                className={cn("rounded-full px-4 py-2 text-sm font-bold transition", transparent ? "text-white hover:bg-white/10" : "hover:bg-muted")}
              >
                Keluar
              </Link>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className={cn("rounded-full px-4 py-2 text-sm font-bold transition", transparent ? "text-white hover:bg-white/10" : "hover:bg-muted")}
              >
                Masuk
              </Link>
              <Link
                href="/register"
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-bold transition",
                  transparent ? "text-white hover:bg-white/10" : "hover:bg-muted",
                )}
              >
                Daftar
              </Link>
            </>
          )}
          <ButtonLink href="/explore" size="sm" className="h-10 px-5">Booking Sekarang</ButtonLink>
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label="Ganti tema"
            className={cn("flex h-10 w-10 items-center justify-center rounded-full", transparent ? "text-white" : "text-foreground")}
          >
            {mounted && (theme === "dark" ? <Sun size={18} /> : <Moon size={18} />)}
          </button>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Tutup menu" : "Buka menu"}
            aria-expanded={open}
            className={cn("flex h-10 w-10 items-center justify-center rounded-full", transparent ? "text-white" : "text-foreground")}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="border-t border-border bg-card/95 backdrop-blur-xl lg:hidden"
          >
            <div className="container-x flex flex-col gap-1 py-4">
              {LINKS.map((l) => (
                <Link key={l.label} href={l.href} className="rounded-xl px-4 py-3 font-display font-bold hover:bg-muted">
                  {l.label}
                </Link>
              ))}
              <div className="mt-3 flex gap-2 border-t border-border pt-4">
                {usePage().props.auth?.user ? (
                  <>
                    <ButtonLink href={(usePage().props.auth.user as any).role === 'ADMIN' ? '/admin' : ((usePage().props.auth.user as any).role === 'PARTNER' ? '/partner' : '/dashboard')} variant="outline" className="flex-1">Dashboard</ButtonLink>
                    <ButtonLink href="/logout" method="post" as="button" variant="outline" className="flex-1">Keluar</ButtonLink>
                  </>
                ) : (
                  <>
                    <ButtonLink href="/login" variant="outline" className="flex-1">Masuk</ButtonLink>
                    <ButtonLink href="/explore" className="flex-1">Booking Sekarang</ButtonLink>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
