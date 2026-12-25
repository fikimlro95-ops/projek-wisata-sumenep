import { useState } from "react";
import { Head, router } from "@inertiajs/react";
import axios from "axios";
import { toast } from "sonner";
import { Clock, MapPin, Users, CheckCircle2, ShieldAlert, Star, BadgeCheck, ExternalLink, Navigation, Compass, Camera, Maximize2, Heart } from "lucide-react";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { SlotPicker, type SlotRow } from "@/components/activity/SlotPicker";
import { WeatherWidget } from "@/components/landing/WeatherWidget";
import { Badge, StarRating } from "@/components/ui/primitives";
import { formatIDR, formatDateID, CATEGORY_LABELS, timeAgo } from "@/lib/utils";
import { ImageLightbox } from "@/components/activity/ImageLightbox";

export default function ActivityDetailPage({ activity, schedules, reviews, weather, auth, favorited: initialFavorited = false }: any) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(0);
  const [favorited, setFavorited] = useState(Boolean(initialFavorited));
  const [favLoading, setFavLoading] = useState(false);

  const toggleFavorite = async () => {
    if (!auth?.user) {
      toast.info("Silakan login terlebih dahulu untuk menyimpan wahana favorit.");
      router.visit("/login");
      return;
    }
    setFavLoading(true);
    try {
      const res = await axios.post(`/api/favorites/${activity.id}/toggle`);
      setFavorited(Boolean(res.data.favorited));
      toast.success(res.data.favorited ? "Ditambahkan ke daftar favorit!" : "Dihapus dari daftar favorit.");
    } catch {
      toast.error("Gagal memperbarui status favorit.");
    } finally {
      setFavLoading(false);
    }
  };

  const openLightbox = (index: number) => {
    setSelectedPhotoIndex(index);
    setLightboxOpen(true);
  };

  const today = new Date().toISOString().slice(0, 10);
  const scheduleRows: SlotRow[] = schedules
    .map((s: any) => ({ date: s.date, time: s.time, status: s.status, remaining: s.capacity - s.booked }));
  const gallery: string[] = Array.isArray(activity.images) && activity.images.length > 0
    ? activity.images
    : ['https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop'];
  const user = auth?.user;

  return (
    <>
      <Head>
        <title>{activity.name}</title>
        <meta name="description" content={activity.description.slice(0, 150)} />
      </Head>
      <Navbar />
      <main className="pb-24 pt-24">
        <div className="container-x">
          <nav aria-label="Breadcrumb" className="text-xs font-semibold text-muted-foreground">
            <a href="/explore" className="hover:text-secondary">Jelajahi</a>
            <span className="mx-1.5">/</span>
            <a href={`/explore?destination=${activity.destination.slug}`} className="hover:text-secondary">{activity.destination.name}</a>
            <span className="mx-1.5">/</span>
            <span className="text-foreground">{activity.name}</span>
          </nav>
        </div>

        <div className="container-x mt-4 grid gap-3 sm:grid-cols-4 sm:grid-rows-2">
          {/* Foto Utama (Hero) */}
          <div
            onClick={() => openLightbox(0)}
            className="group relative aspect-[4/3] overflow-hidden rounded-3xl sm:col-span-2 sm:row-span-2 sm:aspect-auto cursor-pointer shadow-sm"
            role="button"
            tabIndex={0}
            aria-label="Klik untuk memperbesar foto utama"
          >
            <img src={gallery[0]} alt={activity.name} className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center">
              <span className="opacity-0 group-hover:opacity-100 transition-all duration-300 rounded-full bg-black/65 backdrop-blur-md px-4 py-2 text-xs font-bold text-white flex items-center gap-2 shadow-xl scale-90 group-hover:scale-100">
                <Maximize2 size={14} /> Klik untuk lihat detail foto
              </span>
            </div>
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); openLightbox(0); }}
              className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-black/65 backdrop-blur-md px-3.5 py-1.5 text-xs font-bold text-white shadow-md hover:bg-black/85 transition"
            >
              <Camera size={14} /> {gallery.length} Foto
            </button>
          </div>

          {/* Thumbnail Foto 2 & 3 */}
          {gallery.slice(1, 3).map((img: string, i: number) => (
            <div
              key={i}
              onClick={() => openLightbox(i + 1)}
              className="group relative aspect-[4/3] overflow-hidden rounded-2xl max-sm:hidden cursor-pointer shadow-sm"
              role="button"
              tabIndex={0}
              aria-label={`Klik untuk memperbesar foto ${i + 2}`}
            >
              <img src={img} alt={`${activity.name} ${i + 2}`} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center">
                <span className="opacity-0 group-hover:opacity-100 transition-all duration-300 rounded-full bg-black/65 backdrop-blur-md p-2.5 text-white shadow-xl scale-90 group-hover:scale-100">
                  <Maximize2 size={16} />
                </span>
              </div>
            </div>
          ))}

          {/* Kartu Foto Ke-4 / Sisa Foto */}
          <div
            onClick={() => openLightbox(gallery.length > 3 ? 3 : 0)}
            className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-dark max-sm:hidden cursor-pointer shadow-sm"
            role="button"
            tabIndex={0}
            aria-label="Lihat semua foto wahana"
          >
            <img src={gallery[3] || gallery[0]} alt="" className="h-full w-full object-cover opacity-45 transition duration-500 group-hover:scale-110 group-hover:opacity-60" />
            <div className="absolute inset-0 flex flex-col items-center justify-center font-display text-sm font-bold text-white gap-1 bg-black/35 group-hover:bg-black/15 transition-all duration-300">
              <Camera size={22} className="mb-0.5 text-white/95" />
              <span>+{Math.max(gallery.length - 3, 1)} foto lagi</span>
              <span className="text-[11px] font-normal text-white/80">Klik untuk lihat</span>
            </div>
          </div>
        </div>

        <div className="container-x mt-8 grid gap-10 lg:grid-cols-[1fr_400px]">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="info">{CATEGORY_LABELS[activity.category as keyof typeof CATEGORY_LABELS]}</Badge>
              {activity.badge && <Badge variant="orange">{activity.badge}</Badge>}
              {activity.partner.status === "VERIFIED" && (
                <Badge variant="success"><BadgeCheck size={12} /> Operator terverifikasi</Badge>
              )}
              <button
                type="button"
                onClick={toggleFavorite}
                disabled={favLoading}
                className={`sm:ml-auto inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-bold transition ${favorited
                    ? "border-rose-500/30 bg-rose-500/10 text-rose-600"
                    : "border-border bg-card text-muted-foreground hover:border-rose-300 hover:text-rose-500"
                  }`}
              >
                <Heart size={14} className={favorited ? "fill-rose-500 text-rose-500" : ""} />
                {favorited ? "Tersimpan di Favorit" : "Simpan Favorit"}
              </button>
            </div>
            <h1 className="mt-3 font-display text-2xl font-extrabold sm:text-4xl">{activity.name}</h1>
            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <Star size={15} className="fill-highlight text-highlight" />
                <strong className="text-foreground">{activity.rating.toFixed(1)}</strong> ({activity.reviewCount} ulasan)
              </span>
              <span className="flex items-center gap-1.5"><MapPin size={15} className="text-secondary" /> {activity.destination.name}, {activity.destination.city}</span>
              <span className="flex items-center gap-1.5"><Clock size={15} className="text-secondary" /> {activity.durationMin} menit</span>
              <span className="flex items-center gap-1.5"><Users size={15} className="text-secondary" /> Maks {activity.capacityPerSlot}/slot</span>
            </div>

            <p className="mt-5 leading-relaxed text-pretty">{activity.description}</p>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <div className="rounded-3xl border border-border bg-card p-5">
                <h2 className="font-display text-sm font-extrabold uppercase tracking-wide">Termasuk</h2>
                <ul className="mt-3 space-y-2.5">
                  {activity.includes.map((inc: string) => (
                    <li key={inc} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-accent" /> {inc}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-3xl border border-border bg-card p-5">
                <h2 className="flex items-center gap-2 font-display text-sm font-extrabold uppercase tracking-wide">
                  <ShieldAlert size={15} className="text-highlight" /> Informasi Keselamatan
                </h2>
                <ul className="mt-3 space-y-2.5">
                  {activity.safety.map((s: string) => (
                    <li key={s} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-highlight" /> {s}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {activity.partner && (
              <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center gap-4 rounded-3xl border border-border bg-card p-5 shadow-sm">
                <div className="flex items-center gap-4 min-w-0">
                  {activity.partner.avatarUrl ? (
                    <img
                      src={activity.partner.avatarUrl}
                      alt={activity.partner.name}
                      className="h-16 w-16 rounded-2xl object-cover shadow-md border-2 border-primary/30 shrink-0"
                    />
                  ) : (
                    <span
                      className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl font-display text-2xl font-extrabold text-white shadow-sm"
                      style={{ backgroundColor: activity.partner.logoColor || '#FF8A3D' }}
                    >
                      {activity.partner.name.charAt(0)}
                    </span>
                  )}
                  <div className="min-w-0">
                    <p className="text-xs text-muted-foreground">Dioperasikan oleh</p>
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="font-display font-extrabold text-lg leading-tight">{activity.partner.name}</p>
                      {activity.partner.status === "VERIFIED" && (
                        <Badge variant="success" className="text-[10px] py-0.5 px-2 font-bold inline-flex items-center gap-1">
                          <BadgeCheck size={12} /> Terverifikasi
                        </Badge>
                      )}
                    </div>
                    {activity.partner.location && (
                      <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                        <MapPin size={12} className="text-secondary shrink-0" /> {activity.partner.location}
                      </p>
                    )}
                  </div>
                </div>

                <div className="sm:ml-auto text-left sm:text-right pt-3 sm:pt-0 border-t sm:border-t-0 border-border/60 w-full sm:w-auto">
                  <p className="text-xs text-muted-foreground">Rating operator</p>
                  <p className="font-display font-extrabold text-secondary text-base">
                    ⭐ {activity.partner.rating ? activity.partner.rating.toFixed(1) : "5.0"}
                  </p>
                </div>
              </div>
            )}

            {/* Lokasi & Peta Wahana (Google Maps) */}
            {activity.destination?.lat && activity.destination?.lng && (
              <section className="mt-8 rounded-3xl border border-border bg-card p-6 shadow-sm" aria-label="Peta Lokasi">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary/10 px-3 py-1 text-xs font-bold text-secondary">
                      <MapPin size={13} /> Titik Koordinat & Peta Lokasi
                    </span>
                    <h2 className="mt-2 font-display text-xl font-extrabold text-foreground">
                      Lokasi: {activity.destination.name}
                    </h2>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {activity.destination.city}, {activity.destination.province}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
                    {activity.destination.navigasi_url ? (
                      <a
                        href={activity.destination.navigasi_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-2xl bg-primary px-4 py-2.5 text-xs font-bold text-white shadow-md shadow-primary/20 transition hover:bg-primary/90 hover:shadow-lg shrink-0"
                      >
                        <Navigation size={14} />
                        Petunjuk Arah (Navigasi)
                      </a>
                    ) : (
                      <a
                        href={`https://www.google.com/maps/dir/?api=1&destination=${activity.destination.lat},${activity.destination.lng}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-2xl bg-primary px-4 py-2.5 text-xs font-bold text-white shadow-md shadow-primary/20 transition hover:bg-primary/90 hover:shadow-lg shrink-0"
                      >
                        <Navigation size={14} />
                        Petunjuk Arah
                      </a>
                    )}
                    <a
                      href={activity.destination.maps_url || `https://www.google.com/maps/search/?api=1&query=${activity.destination.lat},${activity.destination.lng}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-2xl bg-secondary px-4 py-2.5 text-xs font-bold text-white shadow-md shadow-secondary/20 transition hover:bg-secondary/90 hover:shadow-lg shrink-0"
                    >
                      <ExternalLink size={14} />
                      Buka di Google Maps
                    </a>
                  </div>
                </div>

                {/* Google Maps Interactive Embed */}
                <div className="relative w-full h-72 sm:h-80 rounded-2xl overflow-hidden border border-border/70 shadow-inner bg-muted">
                  <iframe
                    title={`Peta Lokasi ${activity.destination.name}`}
                    src={`https://maps.google.com/maps?q=${activity.destination.lat},${activity.destination.lng}&hl=id&z=15&output=embed`}
                    className="w-full h-full border-0"
                    loading="lazy"
                    allowFullScreen
                  />
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-muted-foreground bg-muted/40 p-3.5 rounded-2xl">
                  <div className="flex items-center gap-2">
                    <Navigation size={14} className="text-secondary shrink-0" />
                    <span>Dapat diarahkan langsung menggunakan rute navigasi Google Maps atau Waze di HP Anda.</span>
                  </div>
                  <div className="flex items-center gap-2 flex-wrap shrink-0">
                    {activity.destination.status_koordinat && (
                      <span className="text-[11px] bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold px-2.5 py-1 rounded-xl border border-emerald-500/20 flex items-center gap-1">
                        ✓ {activity.destination.status_koordinat}
                      </span>
                    )}
                    <span className="font-mono text-[11px] bg-background/90 px-3 py-1 rounded-xl border border-border font-bold text-foreground">
                      📍 {activity.destination.lat}, {activity.destination.lng}
                    </span>
                  </div>
                </div>
              </section>
            )}

            <section className="mt-10" aria-label="Ulasan">
              <h2 className="font-display text-xl font-extrabold">Ulasan Wisatawan</h2>
              {reviews.length === 0 ? (
                <p className="mt-3 rounded-2xl border border-dashed border-border p-6 text-sm text-muted-foreground">
                  Belum ada ulasan untuk aktivitas ini. Jadi yang pertama berbagi pengalaman!
                </p>
              ) : (
                <div className="mt-4 space-y-4">
                  {reviews.map((r: any) => (
                    <div key={r.id} className="rounded-3xl border border-border bg-card p-5">
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary/12 font-display font-extrabold text-secondary">
                          {r.user?.name?.charAt(0) ?? "?"}
                        </span>
                        <div>
                          <p className="text-sm font-extrabold">{r.user?.name}</p>
                          <p className="text-xs text-muted-foreground">{timeAgo(r.created_at)}</p>
                        </div>
                        <StarRating value={r.rating} className="ml-auto" />
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-pretty">{r.comment}</p>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>

          <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-3xl border border-border bg-card p-5">
              <p className="text-xs text-muted-foreground">Mulai dari</p>
              <p className="font-display text-3xl font-extrabold text-secondary">{formatIDR(activity.price)}<span className="text-sm font-semibold text-muted-foreground"> /orang</span></p>
            </div>
            <SlotPicker
              activityId={activity.id}
              slots={scheduleRows}
              basePrice={activity.price}
              minParticipants={activity.minParticipants}
            />
            <WeatherWidget lat={activity.destination.lat} lng={activity.destination.lng} label={activity.destination.name} />
            <p className="text-center text-xs text-muted-foreground">
              Slot tersedia: {formatDateID(today, { withDay: true })} · Pembayaran aman · Refund cuaca
            </p>
          </aside>
        </div>
      </main>

      {/* Lightbox Modal Fullscreen untuk Foto Detail */}
      <ImageLightbox
        isOpen={lightboxOpen}
        photos={gallery}
        initialIndex={selectedPhotoIndex}
        onClose={() => setLightboxOpen(false)}
        title={activity.name}
      />

      <Footer />
    </>
  );
}
