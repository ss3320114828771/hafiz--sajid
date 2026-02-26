interface BoxProps {
  children?: React.ReactNode
  className?: string
  variant?: 'default' | 'gradient' | 'glowing' | 'rgb' | '3d' | 'floating' | 'glass' | 'neon'
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full'
  color?: 'red' | 'blue' | 'green' | 'purple' | 'rainbow' | 'custom'
  animate?: boolean
  hoverEffect?: boolean
  onClick?: () => void
  borderWidth?: 'thin' | 'normal' | 'thick'
  rounded?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full'
  shadow?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'glow'
}

export default function Box({ 
  children,
  className = '',
  variant = 'default',
  size = 'md',
  color = 'rainbow',
  animate = true,
  hoverEffect = true,
  onClick,
  borderWidth = 'normal',
  rounded = 'lg',
  shadow = 'md'
}: BoxProps) {
  
  // Size classes
  const sizeClasses = {
    sm: 'p-4 min-w-[100px] min-h-[100px]',
    md: 'p-6 min-w-[150px] min-h-[150px]',
    lg: 'p-8 min-w-[200px] min-h-[200px]',
    xl: 'p-10 min-w-[300px] min-h-[300px]',
    full: 'p-6 w-full h-full'
  }

  // Border radius classes
  const roundedClasses = {
    none: 'rounded-none',
    sm: 'rounded-sm',
    md: 'rounded-md',
    lg: 'rounded-lg',
    xl: 'rounded-xl',
    full: 'rounded-full'
  }

  // Border width classes
  const borderWidthClasses = {
    thin: 'border',
    normal: 'border-2',
    thick: 'border-4'
  }

  // Shadow classes
  const shadowClasses = {
    none: '',
    sm: 'shadow-sm',
    md: 'shadow-md',
    lg: 'shadow-lg',
    xl: 'shadow-xl',
    glow: 'shadow-[0_0_30px_rgba(59,130,246,0.5)]'
  }

  // Base classes
  const baseClasses = 'relative overflow-hidden transition-all duration-300 flex items-center justify-center'

  // Hover effect classes
  const hoverClasses = hoverEffect ? 'hover:scale-105 hover:shadow-2xl cursor-pointer' : ''

  // Clickable classes
  const clickableClasses = onClick ? 'cursor-pointer' : ''

  // Variant-specific classes and styles
  const getVariantClasses = () => {
    switch(variant) {
      case 'gradient':
        return 'bg-gradient-to-r from-red-500 via-blue-500 to-green-500 text-white animate-gradient bg-[length:200%_200%]'
      
      case 'glowing':
        return 'bg-black border-2 border-transparent text-white animate-glow'
      
      case 'rgb':
        return 'bg-black text-white animate-rgb border-2 border-transparent'
      
      case '3d':
        return 'bg-gradient-to-br from-gray-800 to-gray-900 text-white transform-gpu preserve-3d hover:rotate-y-12 hover:rotate-x-6 transition-transform duration-500'
      
      case 'floating':
        return 'bg-gradient-to-br from-purple-600 to-pink-600 text-white animate-float shadow-2xl'
      
      case 'glass':
        return 'bg-white/10 backdrop-blur-lg border border-white/20 text-white'
      
      case 'neon':
        return 'bg-black border-2 border-transparent text-white animate-pulse-slow'
      
      default:
        return 'bg-white/5 border border-white/10 text-white'
    }
  }

  // Color-specific classes
  const getColorClasses = () => {
    if (variant !== 'default' && variant !== 'glass') return ''

    switch(color) {
      case 'red':
        return 'bg-red-500/10 border-red-500/30 hover:bg-red-500/20'
      case 'blue':
        return 'bg-blue-500/10 border-blue-500/30 hover:bg-blue-500/20'
      case 'green':
        return 'bg-green-500/10 border-green-500/30 hover:bg-green-500/20'
      case 'purple':
        return 'bg-purple-500/10 border-purple-500/30 hover:bg-purple-500/20'
      case 'rainbow':
        return 'bg-gradient-to-r from-red-500/10 via-blue-500/10 to-green-500/10 border-transparent hover:from-red-500/20 hover:via-blue-500/20 hover:to-green-500/20'
      default:
        return ''
    }
  }

  // Animation classes
  const animationClasses = animate ? 'transition-all duration-500' : ''

  // Combine all classes
  const combinedClasses = `
    ${baseClasses}
    ${sizeClasses[size]}
    ${roundedClasses[rounded]}
    ${borderWidthClasses[borderWidth]}
    ${shadowClasses[shadow]}
    ${getVariantClasses()}
    ${getColorClasses()}
    ${hoverClasses}
    ${animationClasses}
    ${clickableClasses}
    ${className}
  `

  // Additional styles for specific variants
  const variantStyles = () => {
    const styles: React.CSSProperties = {}
    
    if (variant === '3d') {
      styles.transformStyle = 'preserve-3d' as any
    }
    
    if (variant === 'neon') {
      styles.boxShadow = '0 0 5px #fff, 0 0 10px #fff, 0 0 15px #0073e6, 0 0 20px #0073e6'
    }
    
    if (variant === 'rgb') {
      styles.animation = 'rgb 5s linear infinite'
    }
    
    return styles
  }

  return (
    <div 
      className={combinedClasses}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      style={variantStyles()}
      onKeyDown={onClick ? (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          onClick()
        }
      } : undefined}
    >
      {/* Decorative elements for different variants */}
      
      {/* Gradient overlay for glass variant */}
      {variant === 'glass' && (
        <div className="absolute inset-0 bg-gradient-to-r from-red-500/10 via-blue-500/10 to-green-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      )}

      {/* Animated particles for glowing variant */}
      {variant === 'glowing' && (
        <>
          <div className="absolute -inset-0.5 bg-gradient-to-r from-red-500 via-blue-500 to-green-500 rounded-lg blur opacity-30 group-hover:opacity-50 transition duration-1000 group-hover:duration-200 animate-pulse" />
          <div className="absolute inset-0 bg-black rounded-lg" />
        </>
      )}

      {/* RGB border for rgb variant */}
      {variant === 'rgb' && (
        <div className="absolute -inset-0.5 bg-gradient-to-r from-red-500 via-green-500 via-blue-500 to-red-500 rounded-lg blur opacity-50 animate-spin-slow" />
      )}

      {/* Floating particles for 3d variant */}
      {variant === '3d' && (
        <>
          <div className="absolute -top-10 -right-10 w-20 h-20 bg-blue-500/30 rounded-full blur-xl animate-float" />
          <div className="absolute -bottom-10 -left-10 w-20 h-20 bg-purple-500/30 rounded-full blur-xl animate-float animation-delay-2000" />
        </>
      )}

      {/* Inner glow for neon variant */}
      {variant === 'neon' && (
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-pink-500/20 animate-pulse" />
      )}

      {/* Corner accents for gradient variant */}
      {variant === 'gradient' && (
        <>
          <div className="absolute top-0 left-0 w-16 h-16 bg-white/10 rounded-br-full" />
          <div className="absolute bottom-0 right-0 w-16 h-16 bg-white/10 rounded-tl-full" />
        </>
      )}

      {/* Main content */}
      <div className="relative z-10">
        {children}
      </div>

      {/* Hover overlay for all variants */}
      {hoverEffect && (
        <div className="absolute inset-0 bg-white/5 opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      )}
    </div>
  )
}