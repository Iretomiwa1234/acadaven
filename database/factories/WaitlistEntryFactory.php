<?php

namespace Database\Factories;

use App\Models\WaitlistEntry;
use Illuminate\Database\Eloquent\Factories\Factory;

class WaitlistEntryFactory extends Factory
{
    protected $model = WaitlistEntry::class;

    public function definition(): array
    {
        return [
            'email' => $this->faker->unique()->safeEmail(),
            'name' => $this->faker->name(),
            'referral_code' => WaitlistEntry::generateUniqueReferralCode(),
            'referral_count' => 0,
            'converted' => false,
        ];
    }

    public function converted(): static
    {
        return $this->state(fn () => [
            'converted' => true,
            'converted_at' => now(),
        ]);
    }
}
