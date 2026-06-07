import React from 'react';
import { motion } from 'motion/react';
import { Play, ArrowUp } from 'lucide-react';
import { projectContent } from '../data/projectContent';

export const FinalResult: React.FC = () => {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleScrollToVideo = () => {
    const videoSection = document.querySelector('#video');
    if (videoSection) {
      videoSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="final-result" className="py-20 md:py-28 bg-brand-beige border-t border-brand-gray scroll-mt-20">
      <div className="max-w-[900px] mx-auto px-6 text-center select-none">
        
        {/* Upper Accent Decorator */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-flex justify-center items-center w-12 h-12 rounded-full border border-[#B99A6B]/30 mb-8 bg-white text-brand-gold text-lg font-serif font-semibold"
        >
          Q
        </motion.div>

        {/* Small confidences */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-xs uppercase tracking-widest text-[#B99A6B] font-sans font-semibold mb-4"
        >
          {projectContent.finalResult.subtitle}
        </motion.p>

        {/* Playfair main slogan */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-serif text-3xl sm:text-4xl md:text-5xl text-brand-charcoal leading-tight max-w-2xl mx-auto mb-8"
        >
          {projectContent.finalResult.title}
        </motion.h2>

        {/* Primary Case study paragraph as requested */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-3xl mx-auto border-t border-b border-brand-gray/60 py-10 mb-12"
        >
          <p className="font-sans font-light text-sm md:text-base text-gray-600 leading-relaxed max-w-2xl mx-auto">
            {projectContent.finalResult.paragraph}
          </p>
        </motion.div>

        {/* CTA Elements */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          {/* Watch Walkthrough Video */}
          <button
            onClick={handleScrollToVideo}
            className="w-full sm:w-auto bg-brand-charcoal hover:bg-brand-gold text-white text-xs tracking-wider uppercase font-sans font-semibold py-4 px-8 rounded-none transition-all duration-300 flex items-center justify-center space-x-2 shadow-sm cursor-pointer"
          >
            <Play size={14} className="fill-current text-white" />
            <span>{projectContent.finalResult.btnVideo}</span>
          </button>
          
          {/* Smooth Scroll back to top */}
          <button
            onClick={handleScrollToTop}
            className="w-full sm:w-auto bg-white hover:bg-brand-gray text-brand-charcoal text-xs tracking-wider uppercase font-sans font-semibold py-4 px-8 rounded-none transition-all duration-300 flex items-center justify-center space-x-2 border border-brand-gray shadow-sm cursor-pointer"
          >
            <ArrowUp size={14} />
            <span>{projectContent.finalResult.btnReturn}</span>
          </button>
        </motion.div>

      </div>
    </section>
  );
};

export default FinalResult;
