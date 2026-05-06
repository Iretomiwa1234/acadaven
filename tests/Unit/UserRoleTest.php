<?php

namespace Tests\Unit;

use App\Enums\UserRole;
use PHPUnit\Framework\TestCase;

class UserRoleTest extends TestCase
{
    public function test_user_role_enum_has_expected_values(): void
    {
        $this->assertEquals('student', UserRole::STUDENT->value);
        $this->assertEquals('tutor', UserRole::TUTOR->value);
    }

    public function test_user_role_enum_can_be_instantiated_from_string(): void
    {
        $this->assertEquals(UserRole::STUDENT, UserRole::from('student'));
        $this->assertEquals(UserRole::TUTOR, UserRole::from('tutor'));
    }
}
