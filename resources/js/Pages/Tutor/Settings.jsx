import { useEffect, useState } from "react";
import { router } from "@inertiajs/react";
import { Star, X } from "lucide-react";

import DashboardLayout from "@/Components/DashboardLayout";
import WelcomeDialog from "@/Components/WelcomeDialog";

import {
    SettingsHeader,
    ProfileInfoCard,
    NotificationsCard,
    DangerZone,
} from "@/Components/SettingsShared";

import { Card } from "@/Components/ui/card";
import { Input } from "@/Components/ui/input";
import { Label } from "@/Components/ui/label";
import { Button } from "@/Components/ui/button";

const TutorSettings = () => {
    const params = new URLSearchParams(window.location.search);

    const initialName = params.get("name") || "Abdullah";
    const showWelcomeParam = params.get("welcome") === "1";

    const [showWelcome, setShowWelcome] = useState(showWelcomeParam);

    const [profile, setProfile] = useState({
        fullName: "Abdullah Muhammed",
        email: "abdullah.muhammed@tutor.com",
        phone: "",
        city: "Kano, Nigeria",
        bio: "PhD in Mathematics from University of Nigeria, Nsukka with 12+ years of teaching experience.",
    });

    const [tutorProfile, setTutorProfile] = useState({
        subjects: "Mathematics, Further Mathematics, Statistics, Quantitative",
        price: "5000",
    });

    const [keywordInput, setKeywordInput] = useState("");

    const [keywords, setKeywords] = useState([
        "Mathematics",
        "Statistics",
        "Physics",
        "Quantitative",
    ]);

    useEffect(() => {
        if (showWelcomeParam) {
            setShowWelcome(true);
        }
    }, [showWelcomeParam]);

    const onProfileChange = (field, value) => {
        setProfile((prev) => ({
            ...prev,
            [field]: value,
        }));
    };

    const addKeyword = () => {
        const k = keywordInput.trim();

        if (k && !keywords.includes(k)) {
            setKeywords([...keywords, k]);
        }

        setKeywordInput("");
    };

    const removeKeyword = (k) => {
        setKeywords(
            keywords.filter((item) => item !== k)
        );
    };

    const closeWelcome = () => {
        setShowWelcome(false);

        router.visit("/tutor/settings", {
            replace: true,
        });
    };

    return (
        <DashboardLayout
            role="tutor"
            userName={initialName.split(" ")[0]}
        >
            <SettingsHeader />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <ProfileInfoCard
                    {...profile}
                    bioMax={50}
                    onChange={onProfileChange}
                />

                <NotificationsCard />
            </div>

            <Card className="p-6 mt-6">
                <h2 className="text-xl font-semibold mb-6">
                    Tutor Profile
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-2">
                        <Label>
                            Subjects (comma-separated)
                        </Label>

                        <Input
                            value={tutorProfile.subjects}
                            onChange={(e) =>
                                setTutorProfile({
                                    ...tutorProfile,
                                    subjects: e.target.value,
                                })
                            }
                        />
                    </div>

                    <div className="space-y-2">
                        <Label>Price per Session</Label>

                        <Input
                            value={tutorProfile.price}
                            onChange={(e) =>
                                setTutorProfile({
                                    ...tutorProfile,
                                    price: e.target.value,
                                })
                            }
                        />
                    </div>
                </div>

                <div className="mt-6 space-y-2">
                    <Label>
                        Search Keywords & Topics
                    </Label>

                    <div className="flex gap-2">
                        <Input
                            placeholder="e.g algebra, WAEC prep, organic chemistry"
                            value={keywordInput}
                            onChange={(e) =>
                                setKeywordInput(
                                    e.target.value
                                )
                            }
                            onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                    e.preventDefault();
                                    addKeyword();
                                }
                            }}
                        />

                        <Button onClick={addKeyword}>
                            + Add
                        </Button>
                    </div>

                    <p className="text-xs text-muted-foreground">
                        Add keywords so students can find
                        you when searching for specific
                        topics. Tutors with matching
                        keywords appear higher in search
                        results.
                    </p>

                    <div className="flex flex-wrap gap-2 pt-2">
                        {keywords.map((k, i) => {
                            const filled = i < 5;

                            return (
                                <span
                                    key={k}
                                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm border ${filled
                                            ? "bg-primary/10 text-primary border-primary/30"
                                            : "bg-muted text-muted-foreground border-border"
                                        }`}
                                >
                                    <Star className="h-3.5 w-3.5" />

                                    {k}

                                    <button
                                        type="button"
                                        onClick={() =>
                                            removeKeyword(k)
                                        }
                                        className="ml-1 opacity-60 hover:opacity-100"
                                    >
                                        <X className="h-3 w-3" />
                                    </button>
                                </span>
                            );
                        })}
                    </div>
                </div>
            </Card>

            <div className="mt-6">
                <DangerZone />
            </div>

            <WelcomeDialog
                open={showWelcome}
                name={initialName.split(" ")[0]}
                onContinue={closeWelcome}
            />
        </DashboardLayout>
    );
};

export default TutorSettings;