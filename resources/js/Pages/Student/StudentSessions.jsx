import { useState } from "react";
import { router, usePage } from "@inertiajs/react";
import { Calendar, AlertTriangle } from "lucide-react";
import DashboardLayout from "@/Components/DashboardLayout";
import RescheduleDialog from "@/Components/RescheduleDialog";
import RateTutorDialog from "@/Components/RateTutorDialog";
import StudentDisputeDialog from "@/Components/StudentDisputeDialog";
import { Button } from "@/Components/ui/button";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/Components/ui/select";

const mockSessions = [
    { id: 1, tutor: "Mrs. Funke Adeyemi", initials: "DNE", subject: "Mathematics", date: "2026-03-10", time: "14:00", price: 600, status: "upcoming", tags: ["Reschedule", "Cancel"] },
    { id: 2, tutor: "Dr. Ngozi Eze", initials: "DNE", subject: "Mathematics", date: "2026-03-10", time: "14:00", price: 5000, status: "upcoming", tags: ["Reschedule", "Cancel"] },
    { id: 3, tutor: "Dr. Ngozi Eze", initials: "DNE", subject: "Mathematics", date: "2026-03-10", time: "14:00", price: 900, status: "upcoming", tags: ["Reschedule"], progress: 60 },
    { id: 4, tutor: "Dr. Ngozi Eze", initials: "DNE", subject: "Mathematics", date: "2026-03-10", time: "14:00", price: 900, status: "completed", tags: ["Rate", "Dispute"] },
    { id: 5, tutor: "Dr. Ngozi Eze", initials: "DNE", subject: "Mathematics", date: "2026-03-10", time: "14:00", price: 900, status: "missed", tags: [] },
];

const FILTERS = ["All Sessions", "Upcoming", "Completed", "Missed"];

const StudentSessions = () => {
    const { auth } = usePage().props;
    const [filter, setFilter] = useState("All Sessions");
    const [rescheduleOpen, setRescheduleOpen] = useState(false);
    const [rateOpen, setRateOpen] = useState(false);
    const [disputeOpen, setDisputeOpen] = useState(false);
    const [selectedTutor, setSelectedTutor] = useState("");

    const filtered = filter === "All Sessions"
        ? mockSessions
        : mockSessions.filter((s) => s.status === filter.toLowerCase());

    const grouped = {
        upcoming: filtered.filter((s) => s.status === "upcoming"),
        completed: filtered.filter((s) => s.status === "completed"),
        missed: filtered.filter((s) => s.status === "missed"),
    };

    const renderCard = (s) => (
        <div key={s.id} className="flex items-center justify-between bg-card border border-border rounded-xl px-5 py-4">
            <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-primary/15 flex items-center justify-center text-primary font-bold text-sm shrink-0">
                    {s.initials}
                </div>
                <div className="min-w-0">
                    <p className="font-semibold">{s.tutor}</p>
                    <p className="text-sm text-muted-foreground">{s.subject} · {s.date} at {s.time}</p>
                    <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                        {s.tags.map((tag) => (
                            <button
                                key={tag}
                                onClick={() => {
                                    if (tag === "Reschedule") setRescheduleOpen(true);
                                    if (tag === "Rate") { setSelectedTutor(s.tutor); setRateOpen(true); }
                                    if (tag === "Dispute") setDisputeOpen(true);
                                }}
                                className={`text-xs px-3 py-1 rounded-full border transition-colors ${tag === "Cancel"
                                        ? "border-destructive/30 text-destructive hover:bg-destructive/10"
                                        : "border-primary/30 text-primary hover:bg-primary/10"
                                    }`}
                            >
                                {tag}
                            </button>
                        ))}
                        {s.progress !== undefined && (
                            <div className="flex items-center gap-2">
                                <div className="w-24 h-1.5 bg-muted rounded-full overflow-hidden">
                                    <div className="h-full bg-primary rounded-full" style={{ width: `${s.progress}%` }} />
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
            <div className="flex items-center gap-3 shrink-0">
                <span className="text-primary font-bold text-sm">{s.price} EC</span>
                {s.status === "upcoming" && (
                    <Button size="sm" onClick={() => router.visit("/live-class/1")}>
                        Join Session
                    </Button>
                )}
                {s.status === "missed" && (
                    <span className="text-xs text-destructive font-medium flex items-center gap-1">
                        <AlertTriangle className="h-3 w-3" /> Missed
                    </span>
                )}
            </div>
        </div>
    );

    const renderSection = (title, sessions) => {
        if (sessions.length === 0) return null;
        return (
            <div>
                <h2 className="text-lg font-bold mb-3">{title}</h2>
                <div className="space-y-3">{sessions.map(renderCard)}</div>
            </div>
        );
    };

    return (
        <DashboardLayout role="student" userName={auth?.user?.name?.split(" ")[0] || "Student"}>
            <div className="space-y-6">
                <div>
                    <h1 className="text-2xl font-bold">My Sessions</h1>
                    <p className="text-muted-foreground text-sm mt-1">Manage your upcoming and past sessions</p>
                </div>

                <div className="w-full max-w-[200px]">
                    <Select value={filter} onValueChange={setFilter}>
                        <SelectTrigger className="w-full bg-card">
                            <SelectValue placeholder="Select Filter" />
                        </SelectTrigger>
                        <SelectContent>
                            {FILTERS.map((f) => (
                                <SelectItem key={f} value={f}>
                                    {f}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                <div className="space-y-8">
                    {renderSection("Upcoming", grouped.upcoming)}
                    {renderSection("Completed", grouped.completed)}
                    {renderSection("Missed", grouped.missed)}
                </div>
            </div>

            <RescheduleDialog open={rescheduleOpen} onOpenChange={setRescheduleOpen} />
            <RateTutorDialog open={rateOpen} onOpenChange={setRateOpen} tutorName={selectedTutor} />
            <StudentDisputeDialog open={disputeOpen} onOpenChange={setDisputeOpen} />
        </DashboardLayout>
    );
};

export default StudentSessions;