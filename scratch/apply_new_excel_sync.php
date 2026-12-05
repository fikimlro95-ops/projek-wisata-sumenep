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

echo "=== MENERAPKAN SINKRONISASI DATA DARI EXCEL BARU (FOTO & KOORDINAT) ===" . PHP_EOL;

$json = file_get_contents(__DIR__ . '/synced_sumenep_24.json');
$records = json_decode($json, true);

if (!$records || count($records) === 0) {
    echo "ERROR: Data JSON kosong!" . PHP_EOL;
    exit(1);
}

// 1. Kosongkan jadwal dan aktivitas lama
DB::statement('SET FOREIGN_KEY_CHECKS=0;');
Schedule::truncate();
Activity::truncate();
DB::statement('SET FOREIGN_KEY_CHECKS=1;');

$today = Carbon::today('Asia/Jakarta');
$timeSlots = ['08:00', '10:00', '13:00', '15:30'];

$updated = 0;

foreach ($records as $r) {
    $no = $r['no'];
    $pData = $r['partner'];
    $dData = $r['destination'];
    $aData = $r['activity'];

    // 1. Partner User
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

    // 2. Partner Profile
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

    // 3. Destination dengan koordinat baru yang akurat & url navigasi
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
            'maps_url' => $dData['maps_url'],
            'navigasi_url' => $dData['navigasi_url'],
            'status_koordinat' => $dData['status_koordinat'],
        ]
    );

    // 4. Activity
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
            'minParticipants' => 1,
            'badge' => $aData['badge'],
            'isFeatured' => true,
            'rating' => 4.9,
            'reviewCount' => $aData['reviewCount'],
            'images' => $aData['images'],
            'includes' => $aData['includes'],
            'safety' => $aData['safety'],
        ]
    );

    // 5. Schedules 14 hari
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

    $updated++;
    echo "[#{$no}/24] '{$activity->name}' sinkron: Lat {$destination->lat}, Lng {$destination->lng} (Nav: " . ($destination->navigasi_url ? 'Aktif' : 'Tidak') . ")" . PHP_EOL;
}

// 6. Hapus destinasi yang tidak memiliki wahana (jika ada sisa)
$emptyDestinations = Destination::doesntHave('activities')->get();
foreach ($emptyDestinations as $ed) {
    echo "Menghapus destinasi usang tanpa wahana: {$ed->name}" . PHP_EOL;
    $ed->delete();
}

echo "=== SINKRONISASI SELESAI! SEMUA {$updated} WAHANA & DESTINASI TELAH TERBARUI DENGAN KOORDINAT AKURAT! ===" . PHP_EOL;
