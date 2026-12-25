<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\User;
use App\Models\Partner;
use App\Models\Booking;
use App\Models\Refund;
use App\Models\Payment;
use App\Models\Destination;
use App\Models\Activity;
use App\Models\Review;
use App\Models\Ticket;
use App\Models\Schedule;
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

        // BI Summary
        $totalBookings = Booking::count();
        $paidBookings = Booking::whereIn('status', ['PAID', 'COMPLETED'])->count();
        $gtv = (int) Booking::whereIn('status', ['PAID', 'COMPLETED'])->sum('amount');
        $commission = (int) round($gtv * 0.12);
        $partnerNet = (int) round($gtv * 0.88);
        $conversionRate = $totalBookings > 0 ? round(($paidBookings / $totalBookings) * 100, 1) : 0;
        $avgRating = round((float) (Review::avg('rating') ?: 4.9), 2);

        // Top 5 Destinations by revenue
        $topDestinations = DB::table('bookings')
            ->select('destinations.name', DB::raw('SUM(bookings.amount) as revenue'), DB::raw('COUNT(bookings.id) as bookings'))
            ->join('activities', 'bookings.activityId', '=', 'activities.id')
            ->join('destinations', 'activities.destinationId', '=', 'destinations.id')
            ->whereIn('bookings.status', ['PAID', 'COMPLETED'])
            ->groupBy('destinations.id', 'destinations.name')
            ->orderByDesc('revenue')
            ->take(5)
            ->get();

        // Payment Methods breakdown
        $paymentMethods = DB::table('payments')
            ->select('method', DB::raw('COUNT(*) as count'), DB::raw('SUM(amount) as volume'))
            ->groupBy('method')
            ->orderByDesc('count')
            ->get();

        return response()->json([
            'usersByRole' => $usersByRole,
            'days' => $days,
            'popular' => $popular,
            'biSummary' => [
                'totalBookings' => $totalBookings,
                'paidBookings' => $paidBookings,
                'conversionRate' => $conversionRate,
                'gtv' => $gtv,
                'commission' => $commission,
                'partnerNet' => $partnerNet,
                'averageRating' => $avgRating,
            ],
            'topDestinations' => $topDestinations,
            'paymentMethods' => $paymentMethods,
        ]);
    }

    public function analyticsPage(Request $request)
    {
        $user = $request->user();

        return Inertia::render('admin/analytics', [
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'role' => $user->role,
                'avatarColor' => $user->avatarColor,
            ],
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

    public function destinations(Request $request)
    {
        $user = $request->user();
        $destinations = Destination::withCount('activities')
            ->orderBy('name')
            ->get();

        return Inertia::render('admin/destinations', [
            'destinations' => $destinations,
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'role' => $user->role,
                'avatarColor' => $user->avatarColor,
            ],
        ]);
    }

    public function storeDestination(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'city' => 'required|string|max:255',
            'province' => 'required|string|max:255',
            'island' => 'required|string|max:255',
            'description' => 'required|string',
            'image' => 'required|string|max:1000',
            'lat' => 'required|numeric',
            'lng' => 'required|numeric',
            'maps_url' => 'nullable|string|max:1000',
        ]);

        $slug = Str::slug($validated['name']);
        if (Destination::where('slug', $slug)->exists()) {
            $slug .= '-' . strtolower(Str::random(4));
        }

        Destination::create([
            'id' => (string) Str::uuid(),
            'slug' => $slug,
            'name' => $validated['name'],
            'city' => $validated['city'],
            'province' => $validated['province'],
            'island' => $validated['island'],
            'description' => $validated['description'],
            'image' => $validated['image'],
            'rating' => 4.8,
            'reviewCount' => 0,
            'lat' => (float) $validated['lat'],
            'lng' => (float) $validated['lng'],
            'maps_url' => $validated['maps_url'] ?? null,
        ]);

        return back()->with('success', "Destinasi {$validated['name']} berhasil ditambahkan.");
    }

    public function updateDestination(Request $request, $id)
    {
        $destination = Destination::findOrFail($id);
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'city' => 'required|string|max:255',
            'province' => 'required|string|max:255',
            'island' => 'required|string|max:255',
            'description' => 'required|string',
            'image' => 'required|string|max:1000',
            'lat' => 'required|numeric',
            'lng' => 'required|numeric',
            'maps_url' => 'nullable|string|max:1000',
        ]);

        $destination->update($validated);

        return back()->with('success', "Destinasi {$destination->name} berhasil diperbarui.");
    }

    public function destroyDestination($id)
    {
        $destination = Destination::withCount('activities')->findOrFail($id);
        if ($destination->activities_count > 0) {
            return back()->withErrors(['message' => "Destinasi {$destination->name} masih memiliki {$destination->activities_count} wahana aktif. Hapus atau pindahkan wahananya terlebih dahulu."]);
        }

        $name = $destination->name;
        $destination->delete();

        return back()->with('success', "Destinasi {$name} berhasil dihapus.");
    }

    public function refunds(Request $request)
    {
        $user = $request->user();
        $refunds = Refund::with(['booking.activity.destination', 'user'])
            ->orderBy('created_at', 'desc')
            ->get()
            ->map(function ($r) {
                return [
                    'id' => $r->id,
                    'bookingId' => $r->bookingId,
                    'bookingCode' => $r->booking ? $r->booking->code : '-',
                    'bookingStatus' => $r->booking ? $r->booking->status : '-',
                    'bookingDate' => $r->booking ? $r->booking->date : '-',
                    'bookingTime' => $r->booking ? $r->booking->time : '-',
                    'participants' => $r->booking ? $r->booking->participants : 0,
                    'activityName' => ($r->booking && $r->booking->activity) ? $r->booking->activity->name : 'Wahana',
                    'destinationName' => ($r->booking && $r->booking->activity && $r->booking->activity->destination) ? $r->booking->activity->destination->name : '-',
                    'customerName' => $r->user ? $r->user->name : 'Wisatawan',
                    'customerEmail' => $r->user ? $r->user->email : '-',
                    'customerPhone' => $r->user ? $r->user->phone : '-',
                    'reason' => $r->reason,
                    'detail' => $r->detail,
                    'amount' => (int) $r->amount,
                    'status' => $r->status,
                    'resolvedAt' => $r->resolvedAt ? Carbon::parse($r->resolvedAt)->setTimezone('Asia/Jakarta')->format('d M Y, H:i') : null,
                    'created_at' => $r->created_at ? Carbon::parse($r->created_at)->setTimezone('Asia/Jakarta')->format('d M Y, H:i') : null,
                ];
            });

        $stats = [
            'totalCount' => $refunds->count(),
            'pendingCount' => $refunds->where('status', 'PENDING')->count(),
            'approvedCount' => $refunds->where('status', 'APPROVED')->count(),
            'rejectedCount' => $refunds->where('status', 'REJECTED')->count(),
            'approvedAmount' => $refunds->where('status', 'APPROVED')->sum('amount'),
        ];

        return Inertia::render('admin/refunds', [
            'refunds' => $refunds,
            'stats' => $stats,
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'role' => $user->role,
                'avatarColor' => $user->avatarColor,
            ],
        ]);
    }

    public function approveRefund($id)
    {
        $refund = Refund::with('booking')->findOrFail($id);
        if ($refund->status !== 'PENDING') {
            return back()->withErrors(['message' => 'Pengajuan refund ini sudah diproses sebelumnya.']);
        }

        DB::transaction(function () use ($refund) {
            $refund->status = 'APPROVED';
            $refund->resolvedAt = Carbon::now();
            $refund->save();

            if ($refund->booking) {
                $booking = $refund->booking;
                $booking->status = 'REFUNDED';
                $booking->save();

                Ticket::where('bookingId', $booking->id)->update(['status' => 'VOID']);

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
            }
        });

        return back()->with('success', 'Refund berhasil DISETUJUI. Status booking diubah menjadi REFUNDED dan kuota jadwal dikembalikan.');
    }

    public function rejectRefund($id)
    {
        $refund = Refund::findOrFail($id);
        if ($refund->status !== 'PENDING') {
            return back()->withErrors(['message' => 'Pengajuan refund ini sudah diproses sebelumnya.']);
        }

        $refund->status = 'REJECTED';
        $refund->resolvedAt = Carbon::now();
        $refund->save();

        return back()->with('success', 'Pengajuan refund telah DITOLAK.');
    }

    public function reviews(Request $request)
    {
        $user = $request->user();
        $reviews = Review::with(['user', 'activity.destination', 'booking'])
            ->orderBy('created_at', 'desc')
            ->get()
            ->map(function ($r) {
                return [
                    'id' => $r->id,
                    'rating' => (int) $r->rating,
                    'comment' => $r->comment,
                    'photos' => $r->photos ?? [],
                    'customerName' => $r->user ? $r->user->name : 'Wisatawan',
                    'customerEmail' => $r->user ? $r->user->email : '-',
                    'activityName' => $r->activity ? $r->activity->name : 'Wahana',
                    'destinationName' => ($r->activity && $r->activity->destination) ? $r->activity->destination->name : '-',
                    'bookingCode' => $r->booking ? $r->booking->code : null,
                    'created_at' => $r->created_at ? Carbon::parse($r->created_at)->setTimezone('Asia/Jakarta')->format('d M Y, H:i') : null,
                ];
            });

        return Inertia::render('admin/reviews', [
            'reviews' => $reviews,
            'stats' => [
                'totalCount' => $reviews->count(),
                'averageRating' => $reviews->count() > 0 ? round($reviews->avg('rating'), 2) : 0,
                'fiveStarCount' => $reviews->where('rating', 5)->count(),
                'lowStarCount' => $reviews->where('rating', '<=', 2)->count(),
            ],
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'role' => $user->role,
                'avatarColor' => $user->avatarColor,
            ],
        ]);
    }

    public function destroyReview($id)
    {
        $review = Review::findOrFail($id);
        $activityId = $review->activityId;
        $review->delete();

        $activity = Activity::find($activityId);
        if ($activity) {
            $count = Review::where('activityId', $activityId)->count();
            $avg = $count > 0 ? round((float) Review::where('activityId', $activityId)->avg('rating'), 1) : 0;
            $activity->reviewCount = $count;
            $activity->rating = $avg;
            $activity->save();
        }

        return back()->with('success', 'Ulasan berhasil dihapus dan rating wahana telah diperbarui.');
    }

    public function settings(Request $request)
    {
        $user = $request->user();
        $path = storage_path('app/platform_settings.json');
        $defaults = [
            'platformCommissionPercent' => 12,
            'bookingAdminFee' => 3000,
            'insuranceFeePerPax' => 5000,
            'weatherCacheMinutes' => 20,
            'supportEmail' => 'support@pantaigo.id',
            'supportPhone' => '0812-3456-7890',
            'maintenanceNotice' => '',
        ];

        $saved = file_exists($path) ? (json_decode(file_get_contents($path), true) ?: []) : [];
        $settings = array_merge($defaults, $saved);

        $midtransService = app(\App\Services\MidtransService::class);

        return Inertia::render('admin/settings', [
            'settings' => $settings,
            'diagnostics' => [
                'midtransConfigured' => $midtransService->isLiveConfigured(),
                'midtransProduction' => $midtransService->isProduction(),
                'phpVersion' => PHP_VERSION,
                'laravelVersion' => app()->version(),
            ],
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'role' => $user->role,
                'avatarColor' => $user->avatarColor,
            ],
        ]);
    }

    public function updateSettings(Request $request)
    {
        $validated = $request->validate([
            'platformCommissionPercent' => 'required|integer|min:1|max:50',
            'bookingAdminFee' => 'required|integer|min:0|max:50000',
            'insuranceFeePerPax' => 'required|integer|min:0|max:50000',
            'weatherCacheMinutes' => 'required|integer|min:5|max:120',
            'supportEmail' => 'required|email|max:255',
            'supportPhone' => 'required|string|max:30',
            'maintenanceNotice' => 'nullable|string|max:500',
        ]);

        $path = storage_path('app/platform_settings.json');
        file_put_contents($path, json_encode($validated, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));

        return back()->with('success', 'Pengaturan platform PantaiGo berhasil disimpan.');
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
