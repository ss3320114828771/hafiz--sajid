'use client'

import { useState } from 'react'
import Link from 'next/link'
import Card from '@/components/ui/Card'
import Box from '@/components/ui/Box'
import { personalInfo, locations } from '@/lib/data'

export default function DirectionsPage() {
  const [startLocation, setStartLocation] = useState('')
  const [transportMode, setTransportMode] = useState('car')
  const [showDirections, setShowDirections] = useState(false)

  const transportModes = [
    { id: 'car', icon: '🚗', label: 'Driving', eta: '15-20 min' },
    { id: 'bike', icon: '🏍️', label: 'Motorcycle', eta: '12-15 min' },
    { id: 'walk', icon: '🚶', label: 'Walking', eta: '45-60 min' },
    { id: 'bus', icon: '🚌', label: 'Public Transport', eta: '25-30 min' },
  ]

  const landmarks = [
    { name: 'Bhawana City Center', distance: '5 km', direction: 'North' },
    { name: 'Chiniot Bridge', distance: '12 km', direction: 'East' },
    { name: 'Adlana Village Square', distance: '1 km', direction: 'West' },
    { name: 'Chenab River', distance: '8 km', direction: 'South' },
  ]

  return (
    <div className="min-h-screen pt-20 pb-12">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-green-500/20 rounded-full blur-3xl animate-float animation-delay-2000"></div>
        <div className="absolute top-40 right-40 w-96 h-96 bg-yellow-500/20 rounded-full blur-3xl animate-float animation-delay-4000"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <Box variant="gradient" size="full" rounded="xl" className="mb-8" animate={true}>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4">
              <span className="text-white">Directions & </span>
              <span className="bg-gradient-to-r from-blue-400 via-green-400 to-yellow-400 bg-clip-text text-transparent">
                Location
              </span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Find your way to my location with detailed directions and helpful landmarks
            </p>
          </Box>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Location Info */}
          <div className="lg:col-span-1 space-y-6">
            {/* Main Location Card */}
            <Card className="p-6">
              <h2 className="text-xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent flex items-center gap-2">
                <span>📍</span>
                Main Location
              </h2>
              
              {locations.map((location, index) => (
                <div key={index} className="space-y-4">
                  <div className="p-4 bg-blue-500/10 rounded-lg">
                    <p className="text-white font-semibold mb-2">{location.name}</p>
                    <p className="text-gray-400 text-sm mb-1">{location.address}</p>
                    <div className="flex items-center gap-2 text-sm text-gray-400">
                      <span>📞</span>
                      <a href={`tel:${location.phone}`} className="hover:text-blue-400">
                        {location.phone}
                      </a>
                    </div>
                  </div>

                  {/* Quick Actions */}
                  <div className="grid grid-cols-2 gap-3">
                    <a
                      href={`https://maps.google.com/?q=${encodeURIComponent(location.address)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-white/5 rounded-lg text-center hover:bg-white/10 transition-colors"
                    >
                      <span className="text-2xl block mb-1">🗺️</span>
                      <span className="text-xs text-gray-400">Open Maps</span>
                    </a>
                    <a
                      href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(location.address)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-white/5 rounded-lg text-center hover:bg-white/10 transition-colors"
                    >
                      <span className="text-2xl block mb-1">🧭</span>
                      <span className="text-xs text-gray-400">Get Directions</span>
                    </a>
                  </div>
                </div>
              ))}
            </Card>

            {/* Transport Modes */}
            <Card className="p-6">
              <h3 className="text-lg font-bold mb-4 bg-gradient-to-r from-green-400 to-yellow-400 bg-clip-text text-transparent flex items-center gap-2">
                <span>🚗</span>
                Transport Options
              </h3>
              
              <div className="space-y-3">
                {transportModes.map((mode) => (
                  <button
                    key={mode.id}
                    onClick={() => setTransportMode(mode.id)}
                    className={`w-full p-3 rounded-lg flex items-center justify-between transition-all duration-300 ${
                      transportMode === mode.id
                        ? 'bg-gradient-to-r from-green-500/20 to-yellow-500/20 border border-green-500/30'
                        : 'bg-white/5 hover:bg-white/10'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{mode.icon}</span>
                      <div className="text-left">
                        <p className="text-white font-medium">{mode.label}</p>
                        <p className="text-xs text-gray-400">ETA: {mode.eta}</p>
                      </div>
                    </div>
                    {transportMode === mode.id && (
                      <span className="text-green-400">✓</span>
                    )}
                  </button>
                ))}
              </div>
            </Card>

            {/* Nearby Landmarks */}
            <Card className="p-6">
              <h3 className="text-lg font-bold mb-4 bg-gradient-to-r from-yellow-400 to-red-400 bg-clip-text text-transparent flex items-center gap-2">
                <span>🏛️</span>
                Nearby Landmarks
              </h3>
              
              <div className="space-y-3">
                {landmarks.map((landmark, index) => (
                  <div key={index} className="flex items-center justify-between p-2 border-b border-white/10 last:border-0">
                    <div>
                      <p className="text-white font-medium">{landmark.name}</p>
                      <p className="text-xs text-gray-400">Direction: {landmark.direction}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-green-400">{landmark.distance}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Right Column - Map & Directions */}
          <div className="lg:col-span-2 space-y-6">
            {/* Map */}
            <Card className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent flex items-center gap-2">
                  <span>🗺️</span>
                  Interactive Map
                </h3>
                <div className="flex gap-2">
                  <button className="px-3 py-1 bg-white/10 rounded-lg text-sm text-gray-300 hover:bg-white/20 transition-colors">
                    Satellite
                  </button>
                  <button className="px-3 py-1 bg-white/10 rounded-lg text-sm text-gray-300 hover:bg-white/20 transition-colors">
                    Terrain
                  </button>
                </div>
              </div>
              
              {/* Map Placeholder */}
              <div className="relative h-96 bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg overflow-hidden mb-4">
                {/* Grid Overlay */}
                <div className="absolute inset-0" style={{
                  backgroundImage: 'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)',
                  backgroundSize: '50px 50px'
                }}></div>
                
                {/* Location Marker */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <div className="relative">
                    <div className="w-8 h-8 bg-red-500 rounded-full animate-ping absolute"></div>
                    <div className="w-8 h-8 bg-gradient-to-r from-red-500 to-pink-500 rounded-full flex items-center justify-center relative">
                      <span className="text-white text-lg">📍</span>
                    </div>
                  </div>
                </div>

                {/* Route Line (Placeholder) */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none">
                  <path
                    d="M100,200 Q250,150 400,250 T600,200"
                    stroke="url(#gradient)"
                    strokeWidth="4"
                    fill="none"
                    strokeDasharray="10 10"
                  />
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#3B82F6" />
                      <stop offset="50%" stopColor="#10B981" />
                      <stop offset="100%" stopColor="#F59E0B" />
                    </linearGradient>
                  </defs>
                </svg>

                {/* Map Controls */}
                <div className="absolute top-4 right-4 flex flex-col gap-2">
                  <button className="w-10 h-10 bg-black/50 backdrop-blur-lg rounded-lg flex items-center justify-center hover:bg-black/70 transition-colors">
                    <span className="text-white text-xl">+</span>
                  </button>
                  <button className="w-10 h-10 bg-black/50 backdrop-blur-lg rounded-lg flex items-center justify-center hover:bg-black/70 transition-colors">
                    <span className="text-white text-xl">−</span>
                  </button>
                </div>

                {/* Location Info */}
                <div className="absolute bottom-4 left-4 bg-black/70 backdrop-blur-lg px-4 py-2 rounded-lg">
                  <p className="text-sm text-white">
                    <span className="text-blue-400">📍</span> Destination: {personalInfo.address}
                  </p>
                </div>
              </div>

              {/* Directions Input */}
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Starting Point</label>
                  <input
                    type="text"
                    value={startLocation}
                    onChange={(e) => setStartLocation(e.target.value)}
                    placeholder="Enter your starting location"
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>

                <button
                  onClick={() => setShowDirections(true)}
                  className="w-full px-6 py-3 bg-gradient-to-r from-blue-500 to-green-500 text-white rounded-lg font-semibold hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                >
                  <span>🚗</span>
                  Get Directions
                </button>
              </div>
            </Card>

            {/* Step-by-Step Directions */}
            {showDirections && (
              <Card className="p-6 animate-fadeIn">
                <h3 className="text-lg font-bold mb-4 bg-gradient-to-r from-green-400 to-yellow-400 bg-clip-text text-transparent flex items-center gap-2">
                  <span>📋</span>
                  Step-by-Step Directions
                </h3>
                
                <div className="space-y-4">
                  {[
                    { step: 1, instruction: 'Head north on Main Road towards Bhawana', distance: '2.5 km', time: '5 mins' },
                    { step: 2, instruction: 'Turn right at Bhawana Chowk', distance: '0.1 km', time: '1 min' },
                    { step: 3, instruction: 'Continue straight on Adlana Road', distance: '5 km', time: '10 mins' },
                    { step: 4, instruction: 'Turn left after the petrol pump', distance: '0.5 km', time: '2 mins' },
                    { step: 5, instruction: 'Destination will be on your right', distance: '0.1 km', time: '1 min' },
                  ].map((dir) => (
                    <div key={dir.step} className="flex items-start gap-4 p-3 bg-white/5 rounded-lg">
                      <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-white font-bold">{dir.step}</span>
                      </div>
                      <div className="flex-1">
                        <p className="text-white">{dir.instruction}</p>
                        <div className="flex gap-4 mt-1 text-xs text-gray-400">
                          <span>📏 {dir.distance}</span>
                          <span>⏱️ {dir.time}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Summary */}
                <div className="mt-6 p-4 bg-green-500/10 rounded-lg">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-sm text-gray-400">Total Distance</p>
                      <p className="text-xl font-bold text-white">8.2 km</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-400">Estimated Time</p>
                      <p className="text-xl font-bold text-white">19 mins</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-400">Transport</p>
                      <p className="text-xl font-bold text-white capitalize">{transportMode}</p>
                    </div>
                  </div>
                </div>
              </Card>
            )}

            {/* Parking Information */}
            <Card className="p-6">
              <h3 className="text-lg font-bold mb-4 bg-gradient-to-r from-yellow-400 to-red-400 bg-clip-text text-transparent flex items-center gap-2">
                <span>🅿️</span>
                Parking Information
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { type: 'Free Parking', spots: '10+', distance: '50m', icon: '🆓' },
                  { type: 'Paid Parking', spots: '20+', distance: '100m', icon: '💰' },
                  { type: 'Bike Parking', spots: '15+', distance: '30m', icon: '🏍️' },
                  { type: 'Handicap', spots: '2', distance: '20m', icon: '♿' },
                ].map((parking, index) => (
                  <div key={index} className="p-3 bg-white/5 rounded-lg">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{parking.icon}</span>
                      <div>
                        <p className="text-white font-medium">{parking.type}</p>
                        <p className="text-xs text-gray-400">
                          {parking.spots} spots • {parking.distance} away
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>

        {/* Emergency Contact */}
        <section className="mt-12">
          <Card className="p-6 bg-gradient-to-r from-red-900/30 to-orange-900/30 border-red-500/30">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center">
                  <span className="text-3xl">🆘</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Need Help Finding the Way?</h3>
                  <p className="text-gray-300">Call me for assistance with directions</p>
                </div>
              </div>
              <a
                href={`tel:${personalInfo.phone}`}
                className="px-8 py-4 bg-gradient-to-r from-red-500 to-orange-500 text-white rounded-full font-semibold hover:opacity-90 transition-opacity flex items-center gap-2"
              >
                <span>📞</span>
                Call for Directions
              </a>
            </div>
          </Card>
        </section>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out forwards;
        }
      `}</style>
    </div>
  )
}