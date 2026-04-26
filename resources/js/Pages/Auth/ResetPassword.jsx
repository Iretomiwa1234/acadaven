import { useState } from "react";
<<<<<<< Updated upstream
import { Eye, EyeOff, ArrowRight } from "lucide-react";
import { Head, useForm } from "@inertiajs/react";
import { Button } from "@/Components/ui/button";
import { Input } from "@/Components/ui/input";
import { Label } from "@/Components/ui/label";
import { Card, CardContent } from "@/Components/ui/card";

const ResetPassword = ({ token, email }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const { data, setData, post, processing, errors, reset } = useForm({
    token: token,
    email: email,
    password: "",
    password_confirmation: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    post(route("password.store"), {
      onFinish: () => reset("password", "password_confirmation"),
    });
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <Head title="Reset Password" />
      <Card className="w-full max-w-md shadow-lg border-0">
=======
import { Eye, EyeOff, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";

const ResetPassword = () => {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const hasMinLength = password.length >= 8;
  const hasUpperCase = /[A-Z]/.test(password);
  const hasNumber = /\d/.test(password);
  const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);

  const passwordsMatch =
    password &&
    confirmPassword &&
    password === confirmPassword;

  const isValidPassword =
    hasMinLength &&
    hasUpperCase &&
    hasNumber &&
    hasSpecialChar;

  const canSubmit =
    isValidPassword &&
    passwordsMatch &&
    !loading;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!canSubmit) return;

    try {
      setLoading(true);

      await new Promise((resolve) =>
        setTimeout(resolve, 1500)
      );

      setSuccess(true);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="flex min-h-screen items-center justify-center p-4">
        <Card className="w-full max-w-md shadow-lg border-0">
          <CardContent className="px-8 py-10 text-center space-y-4">
            <CheckCircle2 className="mx-auto h-14 w-14" />

            <h1 className="text-2xl font-black">
              Password Reset Successful
            </h1>

            <p className="text-muted-foreground text-sm">
              Your password has been updated successfully.
            </p>

            <Button className="w-full">
              Continue to Login
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-lg border-0 rounded-2xl">
>>>>>>> Stashed changes
        <CardContent className="px-8 py-10 space-y-6">

          <div className="text-center space-y-2">
            <h1 className="text-2xl font-black">
              Reset Password
            </h1>

            <p className="text-muted-foreground text-sm">
              Set your new password to login into your account.
            </p>
          </div>

<<<<<<< Updated upstream
          <form className="space-y-4" onSubmit={handleSubmit}>
            {/* Email */}
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={data.email}
                onChange={(e) => setData("email", e.target.value)}
              />
              {errors.email && (
                <p className="text-sm text-destructive">{errors.email}</p>
              )}
            </div>

            {/* Password */}
=======
          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >

>>>>>>> Stashed changes
            <div className="space-y-2">
              <Label htmlFor="password">
                New Password
              </Label>

              <div className="relative">
                <Input
                  id="password"
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  placeholder="Enter Password"
<<<<<<< Updated upstream
                  value={data.password}
                  onChange={(e) => setData("password", e.target.value)}
=======
                  value={password}
                  onChange={(e) =>
                    setPassword(
                      e.target.value
                    )
                  }
>>>>>>> Stashed changes
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword(
                      !showPassword
                    )
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                >
                  {showPassword
                    ? <EyeOff size={18} />
                    : <Eye size={18} />
                  }
                </button>
              </div>
              {errors.password && (
                <p className="text-sm text-destructive">{errors.password}</p>
              )}
            </div>

<<<<<<< Updated upstream
            {/* Confirm Password */}
            <div className="space-y-2">
              <Label htmlFor="password_confirmation">Confirm Password</Label>
              <div className="relative">
                <Input
                  id="password_confirmation"
                  type={showConfirm ? "text" : "password"}
                  placeholder="Confirm Password"
                  value={data.password_confirmation}
                  onChange={(e) => setData("password_confirmation", e.target.value)}
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  onClick={() => setShowConfirm(!showConfirm)}
                >
                  {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.password_confirmation && (
                <p className="text-sm text-destructive">{errors.password_confirmation}</p>
              )}
            </div>

            <Button type="submit" className="w-full text-base py-5 gap-2" disabled={processing}>
              {processing ? "Resetting..." : "Reset Password"} <ArrowRight size={18} />
=======
            <div className="space-y-2">
              <Label htmlFor="confirmPassword">
                Confirm Password
              </Label>

              <div className="relative">
                <Input
                  id="confirmPassword"
                  type={
                    showConfirmPassword
                      ? "text"
                      : "password"
                  }
                  value={confirmPassword}
                  onChange={(e) =>
                    setConfirmPassword(
                      e.target.value
                    )
                  }
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword(
                      !showConfirmPassword
                    )
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                >
                  {showConfirmPassword
                    ? <EyeOff size={18} />
                    : <Eye size={18} />
                  }
                </button>
              </div>
            </div>

            <div className="border rounded-xl p-4 text-sm space-y-2">
              <p>• At least 8 characters</p>
              <p>• One uppercase letter</p>
              <p>• One number</p>
              <p>• One special character</p>

              {confirmPassword &&
                !passwordsMatch && (
                  <p>
                    Passwords do not match
                  </p>
                )}
            </div>

            <Button
              type="submit"
              disabled={!canSubmit}
              className="w-full py-5 gap-2"
            >
              {loading
                ? "Resetting..."
                : (
                  <>
                    Reset Password
                    <ArrowRight size={18} />
                  </>
                )}
>>>>>>> Stashed changes
            </Button>

          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default ResetPassword;