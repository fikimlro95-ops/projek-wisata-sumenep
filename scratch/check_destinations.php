<?php

require __DIR__ . '/../vendor/autoload.php';
$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Models\Destination;

$all = Destination::withCount('activities')->get();
echo "Total Destinations in DB: " . $all->count() . PHP_EOL;

$hasActivities = [];
$emptyDestinations = [];

foreach ($all as $d) {
    if ($d->activities_count > 0) {
        $hasActivities[] = "{$d->id} | {$d->name} ({$d->city}) -> {$d->activities_count} wahana";
    } else {
        $emptyDestinations[] = "{$d->id} | {$d->name} ({$d->city})";
    }
}

echo "=== DESTINASI YANG MEMILIKI WAHANA (" . count($hasActivities) . ") ===" . PHP_EOL;
foreach ($hasActivities as $h) {
    echo "  [OK] " . $h . PHP_EOL;
}

echo PHP_EOL . "=== DESTINASI KOSONG / BELUM ADA WAHANA (" . count($emptyDestinations) . ") ===" . PHP_EOL;
foreach ($emptyDestinations as $e) {
    echo "  [KOSONG] " . $e . PHP_EOL;
}
