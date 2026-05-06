import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/Components/ui/dialog";
import { Button } from "@/Components/ui/button";
import { Textarea } from "@/Components/ui/textarea";
import { Upload } from "lucide-react";

const StudentDisputeDialog = ({ open, onOpenChange }) => {
    const [description, setDescription] = useState("");

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-sm">
                <DialogHeader>
                    <DialogTitle className="text-lg font-bold">Student Dispute</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                    <Textarea
                        placeholder="Describe the issue and attach an image or output if available..."
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        rows={3}
                    />
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-primary/10 text-primary">
                            <Upload className="h-3 w-3" />
                        </span>
                        <span>Attach file</span>
                    </div>
                    <Button
                        variant="outline"
                        className="w-full border-primary text-primary hover:bg-primary/10"
                        onClick={() => onOpenChange(false)}
                    >
                        <Upload className="h-4 w-4 mr-2" /> Submit Dispute
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
};

export default StudentDisputeDialog;
