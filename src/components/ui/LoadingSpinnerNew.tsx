import React from 'react';
import { motion } from 'framer-motion';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'spinner' | 'dots' | 'pulse' | 'wave' | 'orbit' | 'morphing' | 'quantum';
  color?: 'blue' | 'green' | 'orange' | 'white' | 'gradient' | 'rainbow';
  text?: string;
  fullScreen?: boolean;
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  size = 'md',
  variant = 'quantum',
  color = 'gradient',
  text,
  fullScreen = false
}) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16'
  };

  const colorClasses = {
    blue: 'border-accent-blue',
    green: 'border-accent-green',
    orange: 'border-accent-orange',
    white: 'border-white',
    gradient: 'border-transparent',
    rainbow: 'border-transparent'
  };

  // Quantum Loader
  const QuantumLoader = () => (
    <div className="relative">
      {/* Central Core */}
      <motion.div
        className={`${sizeClasses[size]} rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500`}
        animate={{
          rotate: 360,
          scale: [1, 1.2, 1],
          borderRadius: ["50%", "30%", "50%"]
        }}
        transition={{
          rotate: { duration: 2, repeat: Infinity, ease: "linear" },
          scale: { duration: 1, repeat: Infinity, ease: "easeInOut" },
          borderRadius: { duration: 1.5, repeat: Infinity, ease: "easeInOut" }
        }}
      />
      
      {/* Orbiting Particles */}
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-white rounded-full"
          animate={{
            rotate: 360,
            scale: [0.5, 1, 0.5]
          }}
          transition={{
            rotate: { duration: 1.5 + i * 0.3, repeat: Infinity, ease: "linear" },
            scale: { duration: 1, repeat: Infinity, ease: "easeInOut", delay: i * 0.2 }
          }}
          style={{
            transformOrigin: `${20 + i * 10}px center`,
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)'
          }}
        />
      ))}
      
      {/* Energy Ring */}
      <motion.div
        className={`absolute inset-0 rounded-full border-2 border-cyan-400/50`}
        animate={{
          scale: [1, 1.5, 1],
          opacity: [0.5, 0, 0.5],
          rotate: -360
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
    </div>
  );

  // Morphing Loader
  const MorphingLoader = () => (
    <motion.div
      className={`${sizeClasses[size]} bg-gradient-to-r from-purple-500 via-pink-500 to-red-500`}
      animate={{
        borderRadius: [
          "20% 80% 80% 20% / 20% 20% 80% 80%",
          "80% 20% 20% 80% / 80% 80% 20% 20%",
          "50% 50% 50% 50% / 50% 50% 50% 50%",
          "20% 80% 80% 20% / 20% 20% 80% 80%"
        ],
        rotate: [0, 90, 180, 270, 360],
        scale: [1, 1.1, 1, 1.1, 1]
      }}
      transition={{
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut"
      }}
    />
  );

  // Wave Loader
  const WaveLoader = () => (
    <div className="flex space-x-1">
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="w-2 h-8 bg-gradient-to-t from-blue-500 to-purple-500 rounded-full"
          animate={{
            scaleY: [1, 2, 1],
            opacity: [0.3, 1, 0.3]
          }}
          transition={{
            duration: 1,
            repeat: Infinity,
            delay: i * 0.1,
            ease: "easeInOut"
          }}
        />
      ))}
    </div>
  );

  // Orbit Loader
  const OrbitLoader = () => (
    <div className="relative">
      <motion.div
        className={`${sizeClasses[size]} border-4 border-transparent rounded-full`}
        style={{
          background: 'conic-gradient(from 0deg, #3b82f6, #8b5cf6, #ec4899, #3b82f6)',
          borderImage: 'conic-gradient(from 0deg, #3b82f6, transparent) 1'
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
      />
      
      {/* Inner spinning core */}
      <motion.div
        className="absolute inset-2 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full"
        animate={{
          rotate: -360,
          scale: [0.8, 1.2, 0.8]
        }}
        transition={{
          rotate: { duration: 1, repeat: Infinity, ease: "linear" },
          scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
        }}
      />
    </div>
  );

  // Pulse Loader
  const PulseLoader = () => (
    <div className="relative">
      <motion.div
        className={`${sizeClasses[size]} rounded-full bg-gradient-to-r from-blue-500 to-purple-500`}
        animate={{
          scale: [1, 1.5, 1],
          opacity: [1, 0.3, 1]
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      {/* Pulse rings */}
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={i}
          className={`absolute inset-0 rounded-full border-2 border-blue-400`}
          animate={{
            scale: [1, 2.5],
            opacity: [0.8, 0]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            delay: i * 0.6,
            ease: "easeOut"
          }}
        />
      ))}
    </div>
  );

  // Dots Loader
  const DotsLoader = () => (
    <div className="flex space-x-2">
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={i}
          className="w-3 h-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
          animate={{
            y: [-10, 10, -10],
            scale: [1, 1.3, 1]
          }}
          transition={{
            duration: 0.8,
            repeat: Infinity,
            delay: i * 0.2,
            ease: "easeInOut"
          }}
        />
      ))}
    </div>
  );

  const renderLoader = () => {
    switch (variant) {
      case 'quantum':
        return <QuantumLoader />;
      case 'morphing':
        return <MorphingLoader />;
      case 'wave':
        return <WaveLoader />;
      case 'orbit':
        return <OrbitLoader />;
      case 'pulse':
        return <PulseLoader />;
      case 'dots':
        return <DotsLoader />;
      default:
        return <QuantumLoader />;
    }
  };

  const containerClass = fullScreen 
    ? "fixed inset-0 flex flex-col items-center justify-center bg-black/50 backdrop-blur-sm z-50"
    : "flex flex-col items-center justify-center space-y-4";

  return (
    <motion.div 
      className={containerClass}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ 
          type: "spring", 
          stiffness: 300, 
          damping: 25,
          delay: 0.1 
        }}
      >
        {renderLoader()}
      </motion.div>
      
      {text && (
        <motion.p
          className="text-gray-300 text-sm font-medium mt-4"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <motion.span
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            {text}
          </motion.span>
          <motion.span
            className="ml-1"
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 1, repeat: Infinity }}
          >
            ...
          </motion.span>
        </motion.p>
      )}
      
      {/* Background particles for full screen */}
      {fullScreen && (
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-blue-400 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0, 1, 0],
                scale: [0, 1, 0]
              }}
              transition={{
                duration: 2 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
                ease: "easeInOut"
              }}
            />
          ))}
        </div>
      )}
    </motion.div>
  );
};

export default LoadingSpinner;
