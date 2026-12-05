<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Partner;
use App\Models\Activity;
use App\Models\Booking;
use App\Models\Schedule;
use App\Models\Ticket;
use App\Models\Payment;
use App\Models\Withdrawal;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Carbon\Carbon;

class PartnerController extends Controller
{
    private function resolvePartner($user)
    {
        $partner = Partner::where('id', $user->id)
                ->orWhere('email', $user->email)
                ->first();

        if (!$partner && $user->role === 'PARTNER') {
            $partner = Partner::create([
                'slug' => \Illuminate\Support\Str::slug($user->name) . '-' . substr(str_replace('-', '', $user->id), 0, 6),
                'name' => $user->name . ' Watersport',
                'ownerName' => $user->name,
                'email' => $user->email,
                'phone' => '081234567890',
                'location' => 'Bali, Indonesia',
                'description' => 'Operator wisata bahari dan aktivitas watersport resmi PantaiGo.',
                'status' => 'VERIFIED',
                'rating' => 5.0,
                'logoColor' => '#FF8A3D',
            ]);
        }

        return $partner;
    }

    public function index(Request $request)
    {
        $user = $request->user();
        $partner = $this->resolvePartner($user);

        if (!$partner) {
            return Inertia::render('partner/page', [
                'partner' => null,
                'stats' => [
                    'todayBookings' => 0,
                    'todayRevenue' => 0,
                    'activeSlots' => 0,
                    'rating' => 0,
                    'totalBookings' => 0,
                ],
                'bookings' => [],
                'user' => [
                    'id' => $user->id,
                    'name' => $user->name,
                    'email' => $user->email,
                    'role' => $user->role,
                    'avatarColor' => $user->avatarColor ?? '#FF8A3D'
                ]
            ]);
        }

        $today = Carbon::today('Asia/Jakarta')->toDateString(); // Y-m-d

        // Get activity IDs for this partner
        $partnerActivities = Activity::where('partnerId', $partner->id)->pluck('id');

        // Bookings
        $baseBookings = Booking::with(['activity', 'ticket', 'user'])
            ->whereIn('activityId', $partnerActivities);

        $recentBookings = (clone $baseBookings)
            ->orderBy('created_at', 'desc')
            ->take(20)
            ->get();

        $allBookings = (clone $baseBookings)->get();

        $paidOrCompleted = $allBookings->whereIn('status', ['PAID', 'COMPLETED']);

        // Today's bookings: scheduled for today OR created today (Asia/Jakarta)
        $todayBookings = $allBookings->filter(function ($b) use ($today) {
            $createdDate = Carbon::parse($b->created_at)->setTimezone('Asia/Jakarta')->toDateString();
            return $b->date === $today || $createdDate === $today;
        });

        $todayPaidOrCompleted = $paidOrCompleted->filter(function ($b) use ($today) {
            $createdDate = Carbon::parse($b->created_at)->setTimezone('Asia/Jakarta')->toDateString();
            return $b->date === $today || $createdDate === $today;
        });

        $todayRevenue = $todayPaidOrCompleted->sum(function ($b) {
            return round($b->amount * 0.88);
        });

        $totalRevenue = $paidOrCompleted->sum(function ($b) {
            return round($b->amount * 0.88);
        });

        // Hitung total dana yang sudah ditarik dan saldo siap tarik
        $totalWithdrawn = (int) Withdrawal::where('partnerId', $partner->id)
            ->where('status', 'SUCCESS')
            ->sum('amount');

        $availableBalance = max(0, $totalRevenue - $totalWithdrawn);

        $recentWithdrawals = Withdrawal::where('partnerId', $partner->id)
            ->orderBy('created_at', 'desc')
            ->take(15)
            ->get()
            ->map(function ($w) {
                return [
                    'id' => $w->id,
                    'referenceCode' => $w->referenceCode,
                    'amount' => $w->amount,
                    'netAmount' => $w->netAmount,
                    'bankName' => $w->bankName,
                    'bankAccountNumber' => $w->bankAccountNumber,
                    'bankAccountName' => $w->bankAccountName,
                    'status' => $w->status,
                    'notes' => $w->notes,
                    'disbursedAt' => $w->disbursedAt ? Carbon::parse($w->disbursedAt)->setTimezone('Asia/Jakarta')->format('d M Y, H:i') : null,
                    'created_at' => $w->created_at ? Carbon::parse($w->created_at)->setTimezone('Asia/Jakarta')->format('d M Y, H:i') : null,
                ];
            });

        $pendingCount = $allBookings->where('status', 'PENDING_PAYMENT')->count();
        $completedCount = $allBookings->where('status', 'COMPLETED')->count();
        $paidCount = $allBookings->where('status', 'PAID')->count();

        $activeSlotsCount = Schedule::whereIn('activityId', $partnerActivities)
            ->where('date', '>=', $today)
            ->where('status', '!=', 'FULL')
            ->count();

        // Rating
        $rating = Activity::where('partnerId', $partner->id)->avg('rating') ?? 4.9;

        $stats = [
            'todayBookings' => $todayBookings->count(),
            'totalBookings' => $allBookings->count(),
            'pendingBookings' => $pendingCount,
            'completedBookings' => $completedCount,
            'paidBookings' => $paidCount,
            'todayRevenue' => $todayRevenue,
            'totalRevenue' => $totalRevenue,
            'totalWithdrawn' => $totalWithdrawn,
            'availableBalance' => $availableBalance,
            'activeSlots' => $activeSlotsCount,
            'rating' => round($rating, 1),
        ];

        return Inertia::render('partner/page', [
            'partner' => $partner,
            'stats' => $stats,
            'bookings' => $recentBookings,
            'withdrawals' => $recentWithdrawals,
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'role' => $user->role,
                'avatarColor' => $user->avatarColor
            ]
        ]);
    }

    public function scanner(Request $request)
    {
        $user = $request->user();
        $partner = $this->resolvePartner($user);

        return Inertia::render('partner/scanner', [
            'partner' => $partner,
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'role' => $user->role,
                'avatarColor' => $user->avatarColor ?? '#FF8A3D'
            ]
        ]);
    }

    public function activities(Request $request)
    {
        $user = $request->user();
        $partner = $this->resolvePartner($user);

        if (!$partner) {
            return back()->withErrors(['message' => 'Partner tidak ditemukan.']);
        }

        $today = date('Y-m-d');
        $activities = Activity::where('partnerId', $partner->id)->get();

        // Ensure default schedules exist in DB for today and upcoming 3 days
        foreach ($activities as $act) {
            $actTimes = Schedule::where('activityId', $act->id)->distinct()->pluck('time')->toArray();
            $timesToUse = !empty($actTimes) ? $actTimes : ['09:00', '11:00', '14:00', '16:00'];
            for ($i = 0; $i < 3; $i++) {
                $d = date('Y-m-d', strtotime("+$i days"));
                foreach ($timesToUse as $t) {
                    Schedule::firstOrCreate(
                        ['activityId' => $act->id, 'date' => $d, 'time' => $t],
                        ['capacity' => $act->capacityPerSlot ?? 10, 'booked' => 0, 'status' => 'AVAILABLE']
                    );
                }
            }
        }

        // Load today's schedules with activities
        $activities = Activity::with(['schedules' => function ($q) use ($today) {
            $q->where('date', $today)->orderBy('time');
        }])->where('partnerId', $partner->id)->orderBy('created_at', 'desc')->get();

        return Inertia::render('partner/activities', [
            'activities' => $activities,
            'today' => $today,
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'role' => $user->role,
                'avatarColor' => $user->avatarColor
            ]
        ]);
    }

    public function resetPassengers(Request $request, $id)
    {
        $user = $request->user();
        $partner = $this->resolvePartner($user);

        if (!$partner) {
            return response()->json(['error' => 'Partner tidak ditemukan.'], 403);
        }

        $activity = Activity::where('id', $id)->where('partnerId', $partner->id)->firstOrFail();

        $date = $request->input('date', date('Y-m-d'));
        $time = $request->input('time'); // Optional specific time

        $query = Schedule::where('activityId', $activity->id)->where('date', $date);
        if ($time) {
            $query->where('time', $time);
        }

        $schedules = $query->get();

        if ($schedules->isEmpty()) {
            $defaultTimes = $time ? [$time] : ['09:00', '11:00', '14:00', '16:00'];
            foreach ($defaultTimes as $t) {
                Schedule::updateOrCreate(
                    ['activityId' => $activity->id, 'date' => $date, 'time' => $t],
                    ['capacity' => $activity->capacityPerSlot ?? 10, 'booked' => 0, 'status' => 'AVAILABLE']
                );
            }
        } else {
            foreach ($schedules as $s) {
                $s->booked = 0;
                $s->status = 'AVAILABLE';
                $s->save();
            }
        }

        return response()->json([
            'success' => true,
            'message' => 'Kuota penumpang berhasil direset! Slot kembali kosong dan dapat dipesan oleh wisatawan.'
        ]);
    }

    public function createActivity(Request $request)
    {
        $user = $request->user();
        $partner = $this->resolvePartner($user);

        if (!$partner) {
            return back()->withErrors(['message' => 'Partner tidak ditemukan.']);
        }

        $destinations = \App\Models\Destination::all();

        return Inertia::render('partner/create-activity', [
            'destinations' => $destinations,
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'role' => $user->role,
                'avatarColor' => $user->avatarColor
            ]
        ]);
    }

    public function storeActivity(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'category' => 'required|string|in:BOAT,WATER_SPORT,TOUR',
            'description' => 'required|string',
            'price' => 'required|numeric|min:0',
            'durationMin' => 'required|integer|min:1',
            'capacityPerSlot' => 'required|integer|min:1',
            'minParticipants' => 'required|integer|min:1',
            'includes' => 'nullable|array',
            'safety' => 'nullable|array',
            'destinationId' => 'required|string|exists:destinations,id',
            'slots' => 'nullable|array|min:1',
            'slots.*' => 'string',
            'images' => 'required|array|min:3|max:6',
            'images.*' => 'image|mimes:jpeg,png,jpg,webp|max:5120',
        ], [
            'slots.min' => 'Wajib memilih minimal 1 slot waktu operasional.',
            'images.required' => 'Wajib memilih minimal 3 foto wahana.',
            'images.min' => 'Unggah minimal 3 foto wahana agar calon wisatawan dapat melihat detail dengan jelas.',
            'images.max' => 'Maksimal 6 foto wahana yang dapat diunggah.',
            'images.*.image' => 'File harus berupa gambar (JPG, PNG, WEBP).',
            'images.*.max' => 'Ukuran masing-masing foto maksimal 5MB.',
        ]);

        $user = $request->user();
        $partner = $this->resolvePartner($user);

        if (!$partner) {
            return back()->withErrors(['message' => 'Partner tidak ditemukan.']);
        }

        $imageUrls = [];
        if ($request->hasFile('images')) {
            foreach ($request->file('images') as $file) {
                $imagePath = $file->store('activities', 'public');
                $imageUrls[] = '/storage/' . $imagePath;
            }
        } elseif ($request->hasFile('image')) {
            $imagePath = $request->file('image')->store('activities', 'public');
            $imageUrls[] = '/storage/' . $imagePath;
        }

        if (empty($imageUrls)) {
            $imageUrls = ['/images/boat-default.jpg'];
        }

        $activity = Activity::create([
            'slug' => \Illuminate\Support\Str::slug($request->name) . '-' . rand(1000, 9999),
            'name' => $request->name,
            'category' => $request->category,
            'description' => $request->description,
            'price' => $request->price,
            'durationMin' => $request->durationMin,
            'capacityPerSlot' => $request->capacityPerSlot,
            'minParticipants' => $request->minParticipants,
            'rating' => 0.0,
            'reviewCount' => 0,
            'images' => $imageUrls,
            'includes' => $request->includes ?? ['Life vest / Alat keselamatan', 'Pemandu / Instruktur'],
            'safety' => $request->safety ?? ['Wajib menggunakan life vest', 'Mengikuti arahan instruktur'],
            'partnerId' => $partner->id,
            'destinationId' => $request->destinationId,
        ]);

        // Generate initial schedule slots based on partner's chosen time slots
        $rawSlots = $request->slots ?? ['09:00', '11:00', '14:00', '16:00'];
        $cleanSlots = [];
        foreach ($rawSlots as $slot) {
            $slot = trim($slot);
            if (preg_match('/^[0-2]?[0-9]:[0-5][0-9]$/', $slot)) {
                if (strlen($slot) === 4) {
                    $slot = '0' . $slot;
                }
                $cleanSlots[] = $slot;
            }
        }
        $cleanSlots = array_values(array_unique($cleanSlots));
        sort($cleanSlots);
        if (empty($cleanSlots)) {
            $cleanSlots = ['09:00', '11:00', '14:00', '16:00'];
        }

        // Generate schedules for 7 days ahead so customers can immediately book
        for ($i = 0; $i < 7; $i++) {
            $d = date('Y-m-d', strtotime("+$i days"));
            foreach ($cleanSlots as $t) {
                Schedule::firstOrCreate(
                    ['activityId' => $activity->id, 'date' => $d, 'time' => $t],
                    ['capacity' => $activity->capacityPerSlot, 'booked' => 0, 'status' => 'AVAILABLE']
                );
            }
        }

        return redirect()->route('partner.activities')->with('success', 'Wahana dan slot jadwal berhasil ditambahkan!');
    }

    public function editActivity(Request $request, $id)
    {
        $user = $request->user();
        $partner = $this->resolvePartner($user);

        if (!$partner) {
            return back()->withErrors(['message' => 'Partner tidak ditemukan.']);
        }

        $activity = Activity::with('destination')->where('id', $id)->where('partnerId', $partner->id)->firstOrFail();

        // Get existing time slots for this activity
        $slots = Schedule::where('activityId', $activity->id)
            ->distinct()
            ->orderBy('time')
            ->pluck('time')
            ->toArray();

        if (empty($slots)) {
            $slots = ['09:00', '11:00', '14:00', '16:00'];
        }

        $destinations = \App\Models\Destination::all();
        $images = is_string($activity->images) ? json_decode($activity->images, true) : $activity->images;

        return Inertia::render('partner/edit-activity', [
            'activity' => [
                'id' => $activity->id,
                'name' => $activity->name,
                'category' => $activity->category,
                'description' => $activity->description,
                'price' => $activity->price,
                'durationMin' => $activity->durationMin,
                'capacityPerSlot' => $activity->capacityPerSlot,
                'minParticipants' => $activity->minParticipants,
                'destinationId' => $activity->destinationId,
                'images' => $images ?? [],
                'includes' => is_string($activity->includes) ? json_decode($activity->includes, true) : ($activity->includes ?? []),
                'safety' => is_string($activity->safety) ? json_decode($activity->safety, true) : ($activity->safety ?? []),
                'slots' => $slots,
            ],
            'destinations' => $destinations,
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'role' => $user->role,
                'avatarColor' => $user->avatarColor
            ]
        ]);
    }

    public function updateActivity(Request $request, $id)
    {
        $user = $request->user();
        $partner = $this->resolvePartner($user);

        if (!$partner) {
            return back()->withErrors(['message' => 'Partner tidak ditemukan.']);
        }

        $activity = Activity::where('id', $id)->where('partnerId', $partner->id)->firstOrFail();

        $request->validate([
            'name' => 'required|string|max:255',
            'category' => 'required|string|in:BOAT,WATER_SPORT,TOUR',
            'description' => 'required|string',
            'price' => 'required|numeric|min:0',
            'durationMin' => 'required|integer|min:1',
            'capacityPerSlot' => 'required|integer|min:1',
            'minParticipants' => 'required|integer|min:1',
            'destinationId' => 'required|string|exists:destinations,id',
            'slots' => 'required|array|min:1',
            'slots.*' => 'string',
            'includes' => 'nullable|array',
            'safety' => 'nullable|array',
            'existingImages' => 'nullable|array',
            'newImages' => 'nullable|array|max:6',
            'newImages.*' => 'image|mimes:jpeg,png,jpg,webp|max:5120',
        ], [
            'slots.min' => 'Wajib memilih minimal 1 slot waktu operasional.',
            'newImages.*.image' => 'File harus berupa gambar (JPG, PNG, WEBP).',
            'newImages.*.max' => 'Ukuran masing-masing foto baru maksimal 5MB.',
        ]);

        $finalImages = $request->input('existingImages', []);
        if (!is_array($finalImages)) {
            $finalImages = [];
        }

        // Upload new images if any
        if ($request->hasFile('newImages')) {
            foreach ($request->file('newImages') as $file) {
                $imagePath = $file->store('activities', 'public');
                $finalImages[] = '/storage/' . $imagePath;
            }
        }

        // Ensure at least 1 image exists
        if (empty($finalImages)) {
            $oldImages = is_string($activity->images) ? json_decode($activity->images, true) : $activity->images;
            $finalImages = !empty($oldImages) ? $oldImages : ['/images/boat-default.jpg'];
        }

        $activity->name = $request->name;
        $activity->category = $request->category;
        $activity->description = $request->description;
        $activity->price = $request->price;
        $activity->durationMin = $request->durationMin;
        $activity->capacityPerSlot = $request->capacityPerSlot;
        $activity->minParticipants = $request->minParticipants;
        $activity->destinationId = $request->destinationId;
        $activity->images = array_values($finalImages);
        if ($request->has('includes')) {
            $activity->includes = $request->includes;
        }
        if ($request->has('safety')) {
            $activity->safety = $request->safety;
        }
        $activity->save();

        // Process slots
        $rawSlots = $request->slots ?? ['09:00', '11:00', '14:00', '16:00'];
        $cleanSlots = [];
        foreach ($rawSlots as $slot) {
            $slot = trim($slot);
            if (preg_match('/^[0-2]?[0-9]:[0-5][0-9]$/', $slot)) {
                if (strlen($slot) === 4) {
                    $slot = '0' . $slot;
                }
                $cleanSlots[] = $slot;
            }
        }
        $cleanSlots = array_values(array_unique($cleanSlots));
        sort($cleanSlots);

        // Update existing schedules capacity for today and future days
        Schedule::where('activityId', $activity->id)
            ->where('date', '>=', date('Y-m-d'))
            ->update(['capacity' => $activity->capacityPerSlot]);

        // Safely remove slots that have 0 bookings and are no longer in cleanSlots
        Schedule::where('activityId', $activity->id)
            ->where('date', '>=', date('Y-m-d'))
            ->whereNotIn('time', $cleanSlots)
            ->where('booked', 0)
            ->delete();

        // Ensure newly added slots exist for upcoming 7 days
        for ($i = 0; $i < 7; $i++) {
            $d = date('Y-m-d', strtotime("+$i days"));
            foreach ($cleanSlots as $t) {
                Schedule::firstOrCreate(
                    ['activityId' => $activity->id, 'date' => $d, 'time' => $t],
                    ['capacity' => $activity->capacityPerSlot, 'booked' => 0, 'status' => 'AVAILABLE']
                );
            }
        }

        return redirect()->route('partner.activities')->with('success', "Wahana \"{$activity->name}\" berhasil diperbarui! ✓");
    }

    public function destroyActivity(Request $request, $id)
    {
        $user = $request->user();
        $partner = $this->resolvePartner($user);

        if (!$partner) {
            return response()->json(['error' => 'Partner tidak ditemukan.'], 403);
        }

        $activity = Activity::where('id', $id)->where('partnerId', $partner->id)->first();

        if (!$activity) {
            return response()->json(['error' => 'Wahana tidak ditemukan.'], 404);
        }

        DB::beginTransaction();
        try {
            // Delete associated bookings and related records (tickets, payments, participants)
            $bookingIds = Booking::where('activityId', $activity->id)->pluck('id');
            if ($bookingIds->isNotEmpty()) {
                \App\Models\Ticket::whereIn('bookingId', $bookingIds)->delete();
                \App\Models\Payment::whereIn('bookingId', $bookingIds)->delete();
                \App\Models\BookingParticipant::whereIn('bookingId', $bookingIds)->delete();
                Booking::whereIn('id', $bookingIds)->delete();
            }

            // Delete associated reviews, favorites, and schedules
            Review::where('activityId', $activity->id)->delete();
            DB::table('favorites')->where('activityId', $activity->id)->delete();
            Schedule::where('activityId', $activity->id)->delete();

            // Delete the activity itself
            $activity->delete();
            DB::commit();

            return response()->json([
                'success' => true,
                'message' => "Wahana \"{$activity->name}\" berhasil dihapus sepenuhnya."
            ]);
        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json(['error' => 'Gagal menghapus wahana: ' . $e->getMessage()], 500);
        }
    }

    public function processScan(Request $request)
    {
        $request->validate(['code' => 'required|string']);
        $rawCode = trim($request->code);

        // 1. Parse code if it's JSON or formatted string
        $cleanCode = $rawCode;
        if (str_starts_with($rawCode, '{') && str_ends_with($rawCode, '}')) {
            $parsed = json_decode($rawCode, true);
            if (isset($parsed['booking'])) {
                $cleanCode = trim($parsed['booking']);
            } elseif (isset($parsed['code'])) {
                $cleanCode = trim($parsed['code']);
            } elseif (isset($parsed['ticketCode'])) {
                $cleanCode = trim($parsed['ticketCode']);
            }
        } elseif (str_starts_with(strtoupper($rawCode), 'PANTAIGO:')) {
            $cleanCode = trim(substr($rawCode, 9));
        }

        // Ekstraksi jika hasil parse berupa URL /ticket/{code}
        if (str_contains($cleanCode, '/ticket/')) {
            $parts = explode('/ticket/', $cleanCode);
            $cleanCode = trim(end($parts));
        }

        // 2. Search by Ticket code or QR payload
        $ticket = Ticket::where('ticketCode', $cleanCode)
            ->orWhere('ticketCode', $rawCode)
            ->orWhere('qrPayload', $rawCode)
            ->orWhere('ticketCode', 'like', '%' . $cleanCode . '%')
            ->first();

        $booking = null;
        if ($ticket) {
            $booking = Booking::with('activity', 'user')->where('id', $ticket->bookingId)->first();
        }

        // 3. If ticket not found, search by Booking code
        if (!$booking) {
            $booking = Booking::with('activity', 'user')
                ->where('code', $cleanCode)
                ->orWhere('code', $rawCode)
                ->first();

            if ($booking) {
                $ticket = Ticket::where('bookingId', $booking->id)->first();
            }
        }

        if (!$booking) {
            return back()->withErrors(['message' => 'Tiket / Booking dengan kode "' . $cleanCode . '" tidak ditemukan di sistem.']);
        }

        $user = $request->user();
        $partner = $this->resolvePartner($user);

        // Hanya validasi pemilik wahana jika yang scan adalah akun PARTNER (Admin dibebaskan)
        if ($user->role === 'PARTNER') {
            if (!$partner || ($booking->activity && $booking->activity->partnerId !== $partner->id)) {
                return back()->withErrors(['message' => 'GAGAL: Tiket ini BUKAN untuk wahana/kapal milik Anda. Akses ditolak.']);
            }
        }

        // Check if booking was cancelled or refunded
        if ($booking->status === 'CANCELLED' || $booking->status === 'REFUNDED') {
            return back()->withErrors(['message' => 'Booking ' . $booking->code . ' telah dibatalkan atau di-refund.']);
        }

        // Check if already checked-in / used
        if (($ticket && in_array($ticket->status, ['CHECKED_IN', 'USED'])) || $booking->status === 'COMPLETED') {
            $waktu = $booking->checkedInAt ? Carbon::parse($booking->checkedInAt)->setTimezone('Asia/Jakarta')->translatedFormat('d M Y, H:i') . ' WIB' : 'sebelumnya';
            return back()->withErrors(['message' => 'Tiket ' . $booking->code . ' SUDAH PERNAH DIGUNAKAN (CHECKED IN) pada ' . $waktu . '.']);
        }

        if ($ticket && $ticket->status === 'EXPIRED') {
            return back()->withErrors(['message' => 'Tiket ' . $booking->code . ' sudah EXPIRED (Kedaluwarsa).']);
        }

        $isPayOnSite = ($booking->status === 'PENDING_PAYMENT');
        $formattedTotal = 'Rp ' . number_format($booking->total, 0, ',', '.');

        // Check-in & Payment transaction: Status LANGSUNG SELESAI (COMPLETED)
        DB::transaction(function () use (&$ticket, $booking, $isPayOnSite) {
            if (!$ticket) {
                $ticket = Ticket::create([
                    'id' => (string) \Illuminate\Support\Str::uuid(),
                    'bookingId' => $booking->id,
                    'ticketCode' => 'TCK-' . strtoupper(\Illuminate\Support\Str::random(8)),
                    'qrPayload' => json_encode(['booking' => $booking->code]),
                    'status' => 'USED',
                    'issuedAt' => Carbon::now(),
                ]);
            } else {
                $ticket->status = 'USED';
                $ticket->save();
            }

            // Update payment record if exists
            $payment = Payment::where('bookingId', $booking->id)->first();
            if ($payment && $payment->status !== 'PAID') {
                $payment->status = 'PAID';
                $payment->paidAt = Carbon::now();
                $payment->save();
            }

            // Status booking langsung menjadi SELESAI (COMPLETED)
            $booking->status = 'COMPLETED';
            $booking->checkedInAt = Carbon::now();
            $booking->save();
        });

        $customerName = $booking->contactName ?: ($booking->user ? $booking->user->name : 'Wisatawan');
        $activityName = $booking->activity ? $booking->activity->name : 'Wahana Wisata';

        if ($isPayOnSite) {
            return back()->with('success', '💵 Pembayaran ' . $formattedTotal . ' DITERIMA & Tiket BERHASIL DIGUNAKAN! Status pesanan kini SELESAI untuk ' . $booking->participants . ' orang (' . $customerName . ') pada ' . $activityName . '. Selamat menikmati wahana! 🚢');
        } else {
            return back()->with('success', '✅ Check-in BERHASIL! Status pesanan kini SELESAI untuk ' . $booking->participants . ' orang (' . $customerName . ') pada ' . $activityName . '. Selamat menikmati wahana! 🚢');
        }
    }

    public function apiBookings(Request $request)
    {
        $user = $request->user();
        $partner = $this->resolvePartner($user);

        if (!$partner) {
            return response()->json(['bookings' => []]);
        }

        $partnerActivities = Activity::where('partnerId', $partner->id)->pluck('id');
        $bookings = Booking::with(['activity', 'ticket'])
            ->whereIn('activityId', $partnerActivities)
            ->get();

        return response()->json(['bookings' => $bookings]);
    }

    public function bookings(Request $request)
    {
        $user = $request->user();
        $partner = $this->resolvePartner($user);

        $partnerActivities = Activity::where('partnerId', $partner->id)->pluck('id');

        $status = $request->query('status');
        $query = Booking::with(['activity', 'ticket', 'user'])
            ->whereIn('activityId', $partnerActivities)
            ->orderBy('created_at', 'desc');

        if ($status && $status !== 'ALL') {
            $query->where('status', $status);
        }

        $bookings = $query->get();

        $allQuery = Booking::with(['activity', 'ticket', 'user'])->whereIn('activityId', $partnerActivities);

        $counts = [
            'ALL' => (clone $allQuery)->count(),
            'PENDING_PAYMENT' => (clone $allQuery)->where('status', 'PENDING_PAYMENT')->count(),
            'PAID' => (clone $allQuery)->where('status', 'PAID')->count(),
            'COMPLETED' => (clone $allQuery)->where('status', 'COMPLETED')->count(),
            'CANCELLED' => (clone $allQuery)->whereIn('status', ['CANCELLED', 'REFUNDED'])->count(),
        ];

        return Inertia::render('partner/bookings', [
            'partner' => $partner,
            'bookings' => $bookings,
            'counts' => $counts,
            'currentStatus' => $status ?? 'ALL',
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'role' => $user->role,
                'avatarColor' => $user->avatarColor ?? '#FF8A3D'
            ]
        ]);
    }

    public function profile(Request $request)
    {
        $user = $request->user();
        $partner = $this->resolvePartner($user);

        return Inertia::render('partner/profile', [
            'partner' => $partner,
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'role' => $user->role,
                'avatar' => $partner ? ($partner->avatarUrl ?? $user->avatar) : $user->avatar,
                'avatarColor' => $user->avatarColor ?? '#FF8A3D'
            ]
        ]);
    }

    public function updateProfile(Request $request)
    {
        $user = $request->user();
        $partner = $this->resolvePartner($user);

        if (!$partner) {
            return back()->withErrors(['message' => 'Profil partner tidak ditemukan.']);
        }

        $request->validate([
            'name' => 'required|string|max:255',
            'ownerName' => 'required|string|max:255',
            'phone' => 'nullable|string|max:30',
            'location' => 'nullable|string|max:255',
            'description' => 'nullable|string',
            'bankName' => 'nullable|string|max:100',
            'bankAccountNumber' => 'nullable|string|max:100',
            'bankAccountName' => 'nullable|string|max:255',
        ]);

        $partner->name = $request->name;
        $partner->ownerName = $request->ownerName;
        $partner->phone = $request->phone;
        $partner->location = $request->location;
        $partner->description = $request->description;
        $partner->bankName = $request->bankName;
        $partner->bankAccountNumber = $request->bankAccountNumber;
        $partner->bankAccountName = $request->bankAccountName;
        $partner->save();

        $user->name = $request->ownerName;
        $user->phone = $request->phone;
        $user->save();

        return back()->with('success', 'Profil usaha partner berhasil disimpan! ✓');
    }

    public function uploadAvatar(Request $request)
    {
        $user = $request->user();
        $partner = $this->resolvePartner($user);

        if (!$partner) {
            return back()->withErrors(['message' => 'Profil partner tidak ditemukan.']);
        }

        $request->validate([
            'avatar' => 'required|image|mimes:jpeg,png,jpg,webp,svg|max:5120',
        ]);

        if ($request->hasFile('avatar')) {
            $path = $request->file('avatar')->store('avatars', 'public');
            $url = '/storage/' . $path;

            $partner->avatarUrl = $url;
            $partner->save();

            $user->avatar = $url;
            $user->save();
        }

        return back()->with('success', 'Foto profil partner berhasil diperbarui!');
    }

    public function uploadDocument(Request $request)
    {
        $user = $request->user();
        $partner = $this->resolvePartner($user);

        if (!$partner) {
            return back()->withErrors(['message' => 'Profil partner belum dibuat.']);
        }

        $request->validate([
            'document' => 'required|file|mimes:pdf,jpg,jpeg,png|max:5120', // 5MB max
        ]);

        if ($request->hasFile('document')) {
            $path = $request->file('document')->store('documents', 'public');
            $url = '/storage/' . $path;
            $partner->documentUrl = $url;

            // If the document is an image and partner has no avatar yet, also use it as avatar
            $ext = strtolower($request->file('document')->getClientOriginalExtension());
            if (in_array($ext, ['jpg', 'jpeg', 'png', 'webp']) && empty($partner->avatarUrl)) {
                $partner->avatarUrl = $url;
                $user->avatar = $url;
                $user->save();
            }

            $partner->save();
        }

        return back()->with('success', 'Dokumen legalitas berhasil diunggah!');
    }

    /**
     * Otomatis memproses penarikan saldo mitra (Realtime Auto-Disbursement / Payout)
     */
    public function withdraw(Request $request)
    {
        $user = $request->user();
        $partner = $this->resolvePartner($user);

        if (!$partner) {
            return back()->withErrors(['message' => 'Profil partner tidak ditemukan.']);
        }

        // 1. Cek kelengkapan data rekening
        if (empty($partner->bankAccountNumber) || empty($partner->bankName)) {
            return back()->withErrors([
                'message' => 'Rekening bank belum diatur. Silakan lengkapi nomor rekening bank Anda terlebih dahulu di menu Profil sebelum melakukan penarikan.'
            ]);
        }

        // 2. Hitung saldo tersedia (Bagi hasil 88% tiket paid/completed - total yang sudah ditarik)
        $partnerActivities = Activity::where('partnerId', $partner->id)->pluck('id');
        $paidOrCompletedBookings = Booking::whereIn('activityId', $partnerActivities)
            ->whereIn('status', ['PAID', 'COMPLETED'])
            ->get();

        $totalRevenue = $paidOrCompletedBookings->sum(function ($b) {
            return round($b->amount * 0.88);
        });

        $totalWithdrawn = (int) Withdrawal::where('partnerId', $partner->id)
            ->where('status', 'SUCCESS')
            ->sum('amount');

        $availableBalance = max(0, $totalRevenue - $totalWithdrawn);

        $request->validate([
            'amount' => 'required|integer|min:10000',
        ], [
            'amount.min' => 'Batas minimum penarikan dana adalah Rp 10.000.',
            'amount.required' => 'Masukkan nominal dana yang ingin dicairkan.',
        ]);

        $requestedAmount = (int) $request->amount;

        if ($requestedAmount > $availableBalance) {
            $formattedAvailable = 'Rp ' . number_format($availableBalance, 0, ',', '.');
            return back()->withErrors([
                'message' => "Saldo tidak mencukupi. Saldo dompet yang siap ditarik saat ini sebesar {$formattedAvailable}."
            ]);
        }

        // 3. Eksekusi Pencairan Otomatis (Auto-Disbursement Realtime Simulation)
        $refCode = 'WD-' . date('Ymd') . '-' . strtoupper(Str::random(6));
        $adminFee = 0; // Bebas biaya admin bagi mitra PantaiGo
        $netAmount = $requestedAmount - $adminFee;

        DB::beginTransaction();
        try {
            $withdrawal = Withdrawal::create([
                'partnerId' => $partner->id,
                'referenceCode' => $refCode,
                'amount' => $requestedAmount,
                'adminFee' => $adminFee,
                'netAmount' => $netAmount,
                'bankName' => $partner->bankName,
                'bankAccountNumber' => $partner->bankAccountNumber,
                'bankAccountName' => $partner->bankAccountName ?: ($partner->ownerName ?: $partner->name),
                'status' => 'SUCCESS',
                'notes' => 'Transfer otomatis real-time ke rekening ' . $partner->bankName . ' (' . $partner->bankAccountNumber . ')',
                'disbursedAt' => Carbon::now(),
            ]);

            DB::commit();

            $formattedNet = 'Rp ' . number_format($netAmount, 0, ',', '.');
            return back()->with(
                'success',
                "⚡ PENARIKAN BERHASIL (TRANSFER OTOMATIS)! Uang sebesar {$formattedNet} telah dikirim ke rekening {$partner->bankName} {$partner->bankAccountNumber} a.n {$withdrawal->bankAccountName}. No. Referensi: {$refCode}."
            );
        } catch (\Exception $e) {
            DB::rollBack();
            return back()->withErrors([
                'message' => 'Gagal memproses penarikan otomatis: ' . $e->getMessage()
            ]);
        }
    }
}

