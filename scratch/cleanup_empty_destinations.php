<?php

require __DIR__ . '/../vendor/autoload.php';
$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Models\Destination;

echo "=== MENGHAPUS DESTINASI TANPA WAHANA ===" . PHP_EOL;

$emptyDestinations = Destination::doesntHave('activities')->get();
$deletedCount = 0;

foreach ($emptyDestinations as $d) {
    echo "Menghapus: [{$d->id}] {$d->name} ({$d->city})" . PHP_EOL;
    $d->delete();
    $deletedCount++;
}

echo "Berhasil menghapus {$deletedCount} destinasi kosong." . PHP_EOL;

$remaining = Destination::withCount('activities')->get();
echo "Total destinasi aktif sekarang: {$remaining->count()} (Semua memiliki wahana aktif!)" . PHP_EOL;
foreach ($remaining as $idx => $r) {
    echo ($idx + 1) . ". {$r->name} ({$r->city}) -> {$r->activities_count} wahana" . PHP_EOL;
}
