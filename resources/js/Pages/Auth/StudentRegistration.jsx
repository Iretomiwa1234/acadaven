import { useState, useEffect } from "react";
import { router, useForm, usePage } from "@inertiajs/react";
import { ArrowLeft, ArrowRight, Loader2, Eye, EyeOff } from "lucide-react";

import { Card, CardContent } from "@/Components/ui/card";
import { Button } from "@/Components/ui/button";
import { Input } from "@/Components/ui/input";
import { Label } from "@/Components/ui/label";

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/Components/ui/select";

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
        {[0, 1].map((i) => (
            <div
                key={i}
                className={`h-2 w-12 rounded-full transition-colors ${i <= current ? "bg-primary" : "bg-muted"
                    }`}
            />
        ))}
    </div>
);

export default function StudentRegistration() {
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
        educationLevel: "",
        learningGoal: "",
        timezone: "",
    });

    const updateField = (field, value) => {
        setData(field, value);
    };

    const submit = () => {
        post('/student-register', {
            onSuccess: () => setStep(2),
        });
    };

    const canContinueStep1 =
        data.fullName &&
        data.email &&
        data.password &&
        data.country;

    const canContinueStep2 =
        data.educationLevel &&
        data.learningGoal &&
        data.timezone;

    return (
        <div className="min-h-screen flex items-center justify-center bg-muted/50 px-4">
            <Card className="w-full max-w-lg">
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

                    {/* Final step header (optional, for spacing consistency) */}
                    {step === 2 && (
                        <div className="h-5 mb-8" />
                    )}

                    <h1 className="text-2xl font-bold mb-2">
                        Student Registration
                    </h1>

                    <p className="text-sm text-muted-foreground mb-8">
                        {steps[step].label}
                    </p>

                    {/* STEP 1: Personal Info */}
                    {step === 0 && (
                        <div className="space-y-5">
                            <div>
                                <Label>Full Name</Label>
                                <Input
                                    value={data.fullName}
                                    onChange={(e) =>
                                        updateField("fullName", e.target.value)
                                    }
                                    placeholder="Your name"
                                />
                                {errors.fullName && <p className="text-xs text-destructive mt-1">{errors.fullName}</p>}
                            </div>

                            <div>
                                <Label>Email</Label>
                                <Input
                                    type="email"
                                    value={data.email}
                                    onChange={(e) =>
                                        updateField("email", e.target.value)
                                    }
                                    placeholder="you@example.com"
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
                                            updateField("password", e.target.value)
                                        }
                                        placeholder="********"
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

                            <div>
                                <Label>Country</Label>
                                <Select
                                    value={data.country}
                                    onValueChange={(value) =>
                                        updateField("country", value)
                                    }
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select Country" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {countries.map((country) => (
                                            <SelectItem key={country} value={country}>
                                                {country}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                {errors.country && <p className="text-xs text-destructive mt-1">{errors.country}</p>}
                            </div>

                            <div>
                                <Label>Referral Code (optional)</Label>
                                <Input
                                    value={data.referralCode}
                                    onChange={(e) =>
                                        updateField("referralCode", e.target.value)
                                    }
                                    placeholder="Enter referral code"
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

                    {/* STEP 2: Education Details */}
                    {step === 1 && (
                        <div className="space-y-5">
                            <div>
                                <Label>Education Level</Label>
                                <Select
                                    value={data.educationLevel}
                                    onValueChange={(value) =>
                                        updateField("educationLevel", value)
                                    }
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select Level" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {educationLevels.map((level) => (
                                            <SelectItem key={level} value={level}>
                                                {level}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                {errors.educationLevel && <p className="text-xs text-destructive mt-1">{errors.educationLevel}</p>}
                            </div>

                            <div>
                                <Label>Learning Goal</Label>
                                <Select
                                    value={data.learningGoal}
                                    onValueChange={(value) =>
                                        updateField("learningGoal", value)
                                    }
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select Goal" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {learningGoals.map((goal) => (
                                            <SelectItem key={goal} value={goal}>
                                                {goal}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                {errors.learningGoal && <p className="text-xs text-destructive mt-1">{errors.learningGoal}</p>}
                            </div>

                            <div>
                                <Label>Timezone</Label>
                                <Select
                                    value={data.timezone}
                                    onValueChange={(value) =>
                                        updateField("timezone", value)
                                    }
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select Timezone" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {timezones.map((zone) => (
                                            <SelectItem key={zone} value={zone}>
                                                {zone}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                {errors.timezone && <p className="text-xs text-destructive mt-1">{errors.timezone}</p>}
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
                                        <ArrowRight className="ml-2 h-4 w-4" />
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
                                Your student account is ready to go.
                            </p>

                            <img
                                src={successImage}
                                alt="Registration complete"
                                className="w-40 h-40 mb-8"
                            />

                            <Button
                                className="w-full"
                                onClick={() => router.visit(`/loader?next=/student/settings&signup=1&name=${encodeURIComponent(data.fullName)}`)}
                            >
                                My Dashboard
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>

                        </div>
                    )}

                </CardContent>
            </Card>
        </div>
    );
}