import { useState } from "react";
import { Card, CardContent } from "../../Components/ui/card";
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
