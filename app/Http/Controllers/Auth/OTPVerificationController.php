<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\ValidationException;
use App\Notifications\SendOTPVerification;

class OTPVerificationController extends Controller
{
    public function store(Request $request)
    {
        $request->validate([
            'otp' => 'required|string|size:6',
        ]);

        $user = Auth::user();

        if (!$user) {
            return redirect()->route('login');
        }

        if ($user->otp_code !== $request->otp) {
            throw ValidationException::withMessages([
                'otp' => 'The provided verification code is incorrect.',
            ]);
        }

        if ($user->otp_expires_at && $user->otp_expires_at->isPast()) {
            throw ValidationException::withMessages([
                'otp' => 'The verification code has expired. Please request a new one.',
            ]);
        }

        $user->markEmailAsVerified();
        $user->otp_code = null;
        $user->otp_expires_at = null;
        $user->save();

        return redirect()->intended(route('dashboard', absolute: false).'?verified=1');
    }

    public function resend(Request $request)
    {
        $user = $request->user();

        if ($user->hasVerifiedEmail()) {
            return redirect()->intended(route('dashboard', absolute: false));
        }

        $user->sendEmailVerificationNotification();

        return back()->with('status', 'verification-link-sent');
    }
}
