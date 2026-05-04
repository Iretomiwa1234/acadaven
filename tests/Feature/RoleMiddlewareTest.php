<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class RoleMiddlewareTest extends TestCase
{
    use RefreshDatabase;

    public function test_student_cannot_access_tutor_dashboard(): void
    {
        $user = User::factory()->create([
            'role' => 'student',
        ]);

        $response = $this->actingAs($user)->get(route('tutor.dashboard'));

        $response->assertStatus(403);
    }

    public function test_tutor_cannot_access_student_dashboard(): void
    {
        $user = User::factory()->create([
            'role' => 'tutor',
        ]);

        $response = $this->actingAs($user)->get(route('student.dashboard'));

        $response->assertStatus(403);
    }

    public function test_student_can_access_student_dashboard(): void
    {
        $user = User::factory()->create([
            'role' => 'student',
        ]);

        $response = $this->actingAs($user)->get(route('student.dashboard'));

        $response->assertStatus(200);
    }

    public function test_tutor_can_access_tutor_dashboard(): void
    {
        $user = User::factory()->create([
            'role' => 'tutor',
        ]);

        $response = $this->actingAs($user)->get(route('tutor.dashboard'));

        $response->assertStatus(200);
    }

    public function test_guest_cannot_access_student_dashboard(): void
    {
        $response = $this->get(route('student.dashboard'));

        $response->assertRedirect('/login');
    }

    public function test_guest_cannot_access_tutor_dashboard(): void
    {
        $response = $this->get(route('tutor.dashboard'));

        $response->assertRedirect('/login');
    }
}
