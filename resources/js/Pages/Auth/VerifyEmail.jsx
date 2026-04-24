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
};

export default VerifyEmail;
