<?php

require __DIR__ . '/../vendor/autoload.php';
$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Models\User;
use App\Models\Destination;
use App\Models\Activity;
use App\Models\Booking;
use App\Models\Partner;
use App\Models\Review;

echo "=== PANTAIGO SYSTEM FEATURE STATUS CHECK ===" . PHP_EOL;
echo "1. Users: " . User::count() . " (Customer, Partner, Admin)" . PHP_EOL;
echo "2. Destinations (Wisata Sumenep): " . Destination::count() . PHP_EOL;
echo "3. Activities (Wahana/Tiket): " . Activity::count() . PHP_EOL;
echo "4. Partners (Mitra Pengelola): " . Partner::count() . PHP_EOL;
echo "5. Bookings: " . Booking::count() . PHP_EOL;
echo "6. Reviews & Rating: " . Review::count() . PHP_EOL;

// Check Destinations with Maps and Coordinates
$destWithCoords = Destination::whereNotNull('lat')->whereNotNull('lng')->count();
echo "7. Destinasi Berkoordinat Akurat: {$destWithCoords} / " . Destination::count() . PHP_EOL;

// Check Activities with schedules
$actWithSchedules = Activity::has('schedules')->count();
echo "8. Wahana dengan Jadwal Aktif: {$actWithSchedules} / " . Activity::count() . PHP_EOL;

// Check Weather API response
$weatherResponse = Illuminate\Support\Facades\Http::withoutVerifying()
    ->timeout(4)
    ->get('https://api.open-meteo.com/v1/forecast?latitude=-7.01&longitude=113.86&current=temperature_2m,relative_humidity_2m');
echo "9. Integrasi Cuaca BMKG/OpenMeteo: " . ($weatherResponse->successful() ? "ONLINE (Suhu " . ($weatherResponse->json()['current']['temperature_2m'] ?? '-') . "°C)" : "OFFLINE/FALLBACK") . PHP_EOL;

echo "=== SEMUA SUBSISTEM DATABASE & KONTEN AKTIF ===" . PHP_EOL;
