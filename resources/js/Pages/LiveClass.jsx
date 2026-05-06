import { useState, useEffect, useRef } from "react";
import { router, usePage } from "@inertiajs/react";
import { Mic, MicOff, Video, VideoOff, Monitor, MoreHorizontal, Phone, MessageSquare, Send, Users, Clock } from "lucide-react";
import DashboardLayout from "@/Components/DashboardLayout";
import { Button } from "@/Components/ui/button";
import AgoraRTC from "agora-rtc-sdk-ng";
import { initEcho } from "@/echo";
import axios from "axios";

const LiveClass = ({ classId, agoraAppId, agoraToken, channelName, uid, pusherKey, pusherCluster }) => {
    const { auth } = usePage().props;

    // Load initial settings from localStorage
    const savedMic = localStorage.getItem('class_mic_on') !== 'false';
    const savedCam = localStorage.getItem('class_cam_on') !== 'false';

    const [micOn, setMicOn] = useState(savedMic);
    const [camOn, setCamOn] = useState(savedCam);
    const [showChat, setShowChat] = useState(false);
    const [showSettings, setShowSettings] = useState(false);
    const [showParticipants, setShowParticipants] = useState(false);
    const [isSharingScreen, setIsSharingScreen] = useState(false);
    const [chatMsg, setChatMsg] = useState("");
    const [messages, setMessages] = useState([
        { sender: "System", text: "Welcome to the class!", time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) },
    ]);
    const [remoteUsers, setRemoteUsers] = useState([]);
    const [allParticipants, setAllParticipants] = useState([]);
    const [joined, setJoined] = useState(false);
    const [duration, setDuration] = useState(0);

    const client = useRef(null);
    const localTracks = useRef({
        videoTrack: null,
        audioTrack: null,
        screenTrack: null
    });

    const localVideoRef = useRef(null);
    const videoContainerRef = useRef(null);
    const chatEndRef = useRef(null);

    // Persistent Settings
    useEffect(() => {
        localStorage.setItem('class_mic_on', micOn);
    }, [micOn]);

    useEffect(() => {
        localStorage.setItem('class_cam_on', camOn);
    }, [camOn]);

    // Duration Timer
    useEffect(() => {
        let timer;
        if (joined) {
            timer = setInterval(() => {
                setDuration(prev => prev + 1);
            }, 1000);
        }
        return () => clearInterval(timer);
    }, [joined]);

    const formatDuration = (seconds) => {
        const hrs = Math.floor(seconds / 3600);
        const mins = Math.floor((seconds % 3600) / 60);
        const secs = seconds % 60;
        return `${hrs > 0 ? hrs + ':' : ''}${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const scrollToBottom = () => {
        chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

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
        initEcho(pusherKey, pusherCluster);
        const channel = window.Echo.private(`live-class.${classId}`);

        channel.listen('.message.sent', (e) => {
            if (e.user.id === auth.user.id) return;
            setMessages(prev => [...prev, {
                sender: e.user.initials,
                text: e.message,
                time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
                isMe: false
            }]);
        });

        return () => window.Echo.leave(`live-class.${classId}`);
    }, [classId, pusherKey, pusherCluster]);

    // Initialize Agora
    useEffect(() => {
        if (!agoraAppId || !channelName) return;

        const initAgora = async () => {
            client.current = AgoraRTC.createClient({ mode: "rtc", codec: "vp8" });

            // Media Subscription Handlers
            client.current.on("user-published", handleUserPublished);
            client.current.on("user-unpublished", handleUserUnpublished);

            // Roster Handlers (Ensures users show up even without camera)
            client.current.on("user-joined", (user) => {
                 setAllParticipants(prev => {
                    if (prev.find(u => u.uid === user.uid)) return prev;
                    return [...prev, user];
                });
            });

            client.current.on("user-left", (user) => {
                setAllParticipants(prev => prev.filter(u => u.uid !== user.uid));
                setRemoteUsers(prev => prev.filter(u => u.uid !== user.uid));
            });

            try {
                // 1. Join the channel first - this is the "handshake"
                await client.current.join(agoraAppId, channelName, agoraToken || null, uid);

                // Join successful! Set state to 'Live' and start timer immediately
                setJoined(true);

                // 2. Now attempt to initialize media (Camera/Mic)
                // We do this in a separate block so errors here don't break the "Joined" state
                try {
                    const [audioTrack, videoTrack] = await AgoraRTC.createMicrophoneAndCameraTracks()
                        .catch(e => {
                            console.warn("Local media initialization skipped or failed:", e.message);
                            return [null, null];
                        });

                    if (audioTrack) {
                        localTracks.current.audioTrack = audioTrack;
                        await audioTrack.setEnabled(micOn);
                    }

                    if (videoTrack) {
                        localTracks.current.videoTrack = videoTrack;
                        await videoTrack.setEnabled(camOn);
                        if (localVideoRef.current) {
                            videoTrack.play(localVideoRef.current);
                        }
                    }

                    // Only publish what we actually created
                    const tracksToPublish = [audioTrack, videoTrack].filter(t => t !== null);
                    if (tracksToPublish.length > 0) {
                        await client.current.publish(tracksToPublish);
                    }

                } catch (mediaError) {
                    console.error("Secondary media error:", mediaError);
                }

            } catch (error) {
                console.error("Agora core join failed:", error);
                // If the core join fails, we stay in "Connecting..." but at least we log why
            }
        };

        initAgora();

        return () => {
            const leave = async () => {
                localTracks.current.audioTrack?.close();
                localTracks.current.videoTrack?.close();
                localTracks.current.screenTrack?.close();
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

    const handleUserUnpublished = (user, mediaType) => {
        if (mediaType === "video") {
            setRemoteUsers(prev => prev.filter(u => u.uid !== user.uid));
        }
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

    const toggleScreenShare = async () => {
        if (!isSharingScreen) {
            try {
                const screenTrack = await AgoraRTC.createScreenVideoTrack();
                localTracks.current.screenTrack = screenTrack;
                if (localTracks.current.videoTrack) {
                    await client.current.unpublish(localTracks.current.videoTrack);
                }
                await client.current.publish(screenTrack);
                if (localVideoRef.current) {
                    screenTrack.play(localVideoRef.current);
                }
                setIsSharingScreen(true);
                setShowSettings(false);
                screenTrack.on("track-ended", () => stopScreenShare());
            } catch (error) {
                console.error("Screen share failed", error);
            }
        } else {
            await stopScreenShare();
        }
    };

    const stopScreenShare = async () => {
        if (localTracks.current.screenTrack) {
            await client.current.unpublish(localTracks.current.screenTrack);
            localTracks.current.screenTrack.close();
            localTracks.current.screenTrack = null;
        }
        if (localTracks.current.videoTrack) {
            await client.current.publish(localTracks.current.videoTrack);
            if (localVideoRef.current) {
                localTracks.current.videoTrack.play(localVideoRef.current);
            }
        }
        setIsSharingScreen(false);
    };

    const sendMessage = async () => {
        if (!chatMsg.trim()) return;
        const myInitials = auth?.user?.name?.split(" ").map(n => n[0]).join("") || "ME";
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
            <div className="space-y-4 h-full flex flex-col">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <span className="flex items-center gap-1.5 text-sm">
                            <span className={`h-2.5 w-2.5 rounded-full ${joined ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`} />
                            <span className={`font-semibold ${joined ? 'text-green-600' : 'text-gray-500'}`}>
                                {joined ? 'Live' : 'Connecting...'}
                            </span>
                        </span>
                        <div className="h-4 w-[1px] bg-gray-300 mx-1" />
                        <span className="flex items-center gap-1.5 text-sm font-medium text-gray-500 bg-secondary/50 px-3 py-1 rounded-full border border-border">
                            <Clock size={14} className={joined ? "text-primary" : "text-gray-400"} />
                            {formatDuration(duration)}
                        </span>
                        <h1 className="text-xl font-bold ml-2">Class Session #{classId}</h1>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="flex -space-x-2 mr-4">
                           <div className="w-8 h-8 rounded-full bg-primary/20 border-2 border-white flex items-center justify-center text-[10px] font-bold">
                                {auth?.user?.name?.[0]}
                           </div>
                           {allParticipants.map(u => (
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

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1 min-h-0">
                    {/* Video area */}
                    <div className={`${(showChat || showParticipants) ? "lg:col-span-2" : "lg:col-span-3"} space-y-4 flex flex-col transition-all duration-300`}>
                        <div ref={videoContainerRef} className="relative bg-black rounded-2xl flex-1 flex items-center justify-center overflow-hidden border border-border shadow-2xl min-h-[400px]">
                            {remoteUsers.length > 0 ? (
                                <div id={`remote-video-${remoteUsers[0].uid}`} className="w-full h-full" />
                            ) : (
                                <div ref={localVideoRef} className="w-full h-full scale-x-[-1]" />
                            )}
                            {(!camOn && !remoteUsers.length && !isSharingScreen) && (
                                <div className="absolute inset-0 flex items-center justify-center bg-muted/20 backdrop-blur-sm">
                                    <div className="h-28 w-28 rounded-full bg-primary/10 flex items-center justify-center text-primary text-4xl font-bold border-2 border-primary/20">
                                        {auth?.user?.name?.split(" ").map(n => n[0]).join("") || "U"}
                                    </div>
                                </div>
                            )}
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
                            {remoteUsers.length > 0 && (
                                <div className="absolute top-4 left-4 px-3 py-1 bg-black/50 backdrop-blur-md rounded-full text-white text-xs font-medium border border-white/10 flex items-center gap-2">
                                    <Users size={12} />
                                    Tutor Joined
                                </div>
                            )}
                            {isSharingScreen && (
                                <div className="absolute top-4 right-4 px-3 py-1 bg-red-600/80 backdrop-blur-md rounded-full text-white text-xs font-bold border border-white/10 flex items-center gap-2 animate-pulse">
                                    <Monitor size={12} />
                                    Screen Sharing Active
                                </div>
                            )}
                        </div>

                        {/* Controls */}
                        <div className="flex items-center justify-center gap-4 py-2 relative">
                            <button
                                onClick={toggleMic}
                                title={micOn ? "Mute" : "Unmute"}
                                className={`h-14 w-14 rounded-full flex items-center justify-center shadow-lg transition-all active:scale-95 ${micOn ? "bg-white text-gray-700 hover:bg-gray-50" : "bg-destructive text-white hover:bg-destructive/90"
                                    }`}
                            >
                                {micOn ? <Mic className="h-6 w-6" /> : <MicOff className="h-6 w-6" />}
                            </button>
                            <button
                                onClick={toggleCam}
                                title={camOn ? "Stop Video" : "Start Video"}
                                className={`h-14 w-14 rounded-full flex items-center justify-center shadow-lg transition-all active:scale-95 ${camOn ? "bg-white text-gray-700 hover:bg-gray-50" : "bg-destructive text-white hover:bg-destructive/90"
                                    }`}
                            >
                                {camOn ? <Video className="h-6 w-6" /> : <VideoOff className="h-6 w-6" />}
                            </button>
                            <button onClick={toggleFullScreen} title="Toggle Fullscreen" className="h-14 w-14 rounded-full bg-white text-gray-700 hover:bg-gray-50 shadow-lg flex items-center justify-center transition-all active:scale-95">
                                <Monitor className="h-6 w-6" />
                            </button>
                            <button onClick={() => setShowChat(!showChat)} title={showChat ? "Hide Chat" : "Show Chat"} className={`h-14 w-14 rounded-full shadow-lg flex items-center justify-center transition-all active:scale-95 ${showChat ? "bg-[#1A744C] text-white" : "bg-white text-gray-700 hover:bg-gray-50"}`}>
                                <MessageSquare className="h-6 w-6" />
                            </button>

                            <div className="relative">
                                <button onClick={() => setShowSettings(!showSettings)} title="More Settings" className={`h-14 w-14 rounded-full shadow-lg flex items-center justify-center transition-all active:scale-95 ${showSettings ? "bg-gray-200 text-gray-900" : "bg-white text-gray-700 hover:bg-gray-50"}`}>
                                    <MoreHorizontal className="h-6 w-6" />
                                </button>
                                {showSettings && (
                                    <div className="absolute bottom-16 right-0 w-64 bg-white rounded-2xl shadow-2xl border border-border p-2 z-50 animate-in fade-in slide-in-from-bottom-2">
                                        <div className="p-2 border-b border-gray-50 mb-1 flex justify-between items-center">
                                            <p className="text-[10px] font-bold text-gray-400 uppercase px-2">Control Panel</p>
                                            {isSharingScreen && <span className="text-[9px] bg-red-100 text-red-600 px-2 py-0.5 rounded-full font-bold animate-pulse">Live Sharing</span>}
                                        </div>
                                        <button onClick={() => { setShowParticipants(!showParticipants); setShowSettings(false); }} className={`w-full text-left px-4 py-2.5 text-sm rounded-xl transition-colors flex items-center gap-3 ${showParticipants ? "bg-primary/10 text-primary" : "text-gray-700 hover:bg-gray-50"}`}>
                                            <Users size={16} className={showParticipants ? "text-primary" : "text-gray-400"} />
                                            Participant List ({allParticipants.length + 1})
                                        </button>
                                        <button onClick={toggleScreenShare} className={`w-full text-left px-4 py-2.5 text-sm rounded-xl transition-colors flex items-center gap-3 ${isSharingScreen ? "bg-red-50 text-red-600" : "text-gray-700 hover:bg-gray-50"}`}>
                                            <Monitor size={16} className={isSharingScreen ? "text-red-600" : "text-gray-400"} />
                                            {isSharingScreen ? "Stop Sharing" : "Share Screen"}
                                        </button>
                                        <div className="my-1 border-t border-gray-50"></div>
                                        <button onClick={() => router.visit('/dashboard')} className="w-full text-left px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 rounded-xl transition-colors flex items-center gap-3">
                                            <Phone size={16} className="rotate-[135deg]" />
                                            Leave Session
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Side Panel (Chat & Participants) */}
                    <div className={`${(showChat || showParticipants) ? "flex" : "hidden"} flex-col w-full h-full gap-4`}>
                        {showParticipants && (
                            <div className={`bg-white border border-border rounded-2xl flex flex-col ${showChat ? "h-1/3" : "h-full"} shadow-sm overflow-hidden animate-in fade-in slide-in-from-right-4`}>
                                <div className="p-4 border-b border-border bg-gray-50/50 flex justify-between items-center">
                                    <p className="font-bold text-sm text-gray-700">Participants</p>
                                    <button onClick={() => setShowParticipants(false)} className="text-gray-400 hover:text-gray-600 text-xl">&times;</button>
                                </div>
                                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-[#1A744C]/10 flex items-center justify-center text-[#1A744C] text-[10px] font-bold border border-[#1A744C]/20">ME</div>
                                            <span className="text-sm font-medium text-gray-700 truncate max-w-[120px]">{auth.user.name}</span>
                                        </div>
                                        <span className="text-[10px] bg-gray-100 px-2 py-0.5 rounded text-gray-500 uppercase">You</span>
                                    </div>
                                    {allParticipants.map(u => (
                                        <div key={u.uid} className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-[10px] font-bold border border-border">U{u.uid}</div>
                                            <span className="text-sm text-gray-600 truncate max-w-[150px]">Guest User #{u.uid}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                        {showChat && (
                            <div className={`bg-white border border-border rounded-2xl flex flex-col ${showParticipants ? "h-2/3" : "h-full"} shadow-sm overflow-hidden animate-in fade-in slide-in-from-right-4 duration-300`}>
                                <div className="p-4 border-b border-border bg-gray-50/50 flex justify-between items-center">
                                    <p className="font-bold text-sm text-gray-700">Class Chat</p>
                                    {!showParticipants && <button onClick={() => setShowChat(false)} className="text-gray-400 hover:text-gray-600 text-xl">&times;</button>}
                                </div>
                                <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-white">
                                    {messages.map((m, i) => (
                                        <div key={i} className={`flex flex-col ${m.isMe ? "items-end" : "items-start"}`}>
                                            <div className="flex items-center gap-1.5 mb-1 px-1">
                                                <span className="text-[10px] font-bold text-gray-400 uppercase">{m.sender}</span>
                                                <span className="text-[10px] text-gray-300">{m.time}</span>
                                            </div>
                                            <div className={`max-w-[85%] rounded-2xl px-4 py-2 text-sm shadow-sm ${m.isMe ? "bg-[#1A744C] text-white rounded-tr-none" : "bg-gray-100 text-gray-800 rounded-tl-none"}`}>
                                                {m.text}
                                            </div>
                                        </div>
                                    ))}
                                    <div ref={chatEndRef} />
                                </div>
                                <div className="p-4 border-t border-border bg-gray-50/30 flex gap-2">
                                    <input type="text" value={chatMsg} onChange={(e) => setChatMsg(e.target.value)} onKeyDown={(e) => e.key === "Enter" && sendMessage()} placeholder="Type a message..." className="flex-1 text-sm bg-white border border-gray-200 rounded-full px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#1A744C]/20 transition-all" />
                                    <button onClick={sendMessage} className="h-10 w-10 rounded-full bg-[#1A744C] text-white flex items-center justify-center shadow-md hover:opacity-90 active:scale-95 transition-all"><Send className="h-4 w-4" /></button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
};

export default LiveClass;
