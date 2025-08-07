import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, useScroll, useTransform, useInView, useAnimation } from 'framer-motion';
import { Button } from './ui';

interface HeroProps {
  onStartReview: () => void;
}

const Hero: React.FC<HeroProps> = ({ onStartReview }) => {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const isInView = useInView(heroRef, { once: true, amount: 0.3 });
  const controls = useAnimation();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  // Parallax effects - improved visibility
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]); // Minimal parallax
  const opacity = useTransform(scrollYProgress, [0, 0.3, 1], [1, 0.8, 0]); // Keep visible longer
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.98]); // Minimal scale change

  // Mouse tracking for interactive effects - optimized
  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (heroRef.current) {
      const rect = heroRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      setMousePosition({ x: x * 0.1, y: y * 0.1 }); // Reduced movement intensity
    }
  }, []);

  // Typing animation for subtitle
  const subtitle = "Engineering Excellence Through Real-World Learning";
  const [displayedSubtitle, setDisplayedSubtitle] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const timer = setTimeout(() => {
      if (currentIndex < subtitle.length) {
        setDisplayedSubtitle(subtitle.slice(0, currentIndex + 1));
        setCurrentIndex(currentIndex + 1);
      }
    }, 50);

    return () => clearTimeout(timer);
  }, [currentIndex, isInView, subtitle]);

  // Optimized floating elements animation
  const floatingVariants = {
    animate: {
      y: [0, -15, 0], // Reduced movement
      x: [0, 8, 0],   // Reduced movement
      rotate: [0, 180], // Simpler rotation
      scale: [1, 1.05, 1], // Subtle scale
      transition: {
        duration: 12, // Slower movement
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  const interactiveFloating = {
    animate: (custom: number) => ({
      y: [0, -10 - custom * 3, 0], // Reduced movement
      x: [0, 5 - custom * 2, 0],   // Reduced movement
      rotate: [0, custom * 20, 0],  // Reduced rotation
      transition: {
        duration: 8 + custom, // Slower
        repeat: Infinity,
        ease: "easeInOut",
        delay: custom * 0.8
      }
    })
  };

  const titleVariants = {
    hidden: { opacity: 0, y: 100 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 25,
        staggerChildren: 0.1
      }
    }
  };

  const letterVariants = {
    hidden: { opacity: 0, y: 50, rotateX: -90 },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 20
      }
    }
  };

  const buttonVariants = {
    initial: { scale: 1, y: 0 },
    hover: {
      scale: 1.05,
      y: -5,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 20
      }
    },
    tap: {
      scale: 0.95,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 10
      }
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2
      }
    }
  };

  const textRevealVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  // Generate particles for mouse interaction - removed to improve performance

  const titleText = "Share Your Thoughts with Vikram";

  return (
    <motion.section 
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ y, opacity, scale }}
    >
      {/* Interactive Background Grid - Fixed positioning */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      {/* Advanced Floating Mathematical Elements - Reduced movement */}
      <div className="absolute inset-0 pointer-events-none">
        {[
          { symbol: '∫', pos: { top: '15%', left: '10%' }, size: 'text-6xl', color: 'text-accent-blue/20' },
          { symbol: 'Σ', pos: { top: '25%', right: '15%' }, size: 'text-5xl', color: 'text-accent-green/20' },
          { symbol: 'π', pos: { bottom: '30%', left: '20%' }, size: 'text-7xl', color: 'text-accent-orange/20' },
          { symbol: 'E=mc²', pos: { top: '50%', right: '10%' }, size: 'text-3xl', color: 'text-accent-blue/15' },
          { symbol: '∇', pos: { bottom: '40%', right: '25%' }, size: 'text-4xl', color: 'text-purple-400/20' },
          { symbol: 'λ', pos: { top: '70%', left: '15%' }, size: 'text-5xl', color: 'text-cyan-400/20' },
          { symbol: '∞', pos: { top: '40%', left: '5%' }, size: 'text-6xl', color: 'text-pink-400/20' },
        ].map((item, index) => (
          <div
            key={index}
            className={`absolute ${item.size} font-accent ${item.color} select-none`}
            style={item.pos}
          >
            {item.symbol}
          </div>
        ))}
      </div>

      {/* Main Content */}
      <motion.div 
        className="container mx-auto px-4 text-center relative z-10"
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        {/* Main Title with Letter Animation - Updated Content */}
        <motion.div
          variants={titleVariants}
          className="mb-8"
        >
          <motion.h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 perspective-1000 leading-tight relative">
            {/* Background glow effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-accent-green/20 via-accent-blue/20 to-accent-green/20 blur-3xl rounded-full"
              animate={{
                opacity: [0.3, 0.6, 0.3],
                scale: [1, 1.1, 1]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            <motion.div
              animate={{
                textShadow: [
                  "0 0 20px rgba(34, 197, 94, 0.6), 0 0 40px rgba(34, 197, 94, 0.4), 0 0 60px rgba(34, 197, 94, 0.2), 0 0 80px rgba(34, 197, 94, 0.1)",
                  "0 0 30px rgba(34, 197, 94, 0.9), 0 0 60px rgba(34, 197, 94, 0.7), 0 0 90px rgba(34, 197, 94, 0.5), 0 0 120px rgba(34, 197, 94, 0.3)",
                  "0 0 20px rgba(34, 197, 94, 0.6), 0 0 40px rgba(34, 197, 94, 0.4), 0 0 60px rgba(34, 197, 94, 0.2), 0 0 80px rgba(34, 197, 94, 0.1)"
                ],
                filter: [
                  "brightness(1.0) contrast(1.0)",
                  "brightness(1.2) contrast(1.1)", 
                  "brightness(1.0) contrast(1.0)"
                ]
              }}
              transition={{
                duration: 3, // Slower, more elegant timing
                repeat: Infinity,
                ease: "easeInOut",
                repeatType: "reverse" // Smoother back-and-forth motion
              }}
              style={{
                willChange: "filter, text-shadow", // Performance optimization
              }}
            >
              {"VIKRAM".split('').map((letter, index) => (
                <motion.span
                  key={index}
                  variants={letterVariants}
                  className="inline-block bg-gradient-to-r from-accent-blue via-accent-green to-white bg-clip-text text-transparent relative"
                  style={{ 
                    transformStyle: "preserve-3d",
                    display: 'inline-block',
                    filter: "drop-shadow(0 0 10px rgba(34, 197, 94, 0.3))"
                  }}
                  whileHover={{
                    scale: 1.15,
                    y: -5,
                    textShadow: "0 0 25px rgba(34, 197, 94, 0.8)",
                    transition: { 
                      duration: 0.2,
                      type: "spring",
                      stiffness: 300 
                    }
                  }}
                  animate={{
                    y: [0, -2, 0],
                  }}
                  transition={{
                    duration: 2 + index * 0.1, // Staggered animation
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: index * 0.1
                  }}
                >
                  {letter}
                </motion.span>
              ))}
            </motion.div>
          </motion.h1>
        </motion.div>

        {/* Animated Subtitle */}
        <motion.div
          variants={textRevealVariants}
          className="mb-12"
        >
          <motion.h2 
            className="text-xl md:text-2xl lg:text-3xl text-gray-300 font-light tracking-wide"
            style={{
              background: 'linear-gradient(45deg, #ffffff, #3b82f6, #10b981)',
              backgroundSize: '200% 200%',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              color: 'transparent'
            }}
            animate={{
              backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            {displayedSubtitle}
            <motion.span
              className="inline-block w-0.5 h-6 bg-accent-blue ml-1"
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            />
          </motion.h2>
        </motion.div>

        {/* Enhanced Description */}
        <motion.div
          variants={textRevealVariants}
          className="mb-12 max-w-3xl mx-auto"
        >
          <motion.p 
            className="text-lg md:text-xl text-gray-400 leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ delay: 1.5, duration: 0.8 }}
          >
            Your feedback shapes the future of engineering education. Help me understand how I can better connect theoretical concepts with real-world applications and prepare you for tomorrow's challenges.
          </motion.p>
        </motion.div>

        {/* Floating Stats Cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 max-w-4xl mx-auto"
          variants={containerVariants}
        >
          {[
            { number: "500+", label: "Students Taught", icon: "👨‍🎓" },
            { number: "95%", label: "Satisfaction Rate", icon: "⭐" },
            { number: "3+", label: "Years Experience", icon: "🚀" }
          ].map((stat, index) => (
            <motion.div
              key={index}
              className="glass-dark p-6 rounded-2xl border border-white/10"
              variants={textRevealVariants}
              whileHover={{
                scale: 1.05,
                rotateY: 10,
                boxShadow: "0 25px 50px -12px rgba(59, 130, 246, 0.25)"
              }}
              style={{ transformStyle: "preserve-3d" }}
            >
              <motion.div 
                className="text-4xl mb-2"
                animate={{ rotate: 10 }}
                transition={{ duration: 2, repeat: Infinity, repeatType: "reverse", delay: index * 0.5, ease: "easeInOut" }}
              >
                {stat.icon}
              </motion.div>
              <motion.div 
                className="text-3xl font-bold text-accent-blue mb-1"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
              >
                {stat.number}
              </motion.div>
              <div className="text-gray-400 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Enhanced CTA Button - Fixed hover area */}
        <motion.div
          variants={textRevealVariants}
          className="relative"
        >
          <motion.div
            variants={buttonVariants}
            initial="initial"
            whileHover="hover"
            whileTap="tap"
            className="inline-block" // Ensure proper hover area
          >
            <Button
              size="lg"
              variant="glow"
              onClick={onStartReview}
              glowEffect={true}
              magneticEffect={true}
              className="text-xl px-12 py-4 relative overflow-hidden group w-full min-w-[300px]"
            >
              <motion.span
                className="relative z-10 flex items-center justify-center gap-3"
                animate={{
                  x: [0, 2, 0],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                🌟 Submit Your Review
                <motion.span
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  →
                </motion.span>
              </motion.span>
            </Button>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Remove interactive particles that follow cursor */}
    </motion.section>
  );
};

export default Hero;
