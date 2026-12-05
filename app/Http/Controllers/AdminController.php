<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\User;
use App\Models\Partner;
use App\Models\Booking;
use App\Models\Refund;
use App\Models\Payment;
use Illuminate\Support\Str;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;

class AdminController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();

        $totalUsers = User::count();
        $totalPartners = Partner::count();
        $pendingPartners = Partner::where('status', 'PENDING')->count();
        $totalBookings = Booking::count();

        // Calculate GTV and Commission
        $gtv = (int) Booking::whereIn('status', ['PAID', 'COMPLETED'])->sum('amount');
        if ($gtv === 0) {
            $gtv = (int) Booking::sum('amount');
        }
        $commission = (int) round($gtv * 0.12); // Flat 12% for Pantaigo

        $pending = Partner::where('status', 'PENDING')->get();
        $pendingRefunds = Refund::where('status', 'PENDING')->get();

        // Booking statistics & recent bookings
        $pendingBookingsCount = Booking::where('status', 'PENDING_PAYMENT')->count();
        $paidBookingsCount = Booking::where('status', 'PAID')->count();
        $completedBookingsCount = Booking::where('status', 'COMPLETED')->count();
        $cancelledBookingsCount = Booking::whereIn('status', ['CANCELLED', 'REFUNDED'])->count();

        $recentBookings = Booking::with(['activity.destination', 'ticket', 'user'])
            ->orderBy('created_at', 'desc')
            ->take(15)
            ->get();

        $stats = [
            'totalUsers' => $totalUsers,
            'totalPartners' => $totalPartners,
            'pendingPartners' => $pendingPartners,
            'totalBookings' => $totalBookings,
            'pendingBookings' => $pendingBookingsCount,
            'paidBookings' => $paidBookingsCount,
            'completedBookings' => $completedBookingsCount,
            'cancelledBookings' => $cancelledBookingsCount,
            'gtv' => $gtv,
            'commission' => $commission,
        ];

        return Inertia::render('admin/page', [
            'stats' => $stats,
            'pending' => $pending,
            'pendingRefunds' => $pendingRefunds,
            'bookings' => $recentBookings,
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'role' => $user->role,
                'avatarColor' => $user->avatarColor
            ]
        ]);
    }

    public function users(Request $request)
    {
        $usersList = User::orderBy('created_at', 'desc')->get()->map(function ($u) {
            $bookings = \App\Models\Booking::with('activity')->where('userId', $u->id)
                ->orderBy('created_at', 'desc')
                ->take(50)
                ->get()
                ->map(function ($b) {
                    return [
                        'id' => $b->id,
                        'code' => $b->code,
                        'status' => $b->status,
                        'activityName' => $b->activity ? $b->activity->name : 'Unknown',
                        'total' => $b->total,
                        'date' => $b->date,
                        'created_at' => $b->created_at,
                    ];
                });

            return [
                'id' => $u->id,
                'name' => $u->name,
                'email' => $u->email,
                'role' => $u->role,
                'avatarColor' => $u->avatarColor,
                'created_at' => $u->created_at,
                'bookings' => $bookings,
            ];
        });

        $totalUsers = User::count();

        return Inertia::render('admin/users', [
            'users' => $usersList,
            'totalUsersCount' => $totalUsers,
            'user' => [
                'id' => $request->user()->id,
                'name' => $request->user()->name,
                'email' => $request->user()->email,
                'role' => $request->user()->role,
                'avatarColor' => $request->user()->avatarColor
            ]
        ]);
    }

    public function bookings(Request $request)
    {
        $status = $request->query('status');
        $query = Booking::with(['activity.destination', 'ticket', 'user'])->orderBy('created_at', 'desc');

        if ($status && $status !== 'ALL') {
            $query->where('status', $status);
        }

        $bookings = $query->get();

        $counts = [
            'ALL' => Booking::count(),
            'PENDING_PAYMENT' => Booking::where('status', 'PENDING_PAYMENT')->count(),
            'PAID' => Booking::where('status', 'PAID')->count(),
            'COMPLETED' => Booking::where('status', 'COMPLETED')->count(),
            'CANCELLED' => Booking::whereIn('status', ['CANCELLED', 'REFUNDED'])->count(),
        ];

        return Inertia::render('admin/bookings', [
            'bookings' => $bookings,
            'counts' => $counts,
            'currentStatus' => $status ?? 'ALL',
            'user' => [
                'id' => $request->user()->id,
                'name' => $request->user()->name,
                'email' => $request->user()->email,
                'role' => $request->user()->role,
                'avatarColor' => $request->user()->avatarColor,
            ]
        ]);
    }

    public function analytics(Request $request)
    {
        // Users by Role
        $usersByRole = [
            'CUSTOMER' => User::where('role', 'CUSTOMER')->count(),
            'PARTNER' => User::where('role', 'PARTNER')->count(),
            'ADMIN' => User::where('role', 'ADMIN')->count(),
        ];

        // 7 days bookings
        $days = collect();
        for ($i = 6; $i >= 0; $i--) {
            $date = Carbon::today('Asia/Jakarta')->subDays($i)->toDateString();
            
            $bookingsQuery = Booking::where('date', $date);
            $bookingsCount = (clone $bookingsQuery)->count();
            $revenue = (clone $bookingsQuery)->whereIn('status', ['PAID', 'COMPLETED'])->sum('amount');
            
            $days->push([
                'date' => $date,
                'bookings' => $bookingsCount,
                'revenue' => (int) $revenue
            ]);
        }

        // Popular Activities
        $popular = DB::table('bookings')
            ->select('activities.name', DB::raw('count(bookings.id) as count'))
            ->join('activities', 'bookings.activityId', '=', 'activities.id')
            ->groupBy('activities.id', 'activities.name')
            ->orderByDesc('count')
            ->take(5)
            ->get();

        return response()->json([
            'usersByRole' => $usersByRole,
            'days' => $days,
            'popular' => $popular
        ]);
    }

    public function partners(Request $request)
    {
        $partnerEmails = User::where('role', 'PARTNER')->pluck('email');

        $partners = Partner::whereIn('email', $partnerEmails)
            ->orderByRaw("FIELD(status, 'PENDING', 'VERIFIED', 'REJECTED')")
            ->orderBy('created_at', 'desc')
            ->get()
            ->map(function ($p) {
                // Get all activities of this partner
                $activities = \App\Models\Activity::with(['destination', 'schedules' => function($q) {
                    $q->where('date', date('Y-m-d'))->orderBy('time');
                }])
                ->where('partnerId', $p->id)
                ->orderBy('created_at', 'desc')
                ->get()
                ->map(function ($act) {
                    $images = is_string($act->images) ? json_decode($act->images, true) : $act->images;
                    return [
                        'id' => $act->id,
                        'name' => $act->name,
                        'slug' => $act->slug,
                        'category' => $act->category,
                        'description' => $act->description,
                        'price' => $act->price,
                        'durationMin' => $act->durationMin,
                        'capacityPerSlot' => $act->capacityPerSlot,
                        'minParticipants' => $act->minParticipants,
                        'rating' => $act->rating,
                        'reviewCount' => $act->reviewCount,
                        'images' => $images,
                        'destinationName' => $act->destination ? $act->destination->name : '-',
                        'destinationCity' => $act->destination ? $act->destination->city : '-',
                        'created_at' => $act->created_at ? $act->created_at->format('Y-m-d H:i') : null,
                        'todaySchedules' => $act->schedules->map(fn($s) => [
                            'time' => $s->time,
                            'capacity' => $s->capacity,
                            'booked' => $s->booked,
                            'status' => $s->status
                        ]),
                    ];
                });

                $activityCount = $activities->count();

                // Get revenue
                $revenue = DB::table('bookings')
                    ->join('activities', 'bookings.activityId', '=', 'activities.id')
                    ->where('activities.partnerId', $p->id)
                    ->whereIn('bookings.status', ['PAID', 'COMPLETED'])
                    ->sum('bookings.total');

                $partnerShare = (int) round($revenue * 0.88);
                $totalWithdrawn = (int) \App\Models\Withdrawal::where('partnerId', $p->id)
                    ->where('status', 'SUCCESS')
                    ->sum('amount');
                $availableBalance = max(0, $partnerShare - $totalWithdrawn);

                // Get bookings history
                $bookings = \App\Models\Booking::with(['activity', 'user'])
                    ->whereHas('activity', function($q) use ($p) {
                        $q->where('partnerId', $p->id);
                    })
                    ->orderBy('created_at', 'desc')
                    ->take(50) // limit to recent 50 for performance
                    ->get()
                    ->map(function ($b) {
                        return [
                            'id' => $b->id,
                            'code' => $b->code,
                            'status' => $b->status,
                            'customerName' => $b->user ? $b->user->name : 'Unknown',
                            'activityName' => $b->activity ? $b->activity->name : 'Unknown',
                            'total' => $b->total,
                            'date' => $b->date,
                            'created_at' => $b->created_at,
                        ];
                    });

                return [
                    'id' => $p->id,
                    'name' => $p->name,
                    'ownerName' => $p->ownerName,
                    'email' => $p->email,
                    'phone' => $p->phone,
                    'location' => $p->location,
                    'description' => $p->description,
                    'status' => $p->status,
                    'rating' => $p->rating,
                    'documentUrl' => $p->documentUrl,
                    'bankName' => $p->bankName,
                    'bankAccountNumber' => $p->bankAccountNumber,
                    'bankAccountName' => $p->bankAccountName,
                    'activityCount' => $activityCount,
                    'activities' => $activities,
                    'revenue' => $revenue,
                    'partnerShare' => $partnerShare,
                    'totalWithdrawn' => $totalWithdrawn,
                    'availableBalance' => $availableBalance,
                    'bookings' => $bookings,
                ];
            });

        $totalPartners = User::where('role', 'PARTNER')->count();

        return Inertia::render('admin/partners', [
            'partners' => $partners,
            'totalPartnersCount' => $totalPartners,
            'user' => [
                'id' => $request->user()->id,
                'name' => $request->user()->name,
                'email' => $request->user()->email,
                'role' => $request->user()->role,
                'avatarColor' => $request->user()->avatarColor
            ]
        ]);
    }

    public function activities(Request $request)
    {
        $partnerId = $request->query('partnerId');
        $query = \App\Models\Activity::with(['partner', 'destination'])->orderBy('created_at', 'desc');

        if ($partnerId && $partnerId !== 'ALL') {
            $query->where('partnerId', $partnerId);
        }

        $activities = $query->get()->map(function ($act) {
            $images = is_string($act->images) ? json_decode($act->images, true) : $act->images;
            return [
                'id' => $act->id,
                'name' => $act->name,
                'slug' => $act->slug,
                'category' => $act->category,
                'description' => $act->description,
                'price' => $act->price,
                'durationMin' => $act->durationMin,
                'capacityPerSlot' => $act->capacityPerSlot,
                'minParticipants' => $act->minParticipants,
                'rating' => $act->rating,
                'reviewCount' => $act->reviewCount,
                'images' => $images,
                'partnerId' => $act->partnerId,
                'partnerName' => $act->partner ? $act->partner->name : 'Unknown Partner',
                'partnerEmail' => $act->partner ? $act->partner->email : '-',
                'partnerLocation' => $act->partner ? $act->partner->location : '-',
                'destinationName' => $act->destination ? $act->destination->name : '-',
                'destinationCity' => $act->destination ? $act->destination->city : '-',
                'created_at' => $act->created_at ? $act->created_at->format('Y-m-d H:i') : null,
            ];
        });

        // List of partners with activity counts for filter dropdown
        $partners = Partner::orderBy('name')->get()->map(function ($p) {
            return [
                'id' => $p->id,
                'name' => $p->name,
                'activityCount' => \App\Models\Activity::where('partnerId', $p->id)->count(),
            ];
        });

        return Inertia::render('admin/activities', [
            'activities' => $activities,
            'partners' => $partners,
            'selectedPartnerId' => $partnerId ?? 'ALL',
            'user' => [
                'id' => $request->user()->id,
                'name' => $request->user()->name,
                'email' => $request->user()->email,
                'role' => $request->user()->role,
                'avatarColor' => $request->user()->avatarColor,
            ]
        ]);
    }

    public function verifyPartner(Request $request, $id)
    {
        $request->validate(['status' => 'required|in:VERIFIED,REJECTED']);

        $partner = Partner::findOrFail($id);
        $partner->status = $request->status;
        $partner->save();

        return back()->with('success', 'Status partner berhasil diperbarui.');
    }

    public function payments(Request $request)
    {
        // Auto-sync missing payment records for bookings
        $missingPayments = Booking::whereDoesntHave('payment')->get();
        foreach ($missingPayments as $b) {
            Payment::create([
                'id' => (string) Str::uuid(),
                'bookingId' => $b->id,
                'method' => in_array($b->status, ['PAID', 'COMPLETED']) ? 'midtrans_online' : 'cash_loket',
                'amount' => $b->total,
                'status' => in_array($b->status, ['PAID', 'COMPLETED']) ? 'PAID' : ($b->status === 'CANCELLED' ? 'FAILED' : 'PENDING'),
                'reference' => 'PAY-' . $b->code,
                'paidAt' => in_array($b->status, ['PAID', 'COMPLETED']) ? ($b->checkedInAt ?? $b->created_at) : null,
                'expiresAt' => Carbon::now()->addHours(24),
            ]);
        }

        $status = $request->query('status', 'ALL');
        $method = $request->query('method', 'ALL');
        $search = $request->query('search', '');

        $query = Payment::with(['booking.activity.partner', 'booking.activity.destination', 'booking.user'])
            ->orderBy('created_at', 'desc');

        if ($status && $status !== 'ALL') {
            if ($status === 'PAID') {
                $query->where('status', 'PAID');
            } elseif ($status === 'PENDING') {
                $query->where('status', 'PENDING');
            } elseif ($status === 'FAILED') {
                $query->whereIn('status', ['FAILED', 'EXPIRED', 'CANCELLED']);
            }
        }

        if ($method && $method !== 'ALL') {
            $query->where('method', 'like', '%' . $method . '%');
        }

        if ($search) {
            $query->where(function($q) use ($search) {
                $q->where('reference', 'like', '%' . $search . '%')
                  ->orWhereHas('booking', function($bq) use ($search) {
                      $bq->where('code', 'like', '%' . $search . '%')
                         ->orWhere('contactName', 'like', '%' . $search . '%')
                         ->orWhere('contactEmail', 'like', '%' . $search . '%');
                  });
            });
        }

        $payments = $query->get()->map(function ($p) {
            $booking = $p->booking;
            return [
                'id' => $p->id,
                'reference' => $p->reference,
                'method' => $p->method,
                'amount' => $p->amount,
                'status' => $p->status,
                'paidAt' => $p->paidAt ? Carbon::parse($p->paidAt)->setTimezone('Asia/Jakarta')->format('d M Y, H:i') : null,
                'expiresAt' => $p->expiresAt ? Carbon::parse($p->expiresAt)->setTimezone('Asia/Jakarta')->format('d M Y, H:i') : null,
                'created_at' => $p->created_at ? Carbon::parse($p->created_at)->setTimezone('Asia/Jakarta')->format('d M Y, H:i') : null,
                'booking' => $booking ? [
                    'id' => $booking->id,
                    'code' => $booking->code,
                    'status' => $booking->status,
                    'total' => $booking->total,
                    'amount' => $booking->amount,
                    'adminFee' => $booking->adminFee,
                    'insuranceFee' => $booking->insuranceFee,
                    'participants' => $booking->participants,
                    'date' => $booking->date,
                    'time' => $booking->time,
                    'contactName' => $booking->contactName,
                    'contactPhone' => $booking->contactPhone,
                    'contactEmail' => $booking->contactEmail,
                    'activityName' => $booking->activity ? $booking->activity->name : 'Wahana Watersport',
                    'destinationName' => $booking->activity && $booking->activity->destination ? $booking->activity->destination->name : '-',
                    'partnerName' => $booking->activity && $booking->activity->partner ? $booking->activity->partner->name : '-',
                    'customerName' => $booking->user ? $booking->user->name : ($booking->contactName ?: 'Wisatawan'),
                    'customerEmail' => $booking->user ? $booking->user->email : $booking->contactEmail,
                ] : null,
            ];
        });

        // Summary Statistics
        $allPayments = Payment::all();
        $totalVolume = (int) $allPayments->where('status', 'PAID')->sum('amount');
        $paidCount = $allPayments->where('status', 'PAID')->count();
        $pendingCount = $allPayments->where('status', 'PENDING')->count();
        $failedCount = $allPayments->whereIn('status', ['FAILED', 'EXPIRED', 'CANCELLED'])->count();

        $stats = [
            'totalVolume' => $totalVolume,
            'paidCount' => $paidCount,
            'pendingCount' => $pendingCount,
            'failedCount' => $failedCount,
            'totalCount' => $allPayments->count(),
        ];

        return Inertia::render('admin/payments', [
            'payments' => $payments,
            'stats' => $stats,
            'currentStatus' => $status,
            'currentMethod' => $method,
            'searchQuery' => $search,
            'user' => [
                'id' => $request->user()->id,
                'name' => $request->user()->name,
                'email' => $request->user()->email,
                'role' => $request->user()->role,
                'avatarColor' => $request->user()->avatarColor,
            ]
        ]);
    }

    public function confirmPaymentManual(Request $request, $id)
    {
        $payment = Payment::with('booking.ticket')->findOrFail($id);
        $payment->status = 'PAID';
        $payment->paidAt = Carbon::now();
        $payment->save();

        if ($payment->booking) {
            $payment->booking->status = 'PAID';
            $payment->booking->save();

            if ($payment->booking->ticket) {
                $payment->booking->ticket->status = 'ACTIVE';
                $payment->booking->ticket->save();
            }
        }

        return back()->with('success', "Pembayaran {$payment->reference} berhasil dikonfirmasi LUNAS (PAID) manual!");
    }

    public function cancelPayment(Request $request, $id)
    {
        $payment = Payment::with('booking')->findOrFail($id);
        $payment->status = 'FAILED';
        $payment->save();

        if ($payment->booking) {
            $payment->booking->status = 'CANCELLED';
            $payment->booking->save();
        }

        return back()->with('success', "Pembayaran {$payment->reference} berhasil ditandai BATAL.");
    }

    public function comingSoon(Request $request)
    {
        $path = $request->path();
        $parts = explode('/', $path);
        $lastPart = end($parts);
        $title = ucfirst($lastPart);

        return Inertia::render('admin/coming-soon', [
            'title' => $title,
            'user' => [
                'id' => $request->user()->id,
                'name' => $request->user()->name,
                'email' => $request->user()->email,
                'role' => $request->user()->role,
                'avatarColor' => $request->user()->avatarColor
            ]
        ]);
    }
}
