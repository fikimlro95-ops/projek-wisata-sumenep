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
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Carbon\Carbon;

echo "=== MEMULAI SEEDING 24 WAHANA SUMENEP DARI JSON ===" . PHP_EOL;

$json = file_get_contents(__DIR__ . '/sumenep_all_24_data.json');
$records = json_decode($json, true);

if (!$records || count($records) === 0) {
    echo "ERROR: Data JSON kosong atau tidak valid!" . PHP_EOL;
    exit(1);
}

// 1. Bersihkan tabel aktivitas & jadwal lama
DB::statement('SET FOREIGN_KEY_CHECKS=0;');
Schedule::truncate();
Activity::truncate();
DB::statement('SET FOREIGN_KEY_CHECKS=1;');
echo "Tabel aktivitas dan jadwal lama berhasil dikosongkan." . PHP_EOL;

$today = Carbon::today('Asia/Jakarta');
$timeSlots = ['08:00', '10:00', '13:00', '15:30'];

$count = 0;

foreach ($records as $r) {
    $no = $r['no'];
    $pData = $r['partner'];
    $dData = $r['destination'];
    $aData = $r['activity'];

    // 1. Buat / Update User Mitra
    $user = User::updateOrCreate(
        ['email' => $pData['email']],
        [
            'name' => $pData['ownerName'] . ' (' . $pData['name'] . ')',
            'phone' => $pData['phone'],
            'password' => Hash::make($pData['password']),
            'role' => 'PARTNER',
            'avatarColor' => 'from-blue-500 to-cyan-500',
        ]
    );

    // 2. Buat / Update Partner Profile
    $partner = Partner::updateOrCreate(
        ['email' => $pData['email']],
        [
            'slug' => $pData['slug'],
            'name' => $pData['name'],
            'ownerName' => $pData['ownerName'],
            'phone' => $pData['phone'],
            'location' => $pData['location'],
            'description' => $pData['description'],
            'status' => 'VERIFIED',
            'rating' => 4.9,
            'logoColor' => $pData['logoColor'],
        ]
    );

    // 3. Buat / Update Destinasi (dengan Latitude & Longitude)
    $destination = Destination::updateOrCreate(
        ['slug' => $dData['slug']],
        [
            'name' => $dData['name'],
            'city' => $dData['city'],
            'province' => $dData['province'],
            'island' => $dData['island'],
            'description' => $dData['description'],
            'image' => $dData['image'],
            'rating' => $dData['rating'],
            'reviewCount' => $dData['reviewCount'],
            'lat' => $dData['lat'],
            'lng' => $dData['lng'],
        ]
    );

    // 4. Buat / Update Aktivitas / Wahana
    $activity = Activity::updateOrCreate(
        ['slug' => $aData['slug']],
        [
            'name' => $aData['name'],
            'category' => $aData['category'],
            'partnerId' => $partner->id,
            'destinationId' => $destination->id,
            'description' => $aData['description'],
            'price' => $aData['price'],
            'durationMin' => $aData['durationMin'],
            'capacityPerSlot' => $aData['capacityPerSlot'],
            'minParticipants' => $aData['minParticipants'],
            'badge' => $aData['badge'],
            'isFeatured' => $aData['isFeatured'],
            'rating' => $aData['rating'],
            'reviewCount' => $aData['reviewCount'],
            'images' => $aData['images'],
            'includes' => $aData['includes'],
            'safety' => $aData['safety'],
        ]
    );

    // 5. Buat Jadwal / Slot Tiket (14 hari ke depan)
    for ($i = 0; $i < 14; $i++) {
        $dateStr = $today->copy()->addDays($i)->toDateString();
        foreach ($timeSlots as $t) {
            Schedule::updateOrCreate(
                [
                    'activityId' => $activity->id,
                    'date' => $dateStr,
                    'time' => $t,
                ],
                [
                    'capacity' => $activity->capacityPerSlot,
                    'booked' => 0,
                    'price' => $activity->price,
                    'status' => 'AVAILABLE',
                ]
            );
        }
    }

    $count++;
    echo "[{$no}/24] Wahana '{$activity->name}' berhasil dibuat! (Lokasi: {$destination->name}, Lat: {$destination->lat}, Lng: {$destination->lng})" . PHP_EOL;
}

echo "=== SELESAI! TOTAL {$count} WAHANA TELAH AKTIF DENGAN SEMPURNA! ===" . PHP_EOL;
