<?php

namespace App\Http\Controllers;

use App\Events\LiveChatMessageSent;
use App\Services\AgoraTokenService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class LiveClassController extends Controller
{
    protected $agora;

    public function __construct(AgoraTokenService $agora)
    {
        $this->agora = $agora;
    }

    /**
     * Show the live class room.
     */
    public function show(Request $request, $id)
    {
        $user = $request->user();
        
        // Use user ID as Agora UID (must be an integer)
        $uid = $user->id;
        $channelName = "class-" . $id;

        $token = $this->agora->generateToken($channelName, $uid);

        return Inertia::render('LiveClass', [
            'classId' => $id,
            'agoraAppId' => config('services.agora.app_id'),
            'agoraToken' => $token,
            'channelName' => $channelName,
            'uid' => $uid,
            'pusherKey' => config('broadcasting.connections.pusher.key'),
            'pusherCluster' => config('broadcasting.connections.pusher.options.cluster'),
        ]);
    }

    /**
     * Send a chat message to the room.
     */
    public function sendMessage(Request $request, $id)
    {
        $request->validate([
            'message' => 'required|string|max:1000',
        ]);

        broadcast(new LiveChatMessageSent(
            $request->message,
            $request->user(),
            $id
        ))->toOthers();

        return response()->json(['status' => 'Message sent!']);
    }
}
