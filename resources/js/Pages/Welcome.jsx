import Navbar from '../Pages/Home/Navbar'
import Hero from '../Pages/Home/Hero'
import Steps from '../Pages/Home/Steps'
import AboutUs from '../Pages/Home/AboutUs'
import Features from '../Pages/Home/Features'
import ExamPrep from '../Pages/Home/ExamPrep'
import Tutors from '../Pages/Home/Tutors'
import AppDownload from '../Pages/Home/AppDownload'
import CTA from '../Pages/Home/CTA'
import Footer from '../Pages/Home/Footer'

export default function Welcome() {
    return (
        <div className="min-h-screen" style={{ fontFamily: 'DM Sans, sans-serif' }}>
            <Navbar />
            <Hero />
            <Steps />
            <AboutUs />
            <Features />
            <ExamPrep />
            <Tutors />
            <AppDownload />
            <CTA />
            <Footer />
        </div>
    )
}

