<?php

namespace App\Http\Middleware;

use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that is loaded on the first page visit.
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determine the current asset version.
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        return [
            ...parent::share($request),
            'auth' => [
                'user' => $request->user(),
            ],
            'flash' => [
                'success' => $request->session()->get('success'),
                'error' => $request->session()->get('error'),
            ],
            'platformStats' => (function () {
                try {
                    return [
                        'totalActivities'    => \App\Models\Activity::count(),
                        'totalDestinations'  => \App\Models\Destination::count(),
                        'totalPartners'      => \App\Models\Partner::count(),
                        'verifiedPartners'   => \App\Models\Partner::where('status', 'VERIFIED')->count(),
                        'totalBookings'      => \App\Models\Booking::count(),
                        'totalPaidBookings'  => \App\Models\Booking::whereIn('status', ['PAID', 'COMPLETED'])->count(),
                        'averageRating'      => (float) (round(\App\Models\Review::avg('rating') ?: 4.9, 1)),
                        'totalReviews'       => \App\Models\Review::count(),
                    ];
                } catch (\Throwable $e) {
                    // Database belum siap / koneksi gagal — kembalikan nilai default agar halaman tetap terbuka
                    return [
                        'totalActivities'    => 0,
                        'totalDestinations'  => 0,
                        'totalPartners'      => 0,
                        'verifiedPartners'   => 0,
                        'totalBookings'      => 0,
                        'totalPaidBookings'  => 0,
                        'averageRating'      => 4.9,
                        'totalReviews'       => 0,
                    ];
                }
            })(),
        ];
    }
}
