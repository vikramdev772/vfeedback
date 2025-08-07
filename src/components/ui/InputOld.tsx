import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onDrag' | 'onDragStart' | 'onDragEnd' | 'onAnimationStart' | 'onAnimationEnd' | 'onAnimationIteration'> {
  label?: string;
  error?: string;
  helperText?: string;
  icon?: React.ReactNode;
  variant?: 'default' | 'floating' | 'outlined' | 'glass' | 'neon';
  animateOnFocus?: boolean;
  glowEffect?: boolean;
}

const Input: React.FC<InputProps> = ({
  label,
  error,
  helperText,
  icon,
  className = '',
  type = 'text',
  variant = 'glass',
  animateOnFocus = true,
  glowEffect = false,
  ...props
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [hasValue, setHasValue] = useState(!!props.value || !!props.defaultValue);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
    setIsFocused(true);
    props.onFocus?.(e);
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    setIsFocused(false);
    props.onBlur?.(e);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setHasValue(!!e.target.value);
    props.onChange?.(e);
  };

  const baseClasses = 'w-full px-4 py-3 text-white bg-transparent border rounded-xl transition-all duration-300 focus:outline-none placeholder-gray-400';
  
  const variantClasses: Record<string, string> = {
    default: 'border-gray-600 focus:border-accent-blue bg-white/5',
    floating: 'border-transparent bg-white/10 backdrop-blur-md focus:bg-white/15',
    outlined: 'border-white/20 focus:border-accent-blue bg-transparent',
    glass: 'border-white/30 bg-white/10 backdrop-blur-xl focus:bg-white/20 focus:border-accent-blue shadow-lg',
    neon: 'border-cyan-500/50 bg-gray-900/50 focus:border-cyan-400 shadow-lg shadow-cyan-500/20 focus:shadow-cyan-400/40'
  };

  const containerVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" }
    },
    focus: {
      scale: animateOnFocus ? 1.02 : 1,
      transition: { type: "spring", stiffness: 300, damping: 20 }
    }
  };

  const labelVariants = {
    initial: { y: 0, scale: 1 },
    float: { 
      y: -28, 
      scale: 0.85,
      transition: { type: "spring", stiffness: 300, damping: 25 }
    }
  };

  const glowVariants = {
    initial: { opacity: 0, scale: 0.8 },
    focus: { 
      opacity: glowEffect ? 0.6 : 0, 
      scale: 1.1,
      transition: { duration: 0.3 }
    }
  };

  const shouldFloat = variant === 'floating' && (isFocused || hasValue);

  return (
    <motion.div 
      className="relative w-full"
      variants={containerVariants}
      initial="initial"
      animate="animate"
      whileFocus="focus"
    >
      {/* Glow Effect */}
      <AnimatePresence>
        {glowEffect && isFocused && (
          <motion.div
            className={`absolute inset-0 rounded-xl blur-lg ${variantClasses[variant]} opacity-50`}
            variants={glowVariants}
            initial="initial"
            animate="focus"
            exit="initial"
          />
        )}
      </AnimatePresence>

      {/* Input Container */}
      <motion.div 
        className="relative"
        animate={{
          borderRadius: isFocused ? "16px" : "12px",
        }}
        transition={{ duration: 0.2 }}
      >
        {/* Icon */}
        {icon && (
          <motion.div 
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 z-10"
            animate={{
              color: isFocused ? "#3b82f6" : "#9ca3af",
              scale: isFocused ? 1.1 : 1
            }}
            transition={{ duration: 0.2 }}
          >
            {icon}
          </motion.div>
        )}

        {/* Label for floating variant */}
        {label && variant === 'floating' && (
          <motion.label
            className={`absolute left-4 text-gray-400 pointer-events-none z-10 origin-left ${
              icon ? 'left-12' : 'left-4'
            }`}
            variants={labelVariants}
            animate={shouldFloat ? "float" : "initial"}
            style={{
              top: shouldFloat ? '0px' : '50%',
              transform: shouldFloat ? 'translateY(-50%)' : 'translateY(-50%)',
            }}
          >
            {label}
          </motion.label>
        )}

        {/* Input Field */}
        <motion.input
          ref={inputRef}
          type={type}
          className={`${baseClasses} ${variantClasses[variant]} ${icon ? 'pl-12' : ''} ${className}`}
          onFocus={handleFocus}
          onBlur={handleBlur}
          onChange={handleChange}
          animate={{
            borderColor: error 
              ? "#ef4444" 
              : isFocused 
                ? variant === 'neon' ? "#06b6d4" : "#3b82f6"
                : undefined,
            boxShadow: isFocused 
              ? variant === 'neon' 
                ? "0 0 20px rgba(6, 182, 212, 0.3)"
                : "0 0 20px rgba(59, 130, 246, 0.2)"
              : "none"
          }}
          transition={{ duration: 0.2 }}
          {...props}
        />

        {/* Floating border animation */}
        {variant === 'outlined' && (
          <motion.div
            className="absolute inset-0 rounded-xl border-2 border-accent-blue pointer-events-none"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ 
              opacity: isFocused ? 1 : 0,
              scale: isFocused ? 1 : 0.95
            }}
            transition={{ duration: 0.2 }}
          />
        )}

        {/* Animated underline */}
        {variant === 'floating' && (
          <motion.div
            className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-accent-blue to-purple-500"
            initial={{ width: 0 }}
            animate={{ width: isFocused ? "100%" : "0%" }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          />
        )}
      </motion.div>

      {/* Label for non-floating variants */}
      {label && variant !== 'floating' && (
        <motion.label 
          className="block text-sm font-medium text-gray-300 mb-2"
          animate={{
            color: isFocused ? "#3b82f6" : "#d1d5db"
          }}
          transition={{ duration: 0.2 }}
        >
          {label}
        </motion.label>
      )}

      {/* Error Message */}
      <AnimatePresence>
        {error && (
          <motion.p
            className="mt-2 text-sm text-red-400 flex items-center gap-1"
            initial={{ opacity: 0, y: -10, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -10, height: 0 }}
            transition={{ duration: 0.2 }}
          >
            <span>⚠️</span>
            {error}
          </motion.p>
        )}
      </AnimatePresence>

      {/* Helper Text */}
      <AnimatePresence>
        {helperText && !error && (
          <motion.p
            className="mt-2 text-sm text-gray-400"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {helperText}
          </motion.p>
        )}
      </AnimatePresence>

      {/* Success indicator */}
      <AnimatePresence>
        {hasValue && !error && variant === 'outlined' && (
          <motion.div
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-green-400"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            ✓
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setHasValue(!!e.target.value);
    props.onChange?.(e);
  };

  return (
    <div className="w-full">
      <div className="relative">
        {/* Floating Label */}
        {label && (
          <motion.label
            className={`absolute left-3 transition-all duration-300 pointer-events-none font-medium ${
              isFocused || hasValue
                ? 'top-2 text-xs text-accent-blue'
                : 'top-1/2 -translate-y-1/2 text-gray-400'
            }`}
            animate={{
              y: isFocused || hasValue ? -8 : 0,
              scale: isFocused || hasValue ? 0.85 : 1,
            }}
            transition={{ duration: 0.2 }}
          >
            {label}
          </motion.label>
        )}

        {/* Icon */}
        {icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            {icon}
          </div>
        )}

        {/* Input Field */}
        <motion.input
          type={type}
          className={`
            w-full glass-dark rounded-lg border transition-all duration-300
            ${label ? 'pt-6 pb-2 px-3' : 'py-3 px-3'}
            ${icon ? 'pl-10' : ''}
            ${error 
              ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' 
              : 'border-white/20 focus:border-accent-blue focus:ring-accent-blue/20'
            }
            focus:outline-none focus:ring-2 focus:ring-offset-0
            placeholder-gray-500 text-white bg-black/20 backdrop-blur-md
            ${className}
          `}
          onFocus={handleFocus}
          onBlur={handleBlur}
          onChange={handleChange}
          whileFocus={{ scale: 1.02 }}
          {...props}
        />

        {/* Animated Border */}
        <motion.div
          className="absolute bottom-0 left-0 h-0.5 bg-accent-blue"
          initial={{ width: 0 }}
          animate={{ width: isFocused ? '100%' : 0 }}
          transition={{ duration: 0.3 }}
        />
      </div>

      {/* Helper Text or Error */}
      {(error || helperText) && (
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className={`mt-2 text-sm ${error ? 'text-red-400' : 'text-gray-400'}`}
        >
          {error || helperText}
        </motion.p>
      )}
    </div>
  );
};

export default Input;