<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <style>
        body { font-family: 'Helvetica Neue', Arial, sans-serif; background: #f7f9f7; margin: 0; padding: 40px 20px; color: #333; }
        .container { max-width: 560px; margin: 0 auto; background: #fff; border-radius: 12px; overflow: hidden; box-shadow: 0 2px 12px rgba(0,0,0,0.06); }
        .header { background: #1E9060; padding: 30px; text-align: center; }
        .header img { height: 36px; }
        .header h1 { color: #fff; font-size: 20px; margin: 12px 0 0; font-weight: 500; }
        .body { padding: 32px; }
        .body p { font-size: 15px; line-height: 1.7; color: #404944; margin: 0 0 16px; }
        .referral-box { background: #f0faf4; border: 1px solid #c5e8d5; border-radius: 8px; padding: 20px; text-align: center; margin: 24px 0; }
        .referral-box .label { font-size: 12px; text-transform: uppercase; letter-spacing: 1px; color: #888; margin-bottom: 8px; }
        .referral-box .link { font-size: 16px; font-weight: 600; color: #1E9060; word-break: break-all; }
        .cta { display: inline-block; background: #1E9060; color: #fff; padding: 12px 28px; border-radius: 6px; text-decoration: none; font-size: 14px; font-weight: 500; }
        .footer { text-align: center; padding: 20px 32px; font-size: 12px; color: #999; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>You're on the Waitlist! 🎉</h1>
        </div>
        <div class="body">
            <p>Hi{{ $entry->name ? ' ' . $entry->name : '' }},</p>
            <p>Thank you for joining the Acadaven waitlist. We're building something incredible and you'll be among the first to experience it.</p>
            <p>Share your unique referral link with friends and family to move up the queue and get early access:</p>

            <div class="referral-box">
                <div class="label">Your Referral Link</div>
                <div class="link">{{ $referralLink }}</div>
            </div>

            <p style="text-align: center;">
                <a href="{{ $referralLink }}" class="cta">Share & Move Up</a>
            </p>

            <p>Every friend who joins using your link moves you closer to the top. The more you share, the sooner you get access!</p>

            <p>— The Acadaven Team</p>
        </div>
        <div class="footer">
            &copy; {{ date('Y') }} Acadaven. All rights reserved.
        </div>
    </div>
</body>
</html>
