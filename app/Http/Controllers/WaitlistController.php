<?php

namespace App\Http\Controllers;

use App\Models\WaitlistEntry;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Inertia\Inertia;

class WaitlistController extends Controller
{
    /**
     * Join the waitlist.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'email' => 'required|email|max:255',
            'name' => 'nullable|string|max:255',
            'ref' => 'nullable|string|max:10',
        ]);

        // Check if already on waitlist
        $existing = WaitlistEntry::where('email', $validated['email'])->first();
        if ($existing) {
            return back()->with('waitlist', [
                'already_joined' => true,
                'entry' => $this->entryData($existing),
            ]);
        }

        // Find referrer
        $referrerId = null;
        if (!empty($validated['ref'])) {
            $referrer = WaitlistEntry::where('referral_code', $validated['ref'])->first();
            if ($referrer) {
                $referrerId = $referrer->id;
                $referrer->increment('referral_count');
                // Recalculate positions when someone gets a referral
                WaitlistEntry::recalculatePositions();
            }
        }

        $entry = WaitlistEntry::create([
            'email' => $validated['email'],
            'name' => $validated['name'] ?? null,
            'referred_by' => $referrerId,
        ]);

        // Send confirmation email
        $this->sendConfirmationEmail($entry);

        return back()->with('waitlist', [
            'joined' => true,
            'entry' => $this->entryData($entry),
        ]);
    }

    /**
     * Get waitlist status by email (for returning visitors).
     */
    public function status(Request $request)
    {
        $validated = $request->validate([
            'email' => 'required|email',
        ]);

        $entry = WaitlistEntry::where('email', $validated['email'])->first();

        if (!$entry) {
            return response()->json(['found' => false], 404);
        }

        return response()->json([
            'found' => true,
            'entry' => $this->entryData($entry),
        ]);
    }

    /**
     * Get total waitlist count (public).
     */
    public function count()
    {
        $actual = WaitlistEntry::where('converted', false)->count();
        $padding = (int) config('waitlist.count_padding', 0);

        return response()->json([
            'count' => $actual + $padding,
        ]);
    }

    /**
     * Format entry data for the frontend.
     */
    private function entryData(WaitlistEntry $entry): array
    {
        $actual = WaitlistEntry::where('converted', false)->count();
        $padding = (int) config('waitlist.count_padding', 0);
        $total = $actual + $padding;

        return [
            'id' => $entry->id,
            'email' => $entry->email,
            'name' => $entry->name,
            'referral_code' => $entry->referral_code,
            'position' => $entry->position + $padding,
            'referral_count' => $entry->referral_count,
            'top_percent' => $total > 0 ? round((($entry->position + $padding) / $total) * 100, 1) : 100,
            'progress' => $total > 0 ? max(1, 100 - (int) round((($entry->position + $padding) / $total) * 100)) : 100,
            'total_waitlist' => $total,
            'created_at' => $entry->created_at->toDateTimeString(),
        ];
    }

    /**
     * Send waitlist confirmation email.
     */
    private function sendConfirmationEmail(WaitlistEntry $entry): void
    {
        try {
            Mail::send('emails.waitlist-confirmation', [
                'entry' => $entry,
                'referralLink' => url("/wl/{$entry->referral_code}"),
            ], function ($message) use ($entry) {
                $message->to($entry->email, $entry->name)
                    ->subject('Welcome to the Acadaven Waitlist! 🎉');
            });
        } catch (\Exception $e) {
            // Log but don't fail the request
            Log::warning('Failed to send waitlist confirmation email: ' . $e->getMessage());
        }
    }
}
