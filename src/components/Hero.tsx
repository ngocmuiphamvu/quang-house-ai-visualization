import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Play, ArrowDown } from 'lucide-react';
import { assets } from '../assetsConfig';
import { projectContent } from '../data/projectContent';

export const Hero: React.FC = () => {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const checkViewport = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };
    checkViewport();
    window.addEventListener('resize', checkViewport);
    return () => window.removeEventListener('resize', checkViewport);
  }, []);

  // Framer Motion Parallax hook
  const { scrollY } = useScroll();
  const yBg = useTransform(scrollY, [0, 800], [0, 200]);

  const handleScrollToOverview = () => {
    const overviewSection = document.querySelector('#overview');
    if (overviewSection) {
      overviewSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleScrollToVideo = () => {
    const videoSection = document.querySelector('#video');
    if (videoSection) {
      videoSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-brand-charcoal flex items-center justify-center">
      
      {/* Background Image Container with Parallax Option */}
      <motion.div
        style={{ y: isDesktop ? yBg : 0 }}
        className="absolute inset-0 w-full h-[120%] select-none pointer-events-none"
      >
        <img
          src={assets.hero}
          alt="Quang House Architectural Exterior Concept"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center scale-105"
        />
        {/* Deep luxurious vignette overlay for reading readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal via-brand-charcoal/40 to-brand-charcoal/50" />
        <div className="absolute inset-0 bg-black/30" />
      </motion.div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-[1200px] w-full mx-auto px-6 text-center select-none">
        
        {/* Subtle Upper Label */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center space-x-2 text-brand-gold bg-[#B99A6B]/10 backdrop-blur-md border border-[#B99A6B]/20 px-4 py-2 rounded-full mb-6"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-brand-gold animate-pulse"></span>
          <p className="text-[10px] md:text-xs tracking-widest font-sans font-medium uppercase">
            {projectContent.hero.upperBadge}
          </p>
        </motion.div>

        {/* Playfair Typography Heading */}
        <div className="overflow-hidden">
          <motion.h1
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-medium leading-[1.1] max-w-4xl mx-auto tracking-tight"
          >
            {projectContent.hero.title}
          </motion.h1>
        </div>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-gray-300 text-sm sm:text-base md:text-lg lg:text-xl font-light font-sans max-w-2xl mx-auto mt-6 leading-relaxed"
        >
          {projectContent.hero.subtitle}
        </motion.p>

        {/* Elegant Action CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10"
        >
          <button
            onClick={handleScrollToOverview}
            className="w-full sm:w-auto bg-white hover:bg-brand-beige text-brand-charcoal font-sans font-semibold text-xs tracking-wider uppercase py-4 px-8 rounded-none transition-all duration-300 flex items-center justify-center group cursor-pointer"
          >
            {projectContent.hero.ctaView}
          </button>
          
          <button
            onClick={handleScrollToVideo}
            className="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-white backdrop-blur-md border border-white/20 font-sans font-semibold text-xs tracking-wider uppercase py-4 px-8 rounded-none transition-all duration-300 flex items-center justify-center space-x-2 group cursor-pointer"
          >
            <Play size={14} className="text-brand-gold fill-brand-gold transition-transform group-hover:scale-110" />
            <span>{projectContent.hero.ctaWatch}</span>
          </button>
        </motion.div>
      </div>

      {/* Downward Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 flex flex-col items-center cursor-pointer"
        onClick={handleScrollToOverview}
      >
        <span className="text-[10px] tracking-widest text-[#B99A6B] uppercase font-sans font-light mb-2">
          {projectContent.hero.scrollBadge}
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="w-8 h-8 rounded-full border border-[#B99A6B]/30 flex items-center justify-center text-brand-gold"
        >
          <ArrowDown size={14} />
        </motion.div>
      </motion.div>

    </div>
  );
};

export default Hero;
