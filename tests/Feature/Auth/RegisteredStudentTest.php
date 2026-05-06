<?php

namespace Tests\Feature\Auth;

use App\Models\User;
use App\Enums\UserRole;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class RegisteredStudentTest extends TestCase
{
    use RefreshDatabase;

    public function test_student_can_register(): void
    {
        $this->withoutExceptionHandling();
        $response = $this->post('/student-register', [
            'fullName' => 'Test Student',
            'email' => 'student@example.com',
            'password' => 'password',
            'country' => 'Nigeria',
            'educationLevel' => 'High School',
            'learningGoal' => 'Learn Programming',
            'timezone' => 'UTC',
        ]);

        $response->assertRedirect();
        $response->assertSessionHasNoErrors();

        $this->assertAuthenticated();
        $user = User::where('email', 'student@example.com')->first();
        $this->assertNotNull($user);
        $this->assertEquals(UserRole::STUDENT, $user->role);
    }

    public function test_student_registration_requires_validation(): void
    {
        $response = $this->post('/student-register', []);

        $response->assertSessionHasErrors(['fullName', 'email', 'password', 'country', 'educationLevel', 'learningGoal', 'timezone']);
    }
}
