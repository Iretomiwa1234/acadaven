<?php

namespace Tests\Feature;

use App\Models\User;
use App\Enums\UserRole;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Config;
use Tests\TestCase;

class RestrictProductionAccessTest extends TestCase
{
    use RefreshDatabase;

    public function test_it_allows_root_path_in_production(): void
    {
        Config::set('app.env', 'production');
        $this->app->detectEnvironment(fn() => 'production');

        $response = $this->get('/');

        $response->assertStatus(200);
    }

    public function test_it_allows_waitlist_routes_in_production(): void
    {
        Config::set('app.env', 'production');
        $this->app->detectEnvironment(fn() => 'production');

        $response = $this->get('/wl/CODE123');
        $response->assertRedirect('/');

        $response = $this->post('/waitlist/join', ['email' => 'test@example.com']);
        $response->assertStatus(302);
    }

    public function test_it_redirects_unauthorized_routes_in_production(): void
    {
        Config::set('app.env', 'production');
        $this->app->detectEnvironment(fn() => 'production');

        $response = $this->get('/login');
        $response->assertRedirect('/');

        $response = $this->get('/register');
        $response->assertRedirect('/');

        $user = User::factory()->create(['role' => UserRole::STUDENT]);
        $response = $this->actingAs($user)->get('/student/dashboard');
        $response->assertRedirect('/');
    }

    public function test_it_allows_all_routes_in_local(): void
    {
        Config::set('app.env', 'local');
        $this->app->detectEnvironment(fn() => 'local');

        $response = $this->get('/login');
        $response->assertStatus(200);
    }
}
