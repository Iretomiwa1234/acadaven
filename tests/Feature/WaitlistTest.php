<?php

namespace Tests\Feature;

use App\Models\User;
use App\Models\WaitlistEntry;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class WaitlistTest extends TestCase
{
    use RefreshDatabase;

    public function test_user_can_join_waitlist(): void
    {
        $response = $this->post(route('waitlist.join'), [
            'email' => 'newuser@example.com',
            'name' => 'Test User',
        ]);

        $response->assertRedirect();
        $this->assertDatabaseHas('waitlist_entries', [
            'email' => 'newuser@example.com',
            'name' => 'Test User',
        ]);
    }

    public function test_duplicate_email_returns_existing_entry(): void
    {
        $entry = WaitlistEntry::factory()->create([
            'email' => 'existing@example.com',
            'name' => 'Existing',
        ]);

        $response = $this->post(route('waitlist.join'), [
            'email' => 'existing@example.com',
        ]);

        $response->assertRedirect();
        $response->assertSessionHas('waitlist.already_joined', true);
        $this->assertCount(1, WaitlistEntry::where('email', 'existing@example.com')->get());
    }

    public function test_referral_increments_referrer_count(): void
    {
        $referrer = WaitlistEntry::factory()->create([
            'email' => 'referrer@example.com',
            'name' => 'Referrer',
        ]);

        $this->post(route('waitlist.join'), [
            'email' => 'referred@example.com',
            'name' => 'Referred',
            'ref' => $referrer->referral_code,
        ]);

        $referrer->refresh();
        $this->assertEquals(1, $referrer->referral_count);

        $referred = WaitlistEntry::where('email', 'referred@example.com')->first();
        $this->assertEquals($referrer->id, $referred->referred_by);
    }

    public function test_invalid_referral_code_is_ignored(): void
    {
        $this->post(route('waitlist.join'), [
            'email' => 'user@example.com',
            'ref' => 'badcode1',
        ]);

        $entry = WaitlistEntry::where('email', 'user@example.com')->first();
        $this->assertNotNull($entry);
        $this->assertNull($entry->referred_by);
    }

    public function test_position_is_assigned_on_creation(): void
    {
        $first = WaitlistEntry::factory()->create(['email' => 'first@example.com']);
        $second = WaitlistEntry::factory()->create(['email' => 'second@example.com']);

        $this->assertEquals(1, $first->position);
        $this->assertEquals(2, $second->position);
    }

    public function test_unique_referral_code_generated(): void
    {
        $entry = WaitlistEntry::factory()->create(['email' => 'code@example.com']);
        $this->assertNotEmpty($entry->referral_code);
        $this->assertEquals(8, strlen($entry->referral_code));
    }

    public function test_recalculate_positions_favors_more_referrals(): void
    {
        $a = WaitlistEntry::factory()->create(['email' => 'a@example.com']);
        $b = WaitlistEntry::factory()->create(['email' => 'b@example.com']);

        // b gets 3 referrals, a gets 0
        $b->update(['referral_count' => 3]);

        WaitlistEntry::recalculatePositions();

        $a->refresh();
        $b->refresh();

        $this->assertLessThan($a->position, $b->position); // b should be ahead (lower position)
    }

    public function test_convert_to_user(): void
    {
        $entry = WaitlistEntry::factory()->create(['email' => 'convert@example.com', 'name' => 'Convert']);
        $user = User::factory()->create(['email' => 'convert@example.com']);

        $entry->convertToUser($user);
        $entry->refresh();

        $this->assertTrue($entry->converted);
        $this->assertEquals($user->id, $entry->converted_user_id);
        $this->assertNotNull($entry->converted_at);
    }

    public function test_waitlist_status_returns_entry(): void
    {
        $entry = WaitlistEntry::factory()->create(['email' => 'status@example.com']);

        $response = $this->postJson(route('waitlist.status'), [
            'email' => 'status@example.com',
        ]);

        $response->assertOk()
            ->assertJson([
                'found' => true,
                'entry' => [
                    'email' => 'status@example.com',
                    'referral_code' => $entry->referral_code,
                ],
            ]);
    }

    public function test_waitlist_status_returns_404_for_unknown(): void
    {
        $response = $this->postJson(route('waitlist.status'), [
            'email' => 'unknown@example.com',
        ]);

        $response->assertNotFound()
            ->assertJson(['found' => false]);
    }

    public function test_waitlist_count_endpoint(): void
    {
        config()->set('waitlist.count_padding', 0);

        WaitlistEntry::factory()->create(['email' => 'one@example.com']);
        WaitlistEntry::factory()->create(['email' => 'two@example.com']);

        $response = $this->getJson(route('waitlist.count'));
        $response->assertOk()->assertJson(['count' => 2]);
    }

    public function test_waitlist_count_with_padding(): void
    {
        config()->set('waitlist.count_padding', 500);

        WaitlistEntry::factory()->create(['email' => 'one@example.com']);
        WaitlistEntry::factory()->create(['email' => 'two@example.com']);

        $response = $this->getJson(route('waitlist.count'));
        $response->assertOk()->assertJson(['count' => 502]);
    }

    public function test_referral_route_redirects_with_ref_code(): void
    {
        $response = $this->get('/wl/abc12345');
        $response->assertRedirect('/');
        $response->assertSessionHas('ref', 'abc12345');
    }

    public function test_registration_auto_links_waitlist_entry(): void
    {
        $entry = WaitlistEntry::factory()->create(['email' => 'register@example.com', 'name' => 'Register']);

        $this->post(route('register'), [
            'name' => 'Register User',
            'email' => 'register@example.com',
            'password' => 'Password123!',
            'password_confirmation' => 'Password123!',
        ]);

        $entry->refresh();
        $this->assertTrue($entry->converted);
        $this->assertNotNull($entry->converted_user_id);
    }

    public function test_email_validation_required(): void
    {
        $response = $this->post(route('waitlist.join'), []);
        $response->assertSessionHasErrors('email');
    }

    public function test_email_validation_format(): void
    {
        $response = $this->post(route('waitlist.join'), ['email' => 'not-an-email']);
        $response->assertSessionHasErrors('email');
    }

    public function test_top_percent_attribute(): void
    {
        $first = WaitlistEntry::factory()->create(['email' => 'tp1@example.com']);
        WaitlistEntry::factory()->create(['email' => 'tp2@example.com']);
        WaitlistEntry::factory()->create(['email' => 'tp3@example.com']);
        WaitlistEntry::factory()->create(['email' => 'tp4@example.com']);

        // first is position 1 of 4 = 25%
        $this->assertEquals(25.0, $first->top_percent);
    }

    public function test_progress_attribute(): void
    {
        $first = WaitlistEntry::factory()->create(['email' => 'pr1@example.com']);
        WaitlistEntry::factory()->create(['email' => 'pr2@example.com']);
        WaitlistEntry::factory()->create(['email' => 'pr3@example.com']);
        WaitlistEntry::factory()->create(['email' => 'pr4@example.com']);

        // first is position 1 of 4 = 25% → progress = 75
        $this->assertEquals(75, $first->progress);
    }

    public function test_referrer_relationship(): void
    {
        $referrer = WaitlistEntry::factory()->create(['email' => 'ref1@example.com']);
        $referred = WaitlistEntry::factory()->create(['email' => 'ref2@example.com', 'referred_by' => $referrer->id]);

        $this->assertEquals($referrer->id, $referred->referrer->id);
        $this->assertCount(1, $referrer->referrals);
    }
}
