import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface ButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onDrag' | 'onDragStart' | 'onDragEnd' | 'onAnimationStart' | 'onAnimationEnd' | 'onAnimationIteration'> {
  variant?: 'primary' | 'secondary' | 'accent' | 'gradient' | 'glow' | 'magnetic';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  children: React.ReactNode;
  rippleEffect?: boolean;
  glowEffect?: boolean;
  magneticEffect?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  isLoading = false,
  children,
  className = '',
  disabled,
  rippleEffect = true,
  glowEffect = false,
  magneticEffect = false,
  ...props
}) => {
  const [ripples, setRipples] = useState<Array<{ id: number; x: number; y: number }>>([]);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const baseClasses = 'relative overflow-hidden font-semibold rounded-xl transition-all duration-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-primary-dark disabled:opacity-50 disabled:cursor-not-allowed transform-gpu';
  
  const variantClasses: Record<string, string> = {
    primary: 'bg-gradient-to-r from-accent-blue to-accent-blue/80 hover:from-accent-blue/90 hover:to-accent-blue text-white focus:ring-accent-blue/50 shadow-lg shadow-accent-blue/25 hover:shadow-xl hover:shadow-accent-blue/40',
    secondary: 'bg-gradient-to-r from-white/10 to-white/5 hover:from-white/20 hover:to-white/10 text-white focus:ring-white/50 border border-white/20 hover:border-white/40 backdrop-blur-md',
    accent: 'bg-gradient-to-r from-accent-green to-accent-green/80 hover:from-accent-green/90 hover:to-accent-green text-black focus:ring-accent-green/50 shadow-lg shadow-accent-green/25 hover:shadow-xl hover:shadow-accent-green/40',
    gradient: 'bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 hover:from-purple-600 hover:via-pink-600 hover:to-red-600 text-white shadow-lg shadow-purple-500/25 hover:shadow-xl hover:shadow-purple-500/40',
    glow: 'bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-white shadow-lg shadow-cyan-500/50 hover:shadow-2xl hover:shadow-cyan-500/75',
    magnetic: 'bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 text-white shadow-lg shadow-indigo-500/30 hover:shadow-xl hover:shadow-indigo-500/50'
  };
  
  const sizeClasses: Record<string, string> = {
    sm: 'px-5 py-2.5 text-sm',
    md: 'px-8 py-3.5 text-base',
    lg: 'px-10 py-4 text-lg'
  };

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (rippleEffect && !disabled && !isLoading) {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const newRipple = { id: Date.now(), x, y };
      setRipples(prev => [...prev, newRipple]);
      
      setTimeout(() => {
        setRipples(prev => prev.filter(ripple => ripple.id !== newRipple.id));
      }, 600);
    }
    
    if (props.onClick) {
      props.onClick(e);
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (magneticEffect && !disabled) {
      const rect = e.currentTarget.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const x = (e.clientX - centerX) / (rect.width / 2);
      const y = (e.clientY - centerY) / (rect.height / 2);
      setMousePosition({ x: x * 5, y: y * 5 }); // Reduced magnetic effect
    }
  };

  const handleMouseLeave = () => {
    if (magneticEffect) {
      setMousePosition({ x: 0, y: 0 });
    }
  };

  const buttonVariants = {
    initial: { scale: 1, rotateX: 0, rotateY: 0 },
    hover: { 
      scale: disabled || isLoading ? 1 : 1.05,
      rotateX: magneticEffect ? -5 : 0,
      rotateY: magneticEffect ? 5 : 0,
      transition: { type: "spring", stiffness: 300, damping: 15 }
    },
    tap: { 
      scale: disabled || isLoading ? 1 : 0.95,
      transition: { type: "spring", stiffness: 400, damping: 10 }
    }
  };

  const glowVariants = {
    initial: { opacity: 0, scale: 0.8 },
    hover: { 
      opacity: glowEffect ? 1 : 0, 
      scale: 1.1,
      transition: { duration: 0.3 }
    }
  };

  return (
    <motion.div className="relative inline-block">
      {/* Glow Effect */}
      <AnimatePresence>
        {glowEffect && (
          <motion.div
            className={`absolute inset-0 rounded-xl blur-md ${variantClasses[variant]} opacity-60`}
            variants={glowVariants}
            initial="initial"
            whileHover="hover"
            style={{ filter: 'blur(8px)' }}
          />
        )}
      </AnimatePresence>

      <motion.button
        className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
        disabled={disabled || isLoading}
        variants={buttonVariants}
        initial="initial"
        whileHover="hover"
        whileTap="tap"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={handleClick}
        style={{
          transform: magneticEffect ? `translate(${mousePosition.x}px, ${mousePosition.y}px)` : undefined,
          perspective: '1000px'
        }}
        {...props}
      >
        {/* Ripple Effects */}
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

        {/* Button Content */}
        <motion.div
          className="relative z-10 flex items-center justify-center"
          animate={{
            rotateX: magneticEffect ? mousePosition.y * 0.1 : 0,
            rotateY: magneticEffect ? -mousePosition.x * 0.1 : 0,
          }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          {isLoading ? (
            <motion.div 
              className="flex items-center justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              <motion.div 
                className="w-5 h-5 border-2 border-current border-t-transparent rounded-full mr-2"
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              />
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
              >
                Loading...
              </motion.span>
            </motion.div>
          ) : (
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              {children}
            </motion.span>
          )}
        </motion.div>

        {/* Shimmer Effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12"
          initial={{ x: '-100%' }}
          whileHover={{ x: '100%' }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        />
      </motion.button>
    </motion.div>
  );
};

export default Button;