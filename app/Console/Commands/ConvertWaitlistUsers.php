<?php

namespace App\Console\Commands;

use App\Models\User;
use App\Models\WaitlistEntry;
use Illuminate\Console\Command;
use Illuminate\Support\Str;

class ConvertWaitlistUsers extends Command
{
    protected $signature = 'waitlist:convert {--email= : Convert a specific email} {--all : Convert all unconverted entries}';
    protected $description = 'Convert waitlist entries to registered users with temporary passwords';

    public function handle(): int
    {
        $query = WaitlistEntry::where('converted', false);

        if ($email = $this->option('email')) {
            $query->where('email', $email);
        } elseif (!$this->option('all')) {
            $this->error('Please specify --email=user@example.com or --all');
            return self::FAILURE;
        }

        $entries = $query->get();

        if ($entries->isEmpty()) {
            $this->info('No unconverted waitlist entries found.');
            return self::SUCCESS;
        }

        $this->info("Converting {$entries->count()} waitlist entries...");
        $bar = $this->output->createProgressBar($entries->count());

        $converted = 0;
        $skipped = 0;

        foreach ($entries as $entry) {
            // Skip if user with this email already exists
            if (User::where('email', $entry->email)->exists()) {
                $existingUser = User::where('email', $entry->email)->first();
                $entry->convertToUser($existingUser);
                $skipped++;
                $bar->advance();
                continue;
            }

            $user = User::create([
                'name' => $entry->name ?? Str::before($entry->email, '@'),
                'email' => $entry->email,
                'password' => bcrypt(Str::random(16)), // Temporary password
                'email_verified_at' => now(), // They verified via waitlist email
                'referral_code' => $entry->referral_code, // Preserve referral code
            ]);

            $entry->convertToUser($user);
            $converted++;
            $bar->advance();
        }

        $bar->finish();
        $this->newLine();
        $this->info("Done! Converted: {$converted}, Already existed: {$skipped}");
        $this->info('Converted users will need to reset their password on first login.');

        return self::SUCCESS;
    }
}
