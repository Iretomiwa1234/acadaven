import { useState, useEffect, useRef } from "react";
import { router, usePage } from "@inertiajs/react";
import { Mic, MicOff, Video, VideoOff, Monitor, MoreHorizontal, Phone, MessageSquare, Send, Users } from "lucide-react";
import DashboardLayout from "@/Components/DashboardLayout";
import { Button } from "@/Components/ui/button";
import AgoraRTC from "agora-rtc-sdk-ng";
import { initEcho } from "@/echo";
import axios from "axios";

const LiveClass = ({ classId, agoraAppId, agoraToken, channelName, uid, pusherKey, pusherCluster }) => {
    const { auth } = usePage().props;
    const [micOn, setMicOn] = useState(true);
    const [camOn, setCamOn] = useState(true);
    const [chatMsg, setChatMsg] = useState("");
    const [messages, setMessages] = useState([
        { sender: "System", text: "Welcome to the class!", time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) },
    ]);
    const [remoteUsers, setRemoteUsers] = useState([]);
    const [joined, setJoined] = useState(false);

    const client = useRef(null);
    const localTracks = useRef({
        videoTrack: null,
        audioTrack: null
    });

    const localVideoRef = useRef(null);
    const videoContainerRef = useRef(null);

    const toggleFullScreen = () => {
        if (!videoContainerRef.current) return;
        
        if (!document.fullscreenElement) {
            videoContainerRef.current.requestFullscreen().catch(err => {
                console.error(`Error attempting to enable full-screen mode: ${err.message}`);
            });
        } else {
            document.exitFullscreen();
        }
    };

    // Initialize Echo and listen for messages
    useEffect(() => {
        if (!pusherKey) return;
        
        const echo = initEcho(pusherKey, pusherCluster);
        const channelName = `private-live-class.${classId}`;
        
        // Use standard Echo instance
        const channel = window.Echo.private(`live-class.${classId}`);

        channel.listen('LiveChatMessageSent', (e) => {
            console.log('Message received via Pusher:', e);
            setMessages(prev => {
                // Prevent duplicate messages if broadcaster sends back to self (though .toOthers() should prevent this)
                if (prev.some(m => m.id === e.id)) return prev;
                
                return [...prev, { 
                    sender: e.user.initials, 
                    text: e.message, 
                    time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
                    isMe: false 
                }];
            });
        });

        return () => {
            window.Echo.leave(`live-class.${classId}`);
        };
    }, [classId, pusherKey, pusherCluster]);

    // Initialize Agora
    useEffect(() => {
        if (!agoraAppId || !channelName) return;

        const initAgora = async () => {
            client.current = AgoraRTC.createClient({ mode: "rtc", codec: "vp8" });

            // Event listeners
            client.current.on("user-published", handleUserPublished);
            client.current.on("user-unpublished", handleUserUnpublished);

            try {
                await client.current.join(agoraAppId, channelName, agoraToken || null, uid);
                
                // Create and publish local tracks
                const [audioTrack, videoTrack] = await AgoraRTC.createMicrophoneAndCameraTracks();
                localTracks.current.audioTrack = audioTrack;
                localTracks.current.videoTrack = videoTrack;

                if (localVideoRef.current) {
                    videoTrack.play(localVideoRef.current);
                }

                await client.current.publish([audioTrack, videoTrack]);
                setJoined(true);
            } catch (error) {
                console.error("Agora join failed", error);
            }
        };

        initAgora();

        return () => {
            const leave = async () => {
                localTracks.current.audioTrack?.close();
                localTracks.current.videoTrack?.close();
                if (client.current) {
                    await client.current.leave();
                }
            };
            leave();
        };
    }, [agoraAppId, channelName, agoraToken, uid]);

    const handleUserPublished = async (user, mediaType) => {
        await client.current.subscribe(user, mediaType);
        if (mediaType === "video") {
            setRemoteUsers(prev => {
                if (prev.find(u => u.uid === user.uid)) return prev;
                return [...prev, user];
            });
        }
        if (mediaType === "audio") {
            user.audioTrack.play();
        }
    };

    const handleUserUnpublished = (user) => {
        setRemoteUsers(prev => prev.filter(u => u.uid !== user.uid));
    };

    // Auto-play remote videos
    useEffect(() => {
        remoteUsers.forEach(user => {
            const container = document.getElementById(`remote-video-${user.uid}`);
            if (container && user.videoTrack) {
                user.videoTrack.play(container);
            }
        });
    }, [remoteUsers]);

    const toggleMic = async () => {
        if (localTracks.current.audioTrack) {
            await localTracks.current.audioTrack.setEnabled(!micOn);
            setMicOn(!micOn);
        }
    };

    const toggleCam = async () => {
        if (localTracks.current.videoTrack) {
            await localTracks.current.videoTrack.setEnabled(!camOn);
            setCamOn(!camOn);
        }
    };

    const sendMessage = async () => {
        if (!chatMsg.trim()) return;

        const myInitials = auth?.user?.name?.split(" ").map(n => n[0]).join("") || "ME";
        
        // Optimistic update
        setMessages(prev => [...prev, { 
            sender: myInitials, 
            text: chatMsg, 
            time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
            isMe: true
        }]);

        const msg = chatMsg;
        setChatMsg("");

        try {
            await axios.post(`/live-class/${classId}/message`, { message: msg });
        } catch (error) {
            console.error("Failed to send message", error);
        }
    };

    return (
        <DashboardLayout role={auth?.user?.role} userName={auth?.user?.name?.split(" ")[0] || "User"}>
            <div className="space-y-4">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <span className="flex items-center gap-1.5 text-sm">
                            <span className={`h-2.5 w-2.5 rounded-full ${joined ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`} />
                            <span className={`font-semibold ${joined ? 'text-green-600' : 'text-gray-500'}`}>
                                {joined ? 'Live' : 'Connecting...'}
                            </span>
                        </span>
                        <h1 className="text-xl font-bold">Class Session #{classId}</h1>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="flex -space-x-2 mr-4">
                           <div className="w-8 h-8 rounded-full bg-primary/20 border-2 border-white flex items-center justify-center text-[10px] font-bold">
                                {auth?.user?.name?.[0]}
                           </div>
                           {remoteUsers.map(u => (
                               <div key={u.uid} className="w-8 h-8 rounded-full bg-secondary border-2 border-white flex items-center justify-center text-[10px] font-bold">
                                   U{u.uid}
                               </div>
                           ))}
                        </div>
                        <Button variant="outline" size="sm">Class Details</Button>
                        <Button variant="destructive" size="sm" className="gap-1" onClick={() => router.visit('/dashboard')}>
                            <Phone className="h-4 w-4 rotate-[135deg]" /> End
                        </Button>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                    {/* Video area */}
                    <div className="lg:col-span-2 space-y-4">
                        <div className="relative bg-black rounded-2xl aspect-video flex items-center justify-center overflow-hidden border border-border shadow-2xl">
                            
                            {/* Main Display (Remote User if exists, else Local) */}
                            {remoteUsers.length > 0 ? (
                                <div id={`remote-video-${remoteUsers[0].uid}`} className="w-full h-full" />
                            ) : (
                                <div ref={localVideoRef} className="w-full h-full scale-x-[-1]" />
                            )}

                            {!camOn && !remoteUsers.length && (
                                <div className="absolute inset-0 flex items-center justify-center bg-muted/20 backdrop-blur-sm">
                                    <div className="h-28 w-28 rounded-full bg-primary/10 flex items-center justify-center text-primary text-4xl font-bold border-2 border-primary/20">
                                        {auth?.user?.name?.split(" ").map(n => n[0]).join("") || "U"}
                                    </div>
                                </div>
                            )}

                            {/* PIP Display (Local User if remote user is main) */}
                            {remoteUsers.length > 0 && (
                                <div className="absolute bottom-4 right-4 h-32 w-48 rounded-xl bg-black border border-white/20 shadow-xl overflow-hidden z-10">
                                    <div ref={localVideoRef} className="w-full h-full scale-x-[-1]" />
                                    {!camOn && (
                                        <div className="absolute inset-0 flex items-center justify-center bg-muted/40 backdrop-blur-md">
                                            <div className="h-10 w-10 rounded-full bg-primary/15 flex items-center justify-center text-primary font-bold text-sm">
                                                {auth?.user?.name?.[0]}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* Remote User Label */}
                            {remoteUsers.length > 0 && (
                                <div className="absolute top-4 left-4 px-3 py-1 bg-black/50 backdrop-blur-md rounded-full text-white text-xs font-medium border border-white/10 flex items-center gap-2">
                                    <Users size={12} />
                                    Tutor Joined
                                </div>
                            )}
                        </div>

                        {/* Controls */}
                        <div className="flex items-center justify-center gap-4 py-2">
                            <button
                                onClick={toggleMic}
                                className={`h-14 w-14 rounded-full flex items-center justify-center shadow-lg transition-all active:scale-95 ${micOn ? "bg-white text-gray-700 hover:bg-gray-50" : "bg-destructive text-white hover:bg-destructive/90"
                                    }`}
                            >
                                {micOn ? <Mic className="h-6 w-6" /> : <MicOff className="h-6 w-6" />}
                            </button>
                            <button
                                onClick={toggleCam}
                                className={`h-14 w-14 rounded-full flex items-center justify-center shadow-lg transition-all active:scale-95 ${camOn ? "bg-white text-gray-700 hover:bg-gray-50" : "bg-destructive text-white hover:bg-destructive/90"
                                    }`}
                            >
                                {camOn ? <Video className="h-6 w-6" /> : <VideoOff className="h-6 w-6" />}
                            </button>
                            <button className="h-14 w-14 rounded-full bg-white text-gray-700 hover:bg-gray-50 shadow-lg flex items-center justify-center transition-all active:scale-95">
                                <Monitor className="h-6 w-6" />
                            </button>
                            <button className="h-14 w-14 rounded-full bg-white text-gray-700 hover:bg-gray-50 shadow-lg flex items-center justify-center transition-all active:scale-95">
                                <MessageSquare className="h-6 w-6" />
                            </button>
                            <button className="h-14 w-14 rounded-full bg-white text-gray-700 hover:bg-gray-50 shadow-lg flex items-center justify-center transition-all active:scale-95">
                                <MoreHorizontal className="h-6 w-6" />
                            </button>
                        </div>
                    </div>

                    {/* Chat sidebar */}
                    <div className="bg-white border border-border rounded-2xl flex flex-col h-[550px] shadow-sm overflow-hidden">
                        <div className="p-4 border-b border-border bg-gray-50/50">
                            <p className="font-bold text-sm text-gray-700">Class Chat</p>
                        </div>
                        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-white">
                            {messages.map((m, i) => (
                                <div key={i} className={`flex flex-col ${m.isMe ? "items-end" : "items-start"}`}>
                                    <div className="flex items-center gap-1.5 mb-1 px-1">
                                        <span className="text-[10px] font-bold text-gray-400 uppercase">{m.sender}</span>
                                        <span className="text-[10px] text-gray-300">{m.time}</span>
                                    </div>
                                    <div className={`max-w-[85%] rounded-2xl px-4 py-2 text-sm shadow-sm ${m.isMe
                                            ? "bg-[#1A744C] text-white rounded-tr-none"
                                            : "bg-gray-100 text-gray-800 rounded-tl-none"
                                        }`}>
                                        {m.text}
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="p-4 border-t border-border bg-gray-50/30 flex gap-2">
                            <input
                                type="text"
                                value={chatMsg}
                                onChange={(e) => setChatMsg(e.target.value)}
                                onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                                placeholder="Type a message..."
                                className="flex-1 text-sm bg-white border border-gray-200 rounded-full px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#1A744C]/20 transition-all"
                            />
                            <button
                                onClick={sendMessage}
                                className="h-10 w-10 rounded-full bg-[#1A744C] text-white flex items-center justify-center shadow-md hover:opacity-90 active:scale-95 transition-all"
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
