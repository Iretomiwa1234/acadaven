import { Link, usePage, router } from "@inertiajs/react";
import {
    Bell,
    Search,
    LogOut,
    HelpCircle,
    LayoutDashboard,
    Newspaper,
    TrendingUp,
    Users,
    Video,
    GraduationCap,
    Wallet,
    Gift,
    BadgeCheck,
    Settings as SettingsIcon,
    ClipboardList,
} from "lucide-react";

import acadavenLogo from "../../assets/logo.svg";

const studentNav = [
    {
        title: "OVERVIEW",
        items: [
            { label: "Dashboard", href: "/student/dashboard", icon: LayoutDashboard },
            { label: "Feed", href: "/student/feed", icon: Newspaper },
            { label: "Progress", href: "/student/progress", icon: TrendingUp },
        ],
    },
    {
        title: "LEARNING",
        items: [
            { label: "Find Tutors", href: "/student/tutors", icon: Users },
            { label: "My Sessions", href: "/student/sessions", icon: Video },
            { label: "Exam Practice", href: "/student/exam-practice", icon: ClipboardList },
        ],
    },
    {
        title: "ACCOUNT",
        items: [
            { label: "Wallet", href: "/student/wallet", icon: Wallet },
            { label: "Refer & Earn", href: "/student/refer", icon: Gift },
            { label: "Settings", href: "/student/settings", icon: SettingsIcon },
        ],
    },
];

const tutorNav = [
    {
        title: "OVERVIEW",
        items: [
            { label: "Dashboard", href: "/tutor/dashboard", icon: LayoutDashboard },
            { label: "Feed", href: "/tutor/feed", icon: Newspaper },
        ],
    },
    {
        title: "TEACHING",
        items: [
            { label: "Sessions", href: "/tutor/sessions", icon: Video },
            { label: "Students", href: "/tutor/students", icon: GraduationCap },
        ],
    },
    {
        title: "ACCOUNT",
        items: [
            { label: "Earnings", href: "/tutor/earnings", icon: Wallet },
            { label: "Verification", href: "/tutor/verification", icon: BadgeCheck },
            { label: "Refer & Earn", href: "/tutor/refer", icon: Gift },
            { label: "Settings", href: "/tutor/settings", icon: SettingsIcon },
        ],
    },
];

const DashboardLayout = ({ role, userName, children }) => {
    const { url } = usePage();

    const sections = role === "student" ? studentNav : tutorNav;

    return (
        <div className="h-screen overflow-hidden bg-secondary flex flex-col">
            {/* TOP BAR */}
            <header className="h-20 shrink-0 bg-card border-b border-border">
                <div className="flex items-center gap-6 px-6 h-full">
                    <Link href="/">
                        <img src={acadavenLogo} alt="Acadaven" className="h-10 w-auto" />
                    </Link>

                    <div className="flex-1 max-w-2xl mx-auto relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />

                        <input
                            type="text"
                            placeholder="Search here"
                            className="w-full h-11 pl-11 pr-4 rounded-full bg-secondary border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                        />
                    </div>

                    <button className="relative h-11 w-11 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                        <Bell className="h-5 w-5" />
                        <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-[10px] font-semibold rounded-full h-5 w-5 flex items-center justify-center">
                            21
                        </span>
                    </button>

                    <div className="flex items-center gap-3 pl-4 border-l border-border">
                        <div className="h-10 w-10 rounded-md bg-muted" />
                        <div className="text-sm">
                            Hello, <span className="font-semibold">{userName}</span>
                        </div>
                    </div>
                </div>
            </header>

            {/* BODY */}
            <div className="flex flex-1 overflow-hidden">
                {/* SIDEBAR */}
                <aside className="w-64 shrink-0 bg-card border-r border-border flex flex-col">
                    <nav className="flex-1 overflow-y-auto p-4 space-y-6">
                        {sections.map((section) => (
                            <div key={section.title}>
                                <p className="text-[11px] font-semibold text-muted-foreground tracking-wider mb-2 px-3">
                                    {section.title}
                                </p>

                                <div className="space-y-1">
                                    {section.items.map((item) => {
                                        const Icon = item.icon;
                                        const active = url === item.href;

                                        return (
                                            <Link
                                                key={item.href}
                                                href={item.href}
                                                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${active
                                                    ? "bg-primary/10 text-primary font-medium"
                                                    : "text-foreground hover:bg-secondary"
                                                    }`}
                                            >
                                                <Icon className="h-4 w-4" />
                                                {item.label}
                                            </Link>
                                        );
                                    })}
                                </div>
                            </div>
                        ))}
                    </nav>

                    {/* FOOTER */}
                    <div className="space-y-1 p-4 border-t border-border">
                        <Link
                            href="#"
                            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-foreground hover:bg-secondary"
                        >
                            <HelpCircle className="h-4 w-4" />
                            Help
                        </Link>

                        <button
                            onClick={() => router.visit("/")}
                            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-destructive hover:bg-destructive/10"
                        >
                            <LogOut className="h-4 w-4" />
                            Logout Account
                        </button>
                    </div>
                </aside>

                {/* MAIN CONTENT */}
                <main className="flex-1 overflow-y-auto p-8">
                    {children}
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;
