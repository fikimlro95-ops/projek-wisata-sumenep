<?php

require __DIR__ . '/../vendor/autoload.php';
$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Models\Activity;
use App\Models\Destination;

echo "=== MENERAPKAN FOTO AUTENTIK SUMENEP KE DATABASE ===" . PHP_EOL;

$manifestPath = __DIR__ . '/sumenep_authentic_photos.json';
$syncedPath = __DIR__ . '/synced_sumenep_24.json';

if (!file_exists($manifestPath) || !file_exists($syncedPath)) {
    die("Error: File manifest / synced data tidak ditemukan!" . PHP_EOL);
}

$manifest = json_decode(file_get_contents($manifestPath), true);
$syncedData = json_decode(file_get_contents($syncedPath), true);

$updatedCount = 0;

foreach ($syncedData as $item) {
    $no = $item['no'];
    $actData = $item['activity'];
    $destData = $item['destination'];

    $authData = $manifest[$no] ?? null;
    if (!$authData || empty($authData['images'])) {
        echo "[#{$no}] PERINGATAN: Tidak ada foto autentik di manifest untuk {$actData['name']}" . PHP_EOL;
        continue;
    }

    $authImages = $authData['images'];

    // Cari Activity berdasarkan slug atau prefix "act-{$no}-"
    $activity = Activity::where('slug', $actData['slug'])
        ->orWhere('slug', 'like', "act-{$no}-%")
        ->orWhere('name', $actData['name'])
        ->first();

    // Cari Destination berdasarkan slug atau name
    $destination = Destination::where('slug', $destData['slug'])
        ->orWhere('name', $destData['name'])
        ->first();

    if ($activity) {
        $oldImages = is_array($activity->images) ? $activity->images : json_decode($activity->images, true) ?? [];
        
        // Letakkan foto autentik di awal, gabungkan dengan sisa foto lama
        $combined = $authImages;
        foreach ($oldImages as $oldImg) {
            if (!in_array($oldImg, $combined)) {
                $combined[] = $oldImg;
            }
        }
        
        // Simpan minimal 3 foto, maksimal 4 foto
        $finalImages = array_slice($combined, 0, 4);

        $activity->images = $finalImages;
        $activity->save();

        echo "[#{$no}] Activity '{$activity->name}' -> " . count($authImages) . " foto asli (" . implode(', ', $authImages) . ")" . PHP_EOL;
        $updatedCount++;
    } else {
        echo "[#{$no}] Activity TIDAK DITEMUKAN untuk '{$actData['slug']}'" . PHP_EOL;
    }

    if ($destination && !empty($authImages[0])) {
        $destination->image = $authImages[0];
        $destination->save();
        echo "     -> Destination '{$destination->name}' cover: {$authImages[0]}" . PHP_EOL;
    }
}

echo "=== SELESAI: $updatedCount AKTIVITAS & DESTINASI BERHASIL DISINKRONKAN DENGAN FOTO ASLI! ===" . PHP_EOL;
