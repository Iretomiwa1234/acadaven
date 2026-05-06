<?php

namespace Tests\Feature;

use App\Models\User;
use App\Enums\UserRole;
use App\Events\LiveChatMessageSent;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Event;
use Tests\TestCase;

class LiveClassTest extends TestCase
{
    use RefreshDatabase;

    public function test_user_can_access_live_class_room(): void
    {
        $user = User::factory()->create(['role' => UserRole::STUDENT]);

        $response = $this->actingAs($user)->get('/live-class/1');

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => $page
            ->component('LiveClass')
            ->has('agoraAppId')
            ->has('agoraToken')
        );
    }

    public function test_guest_cannot_access_live_class_room(): void
    {
        $response = $this->get('/live-class/1');

        $response->assertRedirect(route('login'));
    }

    public function test_user_can_send_chat_message(): void
    {
        Event::fake();
        $user = User::factory()->create(['role' => UserRole::STUDENT]);

        $response = $this->actingAs($user)->postJson('/live-class/1/message', [
            'message' => 'Hello everyone!',
        ]);

        $response->assertStatus(200);
        Event::assertDispatched(LiveChatMessageSent::class, function ($event) use ($user) {
            return $event->message === 'Hello everyone!' && $event->user['id'] === $user->id;
        });
    }

    public function test_chat_message_requires_content(): void
    {
        $user = User::factory()->create(['role' => UserRole::STUDENT]);

        $response = $this->actingAs($user)->postJson('/live-class/1/message', [
            'message' => '',
        ]);

        $response->assertStatus(422);
    }
}
