<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Str;

class WaitlistEntry extends Model
{
    use HasFactory;

    protected $fillable = [
        'email',
        'name',
        'referral_code',
        'referred_by',
        'referral_count',
        'position',
        'converted',
        'converted_user_id',
        'converted_at',
    ];

    protected $casts = [
        'converted' => 'boolean',
        'converted_at' => 'datetime',
    ];

    protected static function booted(): void
    {
        static::creating(function (WaitlistEntry $entry) {
            if (empty($entry->referral_code)) {
                $entry->referral_code = self::generateUniqueReferralCode();
            }
            if (!$entry->position) {
                $entry->position = (self::max('position') ?? 0) + 1;
            }
        });
    }

    public static function generateUniqueReferralCode(): string
    {
        do {
            $code = strtolower(Str::random(8));
        } while (self::where('referral_code', $code)->exists());

        return $code;
    }

    /**
     * The entry that referred this one.
     */
    public function referrer(): BelongsTo
    {
        return $this->belongsTo(self::class, 'referred_by');
    }

    /**
     * Entries referred by this one.
     */
    public function referrals(): HasMany
    {
        return $this->hasMany(self::class, 'referred_by');
    }

    /**
     * The user this entry was converted to.
     */
    public function convertedUser(): BelongsTo
    {
        return $this->belongsTo(User::class, 'converted_user_id');
    }

    /**
     * Get top percentage position.
     */
    public function getTopPercentAttribute(): float
    {
        $total = self::count();
        if ($total === 0) return 100;

        return round(($this->position / $total) * 100, 1);
    }

    /**
     * Get progress (inverse of position percentage, for progress bar).
     */
    public function getProgressAttribute(): int
    {
        $total = self::count();
        if ($total === 0) return 100;

        return max(1, 100 - (int) round(($this->position / $total) * 100));
    }

    /**
     * Recalculate positions based on referral count (more referrals = lower position number = higher priority).
     */
    public static function recalculatePositions(): void
    {
        $entries = self::where('converted', false)
            ->orderByDesc('referral_count')
            ->orderBy('created_at')
            ->get();

        $position = 1;
        foreach ($entries as $entry) {
            $entry->update(['position' => $position++]);
        }
    }

    /**
     * Convert this waitlist entry to a registered user.
     */
    public function convertToUser(User $user): void
    {
        $this->update([
            'converted' => true,
            'converted_user_id' => $user->id,
            'converted_at' => now(),
        ]);
    }
}
