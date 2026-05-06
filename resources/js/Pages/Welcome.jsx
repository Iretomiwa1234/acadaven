// import Navbar from '../Pages/Home/Navbar'
// import Hero from '../Pages/Home/Hero'
// import Steps from '../Pages/Home/Steps'
// import AboutUs from '../Pages/Home/AboutUs'
// import Features from '../Pages/Home/Features'
// import ExamPrep from '../Pages/Home/ExamPrep'
// import Tutors from '../Pages/Home/Tutors'
// import AppDownload from '../Pages/Home/AppDownload'
// import CTA from '../Pages/Home/CTA'
// import Footer from '../Pages/Home/Footer'

// export default function Welcome() {
//     return (
//         <div className="min-h-screen" style={{ fontFamily: 'DM Sans, sans-serif' }}>
//             <Navbar />
//             <Hero />
//             <Steps />
//             <AboutUs />
//             <Features />
//             <ExamPrep />
//             <Tutors />
//             <AppDownload />
//             <CTA />
//             <Footer />
//         </div>
//     )
// }



import { useState } from 'react'
import Navbar from '../Pages/Waitlist/Navbar'
import Footer from '../Pages/Home/Footer'
import WaitlistHero from '../Pages/Waitlist/Hero'
import WaitlistDashboard from '../Pages/Waitlist/Dashboard'
import WaitlistCTA from '../Pages/Waitlist/CTA'

const links = [
    { label: 'About Us', href: '#about' },
    { label: 'Referral', href: '#referral' },
]

const buttons = [
    { label: 'Login', href: '/login' },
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


export default function Welcome() {
    const [joined, setJoined] = useState(false)

    const handleJoin = (email) => {
        // TODO: POST email to your backend / Mailchimp / ConvertKit etc.
        console.log('Joined with:', email)
        setJoined(true)
    }

    return (
        <div className="min-h-screen flex flex-col">
            <Navbar links={links} buttons={buttons} />

            {/* Success toast */}
            {joined && (
                <div
                    className="fixed top-20 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 px-5 py-3 rounded-xl shadow-lg text-white text-sm font-medium"
                    style={{ backgroundColor: '#1c6b3e' }}
                >
                    <span>🎉</span>
                    <span>You're on the list! Check your inbox for confirmation.</span>
                    <button
                        onClick={() => setJoined(false)}
                        className="ml-2 text-white/70 hover:text-white text-lg leading-none"
                    >
                        ×
                    </button>
                </div>
            )}

            <main className="flex-1">
                <WaitlistHero onJoin={handleJoin} />
                <WaitlistDashboard />
                <WaitlistCTA />
            </main>

            <Footer footerLinks={footerLinks} lastSection={lastSection} />
        </div>
    )
}
