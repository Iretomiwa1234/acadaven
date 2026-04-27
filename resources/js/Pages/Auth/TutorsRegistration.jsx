import { useState } from "react";
import { router } from "@inertiajs/react";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";

import { Card, CardContent } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Textarea } from "../../components/ui/textarea";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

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
    {[0, 1, 2].map((i) => (
      <div
        key={i}
        className={`h-2 w-10 rounded-full ${i <= current
          ? "bg-primary"
          : "bg-muted"
          }`}
      />
    ))}
  </div>
);

const TutorRegistration = () => {
  const [step, setStep] = useState(0);

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    country: "",
    "Referral Code (optional)": "",
    bio: "",
    others: "",
    price: "",
  });

  const [selectedSubjects, setSelectedSubjects] =
    useState(["Mathematics"]);

  const update = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const toggleSubject = (subject) => {
    setSelectedSubjects((prev) =>
      prev.includes(subject)
        ? prev.filter((s) => s !== subject)
        : [...prev, subject]
    );
  };

  const canContinueStep1 =
    form.fullName &&
    form.email &&
    form.password &&
    form.country;

  const canContinueStep2 =
    form.bio &&
    selectedSubjects.length > 0 &&
    form.price;

  const goBack = () => {
    if (step > 0) {
      setStep(step - 1);
    } else {
      window.history.back();
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/50 px-4">
      <Card className="w-full max-w-lg rounded-2xl shadow-lg">
        <CardContent className="p-8">

          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <button
              type="button"
              onClick={goBack}
              className="text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>

            <ProgressBar current={step} />

            <span className="text-sm text-muted-foreground">
              Step {step + 1}/2
            </span>
          </div>

          <h1 className="text-2xl font-bold mb-1">
            Tutor Registration
          </h1>

          <p className="text-muted-foreground text-sm mb-8">
            {steps[step].label}
          </p>

          {/* STEP 1 */}
          {step === 0 && (
            <div className="space-y-5">

              <div className="space-y-2">
                <Label>Full Name</Label>
                <Input
                  value={form.fullName}
                  onChange={(e) =>
                    update(
                      "fullName",
                      e.target.value
                    )
                  }
                />
              </div>

              <div className="space-y-2">
                <Label>Email</Label>
                <Input
                  type="email"
                  value={form.email}
                  onChange={(e) =>
                    update(
                      "email",
                      e.target.value
                    )
                  }
                />
              </div>

              <div className="space-y-2">
                <Label>Password</Label>
                <Input
                  type="password"
                  value={form.password}
                  onChange={(e) =>
                    update(
                      "password",
                      e.target.value
                    )
                  }
                />
              </div>

              <div className="space-y-2">
                <Label>Country</Label>

                <Select
                  value={form.country}
                  onValueChange={(v) =>
                    update("country", v)
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select country" />
                  </SelectTrigger>

                  <SelectContent>
                    {countries.map((c) => (
                      <SelectItem
                        key={c}
                        value={c}
                      >
                        {c}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Referral Code (optional)</Label>
                <Input
                  value={form["Referral Code (optional)"]}
                  onChange={(e) =>
                    update("Referral Code (optional)", e.target.value)
                  }
                  placeholder="Enter referral code (optional)"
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

          {/* STEP 2 */}
          {step === 1 && (
            <div className="space-y-5">

              <div className="space-y-2">
                <Label>Bio</Label>

                <Textarea
                  rows={4}
                  value={form.bio}
                  onChange={(e) =>
                    update(
                      "bio",
                      e.target.value
                    )
                  }
                />
              </div>

              <div className="space-y-3">
                <Label>Subjects</Label>

                <div className="flex flex-wrap gap-2">
                  {subjectsList.map((subject) => {

                    const isSelected =
                      selectedSubjects.includes(subject);

                    return (
                      <button
                        key={subject}
                        type="button"
                        onClick={() =>
                          toggleSubject(subject)
                        }
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-sm ${isSelected
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-border bg-muted text-muted-foreground"
                          }`}
                      >
                        <Star className="h-3.5 w-3.5" />
                        {subject}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2">
                <Label>Other Subjects</Label>

                <Input
                  placeholder="Other subjects"
                  value={form.others}
                  onChange={(e) =>
                    update(
                      "others",
                      e.target.value
                    )
                  }
                />
              </div>

              <div className="space-y-2">
                <Label>Price per Session (NGN)</Label>

                <Input
                  type="number"
                  value={form.price}
                  onChange={(e) =>
                    update(
                      "price",
                      e.target.value
                    )
                  }
                />
              </div>

              <Button
                className="w-full"
                disabled={!canContinueStep2}
                onClick={() => setStep(2)}
              >
                Continue
                <ArrowRight className="h-4 w-4 ml-1" />
              </Button>

            </div>
          )}

          {/* STEP 3 */}
          {step === 2 && (
            <div className="flex flex-col items-center text-center">

              <p className="text-sm text-muted-foreground mb-2 self-start">
                You're all set, here!
              </p>

              <p className="text-sm text-muted-foreground mb-8 self-start">
                Your tutor account is ready to go.
              </p>

              <img
                src={successImage}
                alt="Registration complete"
                className="w-40 h-40 mb-8"
              />

              <Button
                className="w-full"
                onClick={() =>
                  router.visit("/")
                }
              >
                Get Started
                <ArrowRight className="h-4 w-4 ml-1" />
              </Button>

            </div>
          )}

        </CardContent>
      </Card>
    </div>
  );
};

export default TutorRegistration;