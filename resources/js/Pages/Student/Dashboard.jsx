import { router } from "@inertiajs/react";
import {
    Users,
    ClipboardList,
    FileText,
    Video,
} from "lucide-react";

import DashboardLayout from "@/components/DashboardLayout";
import DashboardHero from "@/components/DashboardHero";
import UpcomingSessions from "@/components/UpcomingSessions";

const quickActions = [
    {
        title: "Find Tutor",
        desc: "Browse experts",
        icon: Users,
        href: "/student/tutors",
    },
    {
        title: "Practice Exam",
        desc: "WAEC, JAMB & more",
        icon: ClipboardList,
        href: "/student/exam-practice",
    },
    {
        title: "Assignments",
        desc: "View pending work",
        href: "#",
        icon: FileText,
    },
    {
        title: "Join Session",
        desc: "Start a live class",
        href: "/student/sessions",
        icon: Video,
    },
];

const sessions = [
    {
        name: "Adeniji Adebayo",
        subject: "Mathematics",
        datetime: "2026-03-10 at 14:00",
        price: 600,
        initials: "DNE",
    },
    {
        name: "Dr. Mercy",
        subject: "Mathematics",
        datetime: "2026-03-10 at 14:00",
        price: 5000,
        initials: "DNE",
    },
    {
        name: "Adeniji Adebayo",
        subject: "Mathematics",
        datetime: "2026-03-10 at 14:00",
        price: 900,
        initials: "DNE",
    },
];

const StudentDashboard = () => {
    return (
        <DashboardLayout
            role="student"
            userName="Esther"
        >
            <div className="space-y-6">
                <DashboardHero
                    title="Welcome back, Esther!"
                    subtitle="Learning Dashboard"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {quickActions.map((a, i) => {
                        const Icon = a.icon;

                        return (
                            <button
                                key={a.title}
                                onClick={() => {
                                    if (a.href !== "#") {
                                        router.visit(a.href);
                                    }
                                }}
                                className={`bg-card rounded-2xl p-6 text-left transition-all hover:shadow-md ${i === 0
                                    ? "border-2 border-primary"
                                    : "border border-border"
                                    }`}
                            >
                                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-4">
                                    <Icon className="h-6 w-6" />
                                </div>

                                <p className="font-bold">
                                    {a.title}
                                </p>

                                <p className="text-sm text-muted-foreground mt-1">
                                    {a.desc}
                                </p>
                            </button>
                        );
                    })}
                </div>

                <UpcomingSessions sessions={sessions} />
            </div>
        </DashboardLayout>
    );
};

export default StudentDashboard;