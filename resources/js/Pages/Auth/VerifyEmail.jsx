import { Head, useForm } from "@inertiajs/react";

import { Button } from "@/Components/ui/button";
import { Card, CardContent } from "@/Components/ui/card";

const VerifyEmail = ({ status }) => {
  const { post, processing } = useForm({});

  const handleResend = (e) => {
    e.preventDefault();
    post(route("verification.send"));
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F5F5F5] p-4">
      <Head title="Verify Email" />
      <Card className="w-full max-w-md rounded-2xl bg-white shadow-md">
        <CardContent className="px-10 py-12 text-center space-y-8">

<<<<<<< Updated upstream
          <div className="space-y-2">
            <h1 className="text-2xl font-semibold text-[#1F1F1F]">
              Verify Your Email
            </h1>
            <p className="text-sm text-[#6B7280] leading-relaxed">
              We've sent a verification link to your email address.
              <br />
              Please check your inbox and click the link to verify.
            </p>
          </div>

          {status === "verification-link-sent" && (
            <div className="text-sm font-medium text-green-600">
              A new verification link has been sent to your email address.
            </div>
          )}

          <form onSubmit={handleResend} className="space-y-6">
            <Button
              type="submit"
              className="w-full h-11"
              disabled={processing}
            >
              {processing ? "Sending..." : "Resend Verification Email"}
            </Button>
          </form>

        </CardContent>
      </Card>
    </div>
  );
=======
                    {/* Title + Subtitle */}
                    \                        <h1 className="text-2xl font-semibold text-[#1F1F1F]">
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
        </div >
    );
>>>>>>> Stashed changes
};

export default VerifyEmail;
