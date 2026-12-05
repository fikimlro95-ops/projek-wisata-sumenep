<?php
require __DIR__ . '/../vendor/autoload.php';
$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

$p = App\Models\Partner::where('slug', 'like', '%keraton%')->first() ?: App\Models\Partner::first();
$p->bankName = 'BCA';
$p->bankAccountNumber = '8820192831';
$p->bankAccountName = 'Pengelola Keraton Sumenep';
$p->save();

echo "SUCCESS: " . $p->name . PHP_EOL;
echo "Bank: " . $p->bankName . " | No Rek: " . $p->bankAccountNumber . " | A.N: " . $p->bankAccountName . PHP_EOL;
