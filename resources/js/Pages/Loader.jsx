import { useEffect } from "react";
import { router, usePage } from "@inertiajs/react";
import acadavenLogo from "../../assets/logo-Icon.png";

const Loader = () => {
    const { url } = usePage(); // Inertia current URL

    useEffect(() => {
        const params = new URLSearchParams(window.location.search);

        const next = params.get("next") || "/student/settings";
        const isSignup = params.get("signup") === "1";
        const name = params.get("name") || "";

        const timer = setTimeout(() => {
            const redirectUrl = isSignup
                ? `${next}?welcome=1${name ? `&name=${encodeURIComponent(name)}` : ""}`
                : next;

            router.visit(redirectUrl, {
                replace: true,
            });
        }, 1800);

        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-background gap-6">
            <img
                src={acadavenLogo}
                alt="Acadaven"
                className="w-24 h-24 animate-pulse"
            />

            <div className="flex items-center gap-2">
                <div className="h-2.5 w-2.5 rounded-full bg-primary animate-bounce [animation-delay:-0.3s]" />
                <div className="h-2.5 w-2.5 rounded-full bg-primary animate-bounce [animation-delay:-0.15s]" />
                <div className="h-2.5 w-2.5 rounded-full bg-primary animate-bounce" />
            </div>

            <p className="text-muted-foreground text-sm">
                Setting things up for you...
            </p>
        </div>
    );
};

export default Loader;