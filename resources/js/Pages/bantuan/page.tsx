import { useState } from "react";
import { Head, Link } from "@inertiajs/react";
import { 
  HelpCircle, Search, MessageSquare, Mail, Phone, ShieldCheck, 
  ChevronDown, Ticket, CreditCard, LifeBuoy, MapPin, Sparkles, ExternalLink 
} from "lucide-react";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";

const FAQS = [
  {
    category: "Pemesanan & Tiket",
    icon: Ticket,
    items: [
      {
        q: "Bagaimana cara memesan tiket wahana wisata di PantaiGo?",
        a: "Pilih wahana di halaman Jelajah atau Beranda, tentukan tanggal kunjungan dan jam slot yang tersedia, lalu isi data pemesan dan selesaikan pembayaran. E-tiket instan dengan QR Code akan langsung terbit."
      },
      {
        q: "Apakah saya harus mencetak e-tiket fisik?",
        a: "Tidak perlu! Anda cukup menunjukkan QR Code e-tiket langsung dari layar HP Anda kepada operator/mitra wisata saat tiba di lokasi untuk dipindai."
      },
      {
        q: "Bagaimana jika saya terlambat dari jam slot yang dipilih?",
        a: "Kami menyarankan datang 15 menit sebelum slot dimulai. Jika terlambat, koordinasikan langsung dengan pihak operator di lokasi. Slot berikutnya dapat digunakan selama kuota masih tersedia."
      }
    ]
  },
  {
    category: "Pembayaran & Refund",
    icon: CreditCard,
    items: [
      {
        q: "Metode pembayaran apa saja yang didukung?",
        a: "PantaiGo mendukung berbagai metode pembayaran instan termasuk QRIS, Virtual Account (BCA, Mandiri, BNI, BRI), Kartu Kredit/Debit, dan E-Wallet (GoPay, OVO, ShopeePay)."
      },
      {
        q: "Bagaimana kebijakan pembatalan (refund) jika cuaca buruk?",
        a: "Keselamatan adalah prioritas utama. Jika aktivitas dibatalkan oleh operator akibat cuaca ekstrem atau gelombang laut tinggi dari rekomendasi BMKG, dana Anda akan dikembalikan 100% atau dapat dijadwalkan ulang."
      },
      {
        q: "Berapa lama proses pengembalian dana (refund)?",
        a: "Proses verifikasi refund membutuhkan waktu 1-3 hari kerja tergantung metode pembayaran yang Anda gunakan saat pemesanan."
      }
    ]
  },
  {
    category: "Kemitraan & Operator",
    icon: LifeBuoy,
    items: [
      {
        q: "Bagaimana cara mendaftar menjadi mitra pengelola wahana?",
        a: "Anda dapat mendaftar akun dengan peran 'Mitra/Partner' di menu Registrasi, melengkapi profil usaha dan dokumen legalitas, lalu tim admin PantaiGo akan memverifikasi dalam 1x24 jam."
      },
      {
        q: "Bagaimana mitra menerima pendapatan dari tiket?",
        a: "Hasil penjualan tiket dari wisatawan akan tercatat otomatis di Dashboard Mitra secara transparan dan dapat ditarik langsung ke rekening bank mitra."
      }
    ]
  },
  {
    category: "Keamanan & Cuaca",
    icon: ShieldCheck,
    items: [
      {
        q: "Apakah semua aktivitas dilengkapi alat keselamatan?",
        a: "Ya! Setiap wahana air wajib menyediakan pelampung (life jacket), instruktur/pemandu bersertifikat, dan kotak P3K sesuai standar keselamatan maritim."
      },
      {
        q: "Bagaimana PantaiGo memantau cuaca maritim?",
        a: "Sistem kami terintegrasi dengan data sensor maritim real-time untuk memantau kecepatan angin, tinggi gelombang, dan prakiraan cuaca di perairan Sumenep & Madura."
      }
    ]
  }
];

export default function BantuanPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [openItems, setOpenItems] = useState<{ [key: string]: boolean }>({ "0-0": true, "1-0": true });

  const toggleAccordion = (catIdx: number, itemIdx: number) => {
    const key = `${catIdx}-${itemIdx}`;
    setOpenItems(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const filteredFaqs = FAQS.map((cat, catIdx) => {
    const matchingItems = cat.items.filter(
      item => 
        item.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.a.toLowerCase().includes(searchQuery.toLowerCase())
    );
    return { ...cat, catIdx, items: matchingItems };
  }).filter(cat => cat.items.length > 0);

  return (
    <>
      <Head>
        <title>Pusat Bantuan & FAQ — PantaiGo</title>
        <meta name="description" content="Temukan jawaban seputar pemesanan tiket wahana, pembayaran, e-tiket, serta bantuan operasional mitra di PantaiGo Sumenep." />
      </Head>

      <Navbar />

      <main className="min-h-screen bg-background pb-24 pt-28">
        {/* Hero Section */}
        <div className="container-x">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-primary/95 to-secondary/80 p-8 sm:p-14 text-white shadow-xl shadow-primary/10">
            <div className="relative z-10 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-bold backdrop-blur-md">
                <Sparkles size={13} className="text-amber-300" /> Pusat Bantuan & Panduan
              </span>
              <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
                Ada yang bisa kami bantu?
              </h1>
              <p className="mt-3 text-sm sm:text-base text-white/90 leading-relaxed">
                Temukan panduan lengkap seputar reservasi tiket, rute lokasi, kebijakan refund, dan informasi wisata Sumenep.
              </p>

              {/* Search Bar */}
              <div className="mt-6 relative max-w-xl">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Ketik pertanyaan (mis: refund, cara pesan, tiket)..."
                  className="w-full rounded-2xl border-0 bg-white py-3.5 pl-12 pr-4 text-sm text-foreground shadow-lg placeholder:text-muted-foreground focus:ring-2 focus:ring-accent"
                />
              </div>
            </div>

            {/* Decorative background circle */}
            <div className="absolute -right-16 -top-16 h-72 w-72 rounded-full bg-white/10 blur-2xl" />
          </div>
        </div>

        {/* Contact Support Channels */}
        <div className="container-x mt-10">
          <div className="grid gap-4 sm:grid-cols-3">
            <a 
              href="https://wa.me/6281234567890" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-3xl border border-border bg-card p-5 shadow-sm transition-all hover:border-secondary hover:shadow-md"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 group-hover:scale-110 transition-transform">
                <Phone size={22} />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Layanan Cepat</p>
                <p className="font-display font-extrabold text-sm sm:text-base text-foreground flex items-center gap-1.5">
                  WhatsApp Support <ExternalLink size={13} className="opacity-60" />
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">Senin - Minggu (08.00 - 21.00)</p>
              </div>
            </a>

            <a 
              href="mailto:support@pantaigo.id" 
              className="group flex items-center gap-4 rounded-3xl border border-border bg-card p-5 shadow-sm transition-all hover:border-secondary hover:shadow-md"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary group-hover:scale-110 transition-transform">
                <Mail size={22} />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Surel Resmi</p>
                <p className="font-display font-extrabold text-sm sm:text-base text-foreground">
                  support@pantaigo.id
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">Balasan dalam 1x24 jam</p>
              </div>
            </a>

            <div className="flex items-center gap-4 rounded-3xl border border-border bg-card p-5 shadow-sm">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-secondary/10 text-secondary">
                <MapPin size={22} />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Pusat Informasi</p>
                <p className="font-display font-extrabold text-sm sm:text-base text-foreground">
                  Kabupaten Sumenep
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">Madura, Jawa Timur, Indonesia</p>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Accordions */}
        <div className="container-x mt-14 max-w-4xl">
          <div className="text-center mb-8">
            <h2 className="font-display text-2xl font-extrabold sm:text-3xl text-foreground">
              Pertanyaan yang Sering Diajukan (FAQ)
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1.5">
              Jawaban cepat untuk hal-hal yang sering ditanyakan wisatawan dan mitra.
            </p>
          </div>

          {filteredFaqs.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-border p-12 text-center bg-card">
              <HelpCircle className="mx-auto text-muted-foreground mb-3" size={36} />
              <p className="font-display font-bold text-foreground">Tidak ditemukan jawaban untuk "{searchQuery}"</p>
              <p className="text-xs text-muted-foreground mt-1">Silakan hubungi kami melalui WhatsApp atau email untuk bantuan langsung.</p>
            </div>
          ) : (
            <div className="space-y-8">
              {filteredFaqs.map((cat, cIdx) => {
                const IconComponent = cat.icon;
                return (
                  <div key={cat.category} className="space-y-3">
                    <div className="flex items-center gap-2.5 pb-1">
                      <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-secondary/10 text-secondary">
                        <IconComponent size={16} />
                      </span>
                      <h3 className="font-display text-lg font-extrabold text-foreground">{cat.category}</h3>
                    </div>

                    <div className="space-y-3">
                      {cat.items.map((item, iIdx) => {
                        const isOpen = openItems[`${cat.catIdx}-${iIdx}`];
                        return (
                          <div 
                            key={item.q}
                            className="rounded-2xl border border-border bg-card overflow-hidden shadow-sm transition hover:border-secondary/40"
                          >
                            <button
                              type="button"
                              onClick={() => toggleAccordion(cat.catIdx, iIdx)}
                              className="w-full flex items-center justify-between gap-4 p-5 text-left font-display text-sm sm:text-base font-bold text-foreground focus:outline-none"
                            >
                              <span>{item.q}</span>
                              <ChevronDown 
                                size={18} 
                                className={`shrink-0 text-muted-foreground transition-transform duration-300 ${isOpen ? "rotate-180 text-secondary" : ""}`} 
                              />
                            </button>
                            {isOpen && (
                              <div className="px-5 pb-5 pt-0 text-xs sm:text-sm text-muted-foreground leading-relaxed border-t border-border/50 mt-1">
                                <p className="pt-3">{item.a}</p>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}
