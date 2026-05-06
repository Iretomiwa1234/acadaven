<?php

namespace App\Services;

use TaylanUnutmaz\AgoraTokenBuilder\RtcTokenBuilder;

class AgoraTokenService
{
    /**
     * Generate a real Agora RTC Token.
     */
    public function generateToken(string $channelName, int $uid): string
    {
        $appId = config('services.agora.app_id');
        $appCertificate = config('services.agora.app_certificate');
        
        if (empty($appId) || empty($appCertificate)) {
            // If keys are missing, we return an empty string. 
            // Agora only works without a token if "App Certificate" is disabled in their console.
            return "";
        }

        // Set role as Publisher by default for classroom interaction
        $role = RtcTokenBuilder::RolePublisher;
        
        // Token expiration time (24 hours)
        $expireTimeInSeconds = 86400;
        $currentTimestamp = (new \DateTime("now", new \DateTimeZone('UTC')))->getTimestamp();
        $privilegeExpiredTs = $currentTimestamp + $expireTimeInSeconds;

        return RtcTokenBuilder::buildTokenWithUid(
            $appId, 
            $appCertificate, 
            $channelName, 
            $uid, 
            $role, 
            $privilegeExpiredTs
        );
    }
}
