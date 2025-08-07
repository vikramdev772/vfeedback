import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'glass' | 'solid' | 'gradient' | 'holographic' | 'floating';
  hover?: boolean;
  onClick?: () => void;
  tiltEffect?: boolean;
  glowEffect?: boolean;
  borderAnimation?: boolean;
}

const Card: React.FC<CardProps> = ({
  children,
  className = '',
  variant = 'glass',
  hover = false,
  onClick,
  tiltEffect = true,
  glowEffect = false,
  borderAnimation = false
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const baseClasses = 'relative rounded-2xl transition-all duration-500 transform-gpu overflow-hidden';
  
  const variantClasses: Record<string, string> = {
    default: 'bg-primary-secondary border border-white/10',
    glass: 'bg-white/5 backdrop-blur-xl border border-white/20 shadow-2xl',
    solid: 'bg-primary-secondary shadow-xl',
    gradient: 'bg-gradient-to-br from-purple-900/20 via-blue-900/20 to-indigo-900/20 backdrop-blur-xl border border-white/10',
    holographic: 'bg-gradient-to-br from-cyan-500/10 via-purple-500/10 to-pink-500/10 backdrop-blur-xl border border-white/20',
    floating: 'bg-white/10 backdrop-blur-2xl border border-white/30 shadow-2xl'
  };

  const handleMouseMove = () => {
    // Cursor following disabled - no mouse tracking effects
    return;
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const cardVariants = {
    initial: { 
      opacity: 0, 
      y: 20,
      scale: 0.95
    },
    animate: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: { 
        duration: 0.5,
        ease: [0.25, 0.25, 0.25, 0.75]
      }
    },
    hover: {
      scale: hover ? 1.03 : 1,
      y: hover ? -5 : 0,
      transition: { 
        type: "spring", 
        stiffness: 300, 
        damping: 20 
      }
    },
    tap: onClick ? { 
      scale: 0.98,
      transition: { 
        type: "spring", 
        stiffness: 400, 
        damping: 10 
      }
    } : {}
  };

  const glowVariants = {
    initial: { opacity: 0, scale: 0.8 },
    hover: { 
      opacity: glowEffect ? 0.6 : 0, 
      scale: 1.05,
      transition: { duration: 0.3 }
    }
  };

  const borderVariants = {
    initial: { pathLength: 0, opacity: 0 },
    animate: { 
      pathLength: 1, 
      opacity: borderAnimation ? 1 : 0,
      transition: { 
        pathLength: { duration: 2, ease: "easeInOut" },
        opacity: { duration: 0.3 }
      }
    }
  };

  return (
    <motion.div 
      className="relative inline-block w-full"
      variants={cardVariants}
      initial="initial"
      animate="animate"
      whileHover="hover"
      whileTap="tap"
    >
      {/* Glow Effect */}
      {glowEffect && (
        <motion.div
          className={`absolute -inset-1 rounded-2xl blur-lg ${variantClasses[variant]} opacity-60`}
          variants={glowVariants}
          initial="initial"
          animate={isHovered ? "hover" : "initial"}
        />
      )}

      {/* Animated Border */}
      {borderAnimation && (
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <motion.rect
            x="1"
            y="1"
            width="calc(100% - 2px)"
            height="calc(100% - 2px)"
            rx="16"
            fill="none"
            stroke="url(#borderGradient)"
            strokeWidth="2"
            variants={borderVariants}
            initial="initial"
            animate="animate"
          />
          <defs>
            <linearGradient id="borderGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00d4ff" stopOpacity="0.8" />
              <stop offset="50%" stopColor="#a855f7" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#ec4899" stopOpacity="0.8" />
            </linearGradient>
          </defs>
        </svg>
      )}

      <motion.div
        ref={ref}
        className={`${baseClasses} ${variantClasses[variant]} ${hover ? 'cursor-pointer' : ''} ${className}`}
        onClick={onClick}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onMouseEnter={handleMouseEnter}
        style={{
          transformStyle: "preserve-3d",
        }}
      >
        {/* Holographic Effect */}
        {variant === 'holographic' && (
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12"
            animate={{
              x: ['-100%', '100%'],
            }}
            transition={{
              repeat: Infinity,
              duration: 3,
              ease: "linear",
              repeatDelay: 2
            }}
          />
        )}

        {/* Floating Animation for Floating Variant */}
        {variant === 'floating' && (
          <motion.div
            className="absolute inset-0 rounded-2xl"
            animate={{
              boxShadow: [
                '0 20px 40px rgba(0,212,255,0.15)',
                '0 25px 50px rgba(168,85,247,0.15)',
                '0 20px 40px rgba(236,72,153,0.15)',
                '0 20px 40px rgba(0,212,255,0.15)'
              ]
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        )}

        {/* Content */}
        <motion.div
          className="relative z-10"
        >
          {children}
        </motion.div>

        {/* Interactive Gradient Overlay */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 via-purple-500/0 to-pink-500/0 rounded-2xl"
          animate={{
            background: isHovered 
              ? "linear-gradient(45deg, rgba(6,182,212,0.1) 0%, rgba(168,85,247,0.1) 50%, rgba(236,72,153,0.1) 100%)"
              : "linear-gradient(45deg, rgba(6,182,212,0) 0%, rgba(168,85,247,0) 50%, rgba(236,72,153,0) 100%)"
          }}
          transition={{ duration: 0.3 }}
        />
      </motion.div>
    </motion.div>
  );
};

export default Card;