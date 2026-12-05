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
}
