import {
    Wallet,
    TrendingUp,
    Users,
    Star,
} from "lucide-react";

import DashboardLayout from "@/components/DashboardLayout";
import DashboardHero from "@/components/DashboardHero";
import UpcomingSessions from "@/components/UpcomingSessions";

const stats = [
    {
        label: "Total Earnings",
        value: "8700 EC",
        icon: Wallet,
    },
    {
        label: "This Month",
        value: "2000 EC",
        icon: TrendingUp,
    },
    {
        label: "Active Students",
        value: "2",
        icon: Users,
    },
    {
        label: "Avg. Rating",
        value: "3.9",
        icon: Star,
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
        name: "Wura Adebisi",
        subject: "Mathematics",
        datetime: "2026-03-10 at 14:00",
        price: 500,
        initials: "DNE",
    },
    {
        name: "Chinaza Ebere",
        subject: "Mathematics",
        datetime: "2026-03-10 at 14:00",
        price: 900,
        initials: "DNE",
    },
];

const TutorDashboard = () => {
    return (
        <DashboardLayout
            role="tutor"
            userName="Abdullah"
        >
            <div className="space-y-6">
                <DashboardHero
                    title="Welcome back, Abdullah!"
                    subtitle="Tutor Dashboard"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {stats.map((s) => {
                        const Icon = s.icon;

                        return (
                            <div
                                key={s.label}
                                className="bg-card rounded-2xl border border-border p-6 flex items-center gap-4"
                            >
                                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                                    <Icon className="h-6 w-6" />
                                </div>

                                <div>
                                    <p className="text-2xl font-bold">
                                        {s.value}
                                    </p>

                                    <p className="text-sm text-muted-foreground">
                                        {s.label}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>

                <UpcomingSessions sessions={sessions} />
            </div>
        </DashboardLayout>
    );
};

export default TutorDashboard;