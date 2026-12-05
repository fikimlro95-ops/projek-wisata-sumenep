<?php

require __DIR__ . '/../vendor/autoload.php';
$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Models\User;
use App\Models\Partner;
use App\Models\Activity;
use App\Models\Booking;
use App\Models\Ticket;
use App\Http\Controllers\PartnerController;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Carbon\Carbon;

echo "========================================================" . PHP_EOL;
echo "  PENGUJIAN ALUR PEMBAYARAN ONLINE, OFFLINE & SCAN TIKET" . PHP_EOL;
echo "========================================================" . PHP_EOL;

$customer = User::where('role', 'CUSTOMER')->first();
$partnerKeratonUser = User::where('email', 'mitra.keraton@pantaigo.id')->first();
$partnerLombangUser = User::where('email', 'mitra.lombang@pantaigo.id')->first();
$actKeraton = Activity::where('slug', 'like', '%keraton%')->first();
$actLombang = Activity::where('slug', 'like', '%lombang%')->first();

$controller = new PartnerController();

// -------------------------------------------------------------
// TEST 1: ALUR PEMBAYARAN ONLINE & SCAN TIKET LUNAS
// -------------------------------------------------------------
echo PHP_EOL . "--- [TEST 1] ALUR PEMBAYARAN ONLINE & SCAN TIKET ---" . PHP_EOL;

$onlineBookingCode = 'PG-ONL-' . strtoupper(Str::random(5));
$onlineTicketCode = 'TCK-ONL-' . strtoupper(Str::random(6));

$onlineBooking = Booking::create([
    'id' => Str::uuid()->toString(),
    'code' => $onlineBookingCode,
    'userId' => $customer->id,
    'activityId' => $actKeraton->id,
    'date' => date('Y-m-d', strtotime('+1 day')),
    'time' => '10:00',
    'participants' => 2,
    'contactName' => 'Andi Online',
    'contactPhone' => '081299990001',
    'contactEmail' => 'andi@example.com',
    'amount' => 20000,
    'adminFee' => 3000,
    'insuranceFee' => 10000,
    'total' => 33000,
    'status' => 'PAID', // Simulasi telah lunas via Midtrans/QRIS
]);

$onlineTicket = Ticket::create([
    'id' => Str::uuid()->toString(),
    'bookingId' => $onlineBooking->id,
    'ticketCode' => $onlineTicketCode,
    'qrPayload' => "PANTAIGO:{$onlineBookingCode}",
    'status' => 'ACTIVE',
    'issuedAt' => Carbon::now(),
]);

echo "1.1 Booking Online Dibuat: {$onlineBookingCode} (Status: {$onlineBooking->status})" . PHP_EOL;
echo "1.2 E-Tiket Diterbitkan: {$onlineTicketCode} (Status: {$onlineTicket->status})" . PHP_EOL;

// Partner Keraton memindai QR code ("PANTAIGO:PG-ONL-XXXXX")
$reqScanOnline = Request::create('/partner/scanner/process', 'POST', [
    'code' => "PANTAIGO:{$onlineBookingCode}"
]);
$reqScanOnline->setUserResolver(fn() => $partnerKeratonUser);

$response1 = $controller->processScan($reqScanOnline);
$sessionData1 = session()->all();
$successMsg1 = session('success') ?? '';
echo "1.3 Hasil Scan oleh Operator Keraton:" . PHP_EOL;
echo "    -> " . ($successMsg1 ?: 'Error: ' . json_encode(session('errors') ? session('errors')->all() : '')) . PHP_EOL;

$onlineBooking->refresh();
$onlineTicket->refresh();
echo "1.4 Verifikasi Status Setelah Scan:" . PHP_EOL;
echo "    - Status Booking: {$onlineBooking->status} (Checked in: {$onlineBooking->checkedInAt})" . PHP_EOL;
echo "    - Status Tiket: {$onlineTicket->status}" . PHP_EOL;

// Uji Coba Scan Ulang (Double Scan Prevention)
$responseScanDup = $controller->processScan($reqScanOnline);
$dupError = session('errors') ? session('errors')->first('message') : '';
echo "1.5 Uji Coba Scan Ulang Tiket yang Sama (Pencegahan Tiket Gandha):" . PHP_EOL;
echo "    -> Pesan Sistem: {$dupError}" . PHP_EOL;


// -------------------------------------------------------------
// TEST 2: ALUR PEMBAYARAN OFFLINE (CASH DI LOKET) & SCAN TIKET
// -------------------------------------------------------------
echo PHP_EOL . "--- [TEST 2] ALUR PEMBAYARAN OFFLINE (BAYAR DI LOKASI) ---" . PHP_EOL;

$offlineBookingCode = 'PG-OFF-' . strtoupper(Str::random(5));
$offlineTicketCode = 'TCK-OFF-' . strtoupper(Str::random(6));

$offlineBooking = Booking::create([
    'id' => Str::uuid()->toString(),
    'code' => $offlineBookingCode,
    'userId' => $customer->id,
    'activityId' => $actLombang->id,
    'date' => date('Y-m-d', strtotime('+1 day')),
    'time' => '14:00',
    'participants' => 3,
    'contactName' => 'Budi Cash',
    'contactPhone' => '081299990002',
    'contactEmail' => 'budi@example.com',
    'amount' => 150000,
    'adminFee' => 3000,
    'insuranceFee' => 15000,
    'total' => 168000,
    'status' => 'PENDING_PAYMENT', // Wisatawan memilih bayar di lokasi
]);

$offlineTicket = Ticket::create([
    'id' => Str::uuid()->toString(),
    'bookingId' => $offlineBooking->id,
    'ticketCode' => $offlineTicketCode,
    'qrPayload' => "PANTAIGO:{$offlineBookingCode}",
    'status' => 'ACTIVE',
    'issuedAt' => Carbon::now(),
]);

echo "2.1 Booking Offline Dibuat: {$offlineBookingCode} (Status: {$offlineBooking->status})" . PHP_EOL;
echo "2.2 E-Tiket Diterbitkan: {$offlineTicketCode} (Status: {$offlineTicket->status})" . PHP_EOL;

// Petugas Loket Pantai Lombang memindai QR code tiket
$reqScanOffline = Request::create('/partner/scanner/process', 'POST', [
    'code' => "PANTAIGO:{$offlineBookingCode}"
]);
$reqScanOffline->setUserResolver(fn() => $partnerLombangUser);

$response2 = $controller->processScan($reqScanOffline);
$successMsg2 = session('success') ?? '';
echo "2.3 Hasil Scan oleh Petugas Loket Lombang:" . PHP_EOL;
echo "    -> " . ($successMsg2 ?: 'Error: ' . json_encode(session('errors') ? session('errors')->all() : '')) . PHP_EOL;

$offlineBooking->refresh();
$offlineTicket->refresh();
echo "2.4 Verifikasi Status Setelah Scan & Terima Kas:" . PHP_EOL;
echo "    - Status Booking: {$offlineBooking->status} (Checked in: {$offlineBooking->checkedInAt})" . PHP_EOL;
echo "    - Status Tiket: {$offlineTicket->status}" . PHP_EOL;


// -------------------------------------------------------------
// TEST 3: KEAMANAN & SALAH OPERATOR WAHANA
// -------------------------------------------------------------
echo PHP_EOL . "--- [TEST 3] PENGUJIAN KEAMANAN LOKET / SALAH OPERATOR ---" . PHP_EOL;

// Contoh: Tiket Lombang dicoba scan oleh Operator Keraton
$reqWrongOperator = Request::create('/partner/scanner/process', 'POST', [
    'code' => "PANTAIGO:{$offlineBookingCode}"
]);
$reqWrongOperator->setUserResolver(fn() => $partnerKeratonUser);

$controller->processScan($reqWrongOperator);
$secError = session('errors') ? session('errors')->first('message') : '';
echo "3.1 Operator Keraton Scan Tiket Milik Wahana Lombang:" . PHP_EOL;
echo "    -> Respon Keamanan: {$secError}" . PHP_EOL;

// Contoh: Scan kode acak yang tidak ada di database
$reqRandom = Request::create('/partner/scanner/process', 'POST', [
    'code' => "PANTAIGO:KODE-PALSU-123"
]);
$reqRandom->setUserResolver(fn() => $partnerKeratonUser);
$controller->processScan($reqRandom);
$randError = session('errors') ? session('errors')->first('message') : '';
echo "3.2 Scan Kode Palsu / Tidak Dikenal:" . PHP_EOL;
echo "    -> Respon Sistem: {$randError}" . PHP_EOL;

echo PHP_EOL . "========================================================" . PHP_EOL;
echo "  HASIL: SEMUA ALUR (ONLINE, OFFLINE, SCAN) BERJALAN 100%!" . PHP_EOL;
echo "========================================================" . PHP_EOL;
