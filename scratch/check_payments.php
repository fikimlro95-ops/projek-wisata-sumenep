<?php
require __DIR__ . '/../vendor/autoload.php';
$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

echo "Total Payments in DB: " . App\Models\Payment::count() . "\n";
echo "Total Bookings in DB: " . App\Models\Booking::count() . "\n";

foreach (App\Models\Payment::with(['booking.activity.partner', 'booking.user'])->get() as $p) {
    echo "- " . $p->reference . " | Method: " . $p->method . " | Amount: " . $p->amount . " | Status: " . $p->status;
    if ($p->booking) {
        echo " | Booking: " . $p->booking->code . " (" . $p->booking->status . ") | User: " . ($p->booking->user ? $p->booking->user->name : '-');
    }
    echo "\n";
}
