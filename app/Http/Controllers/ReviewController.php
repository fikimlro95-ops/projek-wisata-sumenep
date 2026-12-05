<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Booking;
use App\Models\Review;
use App\Models\Activity;
use Illuminate\Support\Facades\DB;

class ReviewController extends Controller
{
    public function store(Request $request)
    {
        $request->validate([
            'bookingId' => 'required',
            'rating' => 'required|integer|min:1|max:5',
            'comment' => 'required|string|min:4|max:1000',
        ]);

        $user = $request->user();
        $booking = Booking::with('activity')->find($request->bookingId);

        if (!$booking) {
            return response()->json(['error' => 'Booking tidak ditemukan'], 404);
        }

        if ($booking->userId !== $user->id) {
            return response()->json(['error' => 'Akses ditolak'], 403);
        }

        if ($booking->status !== 'COMPLETED') {
            return response()->json(['error' => 'Ulasan hanya dapat diberikan setelah aktivitas selesai dimainkan'], 400);
        }

        $existing = Review::where('bookingId', $booking->id)->first();
        if ($existing) {
            return response()->json(['error' => 'Anda sudah memberikan ulasan untuk aktivitas ini'], 400);
        }

        DB::beginTransaction();
        try {
            $review = Review::create([
                'activityId' => $booking->activityId,
                'userId' => $user->id,
                'bookingId' => $booking->id,
                'rating' => (int) $request->rating,
                'comment' => $request->comment,
                'photos' => [],
            ]);

            // Recalculate activity rating & reviewCount
            $avgRating = Review::where('activityId', $booking->activityId)->avg('rating');
            $reviewCount = Review::where('activityId', $booking->activityId)->count();

            $activity = Activity::find($booking->activityId);
            if ($activity) {
                $activity->rating = round((float) $avgRating, 1);
                $activity->reviewCount = $reviewCount;
                $activity->save();
            }

            DB::commit();

            return response()->json([
                'success' => true,
                'message' => 'Terima kasih! Ulasan Anda berhasil diterbitkan.',
                'review' => $review
            ]);
        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json(['error' => 'Gagal menyimpan ulasan: ' . $e->getMessage()], 500);
        }
    }
}
