'use client'  

import Image from 'next/image'
import Link from 'next/link'
import Card from '@/components/ui/Card'
import Box from '@/components/ui/Box'
import { testimonials } from '@/lib/data'

export default function TestimonialsPage() {
  // Calculate average rating
  const averageRating = (testimonials.reduce((acc, t) => acc + t.rating, 0) / testimonials.length).toFixed(1)
  
  // Group testimonials by company for stats
  const companies = [...new Set(testimonials.map(t => t.company))]

  return (
    <div className="min-h-screen pt-20 pb-12">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl animate-float animation-delay-2000"></div>
        <div className="absolute top-40 right-40 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-float animation-delay-4000"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-16">
          <Box 
            variant="gradient" 
            size="full" 
            rounded="xl" 
            className="mb-8"
            animate={true}
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4">
              <span className="text-white">Client </span>
              <span className="bg-gradient-to-r from-yellow-300 via-yellow-400 to-yellow-500 bg-clip-text text-transparent">
                Testimonials
              </span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Don't just take my word for it - hear what my clients have to say about working with me
            </p>
          </Box>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12">
            <Card className="p-6 text-center hover:scale-105 transition-transform">
              <div className="text-4xl mb-3">⭐</div>
              <div className="text-3xl font-bold bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
                {averageRating}
              </div>
              <div className="text-gray-400">Average Rating</div>
              <div className="text-yellow-400 mt-2">
                {'★'.repeat(5)}
              </div>
            </Card>

            <Card className="p-6 text-center hover:scale-105 transition-transform">
              <div className="text-4xl mb-3">👥</div>
              <div className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
                {testimonials.length}+
              </div>
              <div className="text-gray-400">Total Testimonials</div>
              <div className="text-blue-400 text-sm mt-2">Happy Clients</div>
            </Card>

            <Card className="p-6 text-center hover:scale-105 transition-transform">
              <div className="text-4xl mb-3">🏢</div>
              <div className="text-3xl font-bold bg-gradient-to-r from-green-400 to-green-600 bg-clip-text text-transparent">
                {companies.length}
              </div>
              <div className="text-gray-400">Companies</div>
              <div className="text-green-400 text-sm mt-2">Trusted Partners</div>
            </Card>
          </div>
        </div>

        {/* Featured Testimonial */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Featured Testimonial
          </h2>
          <Card className="p-8 bg-gradient-to-br from-purple-900/20 to-pink-900/20 border-purple-500/30">
            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="relative w-32 h-32 md:w-40 md:h-40 flex-shrink-0">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full animate-pulse"></div>
                <div className="absolute inset-1 bg-black rounded-full overflow-hidden">
                  <Image
                    src={testimonials[0].image}
                    alt={testimonials[0].name}
                    width={160}
                    height={160}
                    className="object-cover w-full h-full"
                  />
                </div>
              </div>
              <div className="flex-1 text-center md:text-left">
                <div className="text-yellow-400 text-2xl mb-2">
                  {'★'.repeat(testimonials[0].rating)}
                </div>
                <p className="text-gray-300 text-lg mb-4 italic">
                  "{testimonials[0].content}"
                </p>
                <h3 className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  {testimonials[0].name}
                </h3>
                <p className="text-gray-400">{testimonials[0].role}</p>
                <p className="text-sm text-gray-500">{testimonials[0].company}</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Testimonials Grid */}
        <h2 className="text-2xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
          What Clients Say
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <Card 
              key={testimonial.id} 
              className="p-6 group hover:scale-105 transition-all duration-300"
              hoverEffect={true}
              glowEffect={true}
            >
              {/* Decorative top gradient */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
              
              {/* Rating */}
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className={`text-2xl ${i < testimonial.rating ? 'text-yellow-400' : 'text-gray-600'}`}>
                    ★
                  </span>
                ))}
              </div>

              {/* Testimonial Content */}
              <p className="text-gray-300 mb-6 italic line-clamp-4">
                "{testimonial.content}"
              </p>

              {/* Client Info */}
              <div className="flex items-center gap-4">
                <div className="relative w-16 h-16 flex-shrink-0">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute inset-1 bg-black rounded-full overflow-hidden">
                    <Image
                      src={testimonial.image}
                      alt={testimonial.name}
                      width={64}
                      height={64}
                      className="object-cover w-full h-full"
                    />
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-white group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
                    {testimonial.name}
                  </h3>
                  <p className="text-sm text-gray-400">{testimonial.role}</p>
                  <p className="text-xs text-gray-500">{testimonial.company}</p>
                </div>
              </div>

              {/* Decorative corner accent */}
              <div className="absolute bottom-2 right-2 text-4xl opacity-10 group-hover:opacity-20 transition-opacity">
                ❝
              </div>
            </Card>
          ))}
        </div>

        {/* Video Testimonials Section */}
        <section className="mt-20">
          <h2 className="text-2xl font-bold mb-8 text-center bg-gradient-to-r from-red-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
            Video Testimonials
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[1, 2].map((item) => (
              <Card key={item} className="p-4 group">
                <div className="relative aspect-video bg-gradient-to-r from-gray-800 to-gray-900 rounded-lg overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center cursor-pointer group-hover:scale-110 transition-transform">
                      <div className="w-0 h-0 border-t-8 border-t-transparent border-l-12 border-l-white border-b-8 border-b-transparent ml-1"></div>
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                    <p className="text-white font-semibold">Client Success Story {item}</p>
                    <p className="text-sm text-gray-300">2:30 min</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Trust Badges */}
        <section className="mt-20 text-center">
          <h2 className="text-2xl font-bold mb-8 bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
            Trusted By
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {companies.slice(0, 4).map((company, index) => (
              <Card key={index} className="p-4 opacity-70 hover:opacity-100 transition-opacity">
                <div className="text-4xl mb-2">🏢</div>
                <div className="font-semibold text-gray-300">{company}</div>
              </Card>
            ))}
          </div>
        </section>

        {/* Call to Action */}
        <section className="mt-20 text-center">
          <Box variant="glowing" size="full" className="p-12">
            <h2 className="text-3xl font-bold mb-4 text-white">Ready to Work Together?</h2>
            <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
              Join these satisfied clients and let's create something amazing together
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

      {/* <style jsx> REMOVED - Yeh line hata di */}
      {/* {`
        .border-l-12 {
          border-left-width: 12px;
        }
      `} */}
      {/* </style> */}
    </div>
  )
}