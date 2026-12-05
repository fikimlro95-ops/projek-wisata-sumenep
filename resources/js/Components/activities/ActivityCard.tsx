"use client";

;
import { Link } from "@inertiajs/react";
import { motion } from "framer-motion";
import { MapPin, Clock, Heart, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { StarRating } from "@/components/ui/primitives";
import { formatIDR, CATEGORY_LABELS } from "@/lib/utils";

export interface ActivityCardData {
  slug: string; name: string; images: string[]; price: number; durationMin: number;
  rating: number; reviewCount: number; badge: string | null; category: string;
  destination: { name: string; city: string; lat?: number; lng?: number };
  partner?: { name: string; avatarUrl?: string; logoColor?: string };
}

export function ActivityCard({ activity, index = 0, showFavorite = false }: {
  activity: ActivityCardData; index?: number; showFavorite?: boolean;
}) {
  const [liked, setLiked] = useState(false);
  const like = (e: React.MouseEvent) => {
    e.preventDefault();
    setLiked((v) => !v);
    toast[liked ? "info" : "success"](liked ? "Dihapus dari favorit" : "Ditambahkan ke favorit ❤️", { duration: 1600 });
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55, delay: (index % 8) * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="card-hover group relative overflow-hidden rounded-3xl border border-border bg-card shadow-[var(--shadow-card)]"
    >
      <Link href={`/activity/${activity.slug}`} className="block" aria-label={`Lihat detail ${activity.name}`}>
        <div className="relative aspect-[4/3] overflow-hidden">
          <img 
            src={activity.images[0]}
            alt={activity.name}
            
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#04161db3] via-transparent to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95" />
          {activity.badge && (
            <span className="absolute left-3 top-3 rounded-full bg-highlight px-3 py-1 text-[11px] font-extrabold text-white shadow-md">
              {activity.badge}
            </span>
          )}
          {showFavorite && (
            <button
              onClick={like}
              aria-label={liked ? "Hapus dari favorit" : "Tambah ke favorit"}
              aria-pressed={liked}
              className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 shadow-md transition hover:scale-110 active:scale-95"
            >
              <motion.span animate={liked ? { scale: [1, 1.45, 1] } : {}} transition={{ duration: 0.35 }}>
                <Heart size={17} className={liked ? "fill-destructive text-destructive" : "text-foreground"} />
              </motion.span>
            </button>
          )}
          <div className="absolute bottom-3 left-3 flex items-center gap-2">
            <span className="rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-extrabold text-foreground backdrop-blur">
              ⭐ {activity.rating.toFixed(1)}
            </span>
            <span className="rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-extrabold text-foreground backdrop-blur">
              {CATEGORY_LABELS[activity.category] ?? activity.category}
            </span>
          </div>
          <div className="absolute bottom-3 right-3 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full bg-highlight text-white opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <ArrowUpRight size={18} strokeWidth={2.5} />
          </div>
        </div>
        <div className="p-4">
          <h3 className="font-display text-base font-extrabold leading-snug group-hover:text-secondary">{activity.name}</h3>
          <div className="mt-1.5 flex items-center justify-between gap-1.5 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5 truncate">
              <MapPin size={13} className="text-secondary shrink-0" /> {activity.destination.name}, {activity.destination.city}
            </span>
            {activity.destination?.lat && activity.destination?.lng && (
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${activity.destination.lat},${activity.destination.lng}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                title="Buka titik koordinat di Google Maps"
                className="shrink-0 text-[10px] font-bold text-secondary hover:text-secondary/80 bg-secondary/10 px-2 py-0.5 rounded-full inline-flex items-center gap-0.5 transition"
              >
                Peta ↗
              </a>
            )}
          </div>
          {activity.partner && (
            <div className="mt-1.5 flex items-center gap-1.5 text-xs text-muted-foreground">
              {activity.partner.avatarUrl ? (
                <img
                  src={activity.partner.avatarUrl}
                  alt={activity.partner.name}
                  className="h-4 w-4 rounded-full object-cover border border-border shrink-0"
                />
              ) : (
                <span
                  className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[9px] font-bold text-white"
                  style={{ backgroundColor: activity.partner.logoColor || '#FF8A3D' }}
                >
                  {activity.partner.name.charAt(0)}
                </span>
              )}
              <span className="truncate text-[11px] font-medium text-foreground/80">{activity.partner.name}</span>
            </div>
          )}
          <div className="mt-3 flex items-center justify-between">
            <div>
              <p className="text-[11px] font-semibold text-muted-foreground">Mulai dari</p>
              <p className="font-display text-lg font-extrabold text-secondary">{formatIDR(activity.price)}</p>
            </div>
            <div className="text-right">
              <p className="inline-flex items-center gap-1 text-xs font-semibold text-muted-foreground">
                <Clock size={12} /> {activity.durationMin} mnt
              </p>
              <p className="mt-0.5 text-[11px] text-muted-foreground">{activity.reviewCount} ulasan</p>
            </div>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
