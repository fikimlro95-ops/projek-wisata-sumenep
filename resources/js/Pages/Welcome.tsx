import { Head } from "@inertiajs/react";
import {
  CalendarCheck, BadgeCheck, QrCode, ShieldCheck, Waves, Sun, ArrowRight,
  Building2, Users, HandCoins, CheckCircle2, Quote, Camera,
} from "lucide-react";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { Hero } from "@/components/landing/Hero";
import { Reveal } from "@/components/landing/Reveal";
import { DestinationCarousel } from "@/components/landing/DestinationCarousel";
import { ActivityCard } from "@/components/activities/ActivityCard";
import { WeatherWidget } from "@/components/landing/WeatherWidget";
import { SectionHeading, ButtonLink, Card } from "@/components/ui/primitives";
import { CATEGORY_LABELS } from "@/lib/utils";

const FEATURES = [
  { icon: CalendarCheck, title: "BOOKING TANPA ANTRE", desc: "Pesan slot aktivitas sebelum tiba di pantai." },
  { icon: BadgeCheck, title: "HARGA TRANSPARAN", desc: "Tarif resmi tanpa risiko harga dari calo." },
  { icon: QrCode, title: "E-TICKET QR", desc: "Langsung scan QR saat check-in." },
  { icon: ShieldCheck, title: "PERLINDUNGAN", desc: "Perlindungan asuransi otomatis pada aktivitas yang tersedia." },
];

const STEPS = [
  { no: "01", title: "Pilih Wahana", desc: "Telusuri aktivitas terverifikasi di pantai favoritmu." },
  { no: "02", title: "Pilih Jadwal", desc: "Tentukan tanggal & jam slot — lihat ketersediaan real-time." },
  { no: "03", title: "Bayar Online", desc: "QRIS atau virtual account, harga transparan tanpa biaya tersembunyi." },
  { no: "04", title: "Dapatkan QR Ticket", desc: "E-ticket langsung terbit setelah pembayaran berhasil." },
  { no: "05", title: "Scan di Loket", desc: "Tunjukkan QR ke operator — check-in hitungan detik." },
  { no: "06", title: "Nikmati Aktivitas", desc: "Tinggal main! Selesai? Beri review & ulas pengalamanmu." },
];

const TESTIMONIALS = [
  { name: "Sinta Maharani", role: "Wisatawan · Jakarta", text: "Biasanya di pangkalan harus tawar-menawar dan nunggu lama. Lewat PantaiGo tinggal scan QR dan langsung main. Game changer!", rating: 5 },
  { name: "Pak Wayan", role: "Operator Watersport · Bali", text: "Pembukuan yang tadinya manual sekarang rapi otomatis. Booking masuk terus, dan saya bisa atur slot kapasitas tiap jam.", rating: 5 },
  { name: "Divisi HR — PT Nusantara Tech", role: "Corporate Outing · 45 pax", text: "Pesan banana boat & snorkeling untuk gathering kantor dalam 10 menit. Satu invoice, semua e-ticket terbit. Mantap.", rating: 5 },
];

const TRUST_ITEMS = [
  "Harga Transparan", "Slot Terverifikasi", "E-Ticket QR",
  "Partner Terverifikasi", "Pembayaran Aman", "Perlindungan Aktivitas",
];

export default function Welcome({ destinations = [], activities = [], reviews = [] }: { destinations: any[], activities: any[], reviews?: any[] }) {
  const featured = activities;
  const weatherSpot = destinations[0] || { name: "Sumenep", lat: -7.006, lng: 113.861 };

  const liveReviews = (reviews || []).map((r: any) => ({
    id: r.id,
    name: r.user?.name || "Wisatawan",
    role: `Telah Main · ${r.activity?.name || "PantaiGo"}`,
    text: r.comment,
    rating: r.rating || 5,
    isReal: true,
  }));

  const allTestimonials = [...liveReviews, ...TESTIMONIALS].slice(0, 6);

  return (
    <>
      <Head title="Booking Watersport & Aktivitas Pantai Tanpa Antre" />
      <Navbar />
      <main>
        <Hero
          destinations={destinations.map((d) => ({ value: d.slug, label: `${d.name} — ${d.city}` }))}
          categories={Object.entries(CATEGORY_LABELS).map(([value, label]) => ({ value, label }))}
        />

        {/* ===== Trust / statistics ===== */}
        <section id="statistik" className="container-x -mt-6 pb-20" aria-label="Statistik kepercayaan">
          <Reveal>
            <div className="glass grid grid-cols-2 gap-6 rounded-3xl p-6 shadow-[var(--shadow-card)] sm:grid-cols-4 sm:p-8">
              {[
                { value: "25+", label: "Operator mitra" },
                { value: "8", label: "Destinasi pantai" },
                { value: "12rb+", label: "Tiket terjual" },
                { value: "4.8", label: "Rating kepuasan" },
              ].map((s) => (
                <div key={s.label} className="text-center">
                  <p className="gradient-text font-display text-3xl font-extrabold sm:text-4xl">{s.value}</p>
                  <p className="mt-1 text-xs font-semibold text-muted-foreground sm:text-sm">{s.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </section>

        {/* ===== Kenapa PantaiGo ===== */}
        <section id="kenapa" className="container-x py-16">
          <SectionHeading
            eyebrow="Kenapa PantaiGo?"
            title="Liburan Lebih Mudah, Pantai Lebih Seru."
            description="Semua yang kamu butuhkan untuk bermain watersport tanpa ribet — dari booking sampai check-in."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((f, i) => (
              <Reveal key={f.title} delay={i * 0.08}>
                <Card className="gradient-border card-hover group h-full p-6">
                  <div className="gradient-ocean mb-4 flex h-14 w-14 items-center justify-center rounded-2xl p-3.5 text-white shadow-lg shadow-secondary/25 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                    <f.icon size={24} />
                  </div>
                  <h3 className="font-display text-sm font-extrabold tracking-wide">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ===== Aktivitas ===== */}
        <section id="aktivitas" className="relative overflow-hidden gradient-ocean-soft py-20">
          <div className="container-x relative">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="mb-3 inline-block rounded-full bg-highlight/15 px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.15em] text-highlight">
                  Watersport
                </span>
                <h2 className="font-display text-3xl font-extrabold text-balance sm:text-4xl">Pilih Petualanganmu</h2>
              </div>
              <ButtonLink href="/explore" variant="outline" className="shrink-0">
                Lihat Semua <ArrowRight size={16} />
              </ButtonLink>
            </div>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {featured.map((a, i) => (
                <ActivityCard key={a.id} activity={a} index={i} showFavorite />
              ))}
            </div>
          </div>
        </section>

        {/* ===== Destinasi ===== */}
        <section id="destinasi" className="py-20">
          <div className="container-x">
            <SectionHeading
              eyebrow="Destinasi"
              title="Destinasi Favorit Wisatawan"
              description="Jelajahi pantai, pulau tropis, dan objek wisata pilihan di Kabupaten Sumenep, Madura."
            />
            <DestinationCarousel
              destinations={destinations.map((d) => ({
                slug: d.slug, name: d.name, city: d.city, island: d.island,
                image: d.image, rating: d.rating,
                activityCount: d.activities_count ?? activities.filter((a) => a.destinationId === d.id).length,
              }))}
            />
          </div>
        </section>

        {/* ===== Cara Kerja ===== */}
        <section id="cara-kerja" className="relative overflow-hidden bg-dark py-24 text-white">
          <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-secondary/20 blur-3xl" aria-hidden />
          <div className="pointer-events-none absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-accent/10 blur-3xl" aria-hidden />
          <div className="container-x relative">
            <div className="mx-auto mb-14 max-w-2xl text-center">
              <span className="mb-3 inline-block rounded-full bg-accent/15 px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.15em] text-accent">
                Cara Kerja
              </span>
              <h2 className="font-display text-3xl font-extrabold text-balance sm:text-4xl">
                Dari Booking Sampai Main, <span className="gradient-text-white">Enam Langsung Saja.</span>
              </h2>
            </div>
            <div className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {STEPS.map((s, i) => (
                <Reveal key={s.no} delay={i * 0.07}>
                  <div className="glass-dark group h-full rounded-3xl p-6 transition hover:border-accent/40">
                    <p className="gradient-text-white font-display text-4xl font-extrabold opacity-90">{s.no}</p>
                    <h3 className="mt-3 font-display text-lg font-extrabold">{s.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-white/65">{s.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ===== Weather & Tide ===== */}
        <section id="cuaca" className="container-x py-20">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <Reveal>
              <span className="mb-3 inline-block rounded-full bg-secondary/10 px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.15em] text-secondary">
                Info Bahari
              </span>
              <h2 className="font-display text-3xl font-extrabold leading-tight text-balance sm:text-4xl">
                Cek Cuaca & Pasang-Surut <span className="gradient-text">Sebelum Berangkat</span>
              </h2>
              <p className="mt-4 max-w-lg leading-relaxed text-muted-foreground">
                Aktivitas bahari sangat bergantung pada kondisi laut. PantaiGo menampilkan prakiraan cuaca,
                tinggi gelombang, dan jadwal pasang-surut untuk setiap spot — supaya acaramu tidak batal di tengah jalan.
              </p>
              <ul className="mt-6 space-y-3">
                {["Prakiraan cuaca per destinasi", "Tinggi gelombang & kecepatan angin", "Jadwal pasang & surut harian", "Rekomendasi slot terbaik hari itu"].map((t) => (
                  <li key={t} className="flex items-center gap-2.5 text-sm font-semibold">
                    <CheckCircle2 size={17} className="shrink-0 text-accent" /> {t}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.15}>
              <WeatherWidget lat={weatherSpot.lat} lng={weatherSpot.lng} label={weatherSpot.name} destinations={destinations} />
            </Reveal>
          </div>
        </section>

        {/* ===== Ekosistem / Business Model ===== */}
        <section id="tentang" className="bg-sand/60 py-20 dark:bg-dark/40">
          <div className="container-x">
            <SectionHeading
              eyebrow="Ekosistem PantaiGo"
              title="Satu Platform, Tiga Pihak Saling Menguntungkan"
              description="PantaiGo menghubungkan wisatawan dengan operator wahana pantai lokal dalam ekosistem digital terpercaya — dan membantu pemberdayaan UMKM pesisir."
            />
            <Reveal>
              <div className="grid items-stretch gap-5 lg:grid-cols-[1fr_auto_1.2fr_auto_1fr]">
                <Card className="flex flex-col items-center p-6 text-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary/12 text-secondary"><Users size={26} /></span>
                  <h3 className="mt-4 font-display font-extrabold">Wisatawan</h3>
                  <p className="mt-1 text-xs text-muted-foreground">Individu & korporat (B2C/B2B)</p>
                  <ul className="mt-4 space-y-1.5 text-left text-xs text-muted-foreground">
                    <li>✓ Booking slot pasti</li>
                    <li>✓ Harga transparan</li>
                    <li>✓ E-ticket QR</li>
                  </ul>
                </Card>
                <div className="hidden self-center text-secondary lg:block" aria-hidden><ArrowRight size={22} /></div>
                <Card className="flex flex-col items-center gradient-ocean p-6 text-center text-white relative">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15"><Waves size={26} /></span>
                  <h3 className="mt-4 font-display font-extrabold">PANTAIgo</h3>
                  <p className="mt-1 text-xs text-white/75">Platform & jaminan kualitas</p>
                  <ul className="mt-4 space-y-1.5 text-left text-xs text-white/85">
                    <li>✓ Verifikasi operator</li>
                    <li>✓ Pembayaran aman</li>
                    <li>✓ Asuransi & refund cuaca</li>
                  </ul>
                </Card>
                <div className="hidden self-center text-secondary lg:block" aria-hidden><ArrowRight size={22} /></div>
                <Card className="flex flex-col items-center p-6 text-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-highlight/15 text-highlight"><Building2 size={26} /></span>
                  <h3 className="mt-4 font-display font-extrabold">Operator Watersport</h3>
                  <p className="mt-1 text-xs text-muted-foreground">UMKM pesisir lokal</p>
                  <ul className="mt-4 space-y-1.5 text-left text-muted-foreground">
                    <li>✓ Pembukuan digital</li>
                    <li>✓ Jangkauan wisatawan baru</li>
                    <li>✓ Manajemen slot & kapasitas</li>
                  </ul>
                </Card>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="mt-8 grid gap-5 sm:grid-cols-3">
                {[
                  { icon: <HandCoins size={20} />, title: "Komisi tiket 10–12%", desc: "Dari setiap transaksi wahana yang terjual melalui platform." },
                  { icon: <CheckCircle2 size={20} />, title: "Biaya admin Rp3.000", desc: "Sekali per booking — sudah termasuk layanan pelanggan." },
                  { icon: <Camera size={20} />, title: "Bagi hasil add-on", desc: "Rental action cam & fotografer bersama operator." },
                ].map((r) => (
                  <Card key={r.title} className="card-hover flex gap-4 p-5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-[#0a9d78] dark:text-accent">{r.icon}</span>
                    <div>
                      <h4 className="font-display text-sm font-extrabold">{r.title}</h4>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{r.desc}</p>
                    </div>
                  </Card>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* ===== Testimoni ===== */}
        <section id="testimoni" className="container-x py-20">
          <SectionHeading
            eyebrow="Testimoni"
            title="Kata Mereka yang Sudah Main"
            description="Wisatawan, operator, hingga tim HR yang booking outing lewat PantaiGo."
          />
          <div className="grid gap-5 md:grid-cols-3">
            {allTestimonials.map((t: any, i: number) => (
              <Reveal key={t.id || t.name + i} delay={i * 0.08}>
                <Card className="card-hover h-full p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <Quote size={22} className="text-highlight" />
                      {t.isReal && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                          ✓ Review Terverifikasi
                        </span>
                      )}
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-pretty">“{t.text}”</p>
                  </div>
                  <div className="mt-5 flex items-center gap-3 border-t border-border pt-4">
                    <span className="gradient-ocean flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-display text-sm font-extrabold text-white">
                      {t.name.charAt(0).toUpperCase()}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-extrabold">{t.name}</p>
                      <p className="truncate text-xs text-muted-foreground">{t.role}</p>
                    </div>
                    <span className="ml-auto shrink-0 text-xs font-bold text-highlight">{"★".repeat(t.rating)}</span>
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ===== Trust ===== */}
        <section className="container-x pb-20">
          <Reveal>
            <div className="gradient-ocean flex flex-wrap items-center justify-center gap-x-8 gap-y-3 rounded-3xl px-8 py-7 text-white shadow-[var(--shadow-float)]">
              {TRUST_ITEMS.map((t) => (
                <span key={t} className="inline-flex items-center gap-2 text-sm font-bold">
                  <Sun size={16} className="text-accent" /> {t}
                </span>
              ))}
            </div>
          </Reveal>
        </section>

        {/* ===== Partner CTA ===== */}
        <section id="partner-cta" className="container-x pb-24">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] bg-dark p-8 text-white sm:p-14">
              <div className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 rounded-full bg-highlight/20 blur-3xl" aria-hidden />
              <div className="pointer-events-none absolute -bottom-20 left-1/4 h-72 w-72 rounded-full bg-accent/15 blur-3xl" aria-hidden />
              <div className="relative flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-xl">
                  <h2 className="font-display text-3xl font-extrabold leading-tight text-balance sm:text-4xl">
                    Punya Bisnis Watersport?
                  </h2>
                  <p className="mt-3 text-white/75">
                    Gabung bersama PantaiGo dan jangkau lebih banyak wisatawan tanpa harus membangun platform sendiri.
                    Pembukuan otomatis, slot mudah dikelola, pembayaran aman.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <ButtonLink href="/register?role=partner" size="lg">Daftar Sebagai Partner</ButtonLink>
                    <ButtonLink href="/bantuan" size="lg" variant="outline" className="border-white/25 bg-white/10 text-white hover:bg-white/20">
                      Pelajari Kemitraan
                    </ButtonLink>
                  </div>
                </div>
                <div className="grid w-full grid-cols-1 gap-3 text-sm sm:grid-cols-2 lg:w-auto">
                  {["Tanpa biaya pendaftaran", "Pencairan mingguan", "Dashboard pendapatan", "Dukungan tim lokal"].map((b) => (
                    <span key={b} className="glass-dark rounded-2xl px-4 py-3 font-semibold">✓ {b}</span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* ===== Final CTA ===== */}
        <section className="container-x pb-24">
          <div className="mx-auto max-w-3xl text-center">
            <Reveal>
              <h2 className="font-display text-3xl font-extrabold leading-tight text-balance sm:text-5xl">
                Siap main? <span className="gradient-text">Booking sekarang,</span> datang tinggal seru-seruan.
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
                Tanpa antre. Tanpa bingung. Tinggal main.
              </p>
              <div className="mt-8 flex justify-center gap-3">
                <ButtonLink href="/explore" size="lg" className="px-10">Jelajahi Wahana</ButtonLink>
                <ButtonLink href="/register" size="lg" variant="outline">Buat Akun Gratis</ButtonLink>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
