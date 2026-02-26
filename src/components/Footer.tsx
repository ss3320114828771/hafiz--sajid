import Link from 'next/link'

const Footer = () => {
  const socialLinks = [
    { icon: '📘', href: 'https://facebook.com/hafizsyedsajid', color: 'hover:bg-blue-600', label: 'Facebook' },
    { icon: '📱', href: 'https://wa.me/923084591993', color: 'hover:bg-green-600', label: 'WhatsApp' },
    { icon: '💻', href: 'https://github.com/hafizsyedsajid', color: 'hover:bg-gray-800', label: 'GitHub' },
    { icon: '🔗', href: 'https://linkedin.com/in/hafizsyedsajid', color: 'hover:bg-blue-700', label: 'LinkedIn' },
    { icon: '▲', href: 'https://vercel.com/hafizsyedsajid', color: 'hover:bg-black', label: 'Vercel' },
    { icon: '🐦', href: 'https://twitter.com/hafizsyedsajid', color: 'hover:bg-blue-400', label: 'Twitter' },
  ]

  return (
    <footer className="relative bg-black/50 backdrop-blur-xl border-t border-white/10 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About Section */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-red-500 via-blue-500 to-green-500 bg-clip-text text-transparent mb-4">
              Hafiz Syed Sajid Hussain
            </h3>
            <p className="text-gray-300 mb-4">
              AI Agentic Expert and Web Developer specializing in creating stunning, 
              responsive, and user-friendly web applications with cutting-edge technologies.
            </p>
            
            {/* Social Media Icons */}
            <div className="flex flex-wrap gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group relative w-12 h-12 rounded-full bg-white/10 backdrop-blur-lg 
                           flex items-center justify-center transition-all duration-300
                           hover:scale-110 hover:rotate-6 ${social.color}`}
                  aria-label={social.label}
                >
                  <span className="text-xl text-white group-hover:animate-pulse">{social.icon}</span>
                  <span className="absolute -top-8 left-1/2 transform -translate-x-1/2 
                                 text-xs text-white bg-black/80 px-2 py-1 rounded-full
                                 opacity-0 group-hover:opacity-100 transition-opacity duration-300
                                 whitespace-nowrap">
                    {social.label}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {['Home', 'About', 'Skills', 'Projects'].map((link) => (
                <li key={link}>
                  <Link
                    href={`/${link.toLowerCase()}`}
                    className="text-gray-400 hover:text-white transition-colors duration-300 hover:translate-x-2 inline-block"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Contact Info</h4>
            <ul className="space-y-3 text-gray-400">
              <li className="flex items-start group">
                <span className="mr-2 text-green-400 group-hover:animate-pulse text-xl">📞</span>
                <a href="tel:03084591993" className="hover:text-white transition-colors">
                  0308 4591993
                </a>
              </li>
              <li className="flex items-start group">
                <span className="mr-2 text-blue-400 group-hover:animate-pulse text-xl">✉️</span>
                <a href="mailto:sajidsyedhafizsajidsyed@gmail.com" className="hover:text-white transition-colors break-all">
                  sajidsyedhafizsajidsyed@gmail.com
                </a>
              </li>
              <li className="flex items-start group">
                <span className="mr-2 text-red-400 group-hover:animate-pulse text-xl">📍</span>
                <span>Village Adlana, Teh Bhawana, Dist Chiniot</span>
              </li>
            </ul>

            {/* WhatsApp Quick Contact */}
            <a
              href="https://wa.me/923084591993"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center space-x-2 bg-green-600/20 hover:bg-green-600/30 
                       px-4 py-2 rounded-full transition-all duration-300 group"
            >
              <span className="text-xl text-green-400 group-hover:animate-pulse">📱</span>
              <span className="text-green-400">Chat on WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Bottom Bar with Social Stats */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm text-center md:text-left">
              © 2024 Hafiz Syed Sajid Hussain. All rights reserved.
            </p>
            
            {/* Social Stats */}
            <div className="flex space-x-6 mt-4 md:mt-0">
              <div className="text-center">
                <div className="text-sm font-semibold bg-gradient-to-r from-red-500 via-blue-500 to-green-500 bg-clip-text text-transparent">
                  500+
                </div>
                <div className="text-xs text-gray-500">GitHub Stars</div>
              </div>
              <div className="text-center">
                <div className="text-sm font-semibold bg-gradient-to-r from-red-500 via-blue-500 to-green-500 bg-clip-text text-transparent">
                  1k+
                </div>
                <div className="text-xs text-gray-500">LinkedIn</div>
              </div>
              <div className="text-center">
                <div className="text-sm font-semibold bg-gradient-to-r from-red-500 via-blue-500 to-green-500 bg-clip-text text-transparent">
                  2k+
                </div>
                <div className="text-xs text-gray-500">Facebook</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/923084591993"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 group"
      >
        <div className="relative">
          <div className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-50"></div>
          <div className="relative w-16 h-16 bg-green-500 rounded-full flex items-center justify-center
                        hover:scale-110 transition-transform duration-300 shadow-lg
                        border-4 border-white/20">
            <span className="text-3xl text-white animate-pulse">📱</span>
          </div>
          <span className="absolute -top-12 right-0 bg-black/90 text-white px-4 py-2 rounded-full
                         text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 
                         transition-opacity duration-300">
            Chat with me!
          </span>
        </div>
      </a>
    </footer>
  )
}

export default Footer