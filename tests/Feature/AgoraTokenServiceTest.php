<?php

namespace Tests\Feature;

use App\Services\AgoraTokenService;
use Illuminate\Support\Facades\Config;
use Tests\TestCase;

class AgoraTokenServiceTest extends TestCase
{
    public function test_it_generates_empty_token_if_keys_are_missing(): void
    {
        Config::set('services.agora.app_id', '');
        Config::set('services.agora.app_certificate', '');

        $service = new AgoraTokenService();
        $token = $service->generateToken('test-channel', 123);

        $this->assertEquals('', $token);
    }

    public function test_it_generates_valid_token_if_keys_are_present(): void
    {
        Config::set('services.agora.app_id', 'testing_id');
        Config::set('services.agora.app_certificate', 'testing_cert');

        $service = new AgoraTokenService();
        $token = $service->generateToken('test-channel', 123);

        $this->assertNotEmpty($token);
        $this->assertIsString($token);
    }
}
