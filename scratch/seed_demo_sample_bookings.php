<?php

require __DIR__ . '/../vendor/autoload.php';
$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Models\User;
use App\Models\Activity;
use App\Models\Booking;
use App\Models\Ticket;
use App\Models\Review;
use Illuminate\Support\Str;

echo "=== MENAMBAHKAN DATA BOOKING & E-TIKET CONTOH UNTUK DEMO ===" . PHP_EOL;

$customer = User::where('role', 'CUSTOMER')->first();
if (!$customer) {
    die("Customer tidak ditemukan!" . PHP_EOL);
}

// 1. Booking Keraton Sumenep (Upcoming)
$actKeraton = Activity::where('slug', 'like', '%keraton%')->first();
if ($actKeraton) {
    $code1 = 'PG-' . strtoupper(Str::random(8));
    $ticketCode1 = 'TKT-KERATON-' . rand(1000, 9999);
    
    $booking1 = Booking::updateOrCreate(
        ['contactEmail' => $customer->email, 'activityId' => $actKeraton->id],
        [
            'code' => $code1,
            'userId' => $customer->id,
            'date' => date('Y-m-d', strtotime('+1 day')),
            'time' => '10:00',
            'participants' => 2,
            'contactName' => $customer->name,
            'contactPhone' => '081234567890',
            'notes' => 'Wisata edukasi keluarga',
            'insurance' => true,
            'amount' => 20000,
            'adminFee' => 2000,
            'insuranceFee' => 2000,
            'total' => 24000,
            'status' => 'PAID',
        ]
    );

    Ticket::updateOrCreate(
        ['bookingId' => $booking1->id],
        [
            'ticketCode' => $ticketCode1,
            'qrPayload' => json_encode([
                'ticketCode' => $ticketCode1,
                'bookingCode' => $booking1->code,
                'activity' => $actKeraton->name,
                'date' => $booking1->date,
                'time' => $booking1->time,
                'participants' => 2,
                'holder' => $customer->name,
                'verifyUrl' => "http://localhost:8000/ticket/{$ticketCode1}"
            ]),
            'status' => 'ACTIVE',
            'issuedAt' => now(),
        ]
    );

    echo "  [OK] Booking 1: '{$actKeraton->name}' -> Tiket: $ticketCode1 (PAID)" . PHP_EOL;
}

// 2. Booking Pantai Lombang (Upcoming)
$actLombang = Activity::where('slug', 'like', '%lombang%')->first();
if ($actLombang) {
    $code2 = 'PG-' . strtoupper(Str::random(8));
    $ticketCode2 = 'TKT-LOMBANG-' . rand(1000, 9999);

    $booking2 = Booking::updateOrCreate(
        ['contactEmail' => $customer->email, 'activityId' => $actLombang->id],
        [
            'code' => $code2,
            'userId' => $customer->id,
            'date' => date('Y-m-d', strtotime('+2 days')),
            'time' => '14:00',
            'participants' => 1,
            'contactName' => $customer->name,
            'contactPhone' => '081234567890',
            'notes' => 'Sewa ATV jelajah cemara udang',
            'insurance' => true,
            'amount' => 50000,
            'adminFee' => 2000,
            'insuranceFee' => 2000,
            'total' => 54000,
            'status' => 'PAID',
        ]
    );

    Ticket::updateOrCreate(
        ['bookingId' => $booking2->id],
        [
            'ticketCode' => $ticketCode2,
            'qrPayload' => json_encode([
                'ticketCode' => $ticketCode2,
                'bookingCode' => $booking2->code,
                'activity' => $actLombang->name,
                'date' => $booking2->date,
                'time' => $booking2->time,
                'participants' => 1,
                'holder' => $customer->name,
                'verifyUrl' => "http://localhost:8000/ticket/{$ticketCode2}"
            ]),
            'status' => 'ACTIVE',
            'issuedAt' => now(),
        ]
    );

    echo "  [OK] Booking 2: '{$actLombang->name}' -> Tiket: $ticketCode2 (PAID)" . PHP_EOL;
}

// 3. Booking Pantai Slopeng (Completed + Review)
$actSlopeng = Activity::where('slug', 'like', '%slopeng%')->first();
if ($actSlopeng) {
    $code3 = 'PG-' . strtoupper(Str::random(8));
    $ticketCode3 = 'TKT-SLOPENG-' . rand(1000, 9999);

    $booking3 = Booking::updateOrCreate(
        ['contactEmail' => $customer->email, 'activityId' => $actSlopeng->id],
        [
            'code' => $code3,
            'userId' => $customer->id,
            'date' => date('Y-m-d', strtotime('-3 days')),
            'time' => '09:00',
            'participants' => 2,
            'contactName' => $customer->name,
            'contactPhone' => '081234567890',
            'notes' => 'Safari ATV bukit pasir',
            'insurance' => true,
            'amount' => 60000,
            'adminFee' => 2000,
            'insuranceFee' => 2000,
            'total' => 64000,
            'status' => 'COMPLETED',
            'checkedInAt' => now()->subDays(3),
        ]
    );

    Ticket::updateOrCreate(
        ['bookingId' => $booking3->id],
        [
            'ticketCode' => $ticketCode3,
            'qrPayload' => json_encode([
                'ticketCode' => $ticketCode3,
                'bookingCode' => $booking3->code,
                'activity' => $actSlopeng->name,
                'date' => $booking3->date,
                'time' => $booking3->time,
                'participants' => 2,
                'holder' => $customer->name,
                'verifyUrl' => "http://localhost:8000/ticket/{$ticketCode3}"
            ]),
            'status' => 'USED',
            'issuedAt' => now()->subDays(3),
        ]
    );

    Review::updateOrCreate(
        ['bookingId' => $booking3->id],
        [
            'activityId' => $actSlopeng->id,
            'userId' => $customer->id,
            'rating' => 5,
            'comment' => 'Pengalaman luar biasa bermain ATV di gumuk pasir Pantai Slopeng! Operator ramah, tiket mudah di-scan, dan pemandangannya eksotis khas Madura.',
            'photos' => ['/images/sumenep/09-pantai-slopeng_1.jpg'],
        ]
    );

    echo "  [OK] Booking 3: '{$actSlopeng->name}' -> COMPLETED + Review Bintang 5" . PHP_EOL;
}

echo "=== SELESAI MENYIAPKAN DATA BOOKING DEMO! ===" . PHP_EOL;
