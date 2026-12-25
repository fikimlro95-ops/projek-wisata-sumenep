<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Activity;
use Illuminate\Support\Facades\DB;

class DashboardController extends Controller
{
    public function index(Request $request)
    {
        /** @var \App\Models\User $user */
        $user = $request->user();
        $bookings = \App\Models\Booking::with(['activity.destination', 'ticket', 'review'])
                        ->where('userId', $user->id)
                        ->orderBy('date', 'desc')
                        ->get();
        
        $favCount = DB::table('favorites')->where('userId', $user->id)->count();
        $recommendations = Activity::orderBy('rating', 'desc')->take(3)->get();
        $notifications = \App\Models\Notification::where('userId', $user->id)->orderBy('created_at', 'desc')->get();

        return Inertia::render('Dashboard', [
            'bookings' => $bookings,
            'favCount' => $favCount,
            'recommendations' => $recommendations,
            'notifications' => $notifications,
        ]);
    }

    public function bookings(Request $request) 
    {
        /** @var \App\Models\User $user */
        $user = $request->user();
        $bookings = \App\Models\Booking::with(['activity.destination', 'ticket', 'review'])
                        ->where('userId', $user->id)
                        ->orderBy('date', 'desc')
                        ->get();

        return Inertia::render('dashboard/bookings', [
            'bookings' => $bookings
        ]);
    }

    public function history(Request $request) 
    {
        /** @var \App\Models\User $user */
        $user = $request->user();
        $bookings = \App\Models\Booking::with(['activity.destination', 'ticket', 'review'])
                        ->where('userId', $user->id)
                        ->orderBy('date', 'desc')
                        ->get();

        return Inertia::render('dashboard/history', [
            'bookings' => $bookings
        ]);
    }

    public function reviews(Request $request)
    {
        /** @var \App\Models\User $user */
        $user = $request->user();
        $completedBookings = \App\Models\Booking::with(['activity.destination', 'review'])
                        ->where('userId', $user->id)
                        ->where('status', 'COMPLETED')
                        ->orderBy('date', 'desc')
                        ->get();

        $myReviews = \App\Models\Review::with(['activity.destination', 'booking'])
                        ->where('userId', $user->id)
                        ->orderBy('created_at', 'desc')
                        ->get();

        return Inertia::render('dashboard/reviews', [
            'completedBookings' => $completedBookings,
            'myReviews' => $myReviews,
            'selectedBookingCode' => $request->query('booking')
        ]);
    }

    public function refunds(Request $request)
    {
        /** @var \App\Models\User $user */
        $user = $request->user();

        $myRefunds = \App\Models\Refund::with(['booking.activity.destination'])
            ->where('userId', $user->id)
            ->orderBy('created_at', 'desc')
            ->get();

        $refundedBookingIds = $myRefunds
            ->whereIn('status', ['PENDING', 'APPROVED'])
            ->pluck('bookingId')
            ->toArray();

        $eligibleBookings = \App\Models\Booking::with(['activity.destination'])
            ->where('userId', $user->id)
            ->where('status', 'PAID')
            ->whereNotIn('id', $refundedBookingIds)
            ->orderBy('date', 'desc')
            ->get();

        return Inertia::render('dashboard/refunds', [
            'eligibleBookings' => $eligibleBookings,
            'myRefunds' => $myRefunds,
            'selectedBookingCode' => $request->query('booking'),
        ]);
    }

    public function storeRefund(Request $request)
    {
        $validated = $request->validate([
            'bookingCode' => 'required|string',
            'reason' => 'required|string|max:255',
            'detail' => 'required|string|min:10|max:2000',
        ]);

        /** @var \App\Models\User $user */
        $user = $request->user();

        $booking = \App\Models\Booking::where('code', $validated['bookingCode'])
            ->where('userId', $user->id)
            ->firstOrFail();

        if ($booking->status !== 'PAID') {
            return back()->withErrors(['message' => 'Hanya booking berstatus PAID (Lunas) yang dapat diajukan refund.']);
        }

        $exists = \App\Models\Refund::where('bookingId', $booking->id)
            ->whereIn('status', ['PENDING', 'APPROVED'])
            ->exists();

        if ($exists) {
            return back()->withErrors(['message' => 'Pengajuan refund untuk booking ini sudah pernah dibuat.']);
        }

        \App\Models\Refund::create([
            'id' => (string) \Illuminate\Support\Str::uuid(),
            'bookingId' => $booking->id,
            'userId' => $user->id,
            'reason' => $validated['reason'],
            'detail' => $validated['detail'],
            'amount' => $booking->total,
            'status' => 'PENDING',
        ]);

        return back()->with('success', "Pengajuan refund untuk booking {$booking->code} berhasil dikirim dan menunggu peninjauan Admin.");
    }
}
