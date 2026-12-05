<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Auth\Events\Registered;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rules;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class RegisteredUserController extends Controller
{
    /**
     * Display the registration view.
     */
    public function create(): Response
    {
        return Inertia::render('Auth/Register');
    }

    /**
     * Handle an incoming registration request.
     *
     * @throws ValidationException
     */
    public function store(Request $request): RedirectResponse
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|lowercase|email|max:255|unique:'.User::class,
            'password' => ['required', 'confirmed', Rules\Password::defaults()],
            'role' => 'required|string|in:CUSTOMER,PARTNER,ADMIN',
        ]);

        $avatarColor = match ($request->role) {
            'PARTNER' => '#FF8A3D',
            'ADMIN' => '#063B4C',
            default => '#087E8B',
        };

        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'role' => $request->role,
            'avatarColor' => $avatarColor,
        ]);

        if ($user->role === 'PARTNER') {
            $partner = \App\Models\Partner::create([
                'slug' => \Illuminate\Support\Str::slug($user->name) . '-' . substr(str_replace('-', '', $user->id), 0, 6),
                'name' => $user->name . ' Watersport',
                'ownerName' => $user->name,
                'email' => $user->email,
                'phone' => '081234567890',
                'location' => 'Bali, Indonesia',
                'description' => 'Operator wisata bahari dan aktivitas watersport resmi PantaiGo.',
                'status' => 'PENDING',
                'rating' => 5.0,
                'logoColor' => '#FF8A3D',
            ]);

            // Buatkan Wahana/Kapal default otomatis
            $destinationId = \App\Models\Destination::first()->id ?? null;
            \App\Models\Activity::create([
                'slug' => \Illuminate\Support\Str::slug('Kapal ' . $user->name) . '-' . rand(1000, 9999),
                'name' => 'Kapal ' . $user->name,
                'category' => 'BOAT',
                'description' => 'Wahana kapal laut resmi dari ' . $user->name . '.',
                'price' => 150000,
                'durationMin' => 60,
                'capacityPerSlot' => 10,
                'minParticipants' => 1,
                'rating' => 5.0,
                'reviewCount' => 0,
                'images' => json_encode(['/images/boat-default.jpg']),
                'includes' => json_encode(['Life Jacket', 'Asuransi', 'Pemandu']),
                'safety' => json_encode(['Wajib pelampung']),
                'partnerId' => $partner->id,
                'destinationId' => $destinationId,
            ]);
        }

        event(new Registered($user));

        Auth::login($user);

        $redirectRoute = match ($user->role) {
            'ADMIN' => 'admin.dashboard',
            'PARTNER' => 'partner.dashboard',
            default => 'dashboard',
        };

        return redirect(route($redirectRoute, absolute: false));
    }
}
