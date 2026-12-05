<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\LoginRequest;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Inertia\Response;

class AuthenticatedSessionController extends Controller
{
    /**
     * Display the login view.
     */
    public function create(): Response
    {
        return Inertia::render('Auth/Login', [
            'canResetPassword' => Route::has('password.request'),
            'status' => session('status'),
        ]);
    }

    /**
     * Handle an incoming authentication request.
     */
    public function store(LoginRequest $request): RedirectResponse
    {
        $request->authenticate();

        $request->session()->regenerate();

        $user = Auth::user();

        // Auto-detect role if email contains admin/partner and ensure correct role
        if (str_contains(strtolower($user->email), 'admin') && $user->role !== 'ADMIN') {
            $user->role = 'ADMIN';
            $user->avatarColor = '#063B4C';
            $user->save();
        } elseif (str_contains(strtolower($user->email), 'partner') && $user->role !== 'PARTNER') {
            $user->role = 'PARTNER';
            $user->avatarColor = '#FF8A3D';
            $user->save();
        }

        $url = match ($user->role) {
            'ADMIN' => '/admin',
            'PARTNER' => '/partner',
            default => '/dashboard',
        };

        return redirect($url);
    }

    /**
     * Destroy an authenticated session.
     */
    public function destroy(Request $request): RedirectResponse
    {
        Auth::guard('web')->logout();

        $request->session()->invalidate();

        $request->session()->regenerateToken();

        return redirect('/');
    }
}
