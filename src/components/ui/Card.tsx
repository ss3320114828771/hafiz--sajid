interface CardProps {
  children: React.ReactNode
  className?: string
  onClick?: () => void
  hoverEffect?: boolean
  glowEffect?: boolean
  padding?: 'none' | 'sm' | 'md' | 'lg'
}

export default function Card({ 
  children, 
  className = '', 
  onClick,
  hoverEffect = true,
  glowEffect = true,
  padding = 'md'
}: CardProps) {
  
  const baseClasses = 'relative bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 overflow-hidden'
  
  const hoverClasses = hoverEffect ? 'hover:transform hover:scale-105 hover:shadow-2xl transition-all duration-300' : ''
  
  const glowClasses = glowEffect ? 'hover:shadow-[0_0_30px_rgba(59,130,246,0.5)]' : ''
  
  const paddingClasses = {
    none: 'p-0',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8'
  }
  
  const clickableClasses = onClick ? 'cursor-pointer' : ''
  
  const combinedClasses = `${baseClasses} ${hoverClasses} ${glowClasses} ${paddingClasses[padding]} ${clickableClasses} ${className}`
  
  // Gradient overlay for extra visual appeal
  const gradientOverlay = (
    <div className="absolute inset-0 bg-gradient-to-br from-red-500/5 via-blue-500/5 to-green-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
  )
  
  // Border gradient effect
  const borderGradient = (
    <div className="absolute inset-0 rounded-2xl p-[1px] bg-gradient-to-r from-red-500 via-blue-500 to-green-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
      <div className="absolute inset-0 bg-black rounded-2xl" />
    </div>
  )
  
  return (
    <div 
      className={`group ${combinedClasses}`}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          onClick()
        }
      } : undefined}
    >
      {/* Background gradient animation */}
      <div className="absolute inset-0 bg-gradient-to-r from-red-500/10 via-blue-500/10 to-green-500/10 animate-pulse-slow pointer-events-none" />
      
      {/* Animated glowing orbs */}
      <div className="absolute -top-20 -right-20 w-40 h-40 bg-red-500/30 rounded-full blur-3xl animate-float pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-blue-500/30 rounded-full blur-3xl animate-float animation-delay-2000 pointer-events-none" />
      
      {/* Border gradient on hover */}
      {borderGradient}
      
      {/* Gradient overlay on hover */}
      {gradientOverlay}
      
      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  )
}