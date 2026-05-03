import { useState } from "react";
import { Pencil, AlertTriangle } from "lucide-react";

import { Card } from "@/Components/ui/card";
import { Input } from "@/Components/ui/input";
import { Label } from "@/Components/ui/label";
import { Textarea } from "@/Components/ui/textarea";
import { Switch } from "@/Components/ui/switch";
import { Button } from "@/Components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/Components/ui/dialog";

export const SettingsHeader = () => (
    <div className="mb-6">
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-muted-foreground">
            Manage your account and preferences
        </p>
    </div>
);

export const ProfileInfoCard = ({
    fullName,
    email,
    phone,
    city,
    bio,
    bioMax = 250,
    onChange,
}) => (
    <Card className="p-6">
        <h2 className="text-xl font-semibold">
            Profile Information
        </h2>

        <p className="text-sm text-muted-foreground mb-6">
            Update your personal details
        </p>

        <div className="flex items-start gap-5 mb-6">
            <div className="relative">
                <div className="h-20 w-20 rounded-full bg-muted" />

                <button
                    type="button"
                    className="absolute bottom-0 right-0 h-7 w-7 rounded-full bg-primary text-primary-foreground flex items-center justify-center"
                >
                    <Pencil className="h-3.5 w-3.5" />
                </button>
            </div>

            <div className="flex-1 space-y-1">
                <Label>Bio</Label>

                <div className="relative">
                    <Textarea
                        value={bio}
                        onChange={(e) =>
                            onChange(
                                "bio",
                                e.target.value.slice(0, bioMax)
                            )
                        }
                        rows={3}
                        className="resize-none"
                    />

                    <span className="absolute bottom-2 right-3 text-xs text-muted-foreground">
                        {bio.length}/{bioMax}
                    </span>
                </div>
            </div>
        </div>

        <div className="space-y-4">
            <div className="space-y-2">
                <Label>Full Name</Label>
                <Input
                    value={fullName}
                    onChange={(e) =>
                        onChange("fullName", e.target.value)
                    }
                />
            </div>

            <div className="space-y-2">
                <Label>Email</Label>
                <Input
                    type="email"
                    value={email}
                    onChange={(e) =>
                        onChange("email", e.target.value)
                    }
                />
            </div>

            <div className="space-y-2">
                <Label>Phone Number</Label>
                <Input
                    value={phone}
                    placeholder="(123) 456 - 7890"
                    onChange={(e) =>
                        onChange("phone", e.target.value)
                    }
                />
            </div>

            <div className="space-y-2">
                <Label>City</Label>
                <Input
                    value={city}
                    onChange={(e) =>
                        onChange("city", e.target.value)
                    }
                />
            </div>
        </div>

        <div className="flex items-center justify-between mt-6">
            <Button>Save Changes</Button>

            <button
                type="button"
                className="text-sm font-medium text-primary hover:underline"
            >
                Update password
            </button>
        </div>
    </Card>
);

const NotificationItem = ({
    title,
    description,
    defaultOn = true,
}) => (
    <div className="flex items-start justify-between py-3 px-4 rounded-lg border border-border">
        <div>
            <p className="font-medium text-sm">
                {title}
            </p>
            <p className="text-xs text-muted-foreground">
                {description}
            </p>
        </div>

        <Switch defaultChecked={defaultOn} />
    </div>
);

export const NotificationsCard = () => (
    <Card className="p-6">
        <h2 className="text-xl font-semibold mb-4">
            Notification Preferences
        </h2>

        <div className="space-y-3">
            <NotificationItem
                title="Assignment updates"
                description="Get notified when new task is assigned"
            />
            <NotificationItem
                title="Session reminders"
                description="Receive reminders 30min before your scheduled meeting"
            />
            <NotificationItem
                title="Scheduling cancellation"
                description="Get notified about class cancellation by tutor"
                defaultOn={false}
            />
            <NotificationItem
                title="Wallet transactions"
                description="Be notified when your schedule changes"
            />
            <NotificationItem
                title="Community activity"
                description="Get notified when there is a new post"
            />
        </div>

        <h2 className="text-xl font-semibold mt-8 mb-4">
            Notification Channels
        </h2>

        <div className="space-y-3">
            <NotificationItem
                title="Push Notifications"
                description="Receive notifications on your device"
                defaultOn={false}
            />
            <NotificationItem
                title="Email Notifications"
                description="Receive notifications via email"
            />
        </div>
    </Card>
);

export const DangerZone = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <Card className="p-6">
            <h2 className="text-xl font-semibold">
                Danger Zone
            </h2>

            <p className="text-sm text-muted-foreground mb-4">
                Caution: This deletion is permanent and cannot be undone.
            </p>

            <Button
                variant="destructive"
                onClick={() => setIsOpen(true)}
            >
                Delete account
            </Button>

            <Dialog open={isOpen} onOpenChange={setIsOpen}>
                <DialogContent className="max-w-md">
                    <DialogHeader>
                        <div className="flex items-center gap-2 text-destructive mb-2">
                            <AlertTriangle className="h-5 w-5" />
                            <DialogTitle>Delete Account?</DialogTitle>
                        </div>
                        <DialogDescription>
                            Are you absolutely sure? This action will permanently
                            delete your account, all your sessions, and data. This
                            cannot be undone.
                        </DialogDescription>
                    </DialogHeader>

                    <DialogFooter className="gap-2 sm:gap-0">
                        <Button
                            variant="outline"
                            onClick={() => setIsOpen(false)}
                        >
                            Cancel
                        </Button>
                        <Button
                            variant="destructive"
                            onClick={() => {
                                // Logic for deletion would go here
                                setIsOpen(false);
                            }}
                        >
                            Yes, delete my account
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </Card>
    );
};