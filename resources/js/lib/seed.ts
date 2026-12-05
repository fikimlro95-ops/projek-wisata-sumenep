// PANTAIgo — Demo seed data
// Catatan: Seluruh data di bawah adalah DATA DEMO (nama pantai Indonesia sebagai
// contoh) dan dapat diganti/diperbarui kapan saja via Admin → Destinasi.

export const DEMO_USERS = [
  { id: "u-cust", name: "Rizky Pratama", email: "budi@pantaigo.id", phone: "0812-3456-7890", password: "customer123", role: "CUSTOMER" as const, avatarColor: "#087E8B" },
  { id: "u-partner", name: "Wayan Surya", email: "partner@pantaigo.id", phone: "0813-2222-3333", password: "partner123", role: "PARTNER" as const, avatarColor: "#FF8A3D" },
  { id: "u-admin", name: "Admin PantaiGo", email: "admin@pantaigo.id", phone: "0800-1234-5678", password: "admin123", role: "ADMIN" as const, avatarColor: "#063B4C" },
];

export const DEMO_PARTNERS = [
  {
    id: "p-bali", slug: "bali-watersport", name: "Bali Watersport Pro", ownerName: "Wayan Surya",
    email: "partner@pantaigo.id", phone: "0813-2222-3333", location: "Pantai Pandawa, Bali",
    description: "Operator watersport berpengalaman 12 tahun di kawasan Pandawa. Semua instruktur bersertifikat APWI.",
    status: "VERIFIED" as const, rating: 4.8, documentUrl: "/documents/nib-bali-watersport.pdf", logoColor: "#087E8B",
  },
  {
    id: "p-pangandaran", slug: "pangandaran-marine", name: "Pangandaran Marine Club", ownerName: "Dedi Kurniawan",
    email: "dedi@pangandaranmarine.id", phone: "0812-8888-1111", location: "Pantai Pangandaran, Jawa Barat",
    description: "Komunitas operator pangkalan banana boat & jetski yang tergabung resmi di Pangandaran.",
    status: "VERIFIED" as const, rating: 4.6, documentUrl: "/documents/nib-pangandaran-marine.pdf", logoColor: "#20C997",
  },
  {
    id: "p-lombok", slug: "lombok-blue", name: "Lombok Blue Adventure", ownerName: "M. Ramadan",
    email: "ramadan@lombokblue.id", phone: "0819-5555-4444", location: "Pantai Tanjung Aan, Lombok",
    description: "Spesialis snorkeling trip Gili dan paddle board sunrise di Pantai Tanjung Aan.",
    status: "PENDING" as const, rating: 4.7, documentUrl: "/documents/nib-lombok-blue.pdf", logoColor: "#FF8A3D",
  },
  {
    id: "p-bintan", slug: "bintan-wave", name: "Bintan Wave Rider", ownerName: "Siti Halimah",
    email: "siti@bintanwave.id", phone: "0811-7777-2222", location: "Pantai Trikora, Bintan",
    description: "Operator ATV pantai dan watersport keluarga di kawasan Trikora, Bintan.",
    status: "VERIFIED" as const, rating: 4.5, documentUrl: "/documents/nib-bintan-wave.pdf", logoColor: "#087E8B",
  },
  {
    id: "p-papuma", slug: "papuma-oi", name: "Papuma Ocean Indah", ownerName: "Agus Setiawan",
    email: "agus@papumaOi.id", phone: "0813-9999-8080", location: "Pantai Papuma, Jember",
    description: "Pengelola wahana pesisir Papuma: jetski, banana boat, dan kano.",
    status: "REJECTED" as const, rating: 0, documentUrl: "", logoColor: "#5B7A85",
  },
];

export const DEMO_DESTINATIONS = [
  {
    id: "d-pandawa", slug: "pandawa", name: "Pantai Pandawa", city: "Badung", province: "Bali", island: "Bali",
    description: "Pantai berlansir tebing kapur dengan ombak tenang — surganya watersport keluarga di Bali selatan.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop", rating: 4.8, reviewCount: 2140, lat: -8.8389, lng: 115.1609,
  },
  {
    id: "d-tanjungan", slug: "tanjung-aan", name: "Pantai Tanjung Aan", city: "Lombok Tengah", province: "NTB", island: "Lombok",
    description: "Pasir sehalus tepung dengan air sebening kaca. Titik awal terbaik menuju Gili-Petagan.",
    image: "https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=1200&auto=format&fit=crop", rating: 4.7, reviewCount: 986, lat: -8.9044, lng: 116.3133,
  },
  {
    id: "d-pangandaran", slug: "pangandaran", name: "Pantai Pangandaran", city: "Pangandaran", province: "Jawa Barat", island: "Jawa",
    description: "Pantai nasional legendaris dengan roller coaster ombak yang ramah untuk pemula.",
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=1200&auto=format&fit=crop", rating: 4.6, reviewCount: 3320, lat: -7.6822, lng: 108.6553,
  },
  {
    id: "d-trikora", slug: "trikora", name: "Pantai Trikora", city: "Bintan", province: "Kepulauan Riau", island: "Sumatra",
    description: "Rantai pantai berbatu merah dengan air jernih di timur Pulau Bintan.",
    image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?q=80&w=1200&auto=format&fit=crop", rating: 4.5, reviewCount: 764, lat: 0.9833, lng: 104.6333,
  },
  {
    id: "d-papuma", slug: "papuma", name: "Pantai Papuma", city: "Jember", province: "Jawa Timur", island: "Jawa",
    description: "Pantai dengan batu karang ikonik dan sunrise terbaik di Jawa Timur.",
    image: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?q=80&w=1200&auto=format&fit=crop", rating: 4.6, reviewCount: 1120, lat: -8.3306, lng: 113.4775,
  },
  {
    id: "d-tanibung", slug: "tanjung-bira", name: "Pantai Tanjung Bira", city: "Bulukumba", province: "Sulawesi Selatan", island: "Sulawesi",
    description: "Pasir putih lembut dengan jukung tradisional — 'Mecca' snorkeling Sulawesi.",
    image: "https://images.unsplash.com/photo-1548574505-5e239809ee19?q=80&w=1200&auto=format&fit=crop", rating: 4.7, reviewCount: 890, lat: -5.5875, lng: 120.4336,
  },
  {
    id: "d-mertesari", slug: "meretesari", name: "Pantai Mertesari", city: "Banyuwangi", province: "Jawa Timur", island: "Jawa",
    description: "Pantai surf village dengan gelombang konsisten sepanjang tahun.",
    image: "https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?q=80&w=1200&auto=format&fit=crop", rating: 4.4, reviewCount: 620, lat: -8.2047, lng: 114.3833,
  },
  {
    id: "d-tobelo", slug: "tobelo", name: "Pantai Tobelo", city: "Halmahera", province: "Maluku Utara", island: "Maluku",
    description: "Permata tersembunyi Maluku dengan terumbu karang yang masih perawan.",
    image: "https://images.unsplash.com/photo-1560089000-7433a4ebbd64?q=80&w=1200&auto=format&fit=crop", rating: 4.8, reviewCount: 410, lat: 1.7333, lng: 128.0167,
  },
];

export const DEMO_ACTIVITIES = [
  {
    id: "a-jetski-pandawa", slug: "jetski-pandawa", name: "Jetski Pandawa", category: "JETSKI" as const,
    partnerId: "p-bali", destinationId: "d-pandawa",
    description: "Panaskan adrenaline mengendarai jetski Yamaha VX di pantai selatan Bali. Cocok untuk pemula — instruktur tersertifikasi mendampingi di lapangan, briefing keselamatan 10 menit sebelum bermain.",
    price: 150000, durationMin: 30, capacityPerSlot: 8, minParticipants: 1,
    images: ["https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?q=80&w=1200&auto=format&fit=crop", "https://images.unsplash.com/photo-1600320254374-ce2d293c324e?q=80&w=1200&auto=format&fit=crop", "https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=1200&auto=format&fit=crop"],
    includes: ["Alat keselamatan (vest & helmet)", "Briefing instruktur", "Ganti ruang air tawar", "Fotografer opsional (+Rp50.000)"],
    safety: ["Min. usia 12 tahun (dengan pendamping)", "Wajib mengenakan life vest", "Dilarang bermain saat gelombang > 1.5m"],
    badge: "Populer", isFeatured: true, rating: 4.8, reviewCount: 412,
  },
  {
    id: "a-banana-pangandaran", slug: "banana-boat-pangandaran", name: "Banana Boat Pangandaran", category: "BANANA_BOAT" as const,
    partnerId: "p-pangandaran", destinationId: "d-pangandaran",
    description: "Banana boat kelompok 4–6 orang dengan rute sejauh 500 meter ke tengah laut. Seru untuk outing kantor dan komunitas — 1 slot = 1 kapal penuh.",
    price: 100000, durationMin: 15, capacityPerSlot: 12, minParticipants: 2,
    images: ["https://images.unsplash.com/photo-1502933691298-84fc14542831?q=80&w=1200&auto=format&fit=crop", "https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=1200&auto=format&fit=crop", "https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?q=80&w=1200&auto=format&fit=crop"],
    includes: ["Life vest untuk semua peserta", "Kapal pengawal", "Asuransi aktivitas", "Hasil foto drone opsional"],
    safety: ["Anak di bawah 10 tahun didampingi orang tua", "Non-swimmer tetap aman dengan vest", "Wajib ikuti instruksi skipper"],
    badge: "Populer", isFeatured: true, rating: 4.6, reviewCount: 356,
  },
  {
    id: "a-paddle-pandawa", slug: "paddle-board-pandawa", name: "Paddle Board Sunrise", category: "PADDLE_BOARD" as const,
    partnerId: "p-bali", destinationId: "d-pandawa",
    description: "Tuntaskan sunrise dari atas stand-up paddle board di area yang tenang. Cocok untuk semua level — termasuk yang pertama kali berdiri di papan.",
    price: 75000, durationMin: 60, capacityPerSlot: 6, minParticipants: 1,
    images: ["https://images.unsplash.com/photo-1516815231560-8f41ec531527?q=80&w=1200&auto=format&fit=crop", "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?q=80&w=1200&auto=format&fit=crop", "https://images.unsplash.com/photo-1559827260-dc66d52bef19?q=80&w=1200&auto=format&fit=crop"],
    includes: ["Sewa SUP board & paddle", "Leash & vest", "Briefing keseimbangan", "Air mineral"],
    safety: ["Dilarang berlayar melewati buoy area", "Gunakan leash setiap saat"],
    badge: "Best Seller", isFeatured: true, rating: 4.9, reviewCount: 287,
  },
  {
    id: "a-atv-trikora", slug: "atv-pantai-trikora", name: "ATV Pantai Trikora", category: "ATV" as const,
    partnerId: "p-bintan", destinationId: "d-trikora",
    description: "Jelajahi garis pantai Trikora dengan ATV 200cc. Jalur 3.5 km menembus hutan bakau, desa nelayan, dan garis pantai berbatu.",
    price: 125000, durationMin: 45, capacityPerSlot: 10, minParticipants: 1,
    images: ["https://images.unsplash.com/photo-1595877244574-e90ce41ce089?q=80&w=1200&auto=format&fit=crop", "https://images.unsplash.com/photo-1502680390469-be75c86b636f?q=80&w=1200&auto=format&fit=crop", "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop"],
    includes: ["Sewa ATV & helmet", "Pemandu lokal", "Cuci mobil ATV", "Minuman dingin"],
    safety: ["Wajib SIM C atau izin tertulis", "Min. usia 17 tahun", "Gunakan sepatu tertutup"],
    badge: null, isFeatured: true, rating: 4.5, reviewCount: 198,
  },
  {
    id: "a-snorkel-aan", slug: "snorkeling-tanjung-aan", name: "Snorkeling Tanjung Aan", category: "SNORKELING" as const,
    partnerId: "p-lombok", destinationId: "d-tanjungan",
    description: "Trip snorkeling 2 titik di perairan jernih Tanjung Aan dengan perahu tradisional. Bonus: ikan-mengoi-kucing di momen pemberian makan ikan!",
    price: 150000, durationMin: 90, capacityPerSlot: 8, minParticipants: 1,
    images: ["https://images.unsplash.com/photo-1544551763-77ef2d0cfc6c?q=80&w=1200&auto=format&fit=crop", "https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?q=80&w=1200&auto=format&fit=crop", "https://images.unsplash.com/photo-1560089000-7433a4ebbd64?q=80&w=1200&auto=format&fit=crop"],
    includes: ["Alat snorkeling lengkap", "Perahu + skipper", "Fotografer bawah air (+Rp75.000)", "Snack kelapa muda"],
    safety: ["Min. usia 8 tahun", "Tidak dianjurkan untuk wanita hamil", "Cek pasang-surut sebelum berangkat"],
    badge: "Populer", isFeatured: true, rating: 4.7, reviewCount: 245,
  },
  {
    id: "a-jetski-pangandaran", slug: "jetski-pangandaran", name: "Jetski Pangandaran", category: "JETSKI" as const,
    partnerId: "p-pangandaran", destinationId: "d-pangandaran",
    description: "Jetski harga terjangkau di pantai nasional Pangandaran. Jalur setengah kilometer dengan pemandangan tebing Karang Camudi.",
    price: 150000, durationMin: 30, capacityPerSlot: 6, minParticipants: 1,
    images: ["https://images.unsplash.com/photo-1600320254374-ce2d293c324e?q=80&w=1200&auto=format&fit=crop", "https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?q=80&w=1200&auto=format&fit=crop", "https://images.unsplash.com/photo-1559827260-dc66d52bef19?q=80&w=1200&auto=format&fit=crop"],
    includes: ["Alat keselamatan", "Briefing 10 menit", "Ganti ruang", "Locker penitipan"],
    safety: ["Min. usia 12 tahun", "Wajib vest", "Jarak aman dari perahu lain"],
    badge: null, isFeatured: false, rating: 4.4, reviewCount: 156,
  },
  {
    id: "a-banana-pandawa", slug: "banana-boat-pandawa", name: "Banana Boat Pandawa", category: "BANANA_BOAT" as const,
    partnerId: "p-bali", destinationId: "d-pandawa",
    description: "Banana boat seru di kawasan Pandawa dengan lebar area bermain luas. Cocok untuk kelompok 4–6 orang.",
    price: 100000, durationMin: 15, capacityPerSlot: 10, minParticipants: 2,
    images: ["https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=1200&auto=format&fit=crop", "https://images.unsplash.com/photo-1502933691298-84fc14542831?q=80&w=1200&auto=format&fit=crop", "https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?q=80&w=1200&auto=format&fit=crop"],
    includes: ["Life vest", "Kapal pengawal", "Asuransi aktivitas", "Hasil foto"],
    safety: ["Anak di bawah 10 tahun didampingi", "Wajib vest", "Dilarang berdiri saat kapal bergerak"],
    badge: null, isFeatured: false, rating: 4.5, reviewCount: 231,
  },
  {
    id: "a-paddle-papuma", slug: "paddle-board-papuma", name: "Paddle Board Papuma", category: "PADDLE_BOARD" as const,
    partnerId: "p-papuma", destinationId: "d-papuma",
    description: "SUP board di kawasan batu karang ikonik Papuma dengan latar sunrise paling fotogenik di Jawa Timur.",
    price: 75000, durationMin: 60, capacityPerSlot: 5, minParticipants: 1,
    images: ["https://images.unsplash.com/photo-1551698618-1dfe5d97d256?q=80&w=1200&auto=format&fit=crop", "https://images.unsplash.com/photo-1516815231560-8f41ec531527?q=80&w=1200&auto=format&fit=crop", "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?q=80&w=1200&auto=format&fit=crop"],
    includes: ["Sewa board & paddle", "Vest & leash", "Briefing", "Air mineral"],
    safety: ["Gunakan leash", "Hindari area karang saat surut"],
    badge: null, isFeatured: false, rating: 4.3, reviewCount: 78,
  },
  {
    id: "a-snorkel-tobelo", slug: "snorkeling-tobelo", name: "Snorkeling Tobelo", category: "SNORKELING" as const,
    partnerId: "p-lombok", destinationId: "d-tobelo",
    description: "Tobelo adalah permata Maluku Utara — terumbu karang yang masih sangat alami. Trip 2 titik dengan perahu katamaran.",
    price: 150000, durationMin: 120, capacityPerSlot: 6, minParticipants: 1,
    images: ["https://images.unsplash.com/photo-1560089000-7433a4ebbd64?q=80&w=1200&auto=format&fit=crop", "https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?q=80&w=1200&auto=format&fit=crop", "https://images.unsplash.com/photo-1544551763-77ef2d0cfc6c?q=80&w=1200&auto=format&fit=crop"],
    includes: ["Alat snorkeling", "Perahu katamaran", "Guide lokal", "Makan siang ringan"],
    safety: ["Wajib vest", "Dilarang sentuh karang", "Cek cuaca sebelum berangkat"],
    badge: "Tersembunyi", isFeatured: false, rating: 4.8, reviewCount: 134,
  },
  {
    id: "a-atv-papuma", slug: "atv-pantai-papuma", name: "ATV Pantai Papuma", category: "ATV" as const,
    partnerId: "p-papuma", destinationId: "d-papuma",
    description: "Rute ATV di kawasan batu karang dan bukit Papuma. Petualangan off-road dengan panorama laut lepas.",
    price: 125000, durationMin: 45, capacityPerSlot: 8, minParticipants: 1,
    images: ["https://images.unsplash.com/photo-1502680390469-be75c86b636f?q=80&w=1200&auto=format&fit=crop", "https://images.unsplash.com/photo-1595877244574-e90ce41ce089?q=80&w=1200&auto=format&fit=crop", "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?q=80&w=1200&auto=format&fit=crop"],
    includes: ["Sewa ATV", "Helmet", "Pemandu", "Cuci kendaraan"],
    safety: ["Min. usia 17 tahun", "Wajib helmet", "Dilarang ngebut"],
    badge: null, isFeatured: false, rating: 4.2, reviewCount: 65,
  },
];

export const DEMO_REVIEWS = [
  { id: "r-1", activityId: "a-paddle-pandawa", userId: "u-cust", rating: 5, comment: "Instrukturnya sabar banget, pertama kali nyoba langsung bisa! Sunrise-nya wajib banget direkomendasiin.", photos: [], createdAt: "2026-08-20T10:00:00Z" },
  { id: "r-2", activityId: "a-jetski-pandawa", userId: "u-cust", rating: 5, comment: "Jetski-nya terawat, briefing-nya jelas. Booking lewat PantaiGo bikin nggak usah nunggu lama di pangkalan.", photos: [], createdAt: "2026-08-12T14:00:00Z" },
  { id: "r-3", activityId: "a-banana-pangandaran", userId: "u-cust", rating: 4, comment: "Seru untuk outing kantor. Agak lama antre kalau datang tanpa booking, untung kita udah e-ticket.", photos: [], createdAt: "2026-07-28T09:00:00Z" },
  { id: "r-4", activityId: "a-snorkel-aan", userId: "u-cust", rating: 5, comment: "Airnya jernih, coral-nya sehat. Fotografer bawah airnya worth it banget!", photos: [], createdAt: "2026-08-02T11:00:00Z" },
  { id: "r-5", activityId: "a-atv-trikora", userId: "u-cust", rating: 4, comment: "Rute menantang tapi pemandu lokalnya experienced. Sepatu wajib! Jangan lupa bawa ganti.", photos: [], createdAt: "2026-08-08T16:00:00Z" },
];

const today = new Date();
const iso = (d: Date) => d.toISOString().slice(0, 10);

export const DEMO_BOOKINGS = [
  {
    id: "b-upcoming", code: "PG-2026-KX7TQP", userId: "u-cust", activityId: "a-paddle-pandawa",
    date: iso(new Date(today.getTime() + 2 * 86400000)), time: "09:00", participants: 2,
    contactName: "Rizky Pratama", contactPhone: "0812-3456-7890", contactEmail: "budi@pantaigo.id",
    notes: "Datang setengah jam sebelumnya", insurance: true, amount: 150000, adminFee: 3000, insuranceFee: 10000, total: 163000,
    status: "PAID" as const,
  },
  {
    id: "b-completed", code: "PG-2026-JJ3NBW", userId: "u-cust", activityId: "a-jetski-pandawa",
    date: "2026-08-12", time: "10:00", participants: 1,
    contactName: "Rizky Pratama", contactPhone: "0812-3456-7890", contactEmail: "budi@pantaigo.id",
    notes: "", insurance: false, amount: 150000, adminFee: 3000, insuranceFee: 0, total: 153000,
    status: "COMPLETED" as const,
  },
  {
    id: "b-completed2", code: "PG-2026-GG8HNC", userId: "u-cust", activityId: "a-snorkel-aan",
    date: "2026-08-02", time: "13:00", participants: 3,
    contactName: "Rizky Pratama", contactPhone: "0812-3456-7890", contactEmail: "budi@pantaigo.id",
    notes: "", insurance: true, amount: 450000, adminFee: 3000, insuranceFee: 15000, total: 468000,
    status: "COMPLETED" as const,
  },
  {
    id: "b-cancelled", code: "PG-2026-DD5RTM", userId: "u-cust", activityId: "a-banana-pangandaran",
    date: "2026-07-28", time: "09:00", participants: 4,
    contactName: "Rizky Pratama", contactPhone: "0812-3456-7890", contactEmail: "budi@pantaigo.id",
    notes: "Cuaca hujan badai di lokasi", insurance: false, amount: 400000, adminFee: 3000, insuranceFee: 0, total: 403000,
    status: "CANCELLED" as const,
  },
];

export const DEMO_REFUNDS = [
  {
    id: "rf-1", bookingId: "b-cancelled", userId: "u-cust", reason: "cuaca_buruk",
    detail: "Cuaca buruk di lokasi pada tanggal terjadwal, booking dibatalkan sebelum check-in.",
    amount: 403000, status: "REFUNDED" as const, createdAt: "2026-07-28T18:00:00Z", resolvedAt: "2026-07-29T10:00:00Z",
  },
];

export const SLOT_TIMES = ["09:00", "10:00", "11:00", "13:00", "14:00", "15:00"] as const;
export const ADMIN_FEE = 3000;
export const INSURANCE_FEE_PER_PAX = 5000;
