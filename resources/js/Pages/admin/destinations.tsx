import { useState, useMemo } from "react";
import { Head, router } from "@inertiajs/react";
import {
  LayoutDashboard, Users, Building2, MapPin, Sailboat, CalendarRange,
  CreditCard, LifeBuoy, Star, BarChart3, Settings, Search, Plus, Pencil,
  Trash2, X, ExternalLink
} from "lucide-react";
import { DashboardShell, DashHeader, type NavItem } from "@/components/dashboard/DashboardShell";
import { Card, Badge, Button, Input, EmptyState } from "@/components/ui/primitives";
import { toast } from "sonner";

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

interface DestinationItem {
  id: string;
  slug: string;
  name: string;
  city: string;
  province: string;
  island: string;
  description: string;
  image: string;
  rating: number;
  reviewCount: number;
  lat: number;
  lng: number;
  maps_url?: string | null;
  activities_count: number;
}

const EMPTY_FORM = {
  name: "",
  city: "Sumenep",
  province: "Jawa Timur",
  island: "Madura",
  description: "",
  image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop",
  lat: "-6.902",
  lng: "113.992",
  maps_url: "",
};

export default function AdminDestinationsPage({ destinations = [], user }: { destinations: DestinationItem[]; user: any }) {
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const filtered = useMemo(() => {
    if (!search.trim()) return destinations;
    const q = search.toLowerCase();
    return destinations.filter(
      (d) => d.name.toLowerCase().includes(q) || d.city.toLowerCase().includes(q) || d.island.toLowerCase().includes(q)
    );
  }, [destinations, search]);

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEdit = (d: DestinationItem) => {
    setEditingId(d.id);
    setForm({
      name: d.name,
      city: d.city,
      province: d.province,
      island: d.island,
      description: d.description,
      image: d.image,
      lat: String(d.lat),
      lng: String(d.lng),
      maps_url: d.maps_url || "",
    });
    setModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const url = editingId ? `/admin/destinations/${editingId}` : "/admin/destinations";
    const method = editingId ? "put" : "post";

    router[method](url, form, {
      preserveScroll: true,
      onSuccess: () => {
        toast.success(editingId ? "Destinasi berhasil diperbarui!" : "Destinasi baru berhasil ditambahkan!");
        setModalOpen(false);
        setSaving(false);
      },
      onError: (err: any) => {
        toast.error(err?.message || "Periksa kembali data destinasi Anda.");
        setSaving(false);
      },
    });
  };

  const handleDelete = (d: DestinationItem) => {
    if (!confirm(`Hapus destinasi "${d.name}"?`)) return;
    router.delete(`/admin/destinations/${d.id}`, {
      preserveScroll: true,
      onSuccess: () => toast.success(`Destinasi ${d.name} dihapus.`),
      onError: (err: any) => toast.error(err?.message || "Gagal menghapus destinasi."),
    });
  };

  return (
    <DashboardShell user={user} items={NAV_ITEMS} title="Destinasi">
      <Head title="Destinations | Admin PantaiGo" />
      <DashHeader
        title="Manajemen Destinasi Wisata"
        subtitle={`Kelola ${destinations.length} destinasi bahari dan wisata unggulan di PantaiGo.`}
        action={
          <Button onClick={openCreate} size="sm">
            <Plus size={16} /> Tambah Destinasi
          </Button>
        }
      />

      <Card className="p-4 mb-6">
        <div className="relative max-w-md">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari nama pantai, pulau, atau kecamatan..."
            className="pl-9"
          />
        </div>
      </Card>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<MapPin size={28} />}
          title="Destinasi tidak ditemukan"
          description="Coba kata kunci lain atau tambahkan destinasi baru."
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((d) => (
            <Card key={d.id} className="overflow-hidden flex flex-col">
              <div className="relative h-40 w-full bg-muted">
                <img src={d.image} alt={d.name} className="h-full w-full object-cover" />
                <div className="absolute top-2.5 right-2.5 flex gap-1.5">
                  <Badge variant="info">{d.activities_count} Wahana</Badge>
                </div>
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display font-extrabold text-base line-clamp-1">{d.name}</h3>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-500">
                      <Star size={13} className="fill-amber-400" /> {Number(d.rating).toFixed(1)}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {d.city}, {d.province} ({d.island})
                  </p>
                  <p className="text-xs text-muted-foreground mt-2 line-clamp-2">{d.description}</p>
                  <p className="text-[11px] font-mono text-muted-foreground mt-2">
                    Koordinat: {d.lat}, {d.lng}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-2 pt-3 border-t border-border">
                  <a
                    href={`/explore?destination=${d.slug}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-secondary hover:underline"
                  >
                    <ExternalLink size={13} /> Lihat
                  </a>
                  <div className="flex gap-1.5">
                    <Button size="sm" variant="outline" onClick={() => openEdit(d)}>
                      <Pencil size={13} /> Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleDelete(d)}
                      className="border-rose-300 text-rose-600 hover:bg-rose-50"
                    >
                      <Trash2 size={13} />
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
          <Card className="w-full max-w-lg max-h-[90vh] overflow-y-auto p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-lg font-extrabold">
                {editingId ? "Edit Destinasi" : "Tambah Destinasi Baru"}
              </h2>
              <button onClick={() => setModalOpen(false)} className="rounded-lg p-1 hover:bg-muted">
                <X size={18} />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-3">
              <div>
                <label className="text-xs font-bold">Nama Destinasi</label>
                <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                <div>
                  <label className="text-xs font-bold">Kota/Kabupaten</label>
                  <Input value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} required />
                </div>
                <div>
                  <label className="text-xs font-bold">Provinsi</label>
                  <Input value={form.province} onChange={(e) => setForm({ ...form, province: e.target.value })} required />
                </div>
                <div>
                  <label className="text-xs font-bold">Pulau</label>
                  <Input value={form.island} onChange={(e) => setForm({ ...form, island: e.target.value })} required />
                </div>
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-bold">Latitude</label>
                  <Input type="number" step="any" value={form.lat} onChange={(e) => setForm({ ...form, lat: e.target.value })} required />
                </div>
                <div>
                  <label className="text-xs font-bold">Longitude</label>
                  <Input type="number" step="any" value={form.lng} onChange={(e) => setForm({ ...form, lng: e.target.value })} required />
                </div>
              </div>
              <div>
                <label className="text-xs font-bold">URL Foto</label>
                <Input value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} required />
              </div>
              <div>
                <label className="text-xs font-bold">Link Google Maps (Opsional)</label>
                <Input value={form.maps_url} onChange={(e) => setForm({ ...form, maps_url: e.target.value })} />
              </div>
              <div>
                <label className="text-xs font-bold">Deskripsi</label>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full rounded-xl border border-border bg-background px-3 py-2 text-sm"
                  required
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <Button type="button" variant="outline" onClick={() => setModalOpen(false)}>Batal</Button>
                <Button type="submit" disabled={saving}>{saving ? "Menyimpan..." : "Simpan Destinasi"}</Button>
              </div>
            </form>
          </Card>
        </div>
      )}
    </DashboardShell>
  );
}
