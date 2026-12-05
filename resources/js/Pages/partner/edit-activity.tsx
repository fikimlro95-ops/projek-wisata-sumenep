import { Head, Link, useForm } from "@inertiajs/react";
import { DashboardShell, DashHeader, type NavItem } from "@/components/dashboard/DashboardShell";
import {
  LayoutDashboard, CalendarRange, Sailboat, ScanLine, UserRound, ArrowLeft,
  Upload, Loader2, Plus, X, Image as ImageIcon, CheckCircle2, AlertCircle,
  Clock, Sparkles, Save, Trash2
} from "lucide-react";
import { Card, Button } from "@/components/ui/primitives";
import InputLabel from "@/Components/InputLabel";
import TextInput from "@/Components/TextInput";
import InputError from "@/Components/InputError";
import { useState } from "react";
import { toast } from "sonner";

const NAV_ITEMS: NavItem[] = [
  { href: "/partner", label: "Overview", icon: <LayoutDashboard size={17} /> },
  { href: "/partner/bookings", label: "Bookings", icon: <CalendarRange size={17} /> },
  { href: "/partner/activities", label: "Activities", icon: <Sailboat size={17} /> },
  { href: "/partner/scanner", label: "Scanner", icon: <ScanLine size={17} /> },
  { href: "/partner/profile", label: "Profile", icon: <UserRound size={17} /> },
];

const PRESET_TIMES = [
  { time: "07:00", label: "Pagi Awal" },
  { time: "08:00", label: "Pagi" },
  { time: "09:00", label: "Pagi" },
  { time: "10:00", label: "Pagi" },
  { time: "11:00", label: "Siang" },
  { time: "12:00", label: "Siang" },
  { time: "13:00", label: "Siang" },
  { time: "14:00", label: "Siang" },
  { time: "15:00", label: "Sore" },
  { time: "16:00", label: "Sore" },
  { time: "17:00", label: "Sunset" },
  { time: "17:30", label: "Sunset" },
];

export default function PartnerEditActivityPage({ activity, destinations = [], user }: any) {
  const initialImages: string[] = Array.isArray(activity.images) ? activity.images : [];
  const initialSlots: string[] = Array.isArray(activity.slots) ? activity.slots : ["09:00", "11:00", "14:00", "16:00"];

  const { data, setData, post, processing, errors } = useForm({
    name: activity.name || "",
    category: activity.category || "BOAT",
    description: activity.description || "",
    price: activity.price ? activity.price.toString() : "",
    durationMin: activity.durationMin ? activity.durationMin.toString() : "60",
    capacityPerSlot: activity.capacityPerSlot ? activity.capacityPerSlot.toString() : "10",
    minParticipants: activity.minParticipants ? activity.minParticipants.toString() : "1",
    destinationId: activity.destinationId || (destinations.length > 0 ? destinations[0].id : ""),
    slots: initialSlots,
    existingImages: initialImages,
    newImages: [] as File[],
  });

  const [newPreviews, setNewPreviews] = useState<string[]>([]);
  const [customTime, setCustomTime] = useState("");

  const totalImagesCount = data.existingImages.length + data.newImages.length;

  const toggleSlot = (t: string) => {
    if (data.slots.includes(t)) {
      if (data.slots.length === 1) {
        toast.error("Minimal harus ada 1 slot waktu operasional.");
        return;
      }
      setData("slots", data.slots.filter((s: string) => s !== t));
    } else {
      const next = [...data.slots, t].sort();
      setData("slots", next);
    }
  };

  const addCustomSlot = () => {
    if (!customTime) {
      toast.error("Pilih jam kustom terlebih dahulu.");
      return;
    }
    const parts = customTime.split(":");
    if (parts.length < 2) return;
    const formatted = `${parts[0].padStart(2, "0")}:${parts[1].padStart(2, "0")}`;

    if (data.slots.includes(formatted)) {
      toast.info(`Slot jam ${formatted} sudah ada dalam daftar.`);
      return;
    }

    const next = [...data.slots, formatted].sort();
    setData("slots", next);
    setCustomTime("");
    toast.success(`Slot jam ${formatted} berhasil ditambahkan!`);
  };

  const removeSlot = (t: string) => {
    if (data.slots.length === 1) {
      toast.error("Minimal harus ada 1 slot waktu operasional.");
      return;
    }
    setData("slots", data.slots.filter((s: string) => s !== t));
  };

  const applyPreset = (presetSlots: string[]) => {
    setData("slots", [...presetSlots].sort());
    toast.success("Jadwal slot waktu berhasil diperbarui!");
  };

  const handleNewImagesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(e.target.files || []);
    if (selectedFiles.length === 0) return;

    const validFiles = selectedFiles.filter(file => file.type.startsWith("image/"));
    if (validFiles.length === 0) {
      toast.error("File yang dipilih harus berupa gambar (JPG, PNG, WEBP).");
      return;
    }

    const remainingSlots = Math.max(0, 6 - data.existingImages.length);
    if (remainingSlots <= 0) {
      toast.info("Sudah mencapai batas maksimal 6 foto. Hapus foto lama terlebih dahulu jika ingin mengganti.");
      return;
    }

    const combinedNew = [...data.newImages, ...validFiles].slice(0, remainingSlots);
    if (data.newImages.length + validFiles.length > remainingSlots) {
      toast.info(`Maksimal 6 foto. Hanya ${remainingSlots} foto baru yang dapat ditambahkan.`);
    }

    setData("newImages", combinedNew);
    const previews = combinedNew.map(file => URL.createObjectURL(file));
    setNewPreviews(previews);

    e.target.value = "";
  };

  const removeExistingImage = (idxToRemove: number) => {
    if (totalImagesCount <= 1) {
      toast.error("Wahana harus memiliki minimal 1 foto aktif.");
      return;
    }
    const filtered = data.existingImages.filter((_, idx) => idx !== idxToRemove);
    setData("existingImages", filtered);
    toast.info("Foto lama dihapus dari daftar simpan.");
  };

  const removeNewImage = (idxToRemove: number) => {
    const filteredFiles = data.newImages.filter((_, idx) => idx !== idxToRemove);
    setData("newImages", filteredFiles);

    const filteredPreviews = newPreviews.filter((_, idx) => idx !== idxToRemove);
    setNewPreviews(filteredPreviews);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (data.slots.length === 0) {
      toast.error("Wajib memilih minimal 1 slot waktu operasional.");
      return;
    }
    if (totalImagesCount === 0) {
      toast.error("Wajib memiliki minimal 1 foto wahana.");
      return;
    }
    post(`/partner/activities/${activity.id}`);
  };

  return (
    <DashboardShell user={user} items={NAV_ITEMS} title={`Edit ${activity.name}`}>
      <Head title={`Edit Wahana: ${activity.name} | Partner PantaiGo`} />

      <div className="mb-6">
        <Link href="/partner/activities" className="inline-flex items-center gap-2 text-sm font-bold text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft size={16} /> Kembali ke Daftar Wahana
        </Link>
      </div>

      <DashHeader
        title={`Edit Wahana: ${activity.name}`}
        subtitle="Perbarui tarif, batas kuota, jadwal jam slot operasional, dan galeri foto wahana Anda."
      />

      <form onSubmit={submit} className="relative max-w-3xl pb-24 md:pb-8">
        <div className="space-y-6">
          
          {/* Section 1: Informasi Dasar */}
          <Card className="p-5 sm:p-7 shadow-sm border-gray-100 overflow-hidden relative">
            <div className="absolute top-0 left-0 w-1 h-full bg-primary" />
            <div className="mb-5 flex items-center gap-2 border-b border-gray-100 pb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Sailboat size={18} />
              </div>
              <div>
                <h3 className="font-display font-bold text-lg text-gray-800">Informasi Dasar</h3>
                <p className="text-xs text-muted-foreground">Detail utama tentang wahana Anda.</p>
              </div>
            </div>
            
            <div className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <InputLabel htmlFor="name" value="Nama Wahana / Kapal *" className="mb-1.5" />
                  <TextInput
                    id="name"
                    value={data.name}
                    onChange={(e) => setData("name", e.target.value)}
                    className="w-full bg-gray-50 focus:bg-white transition-colors"
                    placeholder="Misal: Banana Boat Pandawa"
                    required
                  />
                  <InputError message={errors.name} className="mt-2" />
                </div>

                <div>
                  <InputLabel htmlFor="category" value="Kategori *" className="mb-1.5" />
                  <select
                    id="category"
                    value={data.category}
                    onChange={(e) => setData("category", e.target.value)}
                    className="w-full rounded-xl border-gray-200 bg-gray-50 shadow-sm transition-colors focus:bg-white focus:border-primary focus:ring-primary sm:text-sm"
                  >
                    <option value="BOAT">Sewa Kapal (Boat)</option>
                    <option value="WATER_SPORT">Watersport (Jetski, Banana Boat, Paddle)</option>
                    <option value="TOUR">Tur & Snorkeling</option>
                  </select>
                  <InputError message={errors.category} className="mt-2" />
                </div>
              </div>

              <div>
                <InputLabel htmlFor="destinationId" value="Lokasi Beroperasi *" className="mb-1.5" />
                <select
                  id="destinationId"
                  value={data.destinationId}
                  onChange={(e) => setData("destinationId", e.target.value)}
                  className="w-full rounded-xl border-gray-200 bg-gray-50 shadow-sm transition-colors focus:bg-white focus:border-primary focus:ring-primary sm:text-sm"
                  required
                >
                  <option value="">Pilih Pantai / Lokasi</option>
                  {destinations.map((dest: any) => (
                    <option key={dest.id} value={dest.id}>{dest.name} - {dest.city || dest.province || 'Indonesia'}</option>
                  ))}
                </select>
                <InputError message={errors.destinationId} className="mt-2" />
              </div>

              <div>
                <InputLabel htmlFor="description" value="Deskripsi Singkat *" className="mb-1.5" />
                <textarea
                  id="description"
                  value={data.description}
                  onChange={(e) => setData("description", e.target.value)}
                  className="w-full rounded-xl border-gray-200 bg-gray-50 shadow-sm transition-colors focus:bg-white focus:border-primary focus:ring-primary sm:text-sm min-h-[120px] resize-y"
                  placeholder="Ceritakan pengalaman seru dan detail penting tentang wahana ini..."
                  required
                />
                <InputError message={errors.description} className="mt-2" />
              </div>
            </div>
          </Card>

          {/* Section 2: Harga & Operasional */}
          <Card className="p-5 sm:p-7 shadow-sm border-gray-100 overflow-hidden relative">
            <div className="absolute top-0 left-0 w-1 h-full bg-secondary" />
            <div className="mb-5 flex items-center gap-2 border-b border-gray-100 pb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-secondary/10 text-secondary">
                <CalendarRange size={18} />
              </div>
              <div>
                <h3 className="font-display font-bold text-lg text-gray-800">Harga & Operasional</h3>
                <p className="text-xs text-muted-foreground">Tentukan tarif dan kapasitas slot per jadwal.</p>
              </div>
            </div>
            
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <InputLabel htmlFor="price" value="Harga per Orang (Rp) *" className="mb-1.5" />
                <TextInput
                  id="price"
                  type="number"
                  value={data.price}
                  onChange={(e) => setData("price", e.target.value)}
                  className="w-full bg-gray-50 focus:bg-white transition-colors"
                  placeholder="Misal: 150000"
                  required
                />
                <InputError message={errors.price} className="mt-2" />
              </div>

              <div>
                <InputLabel htmlFor="durationMin" value="Durasi Wahana (Menit) *" className="mb-1.5" />
                <TextInput
                  id="durationMin"
                  type="number"
                  value={data.durationMin}
                  onChange={(e) => setData("durationMin", e.target.value)}
                  className="w-full bg-gray-50 focus:bg-white transition-colors"
                  placeholder="Misal: 60"
                  required
                />
                <InputError message={errors.durationMin} className="mt-2" />
              </div>

              <div>
                <InputLabel htmlFor="capacityPerSlot" value="Kapasitas per Slot (Orang) *" className="mb-1.5" />
                <TextInput
                  id="capacityPerSlot"
                  type="number"
                  value={data.capacityPerSlot}
                  onChange={(e) => setData("capacityPerSlot", e.target.value)}
                  className="w-full bg-gray-50 focus:bg-white transition-colors"
                  placeholder="Misal: 10"
                  required
                />
                <p className="mt-1 text-[11px] text-muted-foreground">Maksimum penumpang dalam 1 kali jalan/trip.</p>
                <InputError message={errors.capacityPerSlot} className="mt-2" />
              </div>

              <div>
                <InputLabel htmlFor="minParticipants" value="Minimal Peserta (Orang) *" className="mb-1.5" />
                <TextInput
                  id="minParticipants"
                  type="number"
                  value={data.minParticipants}
                  onChange={(e) => setData("minParticipants", e.target.value)}
                  className="w-full bg-gray-50 focus:bg-white transition-colors"
                  placeholder="Misal: 1"
                  required
                />
                <p className="mt-1 text-[11px] text-muted-foreground">Minimal orang agar tiket bisa dipesan.</p>
                <InputError message={errors.minParticipants} className="mt-2" />
              </div>
            </div>
          </Card>

          {/* Section 3: Jadwal & Slot Waktu Operasional */}
          <Card className="p-5 sm:p-7 shadow-sm border-gray-100 overflow-hidden relative">
            <div className="absolute top-0 left-0 w-1 h-full bg-highlight" />
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 pb-4">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-highlight/10 text-highlight">
                  <Clock size={18} />
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-gray-800">Slot Waktu Operasional *</h3>
                  <p className="text-xs text-muted-foreground">
                    Atur jam keberangkatan apa saja yang tersedia untuk wahana ini.
                  </p>
                </div>
              </div>

              <div>
                <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold border transition-colors ${
                  data.slots.length > 0 
                    ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-700 dark:text-emerald-400"
                    : "bg-red-500/10 border-red-500/20 text-red-700"
                }`}>
                  <CheckCircle2 size={13} /> {data.slots.length} Slot Jam Aktif
                </span>
              </div>
            </div>

            <div className="space-y-6">
              {/* Preset Quick Actions */}
              <div>
                <p className="text-xs font-bold text-gray-700 mb-2 flex items-center gap-1.5">
                  <Sparkles size={13} className="text-highlight" /> Pintasan Pilihan Cepat:
                </p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => applyPreset(["09:00", "11:00", "14:00", "16:00"])}
                    className="rounded-xl border border-border bg-gray-50 hover:bg-white hover:border-primary px-3 py-1.5 text-xs font-semibold text-gray-700 transition shadow-2xs hover:scale-102"
                  >
                    🕒 Reguler (09:00, 11:00, 14:00, 16:00)
                  </button>
                  <button
                    type="button"
                    onClick={() => applyPreset(["08:00", "09:00", "10:00", "11:00"])}
                    className="rounded-xl border border-border bg-gray-50 hover:bg-white hover:border-primary px-3 py-1.5 text-xs font-semibold text-gray-700 transition shadow-2xs hover:scale-102"
                  >
                    🌅 Pagi Saja (08:00 - 11:00)
                  </button>
                  <button
                    type="button"
                    onClick={() => applyPreset(["14:00", "15:00", "16:00", "17:00"])}
                    className="rounded-xl border border-border bg-gray-50 hover:bg-white hover:border-primary px-3 py-1.5 text-xs font-semibold text-gray-700 transition shadow-2xs hover:scale-102"
                  >
                    🌇 Sore Saja (14:00 - 17:00)
                  </button>
                  <button
                    type="button"
                    onClick={() => applyPreset(["08:00", "10:00", "13:00", "15:00", "17:00"])}
                    className="rounded-xl border border-border bg-gray-50 hover:bg-white hover:border-primary px-3 py-1.5 text-xs font-semibold text-gray-700 transition shadow-2xs hover:scale-102"
                  >
                    ⚡ Full Day (5 Jam)
                  </button>
                </div>
              </div>

              {/* Grid of Preset Times to Toggle */}
              <div>
                <p className="text-xs font-bold text-gray-700 mb-2">Klik Jam untuk Mengaktifkan / Menonaktifkan:</p>
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2.5">
                  {PRESET_TIMES.map((pt) => {
                    const isSelected = data.slots.includes(pt.time);
                    return (
                      <button
                        key={pt.time}
                        type="button"
                        onClick={() => toggleSlot(pt.time)}
                        className={`flex flex-col items-center justify-center p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                          isSelected
                            ? "bg-primary text-white border-primary shadow-sm scale-102 font-extrabold"
                            : "bg-gray-50 hover:bg-white hover:border-gray-300 text-gray-700 border-gray-200"
                        }`}
                      >
                        <span className="text-sm font-mono tracking-tight">{pt.time}</span>
                        <span className={`text-[10px] mt-0.5 ${isSelected ? "text-white/80" : "text-muted-foreground"}`}>
                          {pt.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Custom Time Slot Adder */}
              <div className="rounded-2xl border border-dashed border-gray-200 bg-gray-50/60 p-4">
                <p className="text-xs font-bold text-gray-700 mb-2 flex items-center gap-1.5">
                  <Plus size={14} className="text-primary" /> Tambah Jam Kustom Sendiri:
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <input
                    type="time"
                    value={customTime}
                    onChange={(e) => setCustomTime(e.target.value)}
                    className="h-10 rounded-xl border border-gray-200 bg-white px-3 text-sm font-mono shadow-xs focus:border-primary focus:ring-primary"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    onClick={addCustomSlot}
                    className="h-10 text-xs font-bold bg-white hover:bg-primary hover:text-white transition"
                  >
                    <Plus size={14} /> Tambah Jam
                  </Button>
                  <span className="text-[11px] text-muted-foreground">
                    Misal: 06:30, 12:30, atau 16:30.
                  </span>
                </div>
              </div>

              {/* Selected Slots Chips Preview */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <p className="text-xs font-bold text-gray-700">Daftar Slot Jam yang Ditetapkan:</p>
                  <span className="text-[11px] text-muted-foreground">
                    Perubahan slot waktu otomatis berlaku untuk jadwal mendatang
                  </span>
                </div>

                {data.slots.length === 0 ? (
                  <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-600 font-bold">
                    ⚠️ Belum ada slot waktu dipilih. Silakan pilih minimal satu jam di atas.
                  </div>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {data.slots.map((s: string) => (
                      <span
                        key={s}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-primary/10 border border-primary/20 px-3 py-1.5 text-xs font-mono font-bold text-primary shadow-2xs"
                      >
                        <Clock size={12} /> {s}
                        <button
                          type="button"
                          onClick={() => removeSlot(s)}
                          className="hover:bg-primary/20 rounded-full p-0.5 text-primary transition ml-0.5"
                          title="Hapus slot jam ini"
                        >
                          <X size={12} />
                        </button>
                      </span>
                    ))}
                  </div>
                )}
                <InputError message={(errors as any).slots} className="mt-2" />
              </div>
            </div>
          </Card>

          {/* Section 4: Galeri Foto Wahana */}
          <Card className="p-5 sm:p-7 shadow-sm border-gray-100 overflow-hidden relative">
            <div className="absolute top-0 left-0 w-1 h-full bg-accent" />
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 pb-4">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/10 text-accent">
                  <ImageIcon size={18} />
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-gray-800">Foto Wahana ({totalImagesCount}/6 Foto)</h3>
                  <p className="text-xs text-muted-foreground">
                    Kelola foto yang sudah ada atau unggah foto baru dari perangkat Anda.
                  </p>
                </div>
              </div>

              <div>
                <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold border transition-colors ${
                  totalImagesCount > 0
                    ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-700 dark:text-emerald-400"
                    : "bg-red-500/10 border-red-500/20 text-red-700"
                }`}>
                  <CheckCircle2 size={13} /> {totalImagesCount} Foto Tersedia
                </span>
              </div>
            </div>
            
            <div className="space-y-4">
              {/* Grid of Existing and New Photos */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {/* 1. Existing Photos */}
                {data.existingImages.map((src, idx) => (
                  <div key={`existing-${idx}`} className="relative group rounded-2xl overflow-hidden border border-border bg-black/5 aspect-[4/3] shadow-xs">
                    <img src={src} alt={`Foto Tersimpan ${idx + 1}`} className="w-full h-full object-cover transition duration-300 group-hover:scale-105" />

                    <div className="absolute top-2 left-2 flex gap-1">
                      {idx === 0 && (
                        <span className="rounded-full bg-primary/90 text-white text-[10px] font-bold px-2 py-0.5 shadow-sm backdrop-blur">
                          ⭐ Sampul Utama
                        </span>
                      )}
                      <span className="rounded-full bg-black/60 text-white text-[10px] font-bold px-2 py-0.5 backdrop-blur">
                        Tersimpan #{idx + 1}
                      </span>
                    </div>

                    {/* Delete Existing Photo Button */}
                    <button
                      type="button"
                      onClick={() => removeExistingImage(idx)}
                      className="absolute top-2 right-2 rounded-full bg-red-600 text-white p-1.5 shadow-md hover:bg-red-700 hover:scale-110 transition"
                      title="Hapus foto ini"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                ))}

                {/* 2. Newly Uploaded Photos Previews */}
                {newPreviews.map((src, idx) => (
                  <div key={`new-${idx}`} className="relative group rounded-2xl overflow-hidden border-2 border-emerald-500 bg-emerald-50/10 aspect-[4/3] shadow-xs">
                    <img src={src} alt={`Foto Baru ${idx + 1}`} className="w-full h-full object-cover transition duration-300 group-hover:scale-105" />

                    <div className="absolute top-2 left-2">
                      <span className="rounded-full bg-emerald-600 text-white text-[10px] font-bold px-2 py-0.5 shadow-sm backdrop-blur">
                        ✨ Foto Baru #{idx + 1}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeNewImage(idx)}
                      className="absolute top-2 right-2 rounded-full bg-red-600 text-white p-1.5 shadow-md hover:bg-red-700 hover:scale-110 transition"
                      title="Batal unggah foto ini"
                    >
                      <X size={13} />
                    </button>
                  </div>
                ))}

                {/* 3. Add More Photos Button (if total < 6) */}
                {totalImagesCount < 6 && (
                  <label
                    htmlFor="images-upload-edit"
                    className="flex flex-col items-center justify-center border-2 border-dashed border-primary/40 hover:border-primary rounded-2xl aspect-[4/3] cursor-pointer hover:bg-primary/5 transition text-center p-3"
                  >
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-1.5">
                      <Plus size={20} />
                    </div>
                    <span className="text-xs font-bold text-primary">Unggah Foto Baru</span>
                    <span className="text-[10px] text-muted-foreground mt-0.5">Sisa slot: {6 - totalImagesCount}</span>
                    <input
                      id="images-upload-edit"
                      type="file"
                      multiple
                      accept="image/png, image/jpeg, image/jpg, image/webp"
                      className="sr-only"
                      onChange={handleNewImagesChange}
                    />
                  </label>
                )}
              </div>

              <p className="text-[11px] text-muted-foreground">
                *Maksimal 6 foto wahana. Format: JPG, PNG, WEBP (maksimal 5MB per file). Tekan icon sampah/silang merah untuk menghapus foto yang tidak diinginkan.
              </p>

              <InputError message={(errors as any).existingImages || (errors as any).newImages} className="mt-2" />
            </div>
          </Card>
        </div>

        {/* Sticky Footer */}
        <div className="fixed bottom-0 left-0 right-0 z-50 md:sticky md:bottom-0 md:mt-8 p-4 bg-white/80 backdrop-blur-md border-t border-gray-200 md:rounded-2xl md:border shadow-[0_-4px_20px_-10px_rgba(0,0,0,0.1)] flex items-center justify-between md:justify-end gap-3 transition-all">
          <Link href="/partner/activities" className="hidden sm:inline-block">
            <Button type="button" variant="outline" className="w-full sm:w-auto h-12 px-6 rounded-xl font-bold">Batal</Button>
          </Link>
          <Button
            type="submit"
            disabled={processing || totalImagesCount === 0 || data.slots.length === 0}
            className={`w-full sm:w-auto h-12 px-8 rounded-xl font-bold text-base shadow-lg transition-all ${
              totalImagesCount === 0 || data.slots.length === 0
                ? 'opacity-60 cursor-not-allowed bg-gray-400'
                : 'shadow-primary/30'
            }`}
          >
            {processing ? (
              <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Menyimpan Perubahan...</>
            ) : (
              <><Save className="mr-2 h-5 w-5" /> Simpan Perubahan Wahana</>
            )}
          </Button>
        </div>
      </form>
    </DashboardShell>
  );
}
