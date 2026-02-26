import Link from 'next/link'
import Image from 'next/image'

export default function ContactPage() {
  return (
    <div className="min-h-screen pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-red-500 via-blue-500 to-green-500 bg-clip-text text-transparent">
              Get In Touch
            </span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Let's connect and discuss how I can help bring your ideas to life
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Contact Information */}
          <div className="space-y-6">
            {/* Personal Info */}
            <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
              <h3 className="text-xl font-bold mb-4 bg-gradient-to-r from-red-500 via-blue-500 to-green-500 bg-clip-text text-transparent">
                Contact Information
              </h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center">
                    <span className="text-blue-400 text-xl">📞</span>
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Phone</p>
                    <a href="tel:03084591993" className="text-white hover:text-blue-400">
                      0308 4591993
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center">
                    <span className="text-green-400 text-xl">✉️</span>
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Email</p>
                    <a href="mailto:sajidsyedhafizsajidsyed@gmail.com" className="text-white hover:text-green-400 break-all">
                      sajidsyedhafizsajidsyed@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center">
                    <span className="text-red-400 text-xl">📍</span>
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Address</p>
                    <p className="text-white">
                      Village Adlana, Teh Bhawana, Dist Chiniot
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
              <h3 className="text-xl font-bold mb-4 bg-gradient-to-r from-red-500 via-blue-500 to-green-500 bg-clip-text text-transparent">
                Social Media
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { name: 'Facebook', icon: '📘', href: '#', color: 'bg-blue-600' },
                  { name: 'WhatsApp', icon: '📱', href: '#', color: 'bg-green-600' },
                  { name: 'GitHub', icon: '💻', href: '#', color: 'bg-gray-800' },
                  { name: 'LinkedIn', icon: '🔗', href: '#', color: 'bg-blue-700' },
                  { name: 'Twitter', icon: '🐦', href: '#', color: 'bg-blue-400' },
                  { name: 'Vercel', icon: '▲', href: '#', color: 'bg-black' },
                ].map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    className={`${social.color} p-4 rounded-xl hover:scale-105 transition-transform duration-300 text-center`}
                  >
                    <span className="text-2xl block mb-1">{social.icon}</span>
                    <span className="text-sm text-white">{social.name}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* WhatsApp Card */}
            <div className="bg-gradient-to-br from-green-600/20 to-green-800/20 rounded-2xl p-6 border border-green-500/30">
              <div className="text-center">
                <span className="text-6xl mb-4 block animate-bounce">📱</span>
                <h3 className="text-xl font-bold text-white mb-2">Quick Response on WhatsApp</h3>
                <p className="text-gray-300 mb-4">
                  Get instant replies on WhatsApp. I typically respond within minutes.
                </p>
                <a
                  href="#"
                  className="inline-block bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-full transition-all duration-300"
                >
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10">
            <h3 className="text-2xl font-bold mb-6 bg-gradient-to-r from-red-500 via-blue-500 to-green-500 bg-clip-text text-transparent">
              Send Me a Message
            </h3>
            <form className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl
                           text-white placeholder-gray-400 focus:outline-none focus:border-blue-500
                           transition-colors duration-300"
                  placeholder="hafiz sajis syed"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                  Your Email
                </label>
                <input
                  type="email"
                  id="email"
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl
                           text-white placeholder-gray-400 focus:outline-none focus:border-blue-500
                           transition-colors duration-300"
                  placeholder="sajidsyedhafizsajidsyed@gmail.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                  Your Message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl
                           text-white placeholder-gray-400 focus:outline-none focus:border-blue-500
                           transition-colors duration-300"
                  placeholder="Your message here..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-red-500 via-blue-500 to-green-500 
                         text-white px-6 py-3 rounded-xl font-semibold
                         hover:opacity-90 transition-opacity duration-300
                         animate-gradient bg-[length:200%_200%]"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}