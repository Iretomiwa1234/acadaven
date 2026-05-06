import { ArrowRight } from "lucide-react";

const UpcomingSessions = ({ sessions = [] }) => {
    return (
        <div className="bg-card rounded-2xl border border-border p-6">
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold">
                    Upcoming Sessions
                </h2>

                <button className="text-sm text-primary font-medium flex items-center gap-1 hover:underline">
                    View All
                    <ArrowRight className="h-4 w-4" />
                </button>
            </div>

            <div className="space-y-3">
                {sessions.map((s, i) => (
                    <div
                        key={i}
                        className="flex items-center justify-between bg-primary/5 rounded-xl px-4 py-4"
                    >
                        <div className="flex items-center gap-4">
                            <div className="h-12 w-12 rounded-full bg-primary/15 flex items-center justify-center text-primary font-bold text-sm">
                                {s.initials}
                            </div>

                            <div>
                                <p className="font-semibold">
                                    {s.name}
                                </p>

                                <p className="text-sm text-muted-foreground">
                                    {s.subject} · {s.datetime}
                                </p>
                            </div>
                        </div>

                        <p className="text-primary font-bold">
                            {s.price} EC
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default UpcomingSessions;