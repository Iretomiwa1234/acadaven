import { Head, useForm } from "@inertiajs/react";
import { useState } from "react";

import { Button } from "@/Components/ui/button";
import { Card, CardContent } from "@/Components/ui/card";

import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "../../Components/ui/input-otp";

const VerifyEmail = ({ status }) => {
  const { data, setData, post, processing, errors } = useForm({
    otp: "",
  });

  const handleVerify = (e) => {
    e.preventDefault();
    post(route("verification.verify"));
  };

  const handleResend = (e) => {
    e.preventDefault();
    post(route("verification.send"));
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F5F5F5] p-4">
      <Head title="Verify Email" />

      <Card className="w-full max-w-md rounded-2xl bg-white shadow-md">
        <CardContent className="px-10 py-12 text-center space-y-8">

          {/* Title */}
          <div className="space-y-2">
            <h1 className="text-2xl font-semibold text-[#1F1F1F]">
              Verify Account
            </h1>
            <p className="text-sm text-[#6B7280] leading-relaxed">
              We have sent an email to your account <br />
              with a verification code!
            </p>
            {status === 'verification-link-sent' && (
              <div className="mb-4 font-medium text-sm text-green-600">
                A new verification code has been sent to your email address.
              </div>
            )}
          </div>

          {/* FORM */}
          <form onSubmit={handleVerify} className="space-y-6">

            {/* OTP */}
            <div className="flex flex-col items-center justify-center space-y-2">
              <InputOTP maxLength={6} value={data.otp} onChange={(val) => setData("otp", val)}>
                <InputOTPGroup className="gap-3">
                  {[...Array(6)].map((_, i) => (
                    <InputOTPSlot
                      key={i}
                      index={i}
                      className="w-12 h-12 font-bold text-xl rounded-md border border-[#E5E7EB] focus:border-[#22C55E] focus:ring-1 focus:ring-[#22C55E]"
                    />
                  ))}
                </InputOTPGroup>
              </InputOTP>
              {errors.otp && (
                <p className="text-sm text-red-500 mt-2">{errors.otp}</p>
              )}
            </div>

            {/* Resend */}
            <button
              type="button"
              onClick={handleResend}
              className="text-sm text-[#22C55E] hover:underline"
            >
              Resend code
            </button>

            {/* Button */}
            <Button
              type="submit"
              className={`w-full h-11 ${data.otp.length === 6 ? 'bg-[#22C55E] text-white hover:bg-[#1ea34d]' : 'bg-[#E5E7EB] text-[#9CA3AF]'}`}
              disabled={data.otp.length < 6 || processing}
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