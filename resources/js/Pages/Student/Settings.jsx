import { useEffect, useState } from "react";
import { router } from "@inertiajs/react";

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

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/Components/ui/select";

const StudentSettings = () => {
    const params = new URLSearchParams(window.location.search);

    const initialName = params.get("name") || "Esther";
    const showWelcomeParam = params.get("welcome") === "1";

    const [showWelcome, setShowWelcome] = useState(showWelcomeParam);

    const [profile, setProfile] = useState({
        fullName: "Esther Johnson",
        email: "esther.johnson@student.com",
        phone: "",
        city: "Berlin, Germany",
        bio: "I'm excited to dive into learning.",
    });

    const [studentInfo, setStudentInfo] = useState({
        school: "Model Staff Secondary School, Ikeja",
        educationLevel: "Undergraduate",
        learningGoal: "Academic Excellence",
        grade: "JSS 3 / Grade 9",
    });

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

    const closeWelcome = () => {
        setShowWelcome(false);

        router.visit("/student/settings", {
            replace: true,
        });
    };

    return (
        <DashboardLayout
            role="student"
            userName={initialName.split(" ")[0]}
        >
            <SettingsHeader />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <ProfileInfoCard
                    {...profile}
                    onChange={onProfileChange}
                />

                <NotificationsCard />
            </div>

            <Card className="p-6 mt-6">
                <h2 className="text-xl font-semibold mb-6">
                    Student Profile
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                    <div className="space-y-2">
                        <Label>School / Institution</Label>

                        <Input
                            value={studentInfo.school}
                            onChange={(e) =>
                                setStudentInfo({
                                    ...studentInfo,
                                    school: e.target.value,
                                })
                            }
                        />
                    </div>

                    <div className="space-y-2">
                        <Label>Education Level</Label>

                        <Select
                            value={studentInfo.educationLevel}
                            onValueChange={(v) =>
                                setStudentInfo({
                                    ...studentInfo,
                                    educationLevel: v,
                                })
                            }
                        >
                            <SelectTrigger>
                                <SelectValue />
                            </SelectTrigger>

                            <SelectContent>
                                {[
                                    "High School",
                                    "Undergraduate",
                                    "Graduate",
                                    "PhD",
                                ].map((v) => (
                                    <SelectItem
                                        key={v}
                                        value={v}
                                    >
                                        {v}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="space-y-2">
                        <Label>Learning Goal</Label>

                        <Select
                            value={studentInfo.learningGoal}
                            onValueChange={(v) =>
                                setStudentInfo({
                                    ...studentInfo,
                                    learningGoal: v,
                                })
                            }
                        >
                            <SelectTrigger>
                                <SelectValue />
                            </SelectTrigger>

                            <SelectContent>
                                {[
                                    "Academic Excellence",
                                    "Career Change",
                                    "Skill Enhancement",
                                    "Certification Prep",
                                ].map((v) => (
                                    <SelectItem
                                        key={v}
                                        value={v}
                                    >
                                        {v}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="space-y-2">
                        <Label>Grade/Level</Label>

                        <Select
                            value={studentInfo.grade}
                            onValueChange={(v) =>
                                setStudentInfo({
                                    ...studentInfo,
                                    grade: v,
                                })
                            }
                        >
                            <SelectTrigger>
                                <SelectValue />
                            </SelectTrigger>

                            <SelectContent>
                                {[
                                    "JSS 1 / Grade 7",
                                    "JSS 2 / Grade 8",
                                    "JSS 3 / Grade 9",
                                    "SS 1 / Grade 10",
                                    "SS 2 / Grade 11",
                                    "SS 3 / Grade 12",
                                ].map((v) => (
                                    <SelectItem
                                        key={v}
                                        value={v}
                                    >
                                        {v}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                </div>

                <Button className="mt-6">
                    Update Profile
                </Button>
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

export default StudentSettings;