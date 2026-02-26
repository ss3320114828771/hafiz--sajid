'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Skills', href: '/skills' },
    { name: 'Testimonials', href: '/testimonials' },
    { name: 'Projects', href: '/products' },
    { name: 'Contact', href: '/contact' },
  ]

  const socialLinks = [
    { icon: '📘', href: 'https://facebook.com/hafizsyedsajid', color: 'hover:bg-blue-600', label: 'Facebook' },
    { icon: '📱', href: 'https://wa.me/923084591993', color: 'hover:bg-green-600', label: 'WhatsApp' },
    { icon: '💻', href: 'https://github.com/hafizsyedsajid', color: 'hover:bg-gray-800', label: 'GitHub' },
    { icon: '🔗', href: 'https://linkedin.com/in/hafizsyedsajid', color: 'hover:bg-blue-700', label: 'LinkedIn' },
    { icon: '▲', href: 'https://vercel.com/hafizsyedsajid', color: 'hover:bg-black', label: 'Vercel' },
  ]

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${
      scrolled ? 'py-2 bg-black/80 backdrop-blur-xl' : 'py-4 bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo with gradient effect */}
          <Link href="/" className="relative group">
            <div className="text-2xl font-bold">
              <span className="bg-gradient-to-r from-red-500 via-blue-500 to-green-500 bg-clip-text text-transparent">
                HSS
              </span>
            </div>
            <div className="absolute -inset-2 bg-gradient-to-r from-red-500 via-blue-500 to-green-500 rounded-lg opacity-0 group-hover:opacity-50 blur transition-all duration-500"></div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="relative px-4 py-2 text-sm font-medium text-white/90 hover:text-white transition-all duration-300 group"
              >
                <span className="relative z-10">{link.name}</span>
                <span className="absolute inset-0 bg-gradient-to-r from-red-500/20 via-blue-500/20 to-green-500/20 rounded-lg opacity-0 group-hover:opacity-100 blur-sm transition-all duration-300"></span>
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-red-500 via-blue-500 to-green-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
              </Link>
            ))}
          </div>

          {/* Social Icons - Desktop */}
          <div className="hidden md:flex items-center space-x-2">
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-8 h-8 rounded-full bg-white/10 flex items-center justify-center
                         transition-all duration-300 hover:scale-110 ${social.color}`}
                aria-label={social.label}
              >
                <span className="text-sm text-white">{social.icon}</span>
              </a>
            ))}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden relative w-10 h-10 focus:outline-none"
            aria-label="Toggle menu"
          >
            <span className="sr-only">Open main menu</span>
            <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <span className={`block w-6 h-0.5 bg-white mb-1.5 transition-all duration-300 ${
                isOpen ? 'rotate-45 translate-y-2' : ''
              }`}></span>
              <span className={`block w-6 h-0.5 bg-white mb-1.5 transition-all duration-300 ${
                isOpen ? 'opacity-0' : ''
              }`}></span>
              <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
                isOpen ? '-rotate-45 -translate-y-2' : ''
              }`}></span>
            </div>
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden transition-all duration-500 ease-in-out ${
          isOpen ? 'max-h-screen opacity-100 visible' : 'max-h-0 opacity-0 invisible'
        }`}>
          <div className="px-2 pt-2 pb-3 space-y-1 mt-4 bg-black/90 backdrop-blur-xl rounded-2xl border border-white/10">
            {navLinks.map((link, index) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block px-4 py-3 text-base font-medium text-white/90 hover:text-white rounded-xl transition-all duration-300 hover:bg-white/10"
                style={{
                  animation: isOpen ? `slideIn 0.3s ease-out ${index * 0.05}s forwards` : 'none',
                  opacity: 0,
                  transform: 'translateX(-20px)'
                }}
              >
                <span className="bg-gradient-to-r from-red-500 via-blue-500 to-green-500 bg-clip-text text-transparent">
                  {link.name}
                </span>
              </Link>
            ))}
            
            {/* Social Links in Mobile Menu */}
            <div className="flex justify-center space-x-4 pt-4 mt-4 border-t border-white/10">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-10 h-10 rounded-full bg-white/10 flex items-center justify-center
                           transition-all duration-300 hover:scale-110 ${social.color}`}
                  aria-label={social.label}
                >
                  <span className="text-lg text-white">{social.icon}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes slideIn {
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </nav>
  )
}

export default Navbar