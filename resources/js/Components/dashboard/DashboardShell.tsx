"use client";

import { useState } from "react";
import { Link, usePage, router } from "@inertiajs/react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, LogOut, Waves } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";

export interface NavItem { href: string; label: string; icon: React.ReactNode }

export function DashboardShell({ items, user, badge, title, children }: {
  items: NavItem[];
  user?: { name?: string; email?: string; role?: string; avatarColor?: string; avatar?: string; avatarUrl?: string };
  badge?: number;
  title: string;
  children: React.ReactNode;
}) {
  const { url: pathname } = usePage();
  const pageProps = usePage().props as any;
  const [open, setOpen] = useState(false);
  const { theme, setTheme } = useTheme();

  const safeUser = {
    name: user?.name || pageProps?.auth?.user?.name || "Pengguna",
    email: user?.email || pageProps?.auth?.user?.email || "",
    role: user?.role || pageProps?.auth?.user?.role || "CUSTOMER",
    avatarColor: user?.avatarColor || pageProps?.auth?.user?.avatarColor || "#087E8B",
    avatar: user?.avatar || (user as any)?.avatarUrl || pageProps?.auth?.user?.avatar || (pageProps?.auth?.user as any)?.avatarUrl || null,
  };

  function logout() {
    router.post("/logout", {}, {
      onSuccess: () => {
        toast.success("Sampai jumpa! 👋");
      }
    });
  }

  const sidebar = (
    <div className="flex h-full flex-col">
      <Link href="/" className="flex items-center gap-2 px-5 py-5">
        <span className="gradient-ocean flex h-9 w-9 items-center justify-center rounded-xl">
          <Waves className="h-5 w-5 text-white" strokeWidth={2.5} />
        </span>
        <span className="font-display text-lg font-extrabold">PANTAI<span className="gradient-text">go</span></span>
      </Link>
      <nav className="flex-1 space-y-1 overflow-y-auto px-3 pb-4" aria-label="Menu dashboard">
        {items.map((it) => {
          const active = pathname === it.href || (it.href !== "/dashboard" && it.href !== "/partner" && it.href !== "/admin" && pathname.startsWith(it.href));
          return (
            <Link
              key={it.href}
              href={it.href}
              onClick={() => setOpen(false)}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-bold transition",
                active ? "bg-secondary/12 text-secondary" : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              {it.icon}
              <span className="flex-1">{it.label}</span>
              {badge && it.label === "Scanner" && (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-highlight px-1.5 text-[10px] font-extrabold text-white">{badge}</span>
              )}
            </Link>
          );
        })}
      </nav>
      <div className="border-t border-border p-4">
        <div className="flex items-center gap-3">
          {safeUser.avatar ? (
            <img
              src={safeUser.avatar}
              alt={safeUser.name}
              className="h-10 w-10 shrink-0 rounded-full object-cover border border-border shadow-sm"
            />
          ) : (
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-display text-sm font-extrabold text-white" style={{ background: safeUser.avatarColor }}>
              {safeUser.name.charAt(0)}
            </span>
          )}
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-extrabold">{safeUser.name}</p>
            <p className="truncate text-xs text-muted-foreground">{safeUser.email}</p>
          </div>
          <button onClick={logout} aria-label="Keluar" className="flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition hover:bg-destructive/10 hover:text-destructive">
            <LogOut size={16} />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      {/* desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 border-r border-border bg-card lg:block">{sidebar}</aside>

      {/* mobile topbar */}
      <div className="sticky top-0 z-40 flex items-center justify-between border-b border-border bg-card/90 px-4 py-3 backdrop-blur lg:hidden">
        <button onClick={() => setOpen(true)} aria-label="Buka menu" className="flex h-10 w-10 items-center justify-center rounded-xl border border-border">
          <Menu size={19} />
        </button>
        <span className="font-display font-extrabold">{title}</span>
        <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label="Ganti tema" className="flex h-10 w-10 items-center justify-center rounded-xl border border-border">
          {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
        </button>
      </div>

      {/* mobile drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-40 bg-black/40 lg:hidden" onClick={() => setOpen(false)} />
            <motion.aside
              initial={{ x: -280 }} animate={{ x: 0 }} exit={{ x: -280 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-y-0 left-0 z-50 w-72 bg-card shadow-2xl lg:hidden"
            >
              <button onClick={() => setOpen(false)} aria-label="Tutup menu" className="absolute right-3 top-4 flex h-9 w-9 items-center justify-center rounded-full hover:bg-muted">
                <X size={18} />
              </button>
              {sidebar}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <div className="min-w-0 overflow-x-hidden lg:pl-64">
        <main className="mx-auto max-w-6xl px-4 pb-16 pt-6 sm:px-6 lg:px-8 lg:pt-8">{children}</main>
      </div>
    </div>
  );
}

export function DashHeader({ title, subtitle, action }: { title: string; subtitle?: string; action?: React.ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div className="min-w-0 flex-1">
        <h1 className="font-display text-2xl font-extrabold sm:text-3xl">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}
