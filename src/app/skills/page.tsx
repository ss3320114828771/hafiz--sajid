'use client'  

import Card from '@/components/ui/Card'
import Box from '@/components/ui/Box'
import { skillCategories, additionalTech, achievements } from '@/lib/data'

export default function SkillsPage() {
  return (
    <div className="min-h-screen pt-20 pb-12">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-green-500/20 rounded-full blur-3xl animate-float animation-delay-2000"></div>
        <div className="absolute top-40 right-40 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-float animation-delay-4000"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-16">
          <Box variant="gradient" size="full" rounded="xl" className="mb-8" animate={true}>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4">
              <span className="text-white">My </span>
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Skills & Expertise
              </span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Combining AI expertise with modern web development to create intelligent, 
              responsive, and stunning applications
            </p>
          </Box>

          {/* Achievement Badges */}
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            {achievements.map((achievement, index) => (
              <Card key={index} className="p-4 flex items-center gap-3 hover:scale-105 transition-transform">
                <span className="text-3xl">{achievement.icon}</span>
                <div className="text-left">
                  <div className="font-semibold text-white">{achievement.title}</div>
                  <div className="text-sm text-gray-400">{achievement.year}</div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Skills Categories Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {skillCategories.map((category, idx) => (
            <Card key={idx} className="p-8 group hover:scale-105 transition-all duration-300">
              {/* Category Header */}
              <div className="flex items-center gap-4 mb-6">
                <div className="text-5xl transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">
                  {category.icon}
                </div>
                <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                  {category.name}
                </h2>
              </div>

              {/* Skills List */}
              <div className="space-y-6">
                {category.skills.map((skill, skillIdx) => (
                  <div key={skillIdx} className="relative">
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-300 flex items-center gap-2">
                        <span className="text-xl">{skill.icon}</span>
                        {skill.name}
                      </span>
                      <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent font-semibold">
                        {skill.level}%
                      </span>
                    </div>
                    
                    {/* Progress Bar */}
                    <div className="relative h-3 bg-white/10 rounded-full overflow-hidden">
                      <div 
                        className="absolute inset-y-0 left-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full transition-all duration-1000 ease-out"
                        style={{ 
                          width: `${skill.level}%`
                        }}
                      >
                        {/* Shimmer Effect - Using Tailwind animation instead */}
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse"></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Decorative Elements */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full blur-3xl"></div>
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-pink-500/10 to-purple-500/10 rounded-full blur-3xl"></div>
            </Card>
          ))}
        </div>

        {/* Additional Technologies */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-center mb-8 bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
            Additional Technologies & Tools
          </h2>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {additionalTech.map((tech, index) => (
              <Box
                key={index}
                variant="glass"
                size="md"
                rounded="lg"
                className="text-center hover:scale-110 transition-all duration-300 group"
                hoverEffect={true}
              >
                <span className="text-lg font-medium bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent group-hover:from-pink-400 group-hover:to-purple-400 transition-all duration-300">
                  {tech}
                </span>
                
                {/* Hover Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-green-500/20 to-blue-500/20 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-lg"></div>
              </Box>
            ))}
          </div>
        </section>

        {/* Skill Distribution Chart */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-center mb-8 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Expertise Distribution
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {skillCategories.map((category, idx) => {
              const avgLevel = Math.round(
                category.skills.reduce((acc, skill) => acc + skill.level, 0) / category.skills.length
              )
              
              return (
                <Card key={idx} className="p-6 text-center hover:scale-105 transition-transform">
                  <div className="text-4xl mb-3">{category.icon}</div>
                  <h3 className="text-sm text-gray-400 mb-2">{category.name}</h3>
                  <div className="relative h-2 bg-white/10 rounded-full mb-2">
                    <div 
                      className="absolute inset-y-0 left-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
                      style={{ width: `${avgLevel}%` }}
                    ></div>
                  </div>
                  <div className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                    {avgLevel}%
                  </div>
                </Card>
              )
            })}
          </div>
        </section>

        {/* Learning Path / Roadmap */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-center mb-8 bg-gradient-to-r from-red-400 to-yellow-400 bg-clip-text text-transparent">
            Current Learning Path
          </h2>
          
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-red-500 via-purple-500 to-blue-500"></div>
            
            <div className="space-y-12">
              {[
                { year: '2024', title: 'Advanced AI Agents', description: 'Mastering autonomous AI agent development', icon: '🤖', progress: 75 },
                { year: '2024', title: 'WebAssembly', description: 'High-performance web applications with WASM', icon: '⚡', progress: 60 },
                { year: '2025', title: 'Quantum Computing', description: 'Exploring quantum algorithms and applications', icon: '⚛️', progress: 30 },
              ].map((item, idx) => (
                <div key={idx} className={`relative flex items-center ${idx % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                  <div className="w-1/2"></div>
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-8 h-8 bg-gradient-to-r from-red-500 to-purple-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm">{item.icon}</span>
                  </div>
                  <Card className={`w-1/2 p-6 ${idx % 2 === 0 ? 'mr-8' : 'ml-8'}`}>
                    <div className="text-sm text-gray-400 mb-1">{item.year}</div>
                    <h3 className="text-xl font-bold bg-gradient-to-r from-red-400 to-yellow-400 bg-clip-text text-transparent mb-2">
                      {item.title}
                    </h3>
                    <p className="text-gray-400 mb-3">{item.description}</p>
                    <div className="relative h-2 bg-white/10 rounded-full">
                      <div 
                        className="absolute inset-y-0 left-0 bg-gradient-to-r from-red-500 to-yellow-500 rounded-full"
                        style={{ width: `${item.progress}%` }}
                      ></div>
                    </div>
                    <div className="text-right text-sm text-gray-400 mt-1">{item.progress}%</div>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="text-center">
          <Box variant="glowing" size="full" className="p-12">
            <h2 className="text-3xl font-bold mb-4 text-white">Want to Discuss a Project?</h2>
            <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
              Let's combine my expertise with your vision to create something amazing
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full font-semibold hover:opacity-90 transition-opacity"
              >
                Hire Me
              </a>
              <a
                href="/projects"
                className="px-8 py-3 bg-white/10 backdrop-blur-lg text-white rounded-full font-semibold border border-white/20 hover:bg-white/20 transition-colors"
              >
                View Projects
              </a>
            </div>
          </Box>
        </section>
      </div>

      {/* <style jsx> REMOVED - Yeh poora section hata diya */}
    </div>
  )
}