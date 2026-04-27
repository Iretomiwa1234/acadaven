import { useState } from "react";
import { router } from "@inertiajs/react";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { Card, CardContent } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

import successImage from "../../../assets/success-confetti.png";

const steps = [
    { label: "Personal Information" },
    { label: "Education Details" },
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
];

const educationLevels = [
    "High School",
    "Associate Degree",
    "Bachelor's Degree",
    "Master's Degree",
    "Doctorate",
];

const learningGoals = [
    "Career Change",
    "Skill Enhancement",
    "Academic Research",
    "Personal Development",
    "Certification Prep",
];

const timezones = [
    "UTC-05:00",
    "UTC+00:00",
    "UTC+01:00",
    "UTC+02:00",
    "UTC+03:00",
];

const ProgressBar = ({ current }) => (
    <div className="flex items-center gap-2">
        {[0, 1, 2].map((i) => (
            <div
                key={i}
                className={`h-2 w-10 rounded-full transition-colors ${i <= current ? "bg-primary" : "bg-muted"
                    }`}
            />
        ))}
    </div>
);

export default function StudentRegistration() {
    const [step, setStep] = useState(0);

    const [form, setForm] = useState({
        fullName: "",
        email: "",
        password: "",
        country: "",
        "Referral Code (optional)": "",
        educationLevel: "",
        learningGoal: "",
        timezone: "",
    });

    const updateField = (field, value) => {
        setForm((prev) => ({
            ...prev,
            [field]: value,
        }));
    };

    const canContinueStep1 =
        form.fullName &&
        form.email &&
        form.password &&
        form.country;

    const canContinueStep2 =
        form.educationLevel &&
        form.learningGoal &&
        form.timezone;

    return (
        <div className="min-h-screen flex items-center justify-center bg-muted/50 px-4">
            <Card className="w-full max-w-lg">
                <CardContent className="p-8">
                    {/* Header */}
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

                    <h1 className="text-2xl font-bold mb-2">
                        Student Registration
                    </h1>

                    <p className="text-sm text-muted-foreground mb-8">
                        {steps[step].label}
                    </p>

                    {/* STEP 1 */}
                    {step === 0 && (
                        <div className="space-y-5">
                            <div>
                                <Label>Full Name</Label>
                                <Input
                                    value={form.fullName}
                                    onChange={(e) =>
                                        updateField("fullName", e.target.value)
                                    }
                                    placeholder="Your name"
                                />
                            </div>

                            <div>
                                <Label>Email</Label>
                                <Input
                                    type="email"
                                    value={form.email}
                                    onChange={(e) =>
                                        updateField("email", e.target.value)
                                    }
                                    placeholder="you@example.com"
                                />
                            </div>

                            <div>
                                <Label>Password</Label>
                                <Input
                                    type="password"
                                    value={form.password}
                                    onChange={(e) =>
                                        updateField("password", e.target.value)
                                    }
                                    placeholder="********"
                                />
                            </div>

                            <div>
                                <Label>Country</Label>

                                <Select
                                    value={form.country}
                                    onValueChange={(value) =>
                                        updateField("country", value)
                                    }
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select Country" />
                                    </SelectTrigger>

                                    <SelectContent>
                                        {countries.map((country) => (
                                            <SelectItem
                                                key={country}
                                                value={country}
                                            >
                                                {country}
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
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                        </div>
                    )}

                    {/* STEP 2 */}
                    {step === 1 && (
                        <div className="space-y-5">
                            <div>
                                <Label>Education Level</Label>

                                <Select
                                    value={form.educationLevel}
                                    onValueChange={(value) =>
                                        updateField("educationLevel", value)
                                    }
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select Level" />
                                    </SelectTrigger>

                                    <SelectContent>
                                        {educationLevels.map((level) => (
                                            <SelectItem
                                                key={level}
                                                value={level}
                                            >
                                                {level}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            <div>
                                <Label>Learning Goal</Label>

                                <Select
                                    value={form.learningGoal}
                                    onValueChange={(value) =>
                                        updateField("learningGoal", value)
                                    }
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select Goal" />
                                    </SelectTrigger>

                                    <SelectContent>
                                        {learningGoals.map((goal) => (
                                            <SelectItem
                                                key={goal}
                                                value={goal}
                                            >
                                                {goal}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            <div>
                                <Label>Timezone</Label>

                                <Select
                                    value={form.timezone}
                                    onValueChange={(value) =>
                                        updateField("timezone", value)
                                    }
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select Timezone" />
                                    </SelectTrigger>

                                    <SelectContent>
                                        {timezones.map((zone) => (
                                            <SelectItem
                                                key={zone}
                                                value={zone}
                                            >
                                                {zone}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            <Button
                                className="w-full"
                                disabled={!canContinueStep2}
                                onClick={() => setStep(3)}
                            >
                                Continue
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                        </div>
                    )}

                    {/* STEP 3 */}
                    {step === 2 && (
                        <div className="flex flex-col items-center text-center">
                            <p className="text-sm text-muted-foreground mb-2 self-start">
                                You're all set!
                            </p>

                            <p className="text-sm text-muted-foreground mb-8 self-start">
                                Your student account is ready to go.
                            </p>

                            <img
                                src={successImage}
                                alt="Registration complete"
                                className="w-40 h-40 mb-8"
                            />

                            <Button
                                className="w-full"
                                onClick={() => router.visit("/")}
                            >
                                Get Started
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}