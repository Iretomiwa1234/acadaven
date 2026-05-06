import { GraduationCap } from "lucide-react";

const DashboardHero = ({ title, subtitle }) => {
    return (
        <div className="rounded-2xl bg-gradient-to-r from-primary to-primary/80 text-primary-foreground p-8 flex items-center gap-6">
            <div className="h-20 w-20 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                <GraduationCap className="h-10 w-10" />
            </div>

            <div>
                <h1 className="text-3xl font-bold">
                    {title}
                </h1>

                <p className="text-primary-foreground/80 mt-1">
                    {subtitle}
                </p>
            </div>
        </div>
    );
};

export default DashboardHero;