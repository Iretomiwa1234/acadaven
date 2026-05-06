import { useState, useEffect } from 'react'
import { usePage } from '@inertiajs/react'
import Navbar from '../Pages/Waitlist/Navbar'
import Footer from '../Pages/Home/Footer'
import WaitlistHero from '../Pages/Waitlist/Hero'
import WaitlistDashboard from '../Pages/Waitlist/Dashboard'
import WaitlistCTA from '../Pages/Waitlist/CTA'
import Steps from '../Pages/Home/Steps'
import AboutUs from '../Pages/Home/AboutUs'
import Features from '../Pages/Home/Features'
import Tutors from '../Pages/Home/Tutors'

const links = [
    { label: 'About Us', href: '#about' },
    { label: 'Features', href: '#features' },
    { label: 'Tutors', href: '#tutors' },
    { label: 'Referral', href: '#referral' },
]

const buttons = [
    { label: 'Join Waitlist', href: '/' },
]

const footerLinks = {
    features: [
        { label: 'About Us', href: '/home' },
        { label: 'Referrals', href: '/referrals' },
        { label: 'Join Waitlist', href: '/join-waitlist' },
        { label: 'Contact', href: '/contact' },
    ],
}

const lastSection = {
    'Join Waitlist': 'Stay updated with Acadaven academic launching.'
}


export default function Welcome({ totalWaitlist }) {
    const { props } = usePage()
    const flashWaitlist = props.flash?.waitlist
    const [entry, setEntry] = useState(null)
    const [showToast, setShowToast] = useState(false)
    const [toastMessage, setToastMessage] = useState('')

    // On mount or when flash data changes, pick up entry from flash
    useEffect(() => {
        if (flashWaitlist?.entry) {
            setEntry(flashWaitlist.entry)
            localStorage.setItem('waitlist_email', flashWaitlist.entry.email)
            if (flashWaitlist.joined) {
                setToastMessage("🎉 You're on the list! Check your inbox for confirmation.")
                setShowToast(true)
            } else if (flashWaitlist.already_joined) {
                setToastMessage("You're already on the waitlist! Here's your status.")
                setShowToast(true)
            }
        }
    }, [flashWaitlist])

    // Check localStorage for returning visitors (only if no flash data)
    useEffect(() => {
        if (!flashWaitlist?.entry) {
            const savedEmail = localStorage.getItem('waitlist_email')
            if (savedEmail) {
                const csrfToken = document.querySelector('meta[name="csrf-token"]')?.content
                    || document.cookie.match(/XSRF-TOKEN=([^;]+)/)?.[1]
                if (!csrfToken) return

                fetch('/waitlist/status', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'X-CSRF-TOKEN': csrfToken,
                        'Accept': 'application/json',
                    },
                    body: JSON.stringify({ email: savedEmail }),
                })
                    .then(res => res.ok ? res.json() : null)
                    .then(data => {
                        if (data?.found) setEntry(data.entry)
                    })
                    .catch(() => {})
            }
        }
    }, [])

    const handleJoinSuccess = (entryData) => {
        setEntry(entryData)
        localStorage.setItem('waitlist_email', entryData.email)
    }

    const triggerToast = (message) => {
        setToastMessage(message)
        setShowToast(true)
    }

    // Success toast timer
    useEffect(() => {
        if (showToast) {
            const timer = setTimeout(() => setShowToast(false), 5000)
            return () => clearTimeout(timer)
        }
    }, [showToast])

    return (
        <div className="min-h-screen flex flex-col">
            <Navbar links={links} buttons={buttons} />

            {/* Success toast */}
            {showToast && (
                <div
                    className="fixed top-20 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 px-5 py-3 rounded-xl shadow-lg text-white text-sm font-medium"
                    style={{ backgroundColor: '#1c6b3e' }}
                >
                    <span>{toastMessage}</span>
                    <button
                        onClick={() => setShowToast(false)}
                        className="ml-2 text-white/70 hover:text-white text-lg leading-none"
                    >
                        ×
                    </button>
                </div>
            )}

            <main className="flex-1">
                <WaitlistHero onJoinSuccess={handleJoinSuccess} />
                <WaitlistDashboard entry={entry} />

                {/* Product Teasers */}
                <Steps />
                <AboutUs />
                <Features />
                <Tutors />

                <WaitlistCTA totalWaitlist={totalWaitlist} />
            </main>

            <Footer 
                onToast={triggerToast}
                footerLinks={footerLinks} 
                lastSection={lastSection} 
            />
        </div>
    )
}
