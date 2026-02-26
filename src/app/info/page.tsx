import Image from 'next/image'
import Link from 'next/link'
import Card from '@/components/ui/Card'
import Box from '@/components/ui/Box'
import { personalInfo, socialLinks, stats, achievements } from '@/lib/data'

export default function InfoPage() {
  return (
    <div className="min-h-screen pt-20 pb-12">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-float animation-delay-2000"></div>
        <div className="absolute top-40 right-40 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl animate-float animation-delay-4000"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <Box variant="gradient" size="full" rounded="xl" className="mb-8" animate={true}>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4">
              <span className="text-white">Personal </span>
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                Information
              </span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Get to know more about me, my background, and how we can work together
            </p>
          </Box>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Profile & Contact */}
          <div className="lg:col-span-1 space-y-6">
            {/* Profile Card */}
            <Card className="p-6 text-center hover:scale-105 transition-transform">
              <div className="relative w-40 h-40 mx-auto mb-4">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full animate-pulse"></div>
                <div className="absolute inset-1 bg-black rounded-full overflow-hidden">
                  <Image
                    src={personalInfo.profileImage}
                    alt={personalInfo.name}
                    width={160}
                    height={160}
                    className="object-cover w-full h-full"
                  />
                </div>
              </div>
              
              <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
                {personalInfo.name}
              </h2>
              
              <p className="text-gray-400 mb-4">{personalInfo.title}</p>
              
              <div className="flex justify-center gap-3 mb-4">
                {socialLinks.slice(0, 5).map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:scale-110 transition-transform ${social.color}`}
                    aria-label={social.name}
                  >
                    <span className="text-lg">{social.icon}</span>
                  </a>
                ))}
              </div>

              <div className="text-sm text-gray-400">
                <p className="mb-1">📍 {personalInfo.address}</p>
                <p>🌍 Available for remote work</p>
              </div>
            </Card>

            {/* Quick Stats */}
            <Card className="p-6">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <span>📊</span>
                Quick Stats
              </h3>
              <div className="space-y-3">
                {stats.map((stat, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{stat.icon}</span>
                      <span className="text-gray-400">{stat.label}</span>
                    </div>
                    <span className="font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                      {stat.number}
                    </span>
                  </div>
                ))}
              </div>
            </Card>

            {/* Availability Status */}
            <Card className="p-6 bg-gradient-to-r from-green-900/30 to-blue-900/30 border-green-500/30">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-green-400 font-semibold">Available for work</span>
              </div>
              <p className="text-sm text-gray-300">
                Currently accepting new projects and collaborations. 
                Quick response time within 24 hours.
              </p>
              <Link 
                href="/contact"
                className="mt-4 inline-block w-full text-center px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
              >
                Hire Me Now
              </Link>
            </Card>
          </div>

          {/* Right Column - Detailed Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Bio Section */}
            <Card className="p-6">
              <h3 className="text-xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent flex items-center gap-2">
                <span>📝</span>
                About Me
              </h3>
              <p className="text-gray-300 leading-relaxed mb-4">
                {personalInfo.bio}
              </p>
              <p className="text-gray-400 leading-relaxed">
                I'm passionate about creating innovative solutions that combine cutting-edge AI technology 
                with beautiful, user-friendly web interfaces. With years of experience in both AI development 
                and web technologies, I bring a unique perspective to every project.
              </p>
            </Card>

            {/* Contact Details */}
            <Card className="p-6">
              <h3 className="text-xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent flex items-center gap-2">
                <span>📞</span>
                Contact Details
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center">
                      <span className="text-blue-400">📱</span>
                    </div>
                    <div>
                      <p className="text-sm text-gray-400">Phone</p>
                      <a href={`tel:${personalInfo.phone}`} className="text-white hover:text-blue-400 transition-colors">
                        {personalInfo.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                      <span className="text-green-400">✉️</span>
                    </div>
                    <div>
                      <p className="text-sm text-gray-400">Email</p>
                      <a href={`mailto:${personalInfo.email}`} className="text-white hover:text-green-400 transition-colors break-all">
                        {personalInfo.email}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-red-500/20 flex items-center justify-center">
                      <span className="text-red-400">📍</span>
                    </div>
                    <div>
                      <p className="text-sm text-gray-400">Location</p>
                      <p className="text-white">{personalInfo.address}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center">
                      <span className="text-purple-400">🌐</span>
                    </div>
                    <div>
                      <p className="text-sm text-gray-400">Languages</p>
                      <p className="text-white">English, Urdu, Punjabi</p>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Achievements & Certifications */}
            <Card className="p-6">
              <h3 className="text-xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent flex items-center gap-2">
                <span>🏆</span>
                Achievements & Certifications
              </h3>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {achievements.map((achievement, index) => (
                  <div key={index} className="text-center p-3 bg-white/5 rounded-lg hover:scale-105 transition-transform">
                    <div className="text-3xl mb-2">{achievement.icon}</div>
                    <div className="text-sm font-bold text-white">{achievement.title}</div>
                    <div className="text-xs text-gray-400">{achievement.year}</div>
                  </div>
                ))}
              </div>

              <div className="mt-6 space-y-3">
                <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
                  <span className="text-2xl">📜</span>
                  <div>
                    <p className="text-white font-semibold">Certified AI Professional</p>
                    <p className="text-sm text-gray-400">AI Institute • 2023</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
                  <span className="text-2xl">🎓</span>
                  <div>
                    <p className="text-white font-semibold">Advanced Web Development</p>
                    <p className="text-sm text-gray-400">Tech Academy • 2022</p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Work Preferences */}
            <Card className="p-6">
              <h3 className="text-xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent flex items-center gap-2">
                <span>⚙️</span>
                Work Preferences
              </h3>
              
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: '💻', label: 'Remote Work', value: 'Available' },
                  { icon: '🏢', label: 'On-site', value: 'Negotiable' },
                  { icon: '⏰', label: 'Hours', value: 'Flexible' },
                  { icon: '🌍', label: 'Time Zone', value: 'PKT (GMT+5)' },
                  { icon: '📅', label: 'Start Date', value: 'Immediate' },
                  { icon: '💰', label: 'Rate', value: 'Negotiable' },
                ].map((item, index) => (
                  <div key={index} className="p-3 bg-white/5 rounded-lg">
                    <div className="flex items-center gap-2 mb-1">
                      <span>{item.icon}</span>
                      <span className="text-sm text-gray-400">{item.label}</span>
                    </div>
                    <p className="text-white font-semibold">{item.value}</p>
                  </div>
                ))}
              </div>
            </Card>

            {/* Business Hours */}
            <Card className="p-6">
              <h3 className="text-xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent flex items-center gap-2">
                <span>⏰</span>
                Business Hours
              </h3>
              
              <div className="space-y-2">
                {[
                  { day: 'Monday - Friday', hours: '9:00 AM - 6:00 PM' },
                  { day: 'Saturday', hours: '10:00 AM - 4:00 PM' },
                  { day: 'Sunday', hours: 'Closed' },
                ].map((schedule, index) => (
                  <div key={index} className="flex justify-between p-2 border-b border-white/10 last:border-0">
                    <span className="text-gray-400">{schedule.day}</span>
                    <span className="text-white font-medium">{schedule.hours}</span>
                  </div>
                ))}
              </div>
              
              <p className="text-xs text-gray-500 mt-4 text-center">
                * Emergency support available 24/7 for existing clients
              </p>
            </Card>
          </div>
        </div>

        {/* Map Location */}
        <section className="mt-12">
          <Card className="p-6">
            <h3 className="text-xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent flex items-center gap-2">
              <span>🗺️</span>
              My Location
            </h3>
            
            <div className="relative h-80 bg-gradient-to-r from-gray-800 to-gray-900 rounded-lg overflow-hidden">
              {/* Map Placeholder - In real app, integrate with Google Maps or similar */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4 animate-bounce">📍</div>
                  <p className="text-white text-xl font-bold mb-2">{personalInfo.address}</p>
                  <p className="text-gray-400">Click to open in Google Maps</p>
                </div>
              </div>
              
              {/* Map Overlay with gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent pointer-events-none"></div>
              
              {/* Location Marker */}
              <div className="absolute bottom-4 left-4 bg-black/80 backdrop-blur-lg px-4 py-2 rounded-full">
                <p className="text-sm text-white flex items-center gap-2">
                  <span className="text-red-400">📍</span>
                  {personalInfo.address}
                </p>
              </div>
            </div>
            
            <div className="mt-4 flex justify-center gap-4">
              <a 
                href={`https://maps.google.com/?q=${encodeURIComponent(personalInfo.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-gray-400 hover:text-white transition-colors flex items-center gap-1"
              >
                <span>🗺️</span>
                Get Directions
              </a>
              <span className="text-gray-600">|</span>
              <a 
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(personalInfo.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-gray-400 hover:text-white transition-colors flex items-center gap-1"
              >
                <span>📍</span>
                View Larger Map
              </a>
            </div>
          </Card>
        </section>

        {/* Download CV Section */}
        <section className="mt-12 text-center">
          <Box variant="glowing" size="full" className="p-8">
            <h2 className="text-2xl font-bold mb-4 text-white">Download My Resume</h2>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              Get a detailed overview of my experience, skills, and qualifications
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#"
                className="px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full font-semibold hover:opacity-90 transition-opacity flex items-center gap-2 justify-center"
              >
                <span>📄</span>
                Download CV (PDF)
              </a>
              <a
                href="#"
                className="px-8 py-3 bg-white/10 backdrop-blur-lg text-white rounded-full font-semibold border border-white/20 hover:bg-white/20 transition-colors flex items-center gap-2 justify-center"
              >
                <span>📋</span>
                View Online
              </a>
            </div>
          </Box>
        </section>
      </div>
    </div>
  )
}