<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Models\WaitlistEntry;
use Illuminate\Auth\Events\Registered;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rules;

class RegisteredTutorController extends Controller
{
    /**
     * Handle an incoming registration request.
     */
    public function store(Request $request)
    {
        $request->validate([
            'fullName' => 'required|string|max:255',
            'email' => 'required|string|lowercase|email|max:255|unique:'.User::class,
            'password' => ['required', Rules\Password::defaults()],
            'country' => 'required|string|max:255',
            'referralCode' => 'nullable|string|max:255',
            'bio' => 'required|string',
            'subjects' => 'required|array|min:1',
            'price' => 'required|numeric|min:0',
        ]);

        $user = User::create([
            'name' => $request->fullName,
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'role' => 'tutor',
            'country' => $request->country,
            'referral_code' => $request->referralCode,
            'bio' => $request->bio,
            'subjects' => $request->subjects,
            'price' => $request->price,
        ]);

        event(new Registered($user));

        // Auto-link waitlist entry if exists
        $waitlistEntry = WaitlistEntry::where('email', $user->email)
            ->where('converted', false)
            ->first();
        if ($waitlistEntry) {
            $waitlistEntry->convertToUser($user);
        }

        Auth::login($user);

        return redirect()->route('loader', [
            'next' => route('tutor.settings'),
            'signup' => '1',
            'name' => $user->name,
        ]);
    }
}
