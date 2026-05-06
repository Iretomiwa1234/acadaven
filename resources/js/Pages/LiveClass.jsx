import { useState } from "react";
import { router, usePage } from "@inertiajs/react";
import { Mic, MicOff, Video, VideoOff, Monitor, MoreHorizontal, Phone, MessageSquare, Send } from "lucide-react";
import DashboardLayout from "@/Components/DashboardLayout";
import { Button } from "@/Components/ui/button";

const LiveClass = () => {
    const { auth } = usePage().props;
    const [micOn, setMicOn] = useState(true);
    const [camOn, setCamOn] = useState(true);
    const [chatMsg, setChatMsg] = useState("");
    const [messages, setMessages] = useState([
        { sender: "MA", text: "Hi! what would you like to know?", time: "2:01 PM" },
    ]);

    const sendMessage = () => {
        if (!chatMsg.trim()) return;
        setMessages([...messages, { sender: "ES", text: chatMsg, time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) }]);
        setChatMsg("");
    };

    return (
        <DashboardLayout role="student" userName={auth?.user?.name?.split(" ")[0] || "Student"}>
            <div className="space-y-4">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <span className="flex items-center gap-1.5 text-sm">
                            <span className="h-2.5 w-2.5 rounded-full bg-green-500 animate-pulse" />
                            <span className="font-semibold text-green-600">Live</span>
                        </span>
                        <h1 className="text-xl font-bold">Mathematics Session</h1>
                    </div>
                    <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm">Class Details</Button>
                        <Button variant="destructive" size="sm" className="gap-1" onClick={() => router.visit('/dashboard')}>
                            <Phone className="h-4 w-4 rotate-[135deg]" /> End
                        </Button>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                    {/* Video area */}
                    <div className="lg:col-span-2 space-y-4">
                        <div className="relative bg-muted rounded-2xl aspect-video flex items-center justify-center">
                            {/* Main participant */}
                            <div className="h-28 w-28 rounded-full bg-primary/10 flex items-center justify-center text-primary text-4xl font-bold">
                                {auth?.user?.name?.split(" ").map(n => n[0]).join("") || "ES"}
                            </div>
                            {/* Small participant */}
                            <div className="absolute bottom-4 right-4 h-20 w-28 rounded-xl bg-card border border-border flex items-center justify-center">
                                <div className="h-10 w-10 rounded-full bg-primary/15 flex items-center justify-center text-primary font-bold text-sm">
                                    MA
                                </div>
                            </div>
                        </div>

                        {/* Controls */}
                        <div className="flex items-center justify-center gap-3">
                            <button
                                onClick={() => setMicOn(!micOn)}
                                className={`h-12 w-12 rounded-full flex items-center justify-center transition-colors ${micOn ? "bg-primary/10 text-primary" : "bg-destructive/10 text-destructive"
                                    }`}
                            >
                                {micOn ? <Mic className="h-5 w-5" /> : <MicOff className="h-5 w-5" />}
                            </button>
                            <button
                                onClick={() => setCamOn(!camOn)}
                                className={`h-12 w-12 rounded-full flex items-center justify-center transition-colors ${camOn ? "bg-primary/10 text-primary" : "bg-destructive/10 text-destructive"
                                    }`}
                            >
                                {camOn ? <Video className="h-5 w-5" /> : <VideoOff className="h-5 w-5" />}
                            </button>
                            <button className="h-12 w-12 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                                <Monitor className="h-5 w-5" />
                            </button>
                            <button className="h-12 w-12 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                                <MessageSquare className="h-5 w-5" />
                            </button>
                            <button className="h-12 w-12 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                                <MoreHorizontal className="h-5 w-5" />
                            </button>
                        </div>

                        <button className="text-sm text-primary hover:underline">+ Apply Request</button>
                    </div>

                    {/* Chat sidebar */}
                    <div className="bg-card border border-border rounded-2xl flex flex-col h-[500px]">
                        <div className="p-4 border-b border-border">
                            <p className="font-semibold text-sm">Chat</p>
                        </div>
                        <div className="flex-1 overflow-y-auto p-4 space-y-3">
                            {messages.map((m, i) => (
                                <div key={i} className={`flex ${m.sender === "ES" ? "justify-end" : "justify-start"}`}>
                                    <div className={`max-w-[80%] rounded-xl px-3 py-2 text-sm ${m.sender === "ES"
                                            ? "bg-primary text-primary-foreground"
                                            : "bg-secondary"
                                        }`}>
                                        {m.text}
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="p-3 border-t border-border flex gap-2">
                            <input
                                type="text"
                                value={chatMsg}
                                onChange={(e) => setChatMsg(e.target.value)}
                                onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                                placeholder="Type a message..."
                                className="flex-1 text-sm bg-secondary rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary/30"
                            />
                            <button
                                onClick={sendMessage}
                                className="h-9 w-9 rounded-full bg-primary text-primary-foreground flex items-center justify-center"
                            >
                                <Send className="h-4 w-4" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
};

export default LiveClass;
