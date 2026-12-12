# PantaiGo — Marketplace & E-Ticketing Wisata Bahari Sumenep

Platform web **Marketplace & E-Ticketing Wisata Bahari Kabupaten Sumenep, Madura** berbasis **Laravel 12 + Inertia.js + React 18 + TypeScript + Tailwind CSS v4**.  
Proyek ini dikembangkan untuk mata kuliah **Technopreneurship**, Program Studi Teknik Informatika, **Universitas Islam Madura**.

---

## Fitur Utama
- **Multi-Role Authentication & RBAC:** Pemisahan hak akses ketat untuk **Wisatawan (`CUSTOMER`)**, **Mitra Pengelola (`PARTNER`)**, dan **Superadmin (`ADMIN`)**.
- **Katalog Destinasi & Wahana Bahari Sumenep:** Informasi pantai/pulau (Pantai Lombang, Slopeng, Pantai Sembilan, Pulau Giliyang, Pulau Gili Labak, Kangean, dll), harga transparan, kuota slot, dan peta koordinat.
- **API Cuaca Maritim Real-Time (`/api/weather`):** Integrasi **Open-Meteo Forecast & Marine API** (suhu, kecepatan angin, tinggi gelombang ombak) dengan *caching* 20 menit dan *fallback* otomatis saat offline.
- **Booking Engine & Split Komisi Otomatis:** Perhitungan tagihan di sisi server (`Subtotal Tiket + Asuransi Bahari Rp 5.000/pax + Biaya Layanan Rp 3.000`), serta pembagian **88% Hak Bersih Mitra** dan **12% Komisi Platform**.
- **Pembayaran Midtrans Snap & Webhook SHA-512:** Mendukung QRIS, Virtual Account Bank, dan GoPay (Sandbox), dilengkapi verifikasi keamanan *signature* SHA-512 pada `/api/midtrans/webhook`.
- **E-Tiket QR & Kamera Scanner Anti-Duplikat:** Penerbitan tiket QR unik (`ACTIVE`) otomatis setelah lunas, serta verifikasi di pintu masuk (`/partner/scanner/process`) yang langsung menandai `USED` agar tidak dapat dipakai dua kali.
- **Dashboard Analitik (BI):** Monitoring GTV, komisi 12%, omzet 88%, saldo siap tarik mitra, tren transaksi, dan ulasan wisatawan.

---

## Tech Stack
- **Backend:** Laravel 12 (PHP 8.2+), Eloquent ORM, Midtrans Snap API, Open-Meteo Marine API, DomPDF, Simple QRCode.
- **Frontend:** React 18, TypeScript, Inertia.js v2, Tailwind CSS v4, Radix UI, Lucide React, Recharts, jsQR, Vite.
- **Database:** MariaDB / MySQL (14 tabel relasional 3NF ber-Primary Key UUIDv4), SQLite (in-memory untuk PHPUnit).

---

## Struktur Folder Utama
```text
pantaigo-laravel/
├── app/
│   ├── Http/Controllers/   # Logika bisnis (Booking, Payment, Partner, Admin, Explore)
│   ├── Http/Middleware/    # Proteksi role (EnsureUserHasRole) & Inertia shared props
│   ├── Models/             # 14 Model Eloquent ORM (UUIDv4)
│   └── Services/           # Integrasi pihak ketiga (MidtransService.php)
├── bootstrap/app.php       # Konfigurasi middleware role & pengecualian CSRF webhook
├── config/services.php     # Konfigurasi kunci API dari .env
├── database/
│   ├── migrations/         # Skema 14 tabel MySQL 3NF
│   └── seeders/            # Pengisi data awal destinasi & akun demo
├── resources/js/
│   ├── Pages/              # Halaman React Inertia (Welcome, Explore, Booking, Payment, Partner, Admin)
│   └── Components/         # Komponen UI reusable (WeatherWidget, Navbar, Footer, dll)
└── routes/web.php          # Routing aplikasi, middleware role, & endpoint /api/weather
```

---

## Cara Menjalankan di Lokal
1. **Clone repositori & install dependensi:**
   ```bash
   git clone https://github.com/fikimlro95-ops/projek-wisata-sumenep.git
   cd projek-wisata-sumenep
   composer install
   npm install
   ```
2. **Konfigurasi environment (`.env`):**
   ```bash
   cp .env.example .env
   php artisan key:generate
   ```
   Sesuaikan koneksi MySQL (`DB_DATABASE=pantaigo`) dan isi `MIDTRANS_SERVER_KEY` serta `MIDTRANS_CLIENT_KEY` Sandbox di file `.env` *(file `.env` di-ignore oleh Git demi keamanan kredensial)*.
3. **Migrasi & Seeding Database:**
   ```bash
   php artisan migrate --seed
   ```
4. **Build Frontend & Jalankan Server:**
   ```bash
   npm run build
   php artisan serve
   ```

---

## Tim Pengembang
| No | Nama | NIM | Peran |
| :-: | :--- | :--- | :--- |
| 1 | Khalif Rahmad Ramadhan | 20241220111 | Product Owner / Business Analyst |
| 2 | Moh Rofiqi Azzahrah | 20241220076 | Data Engineer / BI Specialist |
| 3 | Moh Septianto H.A | 20241220023 | Data Scientist / SPK Analyst |
| 4 | Moh Rofiki | 20241220117 | Fullstack Developer, Backend & API |
| 5 | Umar Faruk | 20241220102 | Fullstack Developer, Frontend & UI/UX |
| 6 | Moh. Sholahuddin Al-Imami | 20241220014 | Data Engineer & ETL Pipeline |
| 7 | Habil Akbar | 20241220068 | Business Analyst & System QA |
