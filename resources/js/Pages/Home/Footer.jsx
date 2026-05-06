import { Globe, Share2, Mail, ArrowRight, ShieldCheck } from 'lucide-react'
import { useForm } from '@inertiajs/react'

const courses = [
  'Physics & Chemistry',
  'Mathematics',
  'Further Mathematics',
  'English & Literature',
]

const company = [
  { name: 'About Us', href: '#about' },
  { name: 'Features', href: '#features' },
  { name: 'Exams', href: '#features' },
  { name: 'Tutors', href: '#tutors' }
]

export default function Footer({ onToast }) {
  const { data, setData, post, processing, reset } = useForm({
    email: '',
  })

  const handleSubscribe = (e) => {
    e.preventDefault()
    post('/waitlist/join', {
      preserveScroll: true,
      onSuccess: () => {
        reset('email')
        // Welcome.jsx will handle the flash message toast
      },
    })
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Acadaven',
        text: 'Join the waitlist for Acadaven - Premium academic tutoring!',
        url: window.location.href,
      })
    } else {
      navigator.clipboard.writeText(window.location.href)
      onToast?.('Link copied to clipboard! 📋')
    }
  }

  return (
    <footer style={{ backgroundColor: '#1A744C' }}>
      {/* Main footer grid */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5 gap-10">
          {/* Brand column */}
          <div className="flex flex-col gap-5">
            <span
              className="text-white font-bold text-xl tracking-wide"
            >
              Acadaven
            </span>
            <p className="text-white/60 text-sm leading-relaxed max-w-xs">
              Premium academic tutoring platform dedicated to student success
              through 1-on-1 expert guidance.
            </p>
            {/* Social icons */}
            <div className="flex gap-3 mt-1">
              <a
                href="https://acadaven.com"
                target="_blank"
                className="w-9 h-9 rounded-xl flex items-center justify-center transition-opacity hover:opacity-80"
                style={{ backgroundColor: '#F29525' }}
                aria-label="Website"
              >
                <Globe size={15} className="text-white" />
              </a>
              <button
                onClick={handleShare}
                className="w-9 h-9 rounded-xl flex items-center justify-center transition-opacity hover:opacity-80"
                style={{ backgroundColor: '#F29525' }}
                aria-label="Share"
              >
                <Share2 size={15} className="text-white" />
              </button>
              <a
                href="mailto:hello@acadaven.com"
                className="w-9 h-9 rounded-xl flex items-center justify-center transition-opacity hover:opacity-80"
                style={{ backgroundColor: '#F29525' }}
                aria-label="Email"
              >
                <Mail size={15} className="text-white" />
              </a>
            </div>
          </div>

          {/* Courses column */}
          <div className="flex flex-col pl-0 sm:pl-10 gap-4">
            <h4 className="text-white text-xs font-bold tracking-widest uppercase">
              Courses
            </h4>
            <ul className="flex flex-col gap-3.5">
              {courses.map((c) => (
                <li key={c}>
                  <a
                    href="#features"
                    className="text-white/70 text-sm hover:text-white transition-colors"
                  >
                    {c}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company column */}
          <div className="flex flex-col pl-0 sm:pl-10 gap-4">
            <h4 className="text-white text-xs font-bold tracking-widest uppercase">
              Company
            </h4>
            <ul className="flex flex-col gap-3.5">
              {company.map((c) => (
                <li key={c.name}>
                  <a
                    href={c.href}
                    className="text-white/70 text-sm hover:text-white transition-colors"
                  >
                    {c.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter column */}
          <div className="flex flex-col gap-4">
            <h4 className="text-white text-xs font-bold tracking-widest uppercase">
              News Letter
            </h4>
            <p className="text-white text-sm leading-relaxed">
              Stay updated with Acadaven academic tips and news.
            </p>
            <form onSubmit={handleSubscribe} className="flex items-center gap-2 mt-1">
              <input
                type="email"
                required
                value={data.email}
                onChange={e => setData('email', e.target.value)}
                placeholder="Email address"
                className="flex-1 bg-white/10 text-white text-sm px-4 py-3 rounded-xl outline-none placeholder:text-white/50 focus:bg-white/20 transition-colors"
              />
              <button
                type="submit"
                disabled={processing}
                className="px-3 py-3 rounded-xl border border-white text-white flex items-center justify-center transition-opacity hover:opacity-80 disabled:opacity-50"
                style={{ backgroundColor: '#1A744C' }}
                aria-label="Subscribe"
              >
                {processing ? (
                    <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                ) : (
                    <ArrowRight size={16} />
                )}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-5 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-3">
        <p className="text-white/90 text-sm">
          © 2026 Acadaven, All rights reserved.
        </p>
        <div className="flex items-center gap-5">
          <span className="text-white/90 text-sm flex items-center gap-1.5">
            <Globe size={14} className="text-white/80" />
            Global Reach
          </span>
          <span className="text-white/90 text-sm flex items-center gap-1.5">
            <ShieldCheck size={14} className="text-white/80" />
            Certified Quality
          </span>
        </div>
      </div>
    </footer>
  )
}
