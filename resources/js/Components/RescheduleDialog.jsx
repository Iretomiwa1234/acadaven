import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/Components/ui/dialog";
import { Button } from "@/Components/ui/button";
import { Textarea } from "@/Components/ui/textarea";
import { ChevronLeft, ChevronRight } from "lucide-react";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const TIMES = ["9:00 AM", "10:00 AM", "10:30 AM"];

const RescheduleDialog = ({ open, onOpenChange }) => {
    const [selectedDate, setSelectedDate] = useState(null);
    const [selectedTime, setSelectedTime] = useState(null);
    const [reason, setReason] = useState("");
    const [month, setMonth] = useState(new Date());

    const year = month.getFullYear();
    const monthIdx = month.getMonth();
    const firstDay = new Date(year, monthIdx, 1).getDay();
    const daysInMonth = new Date(year, monthIdx + 1, 0).getDate();
    const monthName = month.toLocaleString("default", { month: "long", year: "numeric" });

    const cells = [];
    for (let i = 0; i < firstDay; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) cells.push(d);

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle className="text-lg font-bold">Reschedule Session</DialogTitle>
                </DialogHeader>

                <div className="space-y-4">
                    <p className="text-sm text-muted-foreground">Pick a Date</p>

                    {/* Calendar */}
                    <div className="border border-border rounded-xl p-4">
                        <div className="flex items-center justify-between mb-3">
                            <button onClick={() => setMonth(new Date(year, monthIdx - 1))} className="p-1 hover:bg-secondary rounded">
                                <ChevronLeft className="h-4 w-4" />
                            </button>
                            <span className="text-sm font-semibold">{monthName}</span>
                            <button onClick={() => setMonth(new Date(year, monthIdx + 1))} className="p-1 hover:bg-secondary rounded">
                                <ChevronRight className="h-4 w-4" />
                            </button>
                        </div>
                        <div className="grid grid-cols-7 text-center text-xs text-muted-foreground mb-1">
                            {DAYS.map((d) => (
                                <span key={d} className="py-1">{d}</span>
                            ))}
                        </div>
                        <div className="grid grid-cols-7 text-center text-sm gap-y-1">
                            {cells.map((d, i) => (
                                <button
                                    key={i}
                                    disabled={!d}
                                    onClick={() => d && setSelectedDate(d)}
                                    className={`h-8 w-8 mx-auto rounded-full flex items-center justify-center text-sm transition-colors ${d === selectedDate
                                            ? "bg-primary text-primary-foreground"
                                            : d
                                                ? "hover:bg-primary/10"
                                                : ""
                                        }`}
                                >
                                    {d || ""}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Reason */}
                    <div>
                        <label className="text-sm font-medium">Reason (optional)</label>
                        <Textarea
                            placeholder="e.g. I have an exam on that day..."
                            value={reason}
                            onChange={(e) => setReason(e.target.value)}
                            className="mt-1"
                            rows={2}
                        />
                    </div>

                    {/* Time */}
                    <div>
                        <p className="text-sm font-medium mb-2">Your Timeframe</p>
                        <p className="text-xs text-muted-foreground mb-2">Available Time</p>
                        <div className="flex gap-2">
                            {TIMES.map((t) => (
                                <button
                                    key={t}
                                    onClick={() => setSelectedTime(t)}
                                    className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${selectedTime === t
                                            ? "bg-primary text-primary-foreground border-primary"
                                            : "border-border hover:border-primary/50"
                                        }`}
                                >
                                    {t}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="flex justify-end gap-3 pt-2">
                        <Button variant="outline" onClick={() => onOpenChange(false)}>
                            Cancel
                        </Button>
                        <Button onClick={() => onOpenChange(false)}>Send Request</Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
};

export default RescheduleDialog;
