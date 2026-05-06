import { useState, useEffect } from "react";
import { router, useForm, usePage } from "@inertiajs/react";
import { ArrowLeft, ArrowRight, Star, Loader2, Eye, EyeOff } from "lucide-react";

import { Card, CardContent } from "@/Components/ui/card";
import { Button } from "@/Components/ui/button";
import { Input } from "@/Components/ui/input";
import { Label } from "@/Components/ui/label";
import { Textarea } from "@/Components/ui/textarea";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/Components/ui/select";

import successImage from "../../../assets/success-confetti.png";

const steps = [
  { label: "Personal information" },
  { label: "Professional details" },
  { label: "Complete" },
];

const countries = [
  "United States",
  "United Kingdom",
  "Canada",
  "Australia",
  "Nigeria",
  "India",
  "Germany",
  "France",
  "Brazil",
  "South Africa",
  "Kenya",
  "Ghana",
  "Egypt",
  "Japan",
  "China",
];

const subjectsList = [
  "Mathematics",
  "Physics",
  "Chemistry",
  "Biology",
  "English",
  "History",
  "Geography",
  "Computer Science",
  "Economics",
  "Literature",
];

const ProgressBar = ({ current }) => (
  <div className="flex items-center gap-1.5">
    {[0, 1].map((i) => (
      <div
        key={i}
        className={`h-2 w-12 rounded-full ${i <= current ? "bg-primary" : "bg-muted"
          }`}
      />
    ))}
  </div>
);

export default function TutorRegistration() {
  const [step, setStep] = useState(0);
  const [showPassword, setShowPassword] = useState(false);
  const { props } = usePage();

  useEffect(() => {
    if (props.success) {
      setStep(2);
    }
  }, [props.success]);

  const { data, setData, post, processing, errors } = useForm({
    fullName: "",
    email: "",
    password: "",
    country: "",
    referralCode: "",
    bio: "",
    others: "",
    price: "",
    subjects: ["Mathematics"],
  });

  const update = (field, value) => {
    setData(field, value);
  };

  const toggleSubject = (subject) => {
    const currentSubjects = data.subjects;
    const newSubjects = currentSubjects.includes(subject)
      ? currentSubjects.filter((s) => s !== subject)
      : [...currentSubjects, subject];
    setData("subjects", newSubjects);
  };

  const submit = () => {
    post('/tutor-register', {
      onSuccess: () => setStep(2),
    });
  };

  const canContinueStep1 =
    data.fullName && data.email && data.password && data.country;

  const canContinueStep2 =
    data.bio && data.subjects.length > 0 && data.price;

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/50 px-4">
      <Card className="w-full max-w-lg rounded-2xl shadow-lg">
        <CardContent className="p-8">

          {/* Header - Only show for step 0 and 1 */}
          {step < 2 && (
            <div className="flex items-center justify-between mb-8">
              <button
                onClick={() =>
                  step > 0 ? setStep(step - 1) : window.history.back()
                }
                className="text-muted-foreground hover:text-foreground"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>

              <ProgressBar current={step} />

              <span className="text-sm text-muted-foreground">
                Step {step + 1}/2
              </span>
            </div>
          )}

          {/* Final step header placeholder */}
          {step === 2 && (
            <div className="h-5 mb-8" />
          )}

          <h1 className="text-2xl font-bold mb-1">
            Tutor Registration
          </h1>

          <p className="text-muted-foreground text-sm mb-8">
            {steps[step].label}
          </p>

          {/* STEP 1: Personal Info */}
          {step === 0 && (
            <div className="space-y-5">

              <div className="space-y-2">
                <Label>Full Name</Label>
                <Input
                  value={data.fullName}
                  onChange={(e) =>
                    update("fullName", e.target.value)
                  }
                />
                {errors.fullName && <p className="text-xs text-destructive mt-1">{errors.fullName}</p>}
              </div>

              <div className="space-y-2">
                <Label>Email</Label>
                <Input
                  value={data.email}
                  onChange={(e) =>
                    update("email", e.target.value)
                  }
                />
                {errors.email && <p className="text-xs text-destructive mt-1">{errors.email}</p>}
              </div>

              <div className="space-y-2">
                <Label>Password</Label>
                <div className="relative">
                  <Input
                    type={showPassword ? "text" : "password"}
                    value={data.password}
                    onChange={(e) =>
                      update("password", e.target.value)
                    }
                    className="pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
                {errors.password && <p className="text-xs text-destructive mt-1">{errors.password}</p>}
              </div>

              <div className="space-y-2">
                <Label>Country</Label>

                <Select
                  value={data.country}
                  onValueChange={(v) =>
                    update("country", v)
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select country" />
                  </SelectTrigger>

                  <SelectContent>
                    {countries.map((c) => (
                      <SelectItem key={c} value={c}>
                        {c}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.country && <p className="text-xs text-destructive mt-1">{errors.country}</p>}
              </div>

              <div className="space-y-2">
                <Label>Referral Code (optional)</Label>
                <Input
                  value={data.referralCode}
                  onChange={(e) =>
                    update("referralCode", e.target.value)
                  }
                />
              </div>

              <Button
                className="w-full"
                disabled={!canContinueStep1}
                onClick={() => setStep(1)}
              >
                Continue
                <ArrowRight className="h-4 w-4 ml-1" />
              </Button>

            </div>
          )}

          {/* STEP 2: Professional Details */}
          {step === 1 && (
            <div className="space-y-5">

              <div className="space-y-2">
                <Label>Bio</Label>
                <Textarea
                  rows={4}
                  value={data.bio}
                  onChange={(e) =>
                    update("bio", e.target.value)
                  }
                />
                {errors.bio && <p className="text-xs text-destructive mt-1">{errors.bio}</p>}
              </div>

              <div className="space-y-3">
                <Label>Subjects</Label>

                <div className="flex flex-wrap gap-2">
                  {subjectsList.map((subject) => {
                    const isSelected =
                      data.subjects.includes(subject);

                    return (
                      <button
                        key={subject}
                        type="button"
                        onClick={() =>
                          toggleSubject(subject)
                        }
                        className={`px-3 py-1.5 rounded-full border text-sm ${isSelected
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-border bg-muted text-muted-foreground"
                          }`}
                      >
                        <Star className="h-3 w-3 inline mr-1" />
                        {subject}
                      </button>
                    );
                  })}
                </div>
                {errors.subjects && <p className="text-xs text-destructive mt-1">{errors.subjects}</p>}
              </div>

              <div className="space-y-2">
                <Label>Other Subjects</Label>
                <Input
                  value={data.others}
                  onChange={(e) =>
                    update("others", e.target.value)
                  }
                />
              </div>

              <div className="space-y-2">
                <Label>Price per Session (NGN)</Label>
                <Input
                  type="number"
                  value={data.price}
                  onChange={(e) =>
                    update("price", e.target.value)
                  }
                />
                {errors.price && <p className="text-xs text-destructive mt-1">{errors.price}</p>}
              </div>

              <Button
                className="w-full"
                disabled={!canContinueStep2 || processing}
                onClick={submit}
              >
                {processing ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Creating Account...
                  </>
                ) : (
                  <>
                    Submit
                    <ArrowRight className="h-4 w-4 ml-1" />
                  </>
                )}
              </Button>

            </div>
          )}

          {/* STEP 3: Welcome Screen */}
          {step === 2 && (
            <div className="flex flex-col items-center text-center">

              <p className="text-sm text-muted-foreground mb-2 self-start">
                You're all set!
              </p>

              <p className="text-sm text-muted-foreground mb-8 self-start">
                Your tutor account is ready to go.
              </p>

              <img
                src={successImage}
                alt="Success"
                className="w-40 h-40 mb-8"
              />

              <Button
                className="w-full"
                onClick={() => router.visit(`/loader?next=/tutor/settings&signup=1&name=${encodeURIComponent(data.fullName)}`)}
              >
                My Dashboard
                <ArrowRight className="h-4 w-4 ml-1" />
              </Button>

            </div>
          )}

        </CardContent>
      </Card>
    </div>
  );
}