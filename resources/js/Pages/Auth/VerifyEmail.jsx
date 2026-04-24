import { useState } from "react";
import { router } from "@inertiajs/react";

import { Button } from "@/Components/ui/button";
import { Card, CardContent } from "@/Components/ui/card";
import {
    InputOTP,
    InputOTPGroup,
    InputOTPSlot
} from "@/Components/ui/input-otp";

const VerifyEmail = () => {
    const [otp, setOtp] = useState("");

    const handleVerify = (e) => {
        e.preventDefault();
        router.visit("/reset-password");
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-[#F5F5F5] p-4">
            <Card className="w-full max-w-md rounded-2xl bg-white shadow-md">
                <CardContent className="px-10 py-12 text-center space-y-8">

                    {/* Title + Subtitle */}
                    <div className="space-y-2">
                        <h1 className="text-2xl font-semibold text-[#1F1F1F]">
                            Verify Account
                        </h1>
                        <p className="text-sm text-[#6B7280] leading-relaxed">
                            We have sent an email to your email account <br />
                            with a verification code!
                        </p>
                    </div>

                    <form onSubmit={handleVerify} className="space-y-6">

                        {/* OTP */}
                        <div className="flex justify-center">
                            <InputOTP
                                maxLength={6}
                                value={otp}
                                onChange={setOtp}
                            >
                                <InputOTPGroup className="gap-3">
                                    {[...Array(6)].map((_, i) => (
                                        <InputOTPSlot
                                            key={i}
                                            index={i}
                                            className="w-12 h-12 font-bold text-xl rounded-md border border-[#E5E7EB]  focus:border-[#22C55E] focus:ring-1 focus:ring-[#22C55E]"
                                        />
                                    ))}
                                </InputOTPGroup>
                            </InputOTP>
                        </div>

                        {/* Resend */}
                        <p className="text-sm text-[#22C55E] cursor-pointer hover:underline">
                            resend code
                        </p>

                        {/* Button */}
                        <Button
                            type="submit"
                            className="w-full h-11 bg-[#E5E7EB] text-[#9CA3AF] hover:bg-[#E5E7EB]"
                            disabled={otp.length < 6}
                        >
                            Verify Account
                        </Button>

                    </form>

                </CardContent>
            </Card>
        </div>
    );
};

export default VerifyEmail;
