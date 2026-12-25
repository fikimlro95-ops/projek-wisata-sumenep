"use client";

import { useState } from "react";
import { router } from "@inertiajs/react";
;
import { Plus, Pencil, Trash2, X, Star, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { Card, Button, Input, Label, Textarea, Select, Badge } from "@/components/ui/primitives";
import { formatIDR, CATEGORY_LABELS } from "@/lib/utils";

interface Act {
  id: string; name: string; category: string; description: string; price: number;
  durationMin: number; capacityPerSlot: number; destinationId: string;
  images: string[]; rating: number; reviewCount: number;
}

const EMPTY = { name: "", category: "JETSKI", description: "", price: 100000, durationMin: 30, capacityPerSlot: 8, destinationId: "", images: "" };

export function PartnerActivitiesManager({ activities, destinations }: {
  activities: Act[]; destinations: { id: string; name: string }[];
}) {
  const [modal, setModal] = useState<"create" | Act | null>(null);
  const [form, setForm] = useState({ ...EMPTY });
  const [saving, setSaving] = useState(false);

  function openCreate() { setForm({ ...EMPTY, destinationId: destinations[0]?.id ?? "" }); setModal("create"); }
  function openEdit(a: Act) {
    setForm({ name: a.name, category: a.category, description: a.description, price: a.price, durationMin: a.durationMin, capacityPerSlot: a.capacityPerSlot, destinationId: a.destinationId, images: a.images[0] ?? "" });
    setModal(a);
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    const isEdit = modal !== "create";
    const payload = {
      name: form.name, category: form.category, description: form.description,
      price: Number(form.price), durationMin: Number(form.durationMin), capacityPerSlot: Number(form.capacityPerSlot),
      destinationId: form.destinationId,
      images: form.images ? [form.images] : undefined,
      safety: ["Wajib life vest", "Ikuti instruksi instruktur"],
    };
    const res = await fetch(isEdit ? `/api/partner/activities/${(modal as Act).id}` : "/api/partner/activities", {
      method: isEdit ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(isEdit ? { name: payload.name, description: payload.description, price: payload.price, durationMin: payload.durationMin, capacityPerSlot: payload.capacityPerSlot } : payload),
    });
    const data = await res.json();
    setSaving(false);
    if (!res.ok) { toast.error(data.error ?? "Gagal menyimpan"); return; }
    toast.success(isEdit ? "Aktivitas diperbarui ✓" : "Aktivitas baru ditambahkan 🎉");
    setModal(null);
    router.reload();
  }

  async function remove(id: string, name: string) {
    if (!confirm(`Hapus "${name}"? Slot terkait juga akan dihapus.`)) return;
    const res = await fetch(`/api/partner/activities/${id}`, { method: "DELETE" });
    if (res.ok) { toast.success("Aktivitas dihapus"); router.reload(); }
    else toast.error("Gagal menghapus");
  }

  return (
    <div>
      <div className="mb-5 flex justify-end">
        <Button onClick={openCreate}><Plus size={16} /> Tambah Aktivitas</Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {activities.map((a) => (
          <Card key={a.id} className="card-hover flex gap-4 p-4">
            <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl">
              <img  src={a.images[0]} alt=""  sizes="96px" className="object-cover" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-display font-extrabold">{a.name}</p>
                  <p className="text-xs text-muted-foreground">{CATEGORY_LABELS[a.category] ?? a.category} · {a.durationMin} menit</p>
                </div>
                <div className="flex gap-1">
                  <button onClick={() => openEdit(a)} aria-label={`Edit ${a.name}`} className="flex h-8 w-8 items-center justify-center rounded-lg border border-border transition hover:bg-muted"><Pencil size={14} /></button>
                  <button onClick={() => remove(a.id, a.name)} aria-label={`Hapus ${a.name}`} className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-destructive transition hover:bg-destructive/10"><Trash2 size={14} /></button>
                </div>
              </div>
              <p className="mt-1 line-clamp-1 text-xs text-muted-foreground">{a.description}</p>
              <div className="mt-2 flex items-center gap-3">
                <span className="font-display font-extrabold text-secondary">{formatIDR(a.price)}</span>
                <span className="text-xs text-muted-foreground">⭐ {a.rating.toFixed(1)} ({a.reviewCount})</span>
                <Badge>{a.capacityPerSlot}/slot</Badge>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* modal */}
      <AnimatePresence>
        {modal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-0 sm:items-center sm:p-6" role="dialog" aria-modal="true" onClick={() => setModal(null)}>
            <motion.div
              initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 60, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-card p-6 shadow-2xl sm:rounded-3xl"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-extrabold">{modal === "create" ? "Tambah Aktivitas" : "Edit Aktivitas"}</h2>
                <button onClick={() => setModal(null)} aria-label="Tutup" className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-muted"><X size={17} /></button>
              </div>
              <form onSubmit={save} className="mt-4 space-y-4">
                <div>
                  <Label htmlFor="pa-name">Nama aktivitas</Label>
                  <Input id="pa-name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required minLength={3} />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label htmlFor="pa-cat">Kategori</Label>
                    <Select id="pa-cat" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} disabled={modal !== "create"}>
                      {Object.entries(CATEGORY_LABELS).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="pa-dest">Lokasi</Label>
                    <Select id="pa-dest" value={form.destinationId} onChange={(e) => setForm({ ...form, destinationId: e.target.value })} disabled={modal !== "create"}>
                      {destinations.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
                    </Select>
                  </div>
                </div>
                <div>
                  <Label htmlFor="pa-desc">Deskripsi</Label>
                  <Textarea id="pa-desc" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={3} required minLength={20} />
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div>
                    <Label htmlFor="pa-price">Harga (Rp)</Label>
                    <Input id="pa-price" type="number" min={10000} value={form.price} onChange={(e) => setForm({ ...form, price: Number(e.target.value) })} required />
                  </div>
                  <div>
                    <Label htmlFor="pa-dur">Durasi (mnt)</Label>
                    <Input id="pa-dur" type="number" min={10} value={form.durationMin} onChange={(e) => setForm({ ...form, durationMin: Number(e.target.value) })} required />
                  </div>
                  <div>
                    <Label htmlFor="pa-cap">Kapasitas/slot</Label>
                    <Input id="pa-cap" type="number" min={1} value={form.capacityPerSlot} onChange={(e) => setForm({ ...form, capacityPerSlot: Number(e.target.value) })} required />
                  </div>
                </div>
                <div>
                  <Label htmlFor="pa-img">URL foto utama</Label>
                  <Input id="pa-img" value={form.images} onChange={(e) => setForm({ ...form, images: e.target.value })} placeholder="https://…" />
                </div>
                <div className="flex justify-end gap-2 border-t border-border pt-4">
                  <Button type="button" variant="outline" onClick={() => setModal(null)}>Batal</Button>
                  <Button type="submit" disabled={saving}>
                    {saving ? <Loader2 size={15} className="animate-spin" /> : null} Simpan
                  </Button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
