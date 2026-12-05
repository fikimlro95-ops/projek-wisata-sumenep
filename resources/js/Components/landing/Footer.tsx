import { Link } from "@inertiajs/react";
import { Camera, Video, Headphones, Waves, Mail, MapPin, Phone } from "lucide-react";

const COLUMNS = [
  {
    title: "Explore",
    links: [
      { label: "Destinasi", href: "/#destinasi" },
      { label: "Watersport", href: "/explore" },
      { label: "Promo", href: "/#aktivitas" },
      { label: "Popular", href: "/explore?sort=popular" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Tentang Kami", href: "/#tentang" },
      { label: "Partner", href: "/#partner-cta" },
      { label: "Karier", href: "/bantuan" },
      { label: "Kontak", href: "/bantuan" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "FAQ", href: "/bantuan" },
      { label: "Bantuan", href: "/bantuan" },
      { label: "Refund", href: "/dashboard/refunds" },
      { label: "Kebijakan", href: "/bantuan" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-dark text-white">
      <div className="pointer-events-none absolute inset-x-0 -top-1 h-16" aria-hidden>
        <svg viewBox="0 0 1440 64" preserveAspectRatio="none" className="h-full w-[110%] animate-wave-x fill-background">
          <path d="M0 32 Q 180 0 360 32 T 720 32 T 1080 32 T 1440 32 V 64 H 0 Z" />
        </svg>
      </div>

      <div className="container-x relative grid gap-10 pb-10 pt-24 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-2">
            <span className="gradient-ocean flex h-9 w-9 items-center justify-center rounded-xl">
              <Waves className="h-5 w-5 text-white" strokeWidth={2.5} />
            </span>
            <span className="font-display text-xl font-extrabold tracking-tight">
              PANTAI<span className="gradient-text-white">go</span>
            </span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/65">
            Eksplor Pantai. Booking Sekarang. Main Tanpa Antre. Platform reservasi e-ticket wisata bahari
            yang memberdayakan operator watersport lokal di seluruh Indonesia.
          </p>
          <div className="mt-5 space-y-2 text-sm text-white/70">
            <p className="flex items-center gap-2"><MapPin size={15} className="text-accent" /> Jl. Pantai Indah No. 8, Denpasar, Bali</p>
            <p className="flex items-center gap-2"><Phone size={15} className="text-accent" /> 0800-1234-5678</p>
            <p className="flex items-center gap-2"><Mail size={15} className="text-accent" /> halo@pantaigo.id</p>
          </div>
          <div className="mt-6 flex gap-2">
            {[
              { icon: <Camera size={17} />, label: "Instagram" },
              { icon: <Headphones size={17} />, label: "TikTok" },
              { icon: <Video size={17} />, label: "YouTube" },
            ].map((s) => (
              <a
                key={s.label}
                href="#"
                aria-label={s.label}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition hover:bg-accent hover:text-[#04161d]"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {COLUMNS.map((col) => (
          <div key={col.title}>
            <h3 className="font-display text-sm font-extrabold uppercase tracking-widest text-white/90">{col.title}</h3>
            <ul className="mt-4 space-y-2.5">
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-sm text-white/65 transition hover:text-accent">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-5 text-xs text-white/50 sm:flex-row">
          <p>© 2026 PantaiGo. All rights reserved.</p>
          <p>Dibangun untuk ekosistem wisata bahari Indonesia 🌊</p>
        </div>
      </div>
    </footer>
  );
}
