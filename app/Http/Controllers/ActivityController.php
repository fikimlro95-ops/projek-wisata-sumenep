<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Activity;
use App\Models\Review;
use App\Models\Schedule;
use Illuminate\Support\Facades\DB;

class ActivityController extends Controller
{
    public function show(Request $request, $slug)
    {
        $activity = Activity::with(['destination', 'partner'])->where('slug', $slug)->firstOrFail();
        
        $today = date('Y-m-d');
        $existingTimes = Schedule::where('activityId', $activity->id)->distinct()->pluck('time')->toArray();
        $timesToUse = !empty($existingTimes) ? $existingTimes : ['09:00', '11:00', '14:00', '16:00'];
        for ($i = 0; $i < 7; $i++) {
            $date = date('Y-m-d', strtotime("+$i days"));
            foreach ($timesToUse as $time) {
                Schedule::firstOrCreate(
                    ['activityId' => $activity->id, 'date' => $date, 'time' => $time],
                    ['capacity' => $activity->capacityPerSlot ?? 10, 'booked' => 0, 'status' => 'AVAILABLE']
                );
            }
        }

        $schedules = Schedule::where('activityId', $activity->id)
            ->where('date', '>=', $today)
            ->orderBy('date')
            ->orderBy('time')
            ->get();
                             
        $reviews = Review::with('user')->where('activityId', $activity->id)->get();

        $favorited = false;
        if ($request->user()) {
            $favorited = DB::table('favorites')
                ->where('userId', $request->user()->id)
                ->where('activityId', $activity->id)
                ->exists();
        }

        return Inertia::render('activity/page', [
            'activity' => $activity,
            'schedules' => $schedules,
            'reviews' => $reviews,
            'favorited' => $favorited,
            'weather' => ['temp' => 28, 'condition' => 'Cerah Berawan', 'tide' => 'Surut - 0.5m', 'wind' => '12km/h', 'icon' => 'sun-wind'],
        ]);
    }

    public function toggleFavorite(Request $request, $id)
    {
        $activity = Activity::findOrFail($id);
        $userId = $request->user()->id;

        $exists = DB::table('favorites')
            ->where('userId', $userId)
            ->where('activityId', $activity->id)
            ->exists();

        if ($exists) {
            DB::table('favorites')
                ->where('userId', $userId)
                ->where('activityId', $activity->id)
                ->delete();
            $favorited = false;
        } else {
            DB::table('favorites')->insert([
                'userId' => $userId,
                'activityId' => $activity->id,
                'created_at' => now(),
                'updated_at' => now(),
            ]);
            $favorited = true;
        }

        return response()->json(['favorited' => $favorited]);
    }
}
