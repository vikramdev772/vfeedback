import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import useHapticFeedback from '../hooks/useHapticFeedback';

interface ToggleOption {
  value: string | boolean;
  label: string;
  icon?: string;
  color?: string;
  description?: string;
  gradient?: string;
}

interface InteractiveToggleProps {
  options: ToggleOption[];
  value: string | boolean | null;
  onChange: (value: string | boolean) => void;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'switch' | 'buttons' | 'cards' | 'slider' | 'morphing' | 'floating';
  animated?: boolean;
  glowEffect?: boolean;
  soundEffect?: boolean;
}

const InteractiveToggle: React.FC<InteractiveToggleProps> = ({
  options,
  value,
  onChange,
  className = '',
  size = 'md',
  variant = 'buttons',
  animated = true,
  glowEffect = true,
  soundEffect = true
}) => {
  const { feedback } = useHapticFeedback();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [ripples, setRipples] = useState<Array<{ id: number; x: number; y: number }>>([]);

  const handleChange = (newValue: string | boolean, event?: React.MouseEvent) => {
    onChange(newValue);
    if (soundEffect) {
      feedback.toggle();
    }

    // Add ripple effect
    if (event && variant === 'buttons') {
      const rect = event.currentTarget.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      
      const newRipple = { id: Date.now(), x, y };
      setRipples(prev => [...prev, newRipple]);
      
      setTimeout(() => {
        setRipples(prev => prev.filter(ripple => ripple.id !== newRipple.id));
      }, 600);
    }
  };

  const sizeClasses = {
    sm: 'text-sm px-3 py-2',
    md: 'text-base px-4 py-3',
    lg: 'text-lg px-6 py-4'
  };

  const containerVariants = {
    initial: { opacity: 0, scale: 0.8 },
    animate: { 
      opacity: 1, 
      scale: 1,
      transition: { 
        duration: 0.5,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { 
      opacity: 1, 
      y: 0,
      transition: { 
        type: "spring",
        stiffness: 300,
        damping: 25
      }
    }
  };

  // Enhanced Switch Variant
  if (variant === 'switch' && options.length === 2) {
    const isOn = value === options[1].value;
    
    return (
      <motion.div 
        className={`flex items-center space-x-4 ${className}`}
        variants={containerVariants}
        initial="initial"
        animate="animate"
      >
        <motion.span 
          className={`text-gray-300 transition-all duration-300 ${!isOn ? 'text-white font-semibold' : ''}`}
          animate={{ 
            scale: !isOn ? 1.1 : 1,
            color: !isOn ? "#ffffff" : "#d1d5db"
          }}
        >
          {options[0].label}
        </motion.span>
        
        <motion.button
          className={`relative w-16 h-8 rounded-full p-1 focus:outline-none focus:ring-4 focus:ring-blue-500/50 transition-all duration-300 ${
            isOn 
              ? 'bg-gradient-to-r from-blue-500 to-purple-600' 
              : 'bg-gray-600'
          }`}
          onClick={() => handleChange(isOn ? options[0].value : options[1].value)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          animate={{
            boxShadow: isOn && glowEffect 
              ? "0 0 20px rgba(59, 130, 246, 0.5)" 
              : "none"
          }}
        >
          <motion.div
            className="w-6 h-6 bg-white rounded-full shadow-lg flex items-center justify-center"
            animate={{
              x: isOn ? 32 : 0,
              rotate: isOn ? 360 : 0
            }}
            transition={{
              type: "spring",
              stiffness: 500,
              damping: 30
            }}
          >
            <motion.span
              className="text-xs"
              animate={{ opacity: [0, 1, 0] }}
              transition={{ duration: 0.5 }}
            >
              {isOn ? options[1].icon : options[0].icon}
            </motion.span>
          </motion.div>
          
          {/* Glow effect */}
          <AnimatePresence>
            {isOn && glowEffect && (
              <motion.div
                className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 blur-md"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 0.3, scale: 1.2 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.3 }}
              />
            )}
          </AnimatePresence>
        </motion.button>
        
        <motion.span 
          className={`text-gray-300 transition-all duration-300 ${isOn ? 'text-white font-semibold' : ''}`}
          animate={{ 
            scale: isOn ? 1.1 : 1,
            color: isOn ? "#ffffff" : "#d1d5db"
          }}
        >
          {options[1].label}
        </motion.span>
      </motion.div>
    );
  }

  // Floating Variant
  if (variant === 'floating') {
    return (
      <motion.div 
        className={`flex flex-wrap gap-4 ${className}`}
        variants={containerVariants}
        initial="initial"
        animate="animate"
      >
        {options.map((option, index) => {
          const isSelected = value === option.value;
          
          return (
            <motion.button
              key={index}
              variants={itemVariants}
              className={`relative overflow-hidden rounded-2xl backdrop-blur-xl border transition-all duration-300 ${sizeClasses[size]} ${
                isSelected
                  ? 'bg-white/20 border-white/40 text-white shadow-2xl'
                  : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10 hover:border-white/20'
              }`}
              onClick={(e) => handleChange(option.value, e)}
              onHoverStart={() => setHoveredIndex(index)}
              onHoverEnd={() => setHoveredIndex(null)}
              whileHover={{ 
                y: -8,
                scale: 1.05,
                rotateX: -10,
                boxShadow: "0 20px 40px rgba(0,0,0,0.3)"
              }}
              whileTap={{ 
                scale: 0.95,
                y: -2
              }}
              style={{
                transformStyle: "preserve-3d",
                transform: isSelected ? "translateY(-4px)" : "translateY(0px)"
              }}
              animate={{
                y: isSelected ? -4 : 0,
                boxShadow: isSelected && glowEffect
                  ? "0 10px 30px rgba(59, 130, 246, 0.3)"
                  : "0 4px 15px rgba(0,0,0,0.1)"
              }}
            >
              {/* Floating background */}
              <motion.div
                className="absolute inset-0 rounded-2xl"
                animate={{
                  background: isSelected 
                    ? option.gradient || "linear-gradient(135deg, rgba(59,130,246,0.3) 0%, rgba(147,51,234,0.3) 100%)"
                    : "transparent"
                }}
                transition={{ duration: 0.3 }}
              />
              
              {/* Content */}
              <div className="relative z-10 flex items-center justify-center gap-2">
                {option.icon && (
                  <motion.span 
                    className="text-2xl"
                    animate={{ 
                      scale: isSelected ? 1.2 : 1,
                      rotate: hoveredIndex === index ? [0, -10, 10, 0] : 0
                    }}
                    transition={{ duration: 0.5 }}
                  >
                    {option.icon}
                  </motion.span>
                )}
                <span className="font-medium">{option.label}</span>
              </div>

              {/* Hover effect particles */}
              <AnimatePresence>
                {hoveredIndex === index && (
                  <motion.div className="absolute inset-0 pointer-events-none">
                    {Array.from({ length: 8 }).map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute w-1 h-1 bg-white rounded-full"
                        style={{
                          left: `${20 + (i * 10)}%`,
                          top: `${20 + (i % 3) * 20}%`,
                        }}
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ 
                          scale: [0, 1, 0],
                          opacity: [0, 1, 0],
                          y: [0, -20, -40],
                        }}
                        transition={{
                          duration: 1.5,
                          delay: i * 0.1,
                          repeat: Infinity,
                          repeatDelay: 2
                        }}
                      />
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          );
        })}
      </motion.div>
    );
  }

  // Morphing Cards Variant
  if (variant === 'morphing') {
    return (
      <motion.div 
        className={`grid grid-cols-${Math.min(options.length, 3)} gap-4 ${className}`}
        variants={containerVariants}
        initial="initial"
        animate="animate"
      >
        {options.map((option, index) => {
          const isSelected = value === option.value;
          
          return (
            <motion.button
              key={index}
              variants={itemVariants}
              className={`relative p-6 rounded-3xl backdrop-blur-xl border transition-all duration-500 group ${
                isSelected
                  ? 'bg-white/20 border-white/40 text-white'
                  : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10'
              }`}
              onClick={(e) => handleChange(option.value, e)}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              animate={{
                borderRadius: isSelected 
                  ? ["24px", "32px", "24px"] 
                  : "24px",
                background: isSelected
                  ? option.gradient || "linear-gradient(135deg, rgba(59,130,246,0.2) 0%, rgba(147,51,234,0.2) 100%)"
                  : undefined
              }}
              transition={{
                borderRadius: { duration: 2, repeat: Infinity },
                background: { duration: 0.3 }
              }}
            >
              {/* Morphing background shape */}
              <motion.div
                className="absolute inset-2 opacity-20"
                animate={{
                  borderRadius: [
                    "60% 40% 30% 70% / 60% 30% 70% 40%",
                    "30% 60% 70% 40% / 50% 60% 30% 60%",
                    "60% 40% 30% 70% / 60% 30% 70% 40%"
                  ],
                  background: isSelected
                    ? option.gradient || "linear-gradient(45deg, #3b82f6, #8b5cf6)"
                    : "transparent"
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
              
              <div className="relative z-10 text-center">
                {option.icon && (
                  <motion.div 
                    className="text-4xl mb-3"
                    animate={{ 
                      rotate: isSelected ? [0, 360] : 0,
                      scale: isSelected ? [1, 1.2, 1] : 1
                    }}
                    transition={{ 
                      rotate: { duration: 2, repeat: Infinity },
                      scale: { duration: 1, repeat: Infinity }
                    }}
                  >
                    {option.icon}
                  </motion.div>
                )}
                <div className="font-semibold mb-2">{option.label}</div>
                {option.description && (
                  <div className="text-xs opacity-70">{option.description}</div>
                )}
              </div>

              {/* Selection indicator */}
              <AnimatePresence>
                {isSelected && (
                  <motion.div
                    className="absolute top-2 right-2 w-6 h-6 bg-green-400 rounded-full flex items-center justify-center"
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    exit={{ scale: 0, rotate: 180 }}
                    transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  >
                    <span className="text-white text-sm">✓</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          );
        })}
      </motion.div>
    );
  }

  // Enhanced Button Variant (Default)
  return (
    <motion.div 
      className={`flex flex-wrap gap-3 ${className}`}
      variants={containerVariants}
      initial="initial"
      animate="animate"
    >
      {options.map((option, index) => {
        const isSelected = value === option.value;
        
        return (
          <motion.button
            key={index}
            variants={itemVariants}
            className={`relative overflow-hidden rounded-xl backdrop-blur-md border transition-all duration-300 ${sizeClasses[size]} ${
              isSelected
                ? `${option.color || 'bg-accent-blue'} text-white border-transparent shadow-lg`
                : 'bg-white/10 text-gray-300 border-white/20 hover:bg-white/20 hover:border-white/30'
            }`}
            onClick={(e) => handleChange(option.value, e)}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            animate={{
              boxShadow: isSelected && glowEffect
                ? `0 8px 25px ${option.color?.replace('bg-', 'rgba(') || 'rgba(59, 130, 246'}, 0.4)`
                : "none"
            }}
          >
            {/* Ripple effects */}
            <AnimatePresence>
              {ripples.map((ripple) => (
                <motion.span
                  key={ripple.id}
                  className="absolute bg-white/30 rounded-full pointer-events-none"
                  style={{
                    left: ripple.x - 10,
                    top: ripple.y - 10,
                    width: 20,
                    height: 20,
                  }}
                  initial={{ scale: 0, opacity: 1 }}
                  animate={{ scale: 4, opacity: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                />
              ))}
            </AnimatePresence>

            {/* Content */}
            <div className="relative z-10 flex items-center justify-center gap-2">
              {option.icon && (
                <motion.span 
                  className="text-lg"
                  animate={{ 
                    rotate: isSelected ? [0, 360] : 0,
                    scale: isSelected ? [1, 1.1, 1] : 1
                  }}
                  transition={{ 
                    rotate: { duration: 0.5 },
                    scale: { duration: 0.3 }
                  }}
                >
                  {option.icon}
                </motion.span>
              )}
              <span className="font-medium">{option.label}</span>
            </div>

            {/* Shine effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12"
              initial={{ x: '-100%' }}
              animate={{ x: isSelected ? '100%' : '-100%' }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
            />
          </motion.button>
        );
      })}
    </motion.div>
  );
};

export default InteractiveToggle;
