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

class RegisteredStudentController extends Controller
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
            'educationLevel' => 'required|string|max:255',
            'learningGoal' => 'required|string|max:255',
            'timezone' => 'required|string|max:255',
        ]);

        $user = User::create([
            'name' => $request->fullName,
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'role' => 'student',
            'country' => $request->country,
            'referral_code' => $request->referralCode,
            'education_level' => $request->educationLevel,
            'learning_goal' => $request->learningGoal,
            'timezone' => $request->timezone,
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
            'next' => route('student.settings'),
            'signup' => '1',
            'name' => $user->name,
        ]);
    }
}
