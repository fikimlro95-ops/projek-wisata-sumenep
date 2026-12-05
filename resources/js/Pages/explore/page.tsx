import { useMemo, useState } from "react";
import { SlidersHorizontal, Compass, X } from "lucide-react";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { ActivityCard, type ActivityCardData } from "@/components/activities/ActivityCard";
import { EmptyState, Button } from "@/components/ui/primitives";
import { CATEGORY_LABELS, formatIDR } from "@/lib/utils";

const SORTS = [
  { id: "popular", label: "Terpopuler" },
  { id: "price_asc", label: "Harga terendah" },
  { id: "rating", label: "Rating tertinggi" },
  { id: "newest", label: "Terbaru" },
];

const MAX_PRICE = 2000000;

export default function ExplorePage({ activities = [], destinations = [] }: { activities: any[], destinations: any[] }) {
  const getInitialParam = (param: string) => {
    if (typeof window === "undefined") return "";
    return new URLSearchParams(window.location.search).get(param) || "";
  };

  const [q, setQ] = useState(() => getInitialParam("q"));
  const [destination, setDestination] = useState(() => getInitialParam("destination"));
  const [category, setCategory] = useState(() => getInitialParam("category"));
  const [maxPrice, setMaxPrice] = useState(MAX_PRICE);
  const [minRating, setMinRating] = useState(0);
  const [time, setTime] = useState("");
  const [sort, setSort] = useState("newest");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const destinationOptions = destinations.map(d => ({ value: d.slug, label: d.name }));

  const filtered = useMemo(() => {
    let items = [...activities];
    if (q) {
      const ql = q.toLowerCase();
      items = items.filter((a) => a.name.toLowerCase().includes(ql) || a.destination?.name.toLowerCase().includes(ql) || (CATEGORY_LABELS[a.category as keyof typeof CATEGORY_LABELS] ?? "").toLowerCase().includes(ql));
    }
    if (destination) items = items.filter((a) => a.destination?.slug === destination);
    if (category) items = items.filter((a) => a.category === category);
    items = items.filter((a) => a.price <= maxPrice);
    if (minRating) items = items.filter((a) => a.rating >= minRating);
    switch (sort) {
      case "price_asc": items.sort((a, b) => a.price - b.price); break;
      case "rating": items.sort((a, b) => b.rating - a.rating); break;
      case "popular": items.sort((a, b) => (b.reviewCount || 0) * (b.rating || 0) - (a.reviewCount || 0) * (a.rating || 0)); break;
      case "newest":
      default:
        items.sort((a, b) => new Date(b.created_at || b.createdAt || 0).getTime() - new Date(a.created_at || a.createdAt || 0).getTime());
    }
    return items;
  }, [activities, q, destination, category, maxPrice, minRating, sort]);

  const reset = () => {
    setQ(""); setDestination(""); setCategory(""); setMaxPrice(MAX_PRICE); setMinRating(0); setTime(""); setSort("popular");
  };

  const activeCount = (q ? 1 : 0) + (destination ? 1 : 0) + (category ? 1 : 0) + (maxPrice < MAX_PRICE ? 1 : 0) + (minRating ? 1 : 0) + (time ? 1 : 0);

  const FilterPanel = (
    <div className="space-y-6">
      <div>
        <p className="mb-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">Pencarian</p>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Cari aktivitas atau pantai…"
          className="h-10 w-full rounded-xl border border-input bg-card px-3.5 text-sm outline-none focus:border-secondary"
          aria-label="Cari aktivitas"
        />
      </div>
      <div>
        <p className="mb-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">Lokasi</p>
        <select value={destination} onChange={(e) => setDestination(e.target.value)} className="h-10 w-full rounded-xl border border-input bg-card px-3 text-sm outline-none focus:border-secondary" aria-label="Filter lokasi">
          <option value="">Semua lokasi</option>
          {destinationOptions.map((d) => <option key={d.value} value={d.value}>{d.label}</option>)}
        </select>
      </div>
      <div>
        <p className="mb-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">Aktivitas</p>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setCategory("")}
            className={`rounded-full border px-3.5 py-1.5 text-xs font-bold transition ${!category ? "border-secondary bg-secondary text-white" : "border-border hover:border-secondary/50"}`}
          >
            Semua
          </button>
          {Object.entries(CATEGORY_LABELS).map(([v, l]) => (
            <button
              key={v}
              onClick={() => setCategory(category === v ? "" : v)}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-bold transition ${category === v ? "border-secondary bg-secondary text-white" : "border-border hover:border-secondary/50"}`}
            >
              {l}
            </button>
          ))}
        </div>
      </div>
      <div>
        <p className="mb-2 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-muted-foreground">
          <span>Harga maks.</span>
          <span className="text-secondary">{formatIDR(maxPrice)}</span>
        </p>
        <input
          type="range" min={50000} max={MAX_PRICE} step={25000}
          value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-[#087E8B]"
          aria-label="Harga maksimum"
        />
      </div>
      <div>
        <p className="mb-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">Rating minimum</p>
        <div className="flex gap-2">
          {[0, 4, 4.5, 4.8].map((r) => (
            <button
              key={r}
              onClick={() => setMinRating(r)}
              className={`flex-1 rounded-xl border py-2 text-xs font-bold transition ${minRating === r ? "border-secondary bg-secondary/10 text-secondary" : "border-border hover:border-secondary/40"}`}
            >
              {r === 0 ? "Semua" : `⭐ ${r}+`}
            </button>
          ))}
        </div>
      </div>
      <div>
        <p className="mb-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">Waktu</p>
        <select value={time} onChange={(e) => setTime(e.target.value)} className="h-10 w-full rounded-xl border border-input bg-card px-3 text-sm outline-none focus:border-secondary" aria-label="Filter waktu">
          <option value="">Jam bebas</option>
          {["09:00", "10:00", "11:00", "13:00", "14:00", "15:00"].map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
      </div>
      {activeCount > 0 && (
        <button onClick={reset} className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-destructive/30 py-2.5 text-xs font-bold text-destructive transition hover:bg-destructive/10">
          <X size={13} /> Reset {activeCount} filter
        </button>
      )}
    </div>
  );

  return (
    <>
      <Navbar />
      <main className="container-x pb-24 pt-28">
        <header className="mb-8">
          <h1 className="font-display text-3xl font-extrabold sm:text-4xl">Jelajahi Wahana</h1>
          <p className="mt-2 text-muted-foreground">Temukan aktivitas watersport dengan slot pasti & harga resmi.</p>
        </header>

        <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
          <aside className="hidden lg:block">
            <div className="sticky top-24 rounded-3xl border border-border bg-card p-5">
              <p className="mb-5 flex items-center gap-2 font-display text-sm font-extrabold">
                <SlidersHorizontal size={15} /> Filter
              </p>
              {FilterPanel}
            </div>
          </aside>

          <div>
            <div className="mb-5 flex items-center justify-between gap-3 lg:hidden">
              <Button variant="outline" size="sm" onClick={() => setFiltersOpen((v) => !v)} aria-expanded={filtersOpen}>
                <SlidersHorizontal size={14} /> Filter {activeCount > 0 && `(${activeCount})`}
              </Button>
              <select value={sort} onChange={(e) => setSort(e.target.value)} className="h-9 rounded-xl border border-input bg-card px-3 text-xs font-bold outline-none" aria-label="Urutkan">
                {SORTS.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
              </select>
            </div>
            {filtersOpen && (
              <div className="mb-6 rounded-3xl border border-border bg-card p-5 lg:hidden">{FilterPanel}</div>
            )}

            <div className="mb-5 hidden items-center justify-between lg:flex">
              <p className="text-sm text-muted-foreground">
                {`${filtered.length} aktivitas ditemukan`}
              </p>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Urutkan</span>
                <select value={sort} onChange={(e) => setSort(e.target.value)} className="h-9 rounded-xl border border-input bg-card px-3 text-xs font-bold outline-none" aria-label="Urutkan">
                  {SORTS.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
                </select>
              </div>
            </div>

            {filtered.length === 0 ? (
              <EmptyState
                icon={<Compass size={32} />}
                title="Tidak ada aktivitas yang cocok"
                description="Coba ubah filter pencarian atau reset untuk melihat semua wahana."
                action={<Button variant="outline" onClick={reset}>Reset Filter</Button>}
              />
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {filtered.map((a, i) => (
                   <ActivityCard
                   key={a.slug || a.id}
                   activity={a}
                   index={i}
                   showFavorite
                 />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
