<?php

namespace App\Events;

use App\Models\User;
use Illuminate\Broadcasting\Channel;
use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Broadcasting\PresenceChannel;
use Illuminate\Broadcasting\PrivateChannel;
use Illuminate\Contracts\Broadcasting\ShouldBroadcast;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class LiveChatMessageSent implements ShouldBroadcast
{
    use Dispatchable, InteractsWithSockets, SerializesModels;

    public $message;
    public $user;
    public $classId;

    /**
     * Create a new event instance.
     */
    public function __construct($message, User $user, $classId)
    {
        $this->message = $message;
        $this->user = [
            'id' => $user->id,
            'name' => $user->name,
            'initials' => collect(explode(' ', $user->name))->map(fn($n) => $n[0])->join(''),
        ];
        $this->classId = $classId;
    }

    /**
     * Get the channels the event should broadcast on.
     *
     * @return array<int, \Illuminate\Broadcasting\Channel>
     */
    public function broadcastOn(): array
    {
        return [
            new PrivateChannel('live-class.' . $this->classId),
        ];
    }
}
