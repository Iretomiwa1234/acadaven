<?php

namespace Tests\Feature\Auth;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class RegisteredTutorTest extends TestCase
{
    use RefreshDatabase;

    public function test_tutor_can_register(): void
    {
        $response = $this->post('/tutor-register', [
            'fullName' => 'Test Tutor',
            'email' => 'tutor@example.com',
            'password' => 'password',
            'country' => 'Nigeria',
            'bio' => 'I am a software engineer with 10 years experience.',
            'subjects' => ['Mathematics', 'Physics'],
            'price' => 50,
        ]);

        $response->assertStatus(200);
        $response->assertJson(['message' => 'Registration successful']);

        $this->assertAuthenticated();
        $user = User::where('email', 'tutor@example.com')->first();
        $this->assertEquals('tutor', $user->role);
        $this->assertEquals(50, $user->price);
        $this->assertIsArray($user->subjects);
    }

    public function test_tutor_registration_requires_validation(): void
    {
        $response = $this->post('/tutor-register', []);

        $response->assertSessionHasErrors(['fullName', 'email', 'password', 'country', 'bio', 'subjects', 'price']);
    }
}
