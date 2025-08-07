import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import useHapticFeedback from '../hooks/useHapticFeedback';

interface RatingSystemProps {
  question: string;
  description?: string;
  onRatingChange: (rating: number) => void;
  maxRating?: number;
  currentRating?: number;
  showMotivationalMessage?: boolean;
}

const RatingSystem: React.FC<RatingSystemProps> = ({
  question,
  description,
  onRatingChange,
  maxRating = 10,
  currentRating = 0,
  showMotivationalMessage = true
}) => {
  const [hoveredRating, setHoveredRating] = useState(0);
  const [selectedRating, setSelectedRating] = useState(currentRating);
  const [showParticles, setShowParticles] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const { feedback } = useHapticFeedback();

  // Enhanced motivational messages with emojis and colors
  const getMotivationalMessage = (rating: number) => {
    if (rating >= 9) return { 
      text: "🌟 Absolutely Amazing! You're inspiring greatness!", 
      color: "from-yellow-400 to-orange-500",
      icon: "🚀"
    };
    if (rating >= 7) return { 
      text: "💫 Excellent work! Keep pushing boundaries!", 
      color: "from-blue-400 to-purple-500",
      icon: "⭐"
    };
    if (rating >= 5) return { 
      text: "👍 Good foundation! Ready for the next level!", 
      color: "from-green-400 to-blue-500",
      icon: "📈"
    };
    if (rating >= 3) return { 
      text: "💪 Thanks for the feedback! Growth mindset activated!", 
      color: "from-orange-400 to-red-500",
      icon: "🎯"
    };
    if (rating >= 1) return { 
      text: "🌱 Every feedback plants a seed of improvement!", 
      color: "from-purple-400 to-pink-500",
      icon: "💡"
    };
    return { text: "", color: "from-gray-400 to-gray-500", icon: "" };
  };

  const handleRatingClick = useCallback((rating: number) => {
    setSelectedRating(rating);
    onRatingChange(rating);
    feedback.ratingSelect(rating);
    
    // Trigger effects based on rating
    if (rating >= 8) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 2000);
    } else {
      setShowParticles(true);
      setTimeout(() => setShowParticles(false), 1000);
    }
  }, [onRatingChange, feedback]);

  const handleRatingHover = useCallback((rating: number) => {
    setHoveredRating(rating);
    feedback.tap();
  }, [feedback]);

  const handleMouseLeave = useCallback(() => {
    setHoveredRating(0);
  }, []);

  const currentDisplayRating = hoveredRating || selectedRating;
  const motivationalMessage = getMotivationalMessage(currentDisplayRating);

  const starVariants = {
    initial: { scale: 0, rotate: -180, opacity: 0 },
    animate: (i: number) => ({
      scale: 1,
      rotate: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 260,
        damping: 20,
        delay: i * 0.1
      }
    }),
    hover: {
      scale: 1.15, // Reduced scale for smoother effect
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 25 // Increased damping to reduce oscillation
      }
    },
    tap: {
      scale: 0.9,
      transition: {
        type: "spring",
        stiffness: 500,
        damping: 30
      }
    }
  };

  const containerVariants = {
    initial: { opacity: 0, y: 30 },
    animate: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const messageVariants = {
    initial: { opacity: 0, scale: 0.8, y: 20 },
    animate: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 25
      }
    },
    exit: {
      opacity: 0,
      scale: 0.8,
      y: -20,
      transition: { duration: 0.2 }
    }
  };

  // Generate stars array
  const stars = Array.from({ length: maxRating }, (_, i) => i + 1);

  return (
    <motion.div
      variants={containerVariants}
      initial="initial"
      animate="animate"
      className="w-full max-w-2xl mx-auto space-y-8"
    >
      {/* Question Section */}
      <motion.div 
        className="text-center space-y-4"
        variants={{
          initial: { opacity: 0, y: -20 },
          animate: { opacity: 1, y: 0 }
        }}
      >
        <motion.h3 
          className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent"
          layoutId="question"
        >
          {question}
        </motion.h3>
        {description && (
          <motion.p 
            className="text-gray-400 text-lg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            {description}
          </motion.p>
        )}
      </motion.div>

      {/* Stars Rating Section */}
      <motion.div 
        className="flex justify-center items-center gap-4 flex-wrap"
        onMouseLeave={handleMouseLeave}
      >
        {stars.map((rating) => {
          const isSelected = rating <= selectedRating;
          const isHovered = rating <= hoveredRating;
          const isActive = isSelected || isHovered;

          return (
            <motion.button
              key={rating}
              variants={starVariants}
              custom={rating - 1}
              initial="initial"
              animate="animate"
              whileHover="hover"
              whileTap="tap"
              onClick={() => handleRatingClick(rating)}
              onHoverStart={() => handleRatingHover(rating)}
              className={`relative p-3 rounded-full focus:outline-none focus:ring-4 focus:ring-blue-500/50 transition-all duration-200 ${
                isSelected ? 'ring-2 ring-yellow-400/80 bg-yellow-400/10' : isHovered ? 'ring-2 ring-yellow-400/50' : ''
              }`}
            >
              {/* Enhanced Glow Effect for better visibility */}
              <AnimatePresence>
                {isActive && (
                  <motion.div
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-yellow-400/40 to-orange-500/40 blur-xl"
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1.5 }}
                    exit={{ opacity: 0, scale: 0.5 }}
                    transition={{ duration: 0.2 }}
                  />
                )}
              </AnimatePresence>

              {/* Enhanced Star with better visibility */}
              <motion.div
                className={`relative z-10 w-10 h-10 md:w-12 md:h-12 flex items-center justify-center text-3xl md:text-4xl transition-all duration-200 ${
                  isSelected 
                    ? 'text-yellow-400 drop-shadow-[0_0_12px_#fbbf24]' 
                    : isHovered
                    ? 'text-yellow-300 drop-shadow-lg'
                    : 'text-gray-500 hover:text-gray-400'
                }`}
                animate={{
                  filter: isSelected 
                    ? 'drop-shadow(0 0 12px #fbbf24) drop-shadow(0 0 24px #f59e0b)' 
                    : isHovered 
                    ? 'drop-shadow(0 0 8px #fbbf24)' 
                    : 'none',
                  textShadow: isSelected ? '0 0 20px #fbbf24' : 'none'
                }}
              >
                {isSelected || isHovered ? '⭐' : '☆'}
              </motion.div>

              {/* Enhanced Rating Number */}
              <motion.span
                className={`absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-sm font-bold transition-all duration-200 ${
                  isSelected ? 'text-yellow-400 font-extrabold' : isHovered ? 'text-yellow-300' : 'text-gray-600'
                }`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ 
                  opacity: 1, 
                  y: 0,
                  scale: isSelected ? 1.1 : 1
                }}
                transition={{ delay: rating * 0.05 }}
              >
                {rating}
              </motion.span>

              {/* Ripple Effect */}
              <AnimatePresence>
                {showParticles && rating === selectedRating && (
                  <motion.div
                    className="absolute inset-0 rounded-full bg-yellow-400/20"
                    initial={{ scale: 1, opacity: 1 }}
                    animate={{ scale: 3, opacity: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                  />
                )}
              </AnimatePresence>
            </motion.button>
          );
        })}
      </motion.div>

      {/* Current Rating Display */}
      <motion.div className="text-center">
        <AnimatePresence mode="wait">
          {currentDisplayRating > 0 && (
            <motion.div
              key={currentDisplayRating}
              variants={messageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="space-y-4"
            >
              {/* Rating Score */}
              <motion.div 
                className="flex items-center justify-center gap-4"
                layoutId="rating-display"
              >
                <motion.span 
                  className="text-6xl"
                  animate={{ 
                    scale: [1, 1.2, 1],
                    rotate: 10
                  }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                >
                  {motivationalMessage.icon}
                </motion.span>
                <motion.span 
                  className={`text-4xl md:text-5xl font-bold bg-gradient-to-r ${motivationalMessage.color} bg-clip-text text-transparent`}
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 0.3 }}
                >
                  {currentDisplayRating}/{maxRating}
                </motion.span>
              </motion.div>

              {/* Motivational Message */}
              {showMotivationalMessage && motivationalMessage.text && (
                <motion.div
                  className={`p-6 rounded-2xl bg-gradient-to-r ${motivationalMessage.color} bg-opacity-10 border border-white/10 backdrop-blur-sm`}
                  layout
                >
                  <motion.p 
                    className="text-white text-lg md:text-xl font-medium text-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                  >
                    {motivationalMessage.text}
                  </motion.p>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Confetti Effect for High Ratings */}
      <AnimatePresence>
        {showConfetti && (
          <motion.div className="fixed inset-0 pointer-events-none z-50">
            {Array.from({ length: 50 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 bg-yellow-400 rounded-full"
                initial={{
                  x: typeof window !== 'undefined' ? Math.random() * window.innerWidth : 0,
                  y: -10,
                  rotate: 0
                }}
                animate={{
                  y: typeof window !== 'undefined' ? window.innerHeight + 10 : 800,
                  rotate: 360,
                  x: typeof window !== 'undefined' ? Math.random() * window.innerWidth : Math.random() * 800
                }}
                transition={{
                  duration: Math.random() * 2 + 2,
                  ease: "easeOut",
                  delay: Math.random() * 0.5
                }}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default RatingSystem;
