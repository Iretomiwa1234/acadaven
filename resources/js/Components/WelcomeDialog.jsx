import { Dialog, DialogContent } from "@/Components/ui/dialog";
import { Button } from "@/Components/ui/button";

const WelcomeDialog = ({
    open,
    name,
    onContinue,
}) => {
    return (
        <Dialog
            open={open}
            onOpenChange={(o) => {
                if (!o) onContinue();
            }}
        >
            <DialogContent className="max-w-md p-8 [&>button]:hidden">
                <h2 className="text-2xl font-bold text-foreground">
                    Welcome {name || "there"}!
                </h2>

                <p className="text-muted-foreground text-sm leading-relaxed">
                    We're so excited to have you, we kindly ask that you complete your
                    account profile to ensure a personalized and secure experience tailored
                    just for you.
                </p>

                <div className="flex justify-end pt-2">
                    <Button onClick={onContinue} className="px-6">
                        Continue
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
};

export default WelcomeDialog;