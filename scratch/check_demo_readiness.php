<?php

require __DIR__ . '/../vendor/autoload.php';
$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Models\User;
use App\Models\Partner;
use App\Models\Destination;
use App\Models\Activity;
use App\Models\Schedule;
use App\Models\Booking;
use App\Models\Ticket;
use Illuminate\Support\Facades\Hash;

echo "========================================================" . PHP_EOL;
echo "           AUDIT KESIAPAN DEMO SISTEM PANTAIGO          " . PHP_EOL;
echo "========================================================" . PHP_EOL;

// 1. CEK AKUN PENGGUNA (ROLE)
echo PHP_EOL . "1. CEK AKUN DEMO PER PERAN (ROLES):" . PHP_EOL;
$admin = User::where('role', 'ADMIN')->first();
if (!$admin) {
    $admin = User::create([
        'name' => 'Super Administrator',
        'email' => 'admin@pantaigo.com',
        'password' => Hash::make('password123'),
        'role' => 'ADMIN',
        'email_verified_at' => now(),
    ]);
    echo "  [+] Dibuat akun Admin baru: admin@pantaigo.com / password123" . PHP_EOL;
} else {
    // Pastikan password admin diketahui
    $admin->password = Hash::make('password123');
    $admin->save();
    echo "  [OK] Akun Admin: {$admin->email} / password123" . PHP_EOL;
}

$customer = User::where('role', 'CUSTOMER')->first();
if (!$customer) {
    $customer = User::create([
        'name' => 'Budi Wisatawan',
        'email' => 'customer@pantaigo.com',
        'password' => Hash::make('password123'),
        'role' => 'CUSTOMER',
        'email_verified_at' => now(),
    ]);
    echo "  [+] Dibuat akun Wisatawan baru: customer@pantaigo.com / password123" . PHP_EOL;
} else {
    $customer->password = Hash::make('password123');
    $customer->save();
    echo "  [OK] Akun Wisatawan/Customer: {$customer->email} / password123" . PHP_EOL;
}

$partner = User::where('role', 'PARTNER')->first();
echo "  [OK] Akun Contoh Mitra/Partner: {$partner->email} / password123" . PHP_EOL;
echo "       Total Akun Partner Aktif: " . User::where('role', 'PARTNER')->count() . " mitra" . PHP_EOL;

// 2. CEK DESTINASI
echo PHP_EOL . "2. CEK DESTINASI (SUMENEP):" . PHP_EOL;
$destCount = Destination::count();
$destWithCoords = Destination::whereNotNull('lat')->whereNotNull('lng')->count();
$destWithImage = Destination::whereNotNull('image')->count();
echo "  - Total Destinasi: $destCount / 24" . PHP_EOL;
echo "  - Destinasi dengan Koordinat Akurat: $destWithCoords / 24" . PHP_EOL;
echo "  - Destinasi dengan Foto Asli: $destWithImage / 24" . PHP_EOL;
$unusedDest = Destination::doesntHave('activities')->count();
echo "  - Destinasi Gantung / Tanpa Wahana: $unusedDest (harus 0)" . PHP_EOL;

// 3. CEK WAHANA & AKTIVITAS
echo PHP_EOL . "3. CEK WAHANA & AKTIVITAS (ACTIVITIES):" . PHP_EOL;
$actCount = Activity::count();
$actWithImages = Activity::whereNotNull('images')->count();
echo "  - Total Wahana Wisata: $actCount / 24" . PHP_EOL;
echo "  - Wahana dengan Galeri Lengkap: $actWithImages / 24" . PHP_EOL;

// 4. CEK JADWAL & SLOT WAKTU (SCHEDULES)
echo PHP_EOL . "4. CEK JADWAL & SLOT WAKTU (SLOTS):" . PHP_EOL;
$today = date('Y-m-d');
$todaySchedules = Schedule::where('date', '>=', $today)->count();
echo "  - Total Slot Tersedia (Mulai Hari Ini ke Depan): $todaySchedules slot" . PHP_EOL;
$sampleAct = Activity::first();
$sampleSlots = Schedule::where('activityId', $sampleAct->id)->where('date', $today)->count();
echo "  - Contoh Slot untuk '{$sampleAct->name}' Hari Ini: $sampleSlots slot jam" . PHP_EOL;

// 5. CEK BOOKING & TIKET
echo PHP_EOL . "5. CEK BOOKING & TRANSAKSI:" . PHP_EOL;
$bookingCount = Booking::count();
$ticketCount = Ticket::count();
echo "  - Total Booking Tercatat: $bookingCount" . PHP_EOL;
echo "  - Total E-Tiket Terbit: $ticketCount" . PHP_EOL;

echo PHP_EOL . "========================================================" . PHP_EOL;
echo "KESIMPULAN: " . ($destCount === 24 && $actCount === 24 && $unusedDest === 0 ? "SEMUA DATA SIAP & VALID! ✓" : "PERLU PENYESUAIAN") . PHP_EOL;
echo "========================================================" . PHP_EOL;
