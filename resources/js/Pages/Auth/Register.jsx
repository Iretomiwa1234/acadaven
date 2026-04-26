import { useState } from "react";
<<<<<<< Updated upstream
import { Eye, EyeOff } from "lucide-react";
import { Head, Link, useForm } from "@inertiajs/react";

import { Button } from "@/Components/ui/button";
import { Input } from "@/Components/ui/input";
import { Label } from "@/Components/ui/label";
import { Card, CardContent } from "@/Components/ui/card";

import acadavenLogo from "../../../assets/acadaven-logo.png";

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const { data, setData, post, processing, errors, reset } = useForm({
    name: "",
    email: "",
    password: "",
    password_confirmation: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    post(route("register"), {
      onFinish: () => reset("password", "password_confirmation"),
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
      <Head title="Register" />
      <Card className="w-full max-w-md shadow-lg border-0">
        <CardContent className="px-8 py-8 space-y-6">
          <div className="flex flex-col items-center">
            <img
              src={acadavenLogo}
              alt="Acadaven"
              width={120}
              height={120}
              className="mb-4"
            />
          </div>

          <div className="text-center space-y-1">
            <h1 className="text-2xl font-bold text-card-foreground">
              Create an Account
            </h1>
            <p className="text-muted-foreground text-sm">
              Join Acadaven to start learning
            </p>
          </div>

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                placeholder="John Doe"
                value={data.name}
                onChange={(e) => setData("name", e.target.value)}
                required
              />
              {errors.name && (
                <p className="text-sm text-destructive">{errors.name}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                placeholder="name@email.com"
                value={data.email}
                onChange={(e) => setData("email", e.target.value)}
                required
              />
              {errors.email && (
                <p className="text-sm text-destructive">{errors.email}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter Password"
                  value={data.password}
                  onChange={(e) => setData("password", e.target.value)}
                  required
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

            <div className="space-y-2">
              <Label htmlFor="password_confirmation">Confirm Password</Label>
              <div className="relative">
                <Input
                  id="password_confirmation"
                  type={showConfirm ? "text" : "password"}
                  placeholder="Confirm Password"
                  value={data.password_confirmation}
                  onChange={(e) =>
                    setData("password_confirmation", e.target.value)
                  }
                  required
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
                <p className="text-sm text-destructive">
                  {errors.password_confirmation}
                </p>
              )}
            </div>

            <Button
              type="submit"
              className="w-full text-base py-5"
              disabled={processing}
            >
              {processing ? "Creating Account..." : "Sign Up"}
            </Button>
          </form>

          <p className="text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link
              href={route("login")}
              className="text-primary font-medium hover:underline"
            >
              Sign In
            </Link>
          </p>

          <div className="flex items-center gap-3">
            <div className="h-px flex-1 bg-border" />
            <span className="text-xs text-muted-foreground uppercase">or</span>
            <div className="h-px flex-1 bg-border" />
          </div>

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

          <p className="text-center text-xs text-muted-foreground">
            By signing up, you agree to our{" "}
            <a
              href="#"
              className="text-primary hover:underline"
            >
              Terms
            </a>{" "}
            and{" "}
            <a
              href="#"
              className="text-primary hover:underline"
            >
              Privacy Policy
            </a>
            .
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default Register;
=======
import { Card, CardContent } from "@/components/ui/card";
import { GraduationCap, BookOpen } from "lucide-react";
import { router, Link } from "@inertiajs/react";
import acadavenLogo from "../../../assets/acadaven-logo.png";

const roles = [
    {
        id: "student",
        label: "Student",
        description: "Find tutors, take courses, practice exams.",
        icon: GraduationCap,
        path: "student-registration",
    },
    {
        id: "tutor",
        label: "Tutor",
        description: "Teach students, create courses, earn money.",
        icon: BookOpen,
        path: "tutor-registration",
    },
];

const Register = () => {
    const [selected, setSelected] = useState(null);

    // Inertia navigation
    const navigate = (path) => {
        router.visit(path);
    };

    const handleSelect = (role) => {
        setSelected(role.id);

        setTimeout(() => {
            navigate(role.path);
        }, 300);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-muted/50 px-4">
            <Card className="w-full max-w-lg rounded-2xl shadow-lg border-0">
                <CardContent className="p-8 flex flex-col items-center">

                    {/* Logo */}
                    <img
                        src={acadavenLogo}
                        alt="Acadaven"
                        width={120} height={120}
                        className="mb-4"
                    />

                    {/* Heading */}
                    <h1 className="text-2xl md:text-3xl font-black mb-2 text-center">
                        Join Acadaven!
                    </h1>

                    <p className="text-muted-foreground text-sm text-center mb-8">
                        Choose how you'd like to use the platform
                    </p>

                    {/* Role Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full mb-8">
                        {roles.map((role) => {
                            const Icon = role.icon;
                            const isSelected = selected === role.id;

                            return (
                                <button
                                    key={role.id}
                                    type="button"
                                    onClick={() => handleSelect(role)}
                                    className={`flex flex-col items-center justify-center rounded-2xl border-2 p-6 transition-all duration-300 hover:shadow-md ${isSelected
                                        ? "border-primary bg-primary/5 scale-[1.02]"
                                        : "border-border bg-card"
                                        }`}
                                >
                                    <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center mb-4">
                                        <Icon className="h-8 w-8 text-muted-foreground" />
                                    </div>

                                    <span className="font-bold text-base mb-2">
                                        {role.label}
                                    </span>

                                    <span className="text-muted-foreground text-xs text-center leading-relaxed">
                                        {role.description}
                                    </span>
                                </button>
                            );
                        })}
                    </div>

                    {/* Sign In */}
                    <p className="text-sm text-muted-foreground text-center">
                        Already have an account?{" "}
                        <Link
                            href="/login"
                            className="text-primary font-medium hover:underline"
                        >
                            Sign In
                        </Link>
                    </p>

                </CardContent>
            </Card>
        </div>
    );
};

export default Register;
>>>>>>> Stashed changes
