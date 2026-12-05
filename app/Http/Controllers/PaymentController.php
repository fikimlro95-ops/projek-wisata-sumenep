<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Booking;
use App\Services\MidtransService;

class PaymentController extends Controller
{
    protected MidtransService $midtrans;

    public function __construct(MidtransService $midtrans)
    {
        $this->midtrans = $midtrans;
    }

    public function show(Request $request)
    {
        $code = $request->query('booking');
        if (!$code) {
            abort(404, 'Kode booking tidak ditemukan.');
        }

        $booking = Booking::with('activity.destination')
            ->where('code', $code)
            ->where('userId', $request->user()->id)
            ->firstOrFail();

        // If already paid, redirect straight to e-ticket
        if ($booking->status === 'PAID' || $booking->status === 'COMPLETED') {
            return redirect()->route('ticket.show', ['code' => $booking->code])
                ->with('success', 'Pesanan ini sudah lunas! E-Tiket Anda siap digunakan.');
        }

        // Generate Snap Token
        $snapResult = $this->midtrans->createSnapToken($booking);

        return Inertia::render('payment/page', [
            'booking' => [
                'code' => $booking->code,
                'total' => $booking->total,
                'amount' => $booking->amount,
                'adminFee' => $booking->adminFee,
                'insuranceFee' => $booking->insuranceFee,
                'participants' => $booking->participants,
                'date' => $booking->date,
                'time' => $booking->time,
                'status' => $booking->status,
                'activityName' => $booking->activity ? $booking->activity->name : 'Wahana Watersport',
                'destinationName' => $booking->activity && $booking->activity->destination ? $booking->activity->destination->name : 'Pantai Bali',
                'contactName' => $booking->contactName,
                'contactPhone' => $booking->contactPhone,
                'contactEmail' => $booking->contactEmail,
            ],
            'snapToken' => $snapResult['token'] ?? null,
            'isSimulated' => $snapResult['is_simulated'] ?? false,
            'clientKey' => $this->midtrans->getClientKey(),
            'isProduction' => $this->midtrans->isProduction(),
            'isConfigured' => $this->midtrans->isLiveConfigured(),
        ]);
    }

    /**
     * Endpoint for instant simulation payment (useful during demo / sandbox testing)
     */
    public function simulateSuccess(Request $request)
    {
        $request->validate([
            'bookingCode' => 'required|string',
        ]);

        $booking = Booking::where('code', $request->bookingCode)
            ->where('userId', $request->user()->id)
            ->firstOrFail();

        $payment = \App\Models\Payment::where('bookingId', $booking->id)->first();
        $this->midtrans->markAsPaid($booking, $payment, 'midtrans_simulation');

        return redirect()->route('ticket.show', ['code' => $booking->code])
            ->with('success', '🎉 Pembayaran Midtrans Simulasi Berhasil! E-Tiket QR Anda aktif dan berstatus LUNAS.');
    }

    /**
     * Midtrans HTTP Webhook Notification Callback
     */
    public function webhook(Request $request)
    {
        $payload = $request->json()->all();
        if (empty($payload)) {
            $payload = json_decode($request->getContent(), true) ?: $request->all();
        }

        $result = $this->midtrans->handleNotification($payload ?? []);

        return response()->json($result);
    }

    public function process(Request $request)
    {
        $request->validate([
            'bookingCode' => 'required|string',
            'method' => 'required|string',
        ]);

        $booking = Booking::where('code', $request->bookingCode)
            ->where('userId', $request->user()->id)
            ->firstOrFail();

        $payment = \App\Models\Payment::where('bookingId', $booking->id)->first();
        $this->midtrans->markAsPaid($booking, $payment, $request->method);

        return redirect()->route('ticket.show', ['code' => $booking->code])
            ->with('success', 'Pembayaran berhasil dikonfirmasi. Tiket QR Anda siap digunakan!');
    }
}
