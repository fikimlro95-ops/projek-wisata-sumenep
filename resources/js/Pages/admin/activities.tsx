import { Head, Link, router } from "@inertiajs/react";
import { useState, useMemo } from "react";
import {
  LayoutDashboard, Users, Building2, MapPin, Sailboat,
  CalendarRange, CreditCard, LifeBuoy, Star, BarChart3, Settings,
  Search, ExternalLink, Clock, Users as UsersIcon, CheckCircle2,
  Filter, ArrowUpRight, Sparkles
} from "lucide-react";
import { DashboardShell, DashHeader, type NavItem } from "@/components/dashboard/DashboardShell";
import { Card, Badge, Button, Input, EmptyState } from "@/components/ui/primitives";
import { formatIDR, CATEGORY_LABELS } from "@/lib/utils";

const NAV_ITEMS: NavItem[] = [
  { href: "/admin", label: "Overview", icon: <LayoutDashboard size={17} /> },
  { href: "/admin/users", label: "Users", icon: <Users size={17} /> },
  { href: "/admin/partners", label: "Partners", icon: <Building2 size={17} /> },
  { href: "/admin/destinations", label: "Destinations", icon: <MapPin size={17} /> },
  { href: "/admin/activities", label: "Activities", icon: <Sailboat size={17} /> },
  { href: "/admin/bookings", label: "Bookings", icon: <CalendarRange size={17} /> },
  { href: "/admin/payments", label: "Payments", icon: <CreditCard size={17} /> },
  { href: "/admin/refunds", label: "Refunds", icon: <LifeBuoy size={17} /> },
  { href: "/admin/reviews", label: "Reviews", icon: <Star size={17} /> },
  { href: "/admin/analytics", label: "Analytics", icon: <BarChart3 size={17} /> },
  { href: "/admin/settings", label: "Settings", icon: <Settings size={17} /> },
];

interface Activity {
  id: string;
  name: string;
  slug: string;
  category: string;
  description: string;
  price: number;
  durationMin: number;
  capacityPerSlot: number;
  minParticipants: number;
  rating: number;
  reviewCount: number;
  images: string[] | null;
  partnerId: string;
  partnerName: string;
  partnerEmail: string;
  partnerLocation: string;
  destinationName: string;
  destinationCity: string;
  created_at: string | null;
}

interface PartnerFilter {
  id: string;
  name: string;
  activityCount: number;
}

interface AdminActivitiesProps {
  activities: Activity[];
  partners: PartnerFilter[];
  selectedPartnerId?: string;
  user: any;
}

const CATEGORY_TABS = [
  { id: "ALL", label: "Semua Kategori" },
  { id: "BOAT", label: "Sewa Kapal" },
  { id: "WATERSPORT", label: "Watersport" },
  { id: "TOUR", label: "Tur Wisata" },
];

export default function AdminActivitiesPage({
  activities = [],
  partners = [],
  selectedPartnerId = "ALL",
  user,
}: AdminActivitiesProps) {
  const [partnerFilter, setPartnerFilter] = useState<string>(selectedPartnerId);
  const [categoryFilter, setCategoryFilter] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Handle partner filter change
  const handlePartnerChange = (val: string) => {
    setPartnerFilter(val);
  };

  // Filtered activities
  const filteredActivities = useMemo(() => {
    return activities.filter((act) => {
      // Partner filter
      if (partnerFilter !== "ALL" && act.partnerId !== partnerFilter) {
        return false;
      }
      // Category filter
      if (categoryFilter !== "ALL" && act.category !== categoryFilter) {
        return false;
      }
      // Search query
      if (searchQuery.trim() !== "") {
        const q = searchQuery.toLowerCase();
        const matchName = act.name.toLowerCase().includes(q);
        const matchPartner = act.partnerName.toLowerCase().includes(q);
        const matchDest = act.destinationName.toLowerCase().includes(q) || act.destinationCity.toLowerCase().includes(q);
        if (!matchName && !matchPartner && !matchDest) {
          return false;
        }
      }
      return true;
    });
  }, [activities, partnerFilter, categoryFilter, searchQuery]);

  // Statistics calculation
  const totalActivities = activities.length;
  const partnersWithActivities = partners.filter((p) => p.activityCount > 0).length;

  return (
    <DashboardShell user={user} items={NAV_ITEMS} title="Activities">
      <Head title="Semua Wahana Mitra | Admin PantaiGo" />

      <DashHeader
        title="Daftar Wahana Semua Partner"
        subtitle="Pantau total wahana dari setiap operator, spesifikasi kapasitas, tarif, dan kepemilikan mitra."
        action={
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-2 rounded-xl bg-card px-3.5 py-2 text-xs font-bold shadow-sm border border-border">
              <Sailboat size={14} className="text-primary" />
              <span>Total Wahana:</span>
              <span className="text-primary font-extrabold">{totalActivities}</span>
            </div>
            <div className="flex items-center gap-2 rounded-xl bg-card px-3.5 py-2 text-xs font-bold shadow-sm border border-border">
              <Building2 size={14} className="text-secondary" />
              <span>Mitra Aktif Berwahana:</span>
              <span className="text-secondary font-extrabold">{partnersWithActivities} / {partners.length}</span>
            </div>
          </div>
        }
      />

      {/* Filter and Search Bar */}
      <div className="mb-6 space-y-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          {/* Partner Selector Dropdown */}
          <div className="flex items-center gap-2 flex-1 max-w-md">
            <span className="text-xs font-bold text-muted-foreground whitespace-nowrap flex items-center gap-1.5">
              <Building2 size={14} /> Filter Partner:
            </span>
            <select
              value={partnerFilter}
              onChange={(e) => handlePartnerChange(e.target.value)}
              className="w-full rounded-xl border border-input bg-background px-3 py-2 text-xs font-medium text-foreground shadow-sm transition focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              aria-label="Filter berdasarkan mitra operator"
            >
              <option value="ALL">Semua Mitra Operator ({totalActivities} wahana)</option>
              {partners.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} — {p.activityCount} Wahana
                </option>
              ))}
            </select>
          </div>

          {/* Search Input */}
          <div className="relative flex-1 max-w-sm">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari nama wahana, mitra, lokasi…"
              className="pl-10 text-xs h-9"
              aria-label="Cari wahana"
            />
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 rounded-2xl bg-muted p-1.5">
          {CATEGORY_TABS.map((tab) => {
            const isSelected = categoryFilter === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setCategoryFilter(tab.id)}
                className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition ${
                  isSelected
                    ? "bg-card shadow-sm text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Activities Grid */}
      {filteredActivities.length === 0 ? (
        <EmptyState
          icon={<Sailboat size={36} />}
          title="Tidak Ada Wahana Ditemukan"
          description={
            partnerFilter !== "ALL" || categoryFilter !== "ALL" || searchQuery
              ? "Tidak ada wahana yang sesuai dengan filter atau pencarian Anda."
              : "Belum ada mitra yang menambahkan wahana di platform."
          }
          action={
            (partnerFilter !== "ALL" || categoryFilter !== "ALL" || searchQuery) ? (
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setPartnerFilter("ALL");
                  setCategoryFilter("ALL");
                  setSearchQuery("");
                }}
              >
                Reset Semua Filter
              </Button>
            ) : undefined
          }
        />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredActivities.map((act) => {
            const imgUrl = act.images && act.images.length > 0 ? act.images[0] : "/images/boat-default.jpg";
            const categoryLabel = CATEGORY_LABELS[act.category as keyof typeof CATEGORY_LABELS] || act.category;

            return (
              <Card
                key={act.id}
                className="overflow-hidden flex flex-col justify-between transition-all hover:shadow-md hover:border-primary/40 group"
              >
                <div>
                  {/* Image & Badges */}
                  <div className="relative h-44 w-full bg-muted overflow-hidden">
                    <img
                      src={imgUrl}
                      alt={act.name}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1.5">
                      <span className="rounded-full bg-black/60 backdrop-blur px-2.5 py-1 text-[11px] font-bold text-white shadow">
                        {categoryLabel}
                      </span>
                    </div>

                    <div className="absolute top-2.5 right-2.5">
                      <span className="flex items-center gap-1 rounded-full bg-black/60 backdrop-blur px-2 py-1 text-[11px] font-bold text-amber-300 shadow">
                        <Star size={11} className="fill-amber-400 text-amber-400" />
                        {act.rating ? act.rating.toFixed(1) : "5.0"}
                      </span>
                    </div>

                    {/* Destination City Badge */}
                    <div className="absolute bottom-2.5 left-2.5">
                      <span className="flex items-center gap-1 rounded-full bg-black/70 backdrop-blur px-2.5 py-1 text-[11px] font-medium text-white shadow">
                        <MapPin size={11} className="text-secondary" />
                        {act.destinationCity || act.destinationName || "Indonesia"}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-4 space-y-3">
                    {/* Activity Title */}
                    <div>
                      <h3 className="font-display font-extrabold text-base leading-snug line-clamp-1 group-hover:text-primary transition-colors">
                        {act.name}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-xs text-muted-foreground leading-relaxed">
                        {act.description || "Tidak ada deskripsi rinci untuk wahana ini."}
                      </p>
                    </div>

                    {/* Partner Ownership Badge */}
                    <div className="rounded-xl border border-border/70 bg-muted/40 p-2.5 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary font-bold text-xs">
                          {act.partnerName.charAt(0)}
                        </div>
                        <div className="min-w-0">
                          <p className="text-[11px] font-bold text-foreground truncate">
                            {act.partnerName}
                          </p>
                          <p className="text-[10px] text-muted-foreground truncate">
                            {act.partnerLocation}
                          </p>
                        </div>
                      </div>
                      <Badge variant="info" className="text-[10px] shrink-0 font-semibold">
                        Mitra
                      </Badge>
                    </div>

                    {/* Specifications */}
                    <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground bg-muted/20 p-2 rounded-xl">
                      <div className="flex items-center gap-1.5">
                        <Clock size={13} className="text-secondary shrink-0" />
                        <span>{act.durationMin} Menit</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <UsersIcon size={13} className="text-secondary shrink-0" />
                        <span>{act.capacityPerSlot} Pax / Slot</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer with Price & Actions */}
                <div className="p-4 pt-0 border-t border-border mt-2">
                  <div className="pt-3 flex items-center justify-between gap-2">
                    <div>
                      <span className="text-[10px] text-muted-foreground uppercase tracking-wider block">Tarif</span>
                      <span className="font-display font-extrabold text-base text-primary">
                        {formatIDR(act.price)}
                      </span>
                      <span className="text-[10px] text-muted-foreground ml-1">/ org</span>
                    </div>

                    <a
                      href={`/activity/${act.slug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-bold text-secondary hover:text-secondary/80 bg-secondary/10 hover:bg-secondary/20 px-3 py-1.5 rounded-xl transition"
                    >
                      Buka Wahana <ExternalLink size={12} />
                    </a>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </DashboardShell>
  );
}
