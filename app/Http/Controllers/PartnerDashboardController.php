<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;

class PartnerDashboardController extends Controller
{
    public function index()
    {
        return Inertia::render('partner/page');
    }
}
