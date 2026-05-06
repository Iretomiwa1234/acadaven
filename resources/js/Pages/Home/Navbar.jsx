import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import logo from '../../../assets/logo.svg'

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  const links = [
    { label: 'About Us', href: '#about' },
    { label: 'Features', href: '#features' },
    { label: 'Exams', href: '#exams' },
    { label: 'Tutors', href: '#tutors' },
  ]

  return (
    <header className="bg-[#F7F9FC] sticky top-0 z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between h-16">

        {/* Logo */}
        <a href="/" className="flex items-center shrink-0">
          <img src={logo} alt="Acadaven Logo" className="h-8 w-auto" />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-gray-600 hover:text-green-700 transition"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="/login"
            className="text-sm font-semibold text-gray-700 hover:text-green-700 px-3 py-2"
          >
            Login
          </a>

          <a
            href="/register"
            className="flex items-center gap-2 px-6 py-3.5 text-sm font-normal text-white transition-all hover:opacity-90 active:scale-95 disabled:opacity-70 whitespace-nowrap cursor-pointer rounded-md"
            style={{ backgroundColor: '#1A744C' }}
          >
            Get Started
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden p-2 text-gray-700"
          onClick={() => setMobileOpen(true)}
          aria-label="Open Menu"
        >
          <Menu size={24} />
        </button>
      </div>

      {/* Fullscreen Mobile Menu */}
      {mobileOpen && (
        <div className="fixed inset-0 bg-white z-[100] flex flex-col">

          {/* Top Bar */}
          <div className="flex items-center justify-between h-16 px-5 border-b border-gray-100">
            <img src={logo} alt="Acadaven Logo" className="h-8 w-auto" />

            <button
              onClick={() => setMobileOpen(false)}
              aria-label="Close Menu"
              className="p-2 text-gray-700"
            >
              <X size={26} />
            </button>
          </div>

          {/* Centered Links */}
          <div className="flex-1 flex flex-col items-center justify-center gap-8 px-8">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-2xl font-medium text-gray-800 hover:text-[#1c6b3e] transition"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Bottom Actions */}
          <div className="px-6 pb-10 flex flex-col gap-4">
            <a
              href="/login"
              onClick={() => setMobileOpen(false)}
              className="w-full text-center py-4 rounded-xl border border-gray-300 font-semibold text-gray-700"
            >
              Login
            </a>

            <a
              href="/register"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2 px-6 py-3.5 text-sm font-normal text-white transition-all hover:opacity-90 active:scale-95 disabled:opacity-70 whitespace-nowrap cursor-pointer rounded-md"
              style={{ backgroundColor: '#1A744C' }}
            >
              Get Started
            </a>
          </div>

        </div>
      )}
    </header>
  )
}
