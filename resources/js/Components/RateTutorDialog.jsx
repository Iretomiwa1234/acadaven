import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/Components/ui/dialog";
import { Button } from "@/Components/ui/button";
import { Textarea } from "@/Components/ui/textarea";
import { Star } from "lucide-react";

const RateTutorDialog = ({ open, onOpenChange, tutorName = "Tutor" }) => {
    const [rating, setRating] = useState(0);
    const [hover, setHover] = useState(0);
    const [feedback, setFeedback] = useState("");

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-sm">
                <DialogHeader>
                    <DialogTitle className="text-lg font-bold">Rate {tutorName}</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                    <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <button
                                key={star}
                                onClick={() => setRating(star)}
                                onMouseEnter={() => setHover(star)}
                                onMouseLeave={() => setHover(0)}
                                className="p-0.5"
                            >
                                <Star
                                    className={`h-7 w-7 transition-colors ${star <= (hover || rating)
                                        ? "fill-amber-600 text-amber-600"
                                        : "text-amber-600"
                                        }`}
                                />
                            </button>
                        ))}
                    </div>
                    <Textarea
                        placeholder="Add a comment or feedback..."
                        value={feedback}
                        onChange={(e) => setFeedback(e.target.value)}
                        rows={3}
                    />
                    <Button className="w-full" onClick={() => onOpenChange(false)}>
                        Submit
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
};

export default RateTutorDialog;
