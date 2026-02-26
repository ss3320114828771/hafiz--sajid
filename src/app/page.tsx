import Image from 'next/image'
import Link from 'next/link'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'

export default function Home() {
  const socialLinks = [
    { icon: '📘', href: 'https://facebook.com/hafizsyedsajid', color: 'hover:bg-blue-600', label: 'Facebook' },
    { icon: '📱', href: 'https://wa.me/923084591993', color: 'hover:bg-green-600', label: 'WhatsApp' },
    { icon: '💻', href: 'https://github.com/hafizsyedsajid', color: 'hover:bg-gray-800', label: 'GitHub' },
    { icon: '🔗', href: 'https://linkedin.com/in/hafizsyedsajid', color: 'hover:bg-blue-700', label: 'LinkedIn' },
    { icon: '▲', href: 'https://vercel.com/hafizsyedsajid', color: 'hover:bg-black', label: 'Vercel' },
  ]

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-red-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float"></div>
          <div className="absolute bottom-20 right-10 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float animation-delay-2000"></div>
          <div className="absolute top-40 right-40 w-72 h-72 bg-green-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float animation-delay-4000"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="text-center lg:text-left">
              {/* Social Links - Floating Icons */}
              <div className="flex justify-center lg:justify-start space-x-4 mb-8">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group relative w-12 h-12 rounded-full bg-white/10 backdrop-blur-lg 
                             flex items-center justify-center transition-all duration-300
                             hover:scale-110 hover:rotate-6 ${social.color}`}
                    aria-label={social.label}
                  >
                    <span className="text-xl text-white group-hover:animate-pulse">{social.icon}</span>
                    <span className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 
                                   text-xs text-white bg-black/80 px-2 py-1 rounded-full
                                   opacity-0 group-hover:opacity-100 transition-opacity duration-300
                                   whitespace-nowrap">
                      {social.label}
                    </span>
                  </a>
                ))}
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold mb-6">
                <span className="bg-gradient-to-r from-red-500 via-blue-500 to-green-500 bg-clip-text text-transparent block">
                  Hafiz Syed
                </span>
                <span className="bg-gradient-to-r from-green-500 via-blue-500 to-red-500 bg-clip-text text-transparent block">
                  Sajid Hussain
                </span>
              </h1>
              <p className="text-xl sm:text-2xl text-gray-300 mb-8 animate-pulse">
                AI Agentic Expert & Web Developer
              </p>
              <p className="text-gray-400 mb-8 max-w-lg mx-auto lg:mx-0">
                Creating stunning, responsive web applications with cutting-edge technologies
                and artificial intelligence integration.
              </p>
              
              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button href="/projects" variant="primary" size="lg">
                  View My Work
                </Button>
                <Button href="/contact" variant="secondary" size="lg">
                  Contact Me
                </Button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 mt-12">
                {[
                  { number: '5+', label: 'Years Exp' },
                  { number: '50+', label: 'Projects' },
                  { number: '30+', label: 'Clients' },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <div className="text-3xl font-bold bg-gradient-to-r from-red-500 via-blue-500 to-green-500 bg-clip-text text-transparent">
                      {stat.number}
                    </div>
                    <div className="text-sm text-gray-400">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Content - Profile Image */}
            <div className="relative flex justify-center">
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96">
                {/* Animated rings */}
                <div className="absolute inset-0 rounded-full border-4 border-transparent animate-spin-slow"
                     style={{
                       borderImage: 'linear-gradient(45deg, #ff0000, #00ff00, #0000ff, #ff00ff) 1'
                     }}>
                </div>
                <div className="absolute inset-2 rounded-full border-4 border-transparent animate-spin-slow animation-delay-500"
                     style={{
                       borderImage: 'linear-gradient(135deg, #00ff00, #0000ff, #ff00ff, #ff0000) 1'
                     }}>
                </div>
                
                {/* Profile Image */}
                <div className="absolute inset-4 rounded-full overflow-hidden border-4 border-white/20 card-3d">
                  <Image
                    src="/sajid.jpeg"
                    alt="Hafiz Syed Sajid Hussain"
                    fill
                    className="object-cover hover:scale-110 transition-transform duration-500"
                    priority
                  />
                </div>

                {/* Floating Social Icons around profile */}
                <a href="https://facebook.com/hafizsyedsajid" target="_blank" rel="noopener noreferrer"
                   className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-10 h-10 
                            bg-blue-600 rounded-full flex items-center justify-center
                            animate-float shadow-lg hover:scale-110 transition-transform">
                  <span className="text-white text-lg">📘</span>
                </a>
                <a href="https://wa.me/923084591993" target="_blank" rel="noopener noreferrer"
                   className="absolute -right-4 top-1/2 transform -translate-y-1/2 w-10 h-10 
                            bg-green-600 rounded-full flex items-center justify-center
                            animate-float animation-delay-1000 shadow-lg hover:scale-110 transition-transform">
                  <span className="text-white text-lg">📱</span>
                </a>
                <a href="https://github.com/hafizsyedsajid" target="_blank" rel="noopener noreferrer"
                   className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-10 h-10 
                            bg-gray-800 rounded-full flex items-center justify-center
                            animate-float animation-delay-2000 shadow-lg hover:scale-110 transition-transform">
                  <span className="text-white text-lg">💻</span>
                </a>
                <a href="https://linkedin.com/in/hafizsyedsajid" target="_blank" rel="noopener noreferrer"
                   className="absolute -left-4 top-1/2 transform -translate-y-1/2 w-10 h-10 
                            bg-blue-700 rounded-full flex items-center justify-center
                            animate-float animation-delay-3000 shadow-lg hover:scale-110 transition-transform">
                  <span className="text-white text-lg">🔗</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
            <div className="w-1 h-2 bg-white rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Skills Preview Section */}
      <section className="py-20 bg-gradient-to-b from-transparent to-black/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">
            <span className="bg-gradient-to-r from-red-500 via-blue-500 to-green-500 bg-clip-text text-transparent">
              My Expertise
            </span>
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              'AI/ML', 'React', 'Next.js', 'TypeScript',
              'Node.js', 'Python', 'Tailwind', 'AWS'
            ].map((skill) => (
              <div key={skill} 
                   className="group relative bg-white/5 backdrop-blur-lg rounded-xl p-6 text-center
                            hover:transform hover:scale-105 transition-all duration-300
                            border border-white/10 hover:border-transparent">
                <div className="absolute inset-0 bg-gradient-to-r from-red-500 via-blue-500 to-green-500 
                              rounded-xl opacity-0 group-hover:opacity-20 transition-opacity duration-300
                              blur-xl"></div>
                <span className="relative z-10 text-lg font-semibold bg-gradient-to-r from-red-500 via-blue-500 to-green-500 bg-clip-text text-transparent">
                  {skill}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Work */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">
            <span className="bg-gradient-to-r from-red-500 via-blue-500 to-green-500 bg-clip-text text-transparent">
              Featured Projects
            </span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((item) => (
              <Card key={item} className="group">
                <div className="relative h-48 mb-4 overflow-hidden rounded-lg">
                  <div className="absolute inset-0 bg-gradient-to-r from-red-500 via-blue-500 to-green-500 
                                opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                  <div className="absolute inset-0 flex items-center justify-center text-4xl">
                    🚀
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-2 bg-gradient-to-r from-red-500 via-blue-500 to-green-500 bg-clip-text text-transparent">
                  Project {item}
                </h3>
                <p className="text-gray-400 mb-4">
                  Amazing project with cutting-edge features and stunning design.
                </p>
                <Button href="#" variant="primary" size="sm">
                  Learn More
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Social Media Banner */}
      <section className="py-12 bg-gradient-to-r from-red-500/10 via-blue-500/10 to-green-500/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-red-500 via-blue-500 to-green-500 bg-clip-text text-transparent mb-2">
                Connect With Me
              </h3>
              <p className="text-gray-400">Follow me on social media for latest updates</p>
            </div>
            <div className="flex space-x-6">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group relative w-14 h-14 rounded-full bg-white/10 backdrop-blur-lg 
                           flex items-center justify-center transition-all duration-300
                           hover:scale-125 hover:-translate-y-2 ${social.color}`}
                >
                  <span className="text-2xl text-white group-hover:animate-spin">{social.icon}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}