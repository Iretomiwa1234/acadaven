<?php

use Illuminate\Support\Facades\Broadcast;

Broadcast::channel('App.Models.User.{id}', function ($user, $id) {
    return (int) $user->id === (int) $id;
});

Broadcast::channel('live-class.{classId}', function ($user, $classId) {
    // For now, allow any authenticated user. 
    // In production, check if student/tutor is assigned to this class.
    return true; 
});
