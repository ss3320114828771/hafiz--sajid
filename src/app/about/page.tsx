import Image from 'next/image'
import Link from 'next/link'
import Card from '@/components/ui/Card'
import Box from '@/components/ui/Box'
import { personalInfo, stats, achievements, services } from '@/lib/data'

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-20 pb-12">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-float animation-delay-2000"></div>
        <div className="absolute top-40 right-40 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl animate-float animation-delay-4000"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <Box variant="gradient" size="full" rounded="xl" className="mb-8" animate={true}>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4">
              <span className="text-white">About </span>
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Me
              </span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Get to know more about my journey, expertise, and what drives me to create exceptional digital experiences
            </p>
          </Box>
        </div>

        {/* Profile Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Profile Image */}
          <div className="relative flex justify-center items-center">
            <div className="relative w-72 h-72 md:w-96 md:h-96">
              {/* Animated rings */}
              <div className="absolute inset-0 rounded-full border-4 border-transparent animate-spin-slow"
                   style={{
                     borderImage: 'linear-gradient(45deg, #3B82F6, #8B5CF6, #EC4899) 1'
                   }}>
              </div>
              <div className="absolute inset-2 rounded-full border-4 border-transparent animate-spin-slow animation-delay-500"
                   style={{
                     borderImage: 'linear-gradient(135deg, #8B5CF6, #EC4899, #3B82F6) 1'
                   }}>
              </div>
              
              {/* Profile Image */}
              <div className="absolute inset-4 rounded-full overflow-hidden border-4 border-white/20">
                <Image
                  src={personalInfo.profileImage}
                  alt={personalInfo.name}
                  fill
                  className="object-cover hover:scale-110 transition-transform duration-500"
                  priority
                />
              </div>

              {/* Floating elements */}
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center animate-bounce">
                <span className="text-white text-xl">👋</span>
              </div>
              <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center animate-bounce animation-delay-1000">
                <span className="text-white text-xl">✨</span>
              </div>
            </div>
          </div>

          {/* Bio Section */}
          <div className="space-y-6">
            <h2 className="text-3xl font-bold">
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                {personalInfo.name}
              </span>
            </h2>
            <p className="text-xl text-gray-300">{personalInfo.title}</p>
            
            <div className="space-y-4 text-gray-400">
              <p className="leading-relaxed">
                {personalInfo.bio}
              </p>
              <p className="leading-relaxed">
                With over 5 years of experience in AI and web development, I've had the privilege of working with 
                clients from startups to enterprises, helping them leverage cutting-edge technology to achieve 
                their business goals.
              </p>
              <p className="leading-relaxed">
                My approach combines technical expertise with creative problem-solving, ensuring that every project 
                not only meets but exceeds expectations. I believe in writing clean, maintainable code and creating 
                intuitive user experiences that make a difference.
              </p>
            </div>

            {/* Contact Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
                <span className="text-2xl">📞</span>
                <div>
                  <p className="text-xs text-gray-400">Phone</p>
                  <a href={`tel:${personalInfo.phone}`} className="text-white hover:text-blue-400 transition-colors">
                    {personalInfo.phone}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
                <span className="text-2xl">✉️</span>
                <div>
                  <p className="text-xs text-gray-400">Email</p>
                  <a href={`mailto:${personalInfo.email}`} className="text-white hover:text-blue-400 transition-colors break-all">
                    {personalInfo.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-3 pt-4">
              {[
                { icon: '📘', href: '#', label: 'Facebook' },
                { icon: '📱', href: '#', label: 'WhatsApp' },
                { icon: '💻', href: '#', label: 'GitHub' },
                { icon: '🔗', href: '#', label: 'LinkedIn' },
                { icon: '🐦', href: '#', label: 'Twitter' },
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors hover:scale-110"
                  aria-label={social.label}
                >
                  <span className="text-lg">{social.icon}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <Card key={index} className="p-6 text-center hover:scale-105 transition-transform">
              <div className="text-4xl mb-3">{stat.icon}</div>
              <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                {stat.number}
              </div>
              <div className="text-sm text-gray-400">{stat.label}</div>
            </Card>
          ))}
        </div>

        {/* Services Section */}
        <h2 className="text-2xl font-bold text-center mb-8 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
          What I Do
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {services.map((service, index) => (
            <Card key={index} className="p-6 text-center group hover:scale-105 transition-transform">
              <div className="text-5xl mb-4 transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">
                {service.icon}
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{service.title}</h3>
              <p className="text-gray-400 text-sm mb-4">{service.description}</p>
              <div className="space-y-1">
                {service.features.map((feature, idx) => (
                  <p key={idx} className="text-xs text-gray-500">✓ {feature}</p>
                ))}
              </div>
            </Card>
          ))}
        </div>

        {/* Achievements Section */}
        <h2 className="text-2xl font-bold text-center mb-8 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
          Achievements & Recognition
        </h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {achievements.map((achievement, index) => (
            <Card key={index} className="p-6 text-center hover:scale-105 transition-transform">
              <div className="text-5xl mb-3">{achievement.icon}</div>
              <h3 className="text-lg font-bold text-white mb-1">{achievement.title}</h3>
              <p className="text-sm text-gray-400">{achievement.year}</p>
            </Card>
          ))}
        </div>

        {/* Work Philosophy */}
        <Card className="p-8 mb-16 bg-gradient-to-r from-blue-900/30 via-purple-900/30 to-pink-900/30">
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-5xl mb-4 block">💡</span>
            <h2 className="text-2xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-pink-400 bg-clip-text text-transparent">
              My Work Philosophy
            </h2>
            <p className="text-gray-300 leading-relaxed">
              I believe in creating solutions that not only look beautiful but also perform exceptionally well. 
              Every project is an opportunity to innovate and push boundaries. I focus on writing clean, 
              maintainable code and creating intuitive user experiences that make a lasting impact.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
              {[
                { icon: '🎯', text: 'User-Centered Design' },
                { icon: '⚡', text: 'Performance First' },
                { icon: '🔧', text: 'Clean Code' },
              ].map((item, index) => (
                <div key={index} className="p-4 bg-white/5 rounded-lg">
                  <div className="text-3xl mb-2">{item.icon}</div>
                  <p className="text-sm text-gray-300">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Testimonials Preview */}
        <Card className="p-8 mb-16">
          <h2 className="text-2xl font-bold text-center mb-8 bg-gradient-to-r from-blue-400 to-pink-400 bg-clip-text text-transparent">
            What Clients Say
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((item) => (
              <div key={item} className="p-6 bg-white/5 rounded-lg">
                <div className="flex gap-1 text-yellow-400 mb-3">
                  {'★'.repeat(5)}
                </div>
                <p className="text-gray-300 text-sm mb-4 italic">
                  "Amazing work! Delivered beyond expectations and was a pleasure to work with."
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                    <span className="text-white">👤</span>
                  </div>
                  <div>
                    <p className="text-white text-sm font-medium">Client {item}</p>
                    <p className="text-xs text-gray-400">CEO, Company {item}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-8">
            <Link href="/testimonials" className="text-blue-400 hover:text-blue-300 transition-colors">
              View all testimonials →
            </Link>
          </div>
        </Card>

        {/* Call to Action */}
        <section className="text-center">
          <Box variant="glowing" size="full" className="p-12">
            <h2 className="text-3xl font-bold mb-4 text-white">Let's Work Together</h2>
            <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
              Have a project in mind? I'd love to help bring your ideas to life. Let's discuss how we can collaborate.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full font-semibold hover:opacity-90 transition-opacity"
              >
                Start a Project
              </Link>
              <Link
                href="/projects"
                className="px-8 py-3 bg-white/10 backdrop-blur-lg text-white rounded-full font-semibold border border-white/20 hover:bg-white/20 transition-colors"
              >
                View My Work
              </Link>
            </div>
          </Box>
        </section>
      </div>
    </div>
  )
}