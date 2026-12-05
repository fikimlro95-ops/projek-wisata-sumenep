<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Activity;
use App\Models\Destination;

class ExploreController extends Controller
{
    public function index()
    {
        return Inertia::render('explore/page', [
            'activities' => Activity::with(['destination', 'partner'])->orderBy('created_at', 'desc')->get(),
            'destinations' => Destination::all(),
        ]);
    }
}
