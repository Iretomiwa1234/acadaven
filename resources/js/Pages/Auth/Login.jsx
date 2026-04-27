import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Head, Link, useForm } from "@inertiajs/react";

import { Button } from "../../Components/ui/button";
import { Input } from "../../Components/ui/input";
import { Label } from "../../Components/ui/label";
import { Card, CardContent } from "../../Components/ui/card";

import acadavenLogo from "../../../assets/acadaven-logo.png";

const Login = ({ canResetPassword, status }) => {
  const [showPassword, setShowPassword] = useState(false);

  const { data, setData, post, processing, errors, reset } = useForm({
    email: "",
    password: "",
    remember: false,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    post(route("login"), {
      onFinish: () => reset("password"),
    });
  };

  const GoogleIcon = () => (
    <svg width="18" height="18" viewBox="0 0 48 48">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C33.1 6.1 28.8 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.7-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.6 16 18.9 12 24 12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C33.1 6.1 28.8 4 24 4c-7.3 0-13.5 4.1-17.7 10.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.1C29.3 35.8 26.8 36.8 24 36.8c-5.3 0-9.7-3.3-11.3-7.9l-6.5 5C10.3 40.3 16.7 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-1.1 3-3.4 5.3-6.2 6.8l6.2 5.1C38.9 36.9 44 31 44 24c0-1.3-.1-2.7-.4-3.5z" />
    </svg>
  );

  const FacebookIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="#1877F2">
      <path d="M22 12a10 10 0 1 0-11.5 9.9v-7H8v-3h2.5V9.5c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.4H15c-1.2 0-1.6.8-1.6 1.6V12H18l-.5 3h-3.1v7A10 10 0 0 0 22 12z" />
    </svg>
  );

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <Head title="Login" />
      <Card className="w-full max-w-md shadow-lg border-0">
        <CardContent className="px-8 py-8 space-y-6">

          {/* Logo */}
          <div className="flex flex-col items-center">
            <img src={acadavenLogo} alt="Acadaven" width={120} height={120} />
          </div>

          {/* Heading */}
          <div className="text-center space-y-1">
            <h1 className="text-2xl font-bold text-card-foreground">
              Welcome to Acadaven!
            </h1>
            <p className="text-muted-foreground text-sm">
              Sign in to continue learning
            </p>
          </div>

          {/* Status message (e.g. password reset success) */}
          {status && (
            <div className="text-sm font-medium text-green-600 text-center">
              {status}
            </div>
          )}

          {/* Form */}
          <form className="space-y-4" onSubmit={handleSubmit}>

            {/* Email */}
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                placeholder="name@email.com"
                value={data.email}
                onChange={(e) => setData("email", e.target.value)}
              />
              {errors.email && (
                <p className="text-sm text-destructive">{errors.email}</p>
              )}
            </div>

            {/* Password */}
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>

              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter Password"
                  value={data.password}
                  onChange={(e) => setData("password", e.target.value)}
                />

                <button
                  type="button"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.password && (
                <p className="text-sm text-destructive">{errors.password}</p>
              )}
            </div>

            {/* Forgot Password */}
            {canResetPassword && (
              <div className="flex justify-end">
                <Link href={route("password.request")} className="text-sm text-primary hover:underline">
                  Forgot Password?
                </Link>
              </div>
            )}

            {/* Submit */}
            <Button type="submit" className="w-full text-base py-5" disabled={processing}>
              {processing ? "Signing In..." : "Sign In"}
            </Button>
          </form>

          {/* Sign up */}
          <p className="text-center text-sm text-muted-foreground">
            Don't have an account?{" "}
            <Link href={route("register")} className="text-primary font-medium hover:underline">
              Sign Up
            </Link>
          </p>

          {/* Divider */}
          <div className="flex items-center gap-3">
            <div className="h-px flex-1 bg-border" />
            <span className="text-xs text-muted-foreground uppercase">or</span>
            <div className="h-px flex-1 bg-border" />
          </div>

          {/* Social Login */}
          <div className="space-y-3">

            <Button
              type="button"
              variant="outline"
              className="w-full flex items-center justify-center gap-3 py-5"
              asChild
            >
              <a href={route("social.redirect", "google")}>
                <GoogleIcon />
                Continue with Google
              </a>
            </Button>

            <Button
              type="button"
              variant="outline"
              className="w-full flex items-center justify-center gap-3 py-5 text-blue-600"
              asChild
            >
              <a href={route("social.redirect", "facebook")}>
                <FacebookIcon />
                Continue with Facebook
              </a>
            </Button>

          </div>

          {/* Terms */}
          <p className="text-center text-xs text-muted-foreground">
            By signing in, you agree to our{" "}
            <a href="#" className="text-primary hover:underline">Terms</a>{" "}
            and{" "}
            <a href="#" className="text-primary hover:underline">Privacy Policy</a>.
          </p>

        </CardContent>
      </Card>
    </div>
  );
};

export default Login;
