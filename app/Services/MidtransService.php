<?php

namespace App\Services;

use App\Models\Booking;
use App\Models\Payment;
use App\Models\Ticket;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Carbon\Carbon;
use Illuminate\Support\Str;

class MidtransService
{
    protected string $serverKey;
    protected string $clientKey;
    protected bool $isProduction;
    protected string $snapUrl;

    public function __construct()
    {
        $this->serverKey = env('MIDTRANS_SERVER_KEY', config('services.midtrans.server_key', ''));
        $this->clientKey = env('MIDTRANS_CLIENT_KEY', config('services.midtrans.client_key', ''));
        $this->isProduction = filter_var(env('MIDTRANS_IS_PRODUCTION', config('services.midtrans.is_production', false)), FILTER_VALIDATE_BOOLEAN);

        $this->snapUrl = $this->isProduction
            ? 'https://app.midtrans.com/snap/v1/transactions'
            : 'https://app.sandbox.midtrans.com/snap/v1/transactions';
    }

    public function getClientKey(): string
    {
        return $this->clientKey;
    }

    public function isProduction(): bool
    {
        return $this->isProduction;
    }

    public function isLiveConfigured(): bool
    {
        return !empty($this->serverKey) 
            && $this->serverKey !== 'SB-Mid-server-test'
            && !str_contains($this->serverKey, 'YOUR_KEY');
    }

    /**
     * Generate Midtrans Snap Token for a Booking
     */
    public function createSnapToken(Booking $booking): array
    {
        // Check if existing valid snap token is cached on Payment
        // Ignore local placeholder references ('PAY-...') and do not reuse 'SIM-' tokens when live key is configured
        $existingPayment = Payment::where('bookingId', $booking->id)->first();
        if ($existingPayment && !empty($existingPayment->reference) && $existingPayment->status === 'PENDING') {
            $ref = (string) $existingPayment->reference;
            $isPlaceholder = str_starts_with($ref, 'PAY-');
            $isSimToken = str_starts_with($ref, 'SIM-');
            $isValidCachedToken = !$isPlaceholder && (
                ($this->isLiveConfigured() && !$isSimToken && $existingPayment->method === 'midtrans_snap')
                || (!$this->isLiveConfigured() && $isSimToken)
            );

            if ($isValidCachedToken) {
                // Check if not expired
                if (!$existingPayment->expiresAt || Carbon::parse($existingPayment->expiresAt)->isFuture()) {
                    return [
                        'success' => true,
                        'token' => $ref,
                        'is_simulated' => $isSimToken,
                    ];
                }
            }
        }

        // Prepare item details
        $items = [];
        if ($booking->activity) {
            $items[] = [
                'id' => 'ACT-' . substr($booking->activity->id, 0, 8),
                'price' => (int) $booking->activity->price,
                'quantity' => (int) $booking->participants,
                'name' => mb_substr($booking->activity->name, 0, 50),
            ];
        } else {
            $items[] = [
                'id' => 'ACT-GENERIC',
                'price' => (int) ($booking->amount / max(1, $booking->participants)),
                'quantity' => (int) $booking->participants,
                'name' => 'Tiket Wahana PantaiGo',
            ];
        }

        if ($booking->adminFee > 0) {
            $items[] = [
                'id' => 'FEE-ADMIN',
                'price' => (int) $booking->adminFee,
                'quantity' => 1,
                'name' => 'Biaya Layanan Platform',
            ];
        }

        if ($booking->insuranceFee > 0) {
            $items[] = [
                'id' => 'FEE-INSURANCE',
                'price' => (int) $booking->insuranceFee,
                'quantity' => 1,
                'name' => 'Premi Asuransi Wisata',
            ];
        }

        // Prepare Customer Details
        $nameParts = explode(' ', trim($booking->contactName ?: 'Wisatawan'), 2);
        $firstName = $nameParts[0];
        $lastName = $nameParts[1] ?? '';

        $payload = [
            'transaction_details' => [
                'order_id' => $booking->code,
                'gross_amount' => (int) $booking->total,
            ],
            'customer_details' => [
                'first_name' => $firstName,
                'last_name' => $lastName,
                'email' => $booking->contactEmail ?: 'customer@pantaigo.com',
                'phone' => $booking->contactPhone ?: '08123456789',
            ],
            'item_details' => $items,
            'callbacks' => [
                'finish' => url('/dashboard/bookings'),
            ],
        ];

        // If real API key is configured, call Midtrans Snap API
        if ($this->isLiveConfigured()) {
            try {
                $response = Http::withoutVerifying()
                    ->withBasicAuth($this->serverKey, '')
                    ->withHeaders([
                        'Accept' => 'application/json',
                        'Content-Type' => 'application/json',
                    ])
                    ->timeout(10)
                    ->post($this->snapUrl, $payload);

                if ($response->successful()) {
                    $snapToken = $response->json('token');
                    $redirectUrl = $response->json('redirect_url');

                    // Store / Update Payment
                    Payment::updateOrCreate(
                        ['bookingId' => $booking->id],
                        [
                            'id' => (string) Str::uuid(),
                            'amount' => $booking->total,
                            'status' => 'PENDING',
                            'reference' => $snapToken,
                            'method' => 'midtrans_snap',
                            'expiresAt' => Carbon::now()->addHours(24),
                        ]
                    );

                    return [
                        'success' => true,
                        'token' => $snapToken,
                        'redirect_url' => $redirectUrl,
                        'is_simulated' => false,
                    ];
                } else {
                    Log::warning('Midtrans Snap Error: ' . $response->body());
                }
            } catch (\Throwable $e) {
                Log::error('Midtrans Snap Exception: ' . $e->getMessage());
            }
        }

        // Graceful Simulation Token for seamless testing / demo
        $simToken = 'SIM-' . strtoupper(Str::random(12));
        Payment::updateOrCreate(
            ['bookingId' => $booking->id],
            [
                'id' => (string) Str::uuid(),
                'amount' => $booking->total,
                'status' => 'PENDING',
                'reference' => $simToken,
                'method' => 'midtrans_sandbox_demo',
                'expiresAt' => Carbon::now()->addHours(24),
            ]
        );

        return [
            'success' => true,
            'token' => $simToken,
            'is_simulated' => true,
        ];
    }

    /**
     * Process Webhook / Notification Callback from Midtrans
     */
    public function handleNotification(array $payload): array
    {
        $orderId = $payload['order_id'] ?? null;
        $statusCode = $payload['status_code'] ?? null;
        $grossAmount = $payload['gross_amount'] ?? null;
        $transactionStatus = $payload['transaction_status'] ?? null;
        $fraudStatus = $payload['fraud_status'] ?? 'accept';
        $paymentType = $payload['payment_type'] ?? 'midtrans';
        $signatureKey = $payload['signature_key'] ?? '';

        if (!$orderId) {
            return ['status' => 'error', 'message' => 'Missing order_id'];
        }

        // Verify SHA512 signature if real key
        if ($this->isLiveConfigured() && $signatureKey) {
            $expectedSignature = hash('sha512', $orderId . $statusCode . $grossAmount . $this->serverKey);
            if ($signatureKey !== $expectedSignature) {
                Log::warning("Midtrans signature mismatch for order {$orderId}");
                return ['status' => 'error', 'message' => 'Invalid signature'];
            }
        }

        $booking = Booking::where('code', $orderId)->first();
        if (!$booking) {
            return ['status' => 'error', 'message' => 'Booking not found'];
        }

        $payment = Payment::where('bookingId', $booking->id)->first();

        // Extract VA or QR info if available
        $vaNumber = null;
        if (isset($payload['va_numbers'][0]['va_number'])) {
            $vaNumber = $payload['va_numbers'][0]['bank'] . ': ' . $payload['va_numbers'][0]['va_number'];
        } elseif (isset($payload['permata_va_number'])) {
            $vaNumber = 'Permata: ' . $payload['permata_va_number'];
        }

        // Status logic
        if ($transactionStatus === 'capture') {
            if ($fraudStatus === 'accept') {
                $this->markAsPaid($booking, $payment, $paymentType);
            }
        } elseif ($transactionStatus === 'settlement') {
            $this->markAsPaid($booking, $payment, $paymentType);
        } elseif (in_array($transactionStatus, ['cancel', 'deny', 'expire'])) {
            $booking->status = 'CANCELLED';
            $booking->save();

            if ($payment) {
                $payment->status = 'FAILED';
                $payment->save();
            }
        } elseif ($transactionStatus === 'pending') {
            if ($payment) {
                $payment->status = 'PENDING';
                $payment->method = $paymentType;
                if ($vaNumber) {
                    $payment->vaNumber = $vaNumber;
                }
                $payment->save();
            }
        }

        return ['status' => 'success', 'order_id' => $orderId, 'state' => $booking->status];
    }

    /**
     * Mark booking and payment as PAID and ensure active ticket
     */
    public function markAsPaid(Booking $booking, ?Payment $payment, string $method = 'midtrans'): void
    {
        $booking->status = 'PAID';
        $booking->save();

        if ($payment) {
            $payment->status = 'PAID';
            $payment->method = $method;
            $payment->paidAt = Carbon::now();
            $payment->save();
        }

        // Ensure active E-Ticket
        $ticket = Ticket::where('bookingId', $booking->id)->first();
        if (!$ticket) {
            Ticket::create([
                'id' => (string) Str::uuid(),
                'bookingId' => $booking->id,
                'ticketCode' => 'TCK-' . strtoupper(Str::random(8)),
                'qrPayload' => json_encode([
                    'booking' => $booking->code,
                    'date' => $booking->date,
                    'time' => $booking->time
                ]),
                'status' => 'ACTIVE',
                'issuedAt' => Carbon::now(),
            ]);
        } else {
            if ($ticket->status !== 'CHECKED_IN') {
                $ticket->status = 'ACTIVE';
                $ticket->save();
            }
        }
    }
}
