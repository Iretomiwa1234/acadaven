<?php

namespace Tests\Feature\Auth;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Socialite\Facades\Socialite;
use Laravel\Socialite\Two\User as SocialiteUser;
use Mockery;
use Tests\TestCase;

class SocialAuthTest extends TestCase
{
    use RefreshDatabase;

    private function mockSocialiteUser(array $overrides = []): SocialiteUser
    {
        $socialiteUser = new SocialiteUser();
        $socialiteUser->id = $overrides['id'] ?? '123456789';
        $socialiteUser->name = $overrides['name'] ?? 'John Doe';
        $socialiteUser->email = $overrides['email'] ?? 'john@example.com';
        $socialiteUser->avatar = $overrides['avatar'] ?? 'https://example.com/avatar.jpg';

        return $socialiteUser;
    }

    private function mockSocialiteDriver(SocialiteUser $user): void
    {
        $driver = Mockery::mock(\Laravel\Socialite\Two\AbstractProvider::class);
        $driver->shouldReceive('stateless')->andReturnSelf();
        $driver->shouldReceive('user')->andReturn($user);
        $driver->shouldReceive('redirect')->andReturn(redirect('https://accounts.google.com'));

        Socialite::shouldReceive('driver')
            ->with(Mockery::on(fn ($provider) => in_array($provider, ['google', 'facebook'])))
            ->andReturn($driver);
    }

    public function test_social_redirect_to_google(): void
    {
        $response = $this->get('/auth/google/redirect');

        $response->assertStatus(302);
    }

    public function test_social_redirect_to_facebook(): void
    {
        $response = $this->get('/auth/facebook/redirect');

        $response->assertStatus(302);
    }

    public function test_social_redirect_with_invalid_provider_returns_404(): void
    {
        $response = $this->get('/auth/twitter/redirect');

        $response->assertStatus(404);
    }

    public function test_social_callback_with_invalid_provider_returns_404(): void
    {
        $response = $this->get('/auth/twitter/callback');

        $response->assertStatus(404);
    }

    public function test_google_callback_creates_new_user(): void
    {
        $socialiteUser = $this->mockSocialiteUser();
        $this->mockSocialiteDriver($socialiteUser);

        $response = $this->get('/auth/google/callback');

        $response->assertRedirect(route('dashboard', absolute: false));
        $this->assertAuthenticated();

        $this->assertDatabaseHas('users', [
            'email' => 'john@example.com',
            'name' => 'John Doe',
            'provider' => 'google',
            'provider_id' => '123456789',
        ]);
    }

    public function test_facebook_callback_creates_new_user(): void
    {
        $socialiteUser = $this->mockSocialiteUser(['email' => 'jane@example.com']);
        $this->mockSocialiteDriver($socialiteUser);

        $response = $this->get('/auth/facebook/callback');

        $response->assertRedirect(route('dashboard', absolute: false));
        $this->assertAuthenticated();

        $this->assertDatabaseHas('users', [
            'email' => 'jane@example.com',
            'provider' => 'facebook',
        ]);
    }

    public function test_social_callback_logs_in_existing_user_without_provider(): void
    {
        $existingUser = User::factory()->create([
            'email' => 'existing@example.com',
            'provider' => null,
            'provider_id' => null,
        ]);

        $socialiteUser = $this->mockSocialiteUser(['email' => 'existing@example.com']);
        $this->mockSocialiteDriver($socialiteUser);

        $response = $this->get('/auth/google/callback');

        $response->assertRedirect(route('dashboard', absolute: false));
        $this->assertAuthenticatedAs($existingUser);

        $existingUser->refresh();
        $this->assertEquals('google', $existingUser->provider);
        $this->assertEquals('123456789', $existingUser->provider_id);
    }

    public function test_social_callback_does_not_overwrite_existing_provider(): void
    {
        $existingUser = User::factory()->create([
            'email' => 'existing@example.com',
            'provider' => 'facebook',
            'provider_id' => '987654321',
        ]);

        $socialiteUser = $this->mockSocialiteUser(['email' => 'existing@example.com']);
        $this->mockSocialiteDriver($socialiteUser);

        $response = $this->get('/auth/google/callback');

        $response->assertRedirect(route('dashboard', absolute: false));
        $this->assertAuthenticatedAs($existingUser);

        $existingUser->refresh();
        $this->assertEquals('facebook', $existingUser->provider);
        $this->assertEquals('987654321', $existingUser->provider_id);
    }

    public function test_social_user_has_verified_email_on_creation(): void
    {
        $socialiteUser = $this->mockSocialiteUser();
        $this->mockSocialiteDriver($socialiteUser);

        $this->get('/auth/google/callback');

        $user = User::where('email', 'john@example.com')->first();
        $this->assertNotNull($user->email_verified_at);
    }

    public function test_social_user_avatar_is_stored(): void
    {
        $socialiteUser = $this->mockSocialiteUser([
            'avatar' => 'https://example.com/photo.jpg',
        ]);
        $this->mockSocialiteDriver($socialiteUser);

        $this->get('/auth/google/callback');

        $user = User::where('email', 'john@example.com')->first();
        $this->assertEquals('https://example.com/photo.jpg', $user->avatar);
    }
}
