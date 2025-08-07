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

  // Parallax effects
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8]);

  // Mouse tracking for interactive effects
  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (heroRef.current) {
      const rect = heroRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      setMousePosition({ x, y });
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

  // Advanced floating elements animation
  const floatingVariants = {
    animate: {
      y: [0, -30, 0],
      x: [0, 15, 0],
      rotate: [0, 360],
      scale: [1, 1.2, 1],
      transition: {
        duration: 8,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  const interactiveFloating = {
    animate: (custom: number) => ({
      y: [0, -20 - custom * 10, 0],
      x: [0, 10 - custom * 5, 0],
      rotate: [0, custom * 45, 0],
      transition: {
        duration: 6 + custom,
        repeat: Infinity,
        ease: "easeInOut",
        delay: custom * 0.5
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

  // Generate particles for mouse interaction
  const generateParticles = () => {
    const particles = [];
    for (let i = 0; i < 20; i++) {
      particles.push(
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-accent-blue rounded-full"
          style={{
            left: `${mousePosition.x * 100}%`,
            top: `${mousePosition.y * 100}%`,
          }}
          initial={{ scale: 0, opacity: 1 }}
          animate={{
            scale: [0, 1, 0],
            opacity: [1, 0.8, 0],
            x: [(Math.random() - 0.5) * 100],
            y: [(Math.random() - 0.5) * 100],
          }}
          transition={{
            duration: 2,
            ease: "easeOut",
            delay: i * 0.1
          }}
        />
      );
    }
    return particles;
  };

  const titleText = "Share Your Thoughts with Vikram";

  return (
    <motion.section 
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden cursor-none"
      style={{ y, opacity, scale }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Interactive Background Grid */}
      <div className="absolute inset-0 opacity-10">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
            transform: `translate(${mousePosition.x * 20}px, ${mousePosition.y * 20}px)`
          }}
        />
      </div>

      {/* Custom Cursor */}
      <motion.div
        className="fixed w-6 h-6 pointer-events-none z-50 mix-blend-difference"
        style={{
          left: 0,
          top: 0,
        }}
        animate={{
          x: mousePosition.x * (typeof window !== 'undefined' ? window.innerWidth : 0) - 12,
          y: mousePosition.y * (typeof window !== 'undefined' ? window.innerHeight : 0) - 12,
          scale: isHovered ? 1.5 : 1,
        }}
        transition={{ type: "spring", stiffness: 500, damping: 28 }}
      >
        <div className="w-full h-full bg-white rounded-full" />
      </motion.div>

      {/* Advanced Floating Mathematical Elements */}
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
          <motion.div
            key={index}
            className={`absolute ${item.size} font-accent ${item.color} select-none`}
            style={item.pos}
            variants={interactiveFloating}
            animate="animate"
            custom={index}
            whileHover={{ scale: 1.2, opacity: 0.4 }}
          >
            {item.symbol}
          </motion.div>
        ))}
      </div>

      {/* Main Content */}
      <motion.div 
        className="container mx-auto px-4 text-center relative z-10"
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        {/* Main Title with Letter Animation */}
        <motion.div
          variants={titleVariants}
          className="mb-8"
        >
          <motion.h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 perspective-1000">
            {titleText.split('').map((letter, index) => (
              <motion.span
                key={index}
                variants={letterVariants}
                className="inline-block bg-gradient-to-r from-white via-accent-blue to-accent-green bg-clip-text text-transparent"
                style={{ 
                  transformStyle: "preserve-3d",
                  display: letter === ' ' ? 'inline' : 'inline-block'
                }}
                whileHover={{
                  scale: 1.2,
                  rotateY: 180,
                  color: "#3b82f6",
                  transition: { duration: 0.3 }
                }}
              >
                {letter === ' ' ? '\u00A0' : letter}
              </motion.span>
            ))}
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
          className="mb-12 max-w-2xl mx-auto"
        >
          <motion.p 
            className="text-lg md:text-xl text-gray-400 leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ delay: 1.5, duration: 0.8 }}
          >
            Help me improve my teaching by sharing your honest feedback. 
            <motion.span 
              className="text-accent-blue font-medium"
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              {" "}Your insights drive excellence.
            </motion.span>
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
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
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

        {/* Enhanced CTA Button */}
        <motion.div
          variants={textRevealVariants}
          className="relative"
        >
          <motion.div
            variants={buttonVariants}
            initial="initial"
            whileHover="hover"
            whileTap="tap"
          >
            <Button
              size="lg"
              variant="glow"
              onClick={onStartReview}
              glowEffect={true}
              magneticEffect={true}
              className="text-xl px-12 py-4 relative overflow-hidden group"
            >
              <motion.span
                className="relative z-10 flex items-center gap-3"
                animate={{
                  x: [0, 5, 0],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                🌟 Start Your Review
                <motion.span
                  animate={{ x: [0, 10, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  →
                </motion.span>
              </motion.span>
            </Button>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ delay: 2.5, duration: 0.8 }}
        >
          <motion.div
            className="flex flex-col items-center text-gray-400"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <span className="text-sm mb-2">Scroll to explore</span>
            <motion.div
              className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center"
              animate={{ borderColor: ["#9ca3af", "#3b82f6", "#9ca3af"] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <motion.div
                className="w-1 h-3 bg-gray-400 rounded-full mt-2"
                animate={{ 
                  y: [0, 12, 0],
                  backgroundColor: ["#9ca3af", "#3b82f6", "#9ca3af"]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Interactive Particles */}
      {isHovered && (
        <div className="absolute inset-0 pointer-events-none">
          {generateParticles()}
        </div>
      )}
    </motion.section>
  );
};

export default Hero;
