<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Activity;
use App\Models\Booking;
use App\Models\Schedule;
use App\Models\Ticket;
use App\Models\Payment;
use App\Models\Partner;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

class BookingController extends Controller
{
    public function create(Request $request)
    {
        $request->validate([
            'activity' => 'required|string',
            'date' => 'required|date',
            'time' => 'required|string',
            'pax' => 'nullable|integer|min:1'
        ]);

        $activity = Activity::with('destination')->where('id', $request->activity)->firstOrFail();
        
        return Inertia::render('booking/page', [
            'activity' => [
                'id' => $activity->id,
                'name' => $activity->name,
                'image' => $activity->images[0],
                'price' => $activity->price,
                'slug' => $activity->slug,
                'destinationName' => $activity->destination->name
            ],
            'slot' => [
                'date' => $request->date,
                'time' => $request->time
            ],
            'initialPax' => (int) $request->input('pax', 1),
            'user' => [
                'name' => $request->user()->name,
                'email' => $request->user()->email,
            ]
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'activityId' => 'required|string',
            'date' => 'required|date',
            'time' => 'required|string',
            'participants' => 'required|integer|min:1',
            'contactName' => 'required|string',
            'contactPhone' => 'required|string',
            'contactEmail' => 'required|email',
            'notes' => 'nullable|string',
            'insurance' => 'boolean'
        ]);

        $activity = Activity::findOrFail($validated['activityId']);
        
        $adminFee = 3000;
        $insuranceFeePerPax = 5000;
        
        $amount = $activity->price * $validated['participants'];
        $insuranceFee = $validated['insurance'] ? ($insuranceFeePerPax * $validated['participants']) : 0;
        $total = $amount + $adminFee + $insuranceFee;
        
        $bookingCode = 'PG-' . date('Y') . '-' . strtoupper(Str::random(6));

        DB::beginTransaction();
        try {
            // Update Schedule Capacity
            $schedule = Schedule::firstOrCreate(
                ['activityId' => $activity->id, 'date' => $validated['date'], 'time' => $validated['time']],
                ['capacity' => $activity->capacityPerSlot, 'booked' => 0]
            );

            if ($schedule->booked + $validated['participants'] > $schedule->capacity) {
                return back()->withErrors(['message' => 'Slot jadwal tidak mencukupi untuk jumlah peserta tersebut.']);
            }

            $schedule->booked += $validated['participants'];
            if ($schedule->booked >= $schedule->capacity) {
                $schedule->status = 'FULL';
            } elseif ($schedule->booked >= $schedule->capacity - 2) {
                $schedule->status = 'LIMITED';
            }
            $schedule->save();

            // Create Booking
            $booking = Booking::create([
                'id' => Str::uuid()->toString(),
                'code' => $bookingCode,
                'userId' => $request->user()->id,
                'activityId' => $activity->id,
                'date' => $validated['date'],
                'time' => $validated['time'],
                'participants' => $validated['participants'],
                'contactName' => $validated['contactName'],
                'contactPhone' => $validated['contactPhone'],
                'contactEmail' => $validated['contactEmail'],
                'notes' => $validated['notes'] ?? '',
                'insurance' => $validated['insurance'] ?? false,
                'amount' => $amount,
                'adminFee' => $adminFee,
                'insuranceFee' => $insuranceFee,
                'total' => $total,
                'status' => 'PENDING_PAYMENT',
            ]);

            // Auto-issue active E-Ticket immediately so customer can bring QR straight to the boat
            Ticket::create([
                'id' => Str::uuid()->toString(),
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

            // Create initial Payment record
            Payment::create([
                'id' => Str::uuid()->toString(),
                'bookingId' => $booking->id,
                'method' => 'cash_or_midtrans',
                'amount' => $booking->total,
                'status' => 'PENDING',
                'reference' => 'PAY-' . $booking->code,
                'expiresAt' => Carbon::now()->addHours(24),
            ]);

            DB::commit();

            return redirect()->route('ticket.show', ['code' => $booking->code])
                            ->with('success', '🎉 Booking berhasil! E-Tiket Anda langsung aktif. Tunjukkan tiket ini ke petugas kapal untuk pembayaran di lokasi & naik wahana.');
        } catch (\Exception $e) {
            DB::rollBack();
            return back()->withErrors(['message' => 'Terjadi kesalahan sistem saat membuat booking.']);
        }
    }

    public function confirmPayment(Request $request, $id)
    {
        $booking = Booking::with('activity')->findOrFail($id);

        $user = $request->user();
        if ($user->role !== 'PARTNER' && $user->role !== 'ADMIN') {
            abort(403, 'Hanya Partner atau Admin yang dapat mengonfirmasi tiket.');
        }

        if ($booking->status !== 'PENDING_PAYMENT') {
            return back()->withErrors(['message' => 'Booking ini sudah tidak berstatus PENDING_PAYMENT.']);
        }

        DB::beginTransaction();
        try {
            $booking->status = 'PAID';
            $booking->save();

            // Create Ticket if not exists
            Ticket::firstOrCreate(
                ['bookingId' => $booking->id],
                [
                    'id' => Str::uuid()->toString(),
                    'ticketCode' => 'TCK-' . strtoupper(Str::random(8)),
                    'qrPayload' => json_encode([
                        'booking' => $booking->code,
                        'date' => $booking->date,
                        'time' => $booking->time
                    ]),
                    'status' => 'ACTIVE',
                    'issuedAt' => Carbon::now(),
                ]
            );

            DB::commit();
            return back()->with('success', 'Tiket ' . $booking->code . ' berhasil di-ACC (Lunas). Tiket wisatawan sekarang aktif!');
        } catch (\Exception $e) {
            DB::rollBack();
            return back()->withErrors(['message' => 'Gagal memproses konfirmasi tiket: ' . $e->getMessage()]);
        }
    }

    public function showTicket(Request $request, $code)
    {
        $booking = Booking::with(['activity.destination', 'activity.partner', 'ticket', 'user', 'review'])
            ->where('code', $code)
            ->firstOrFail();

        return Inertia::render('ticket/page', [
            'booking' => $booking,
            'ticket' => $booking->ticket,
            'activity' => $booking->activity,
            'review' => $booking->review,
        ]);
    }

    public function cancel(Request $request, $code)
    {
        $booking = Booking::with('activity')->where('code', $code)->first();

        if (!$booking) {
            return response()->json(['error' => 'Booking tidak ditemukan'], 404);
        }

        if ($booking->userId !== $request->user()->id) {
            return response()->json(['error' => 'Akses ditolak'], 403);
        }

        if (in_array($booking->status, ['CANCELLED', 'REFUNDED', 'COMPLETED'])) {
            return response()->json(['error' => 'Booking sudah tidak bisa dibatalkan'], 400);
        }

        DB::beginTransaction();
        try {
            $booking->status = 'CANCELLED';
            $booking->save();

            // Release schedule slot
            $schedule = Schedule::where('activityId', $booking->activityId)
                ->where('date', $booking->date)
                ->where('time', $booking->time)
                ->first();

            if ($schedule) {
                $schedule->booked = max(0, $schedule->booked - $booking->participants);
                if ($schedule->booked < $schedule->capacity - 2) {
                    $schedule->status = 'AVAILABLE';
                } elseif ($schedule->booked < $schedule->capacity) {
                    $schedule->status = 'LIMITED';
                }
                $schedule->save();
            }

            // Also void ticket if it exists
            $ticket = Ticket::where('bookingId', $booking->id)->first();
            if ($ticket) {
                $ticket->status = 'VOID';
                $ticket->save();
            }

            DB::commit();
            return response()->json(['success' => true]);
        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json(['error' => 'Gagal membatalkan booking'], 500);
        }
    }
}
