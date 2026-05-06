import { useState } from 'react'
import { Copy, Check } from 'lucide-react'
import MobilePhone from "../../../assets/mobile-phone.png"

export default function WaitlistDashboard({ entry }) {
    const [copied, setCopied] = useState(false)

    if (!entry) return null

    const referralLink = `${window.location.origin}/wl/${entry.referral_code}`
    const displayLink = `acadaven.com/wl/${entry.referral_code}`

    const handleCopy = () => {
        navigator.clipboard.writeText(referralLink).catch(() => { })
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
    }

    return (
        <section
            id="referral"
            className="py-10 pb-10 px-5 sm:px-8"
            style={{ backgroundColor: '#f7f9f7' }}
        >
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col lg:flex-row items-center gap-10">

                    {/* ── Left panel ── */}
                    <div className="w-full lg:w-7/12 flex flex-col gap-8">

                        {/* Position card */}
                        <div
                            className="bg-white rounded-2xl p-8 pb-12 shadow-sm flex flex-col gap-5"
                            style={{ border: '1px solid #ebebeb' }}
                        >
                            <div>
                                <div className="flex items-baseline gap-2 text-[#00261B]">
                                    <span className="text-3xl font-normal leading-none">
                                        #{entry.position}
                                    </span>
                                    <span className="text-2xl font-normal">
                                        your place in line
                                    </span>
                                </div>
                                <p className="text-sm text-[#404944] mt-3">
                                    Start moving up the waitlist today by sharing with friends and family.
                                    {entry.referral_count > 0 && (
                                        <span className="block mt-1 font-medium" style={{ color: '#1E9060' }}>
                                            🎉 You've referred {entry.referral_count} {entry.referral_count === 1 ? 'person' : 'people'}!
                                        </span>
                                    )}
                                </p>
                            </div>

                            {/* Progress bar */}
                            <div>
                                <div
                                    className="w-full h-2.5 rounded-full overflow-hidden"
                                    style={{ backgroundColor: '#f0f0f0' }}
                                >
                                    <div
                                        className="h-full rounded-l-full transition-all duration-700"
                                        style={{ width: `${entry.progress}%`, backgroundColor: '#F29525' }}
                                    />
                                </div>
                                <div className="flex justify-between mt-2.5">
                                    <span className="text-xs text-gray-500 font-medium uppercase tracking-wide">
                                        Position: {entry.position.toLocaleString()} of {entry.total_waitlist.toLocaleString()}
                                    </span>
                                    <span
                                        className="text-xs font-normal uppercase tracking-wide"
                                        style={{ color: '#474742' }}
                                    >
                                        Top {entry.top_percent}% Get Early Access
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Referral link */}
                        <div className="flex flex-col gap-4">
                            <div>
                                <h3 className="font-normal text-[#00261B] text-2xl">
                                    Your Unique Referral Link
                                </h3>
                                <p className="text-sm text-[#404944] mt-2">
                                    Share your unique referral link to jump ahead of the queue.
                                </p>
                            </div>

                            <div
                                className="flex items-center justify-between gap-2 bg-white rounded-xl px-5 py-4"
                                style={{ border: '1px solid #e0e0e0' }}
                            >
                                <span className="text-sm text-[#8E8E93] truncate">
                                    {displayLink}
                                </span>
                                <button
                                    onClick={handleCopy}
                                    className="flex-shrink-0 w-9 h-9 rounded-lg flex items-center justify-center transition-all hover:opacity-80 active:scale-95"
                                    style={{ backgroundColor: copied ? '#1c6b3e' : '#e8f5ee' }}
                                    aria-label="Copy referral link"
                                >
                                    {copied
                                        ? <Check size={16} className="text-white" />
                                        : <Copy size={16} style={{ color: '#1c6b3e' }} />
                                    }
                                </button>
                            </div>

                            {/* Social share buttons */}
                            <div className="flex gap-3 mt-2">
                                <a
                                    href={`https://twitter.com/intent/tweet?text=Join%20me%20on%20Acadaven%20waitlist!&url=${encodeURIComponent(referralLink)}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-4 py-2 rounded-md text-sm font-medium text-white transition-all hover:opacity-90"
                                    style={{ backgroundColor: '#1DA1F2' }}
                                >
                                    Share on X
                                </a>
                                <a
                                    href={`https://wa.me/?text=${encodeURIComponent('Join me on the Acadaven waitlist! ' + referralLink)}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-4 py-2 rounded-md text-sm font-medium text-white transition-all hover:opacity-90"
                                    style={{ backgroundColor: '#25D366' }}
                                >
                                    WhatsApp
                                </a>
                            </div>

                        </div>

                    </div>

                    {/* ── Right panel: phone mockups ── */}
                    <div className="w-full lg:w-7/12 ">
                        <img
                            src={MobilePhone}
                            alt="Acadaven app onboarding"
                            style={{

                                filter: 'drop-shadow(0 16px 32px rgba(0,0,0,0.15))',
                            }}
                        />
                    </div>

                </div>
            </div>
        </section>
    )
}
