import React from 'react';
import { motion } from 'motion/react';
import { ReactCompareSlider, ReactCompareSliderImage } from 'react-compare-slider';
import { assets } from '../assetsConfig';
import SectionHeader from './SectionHeader';
import { projectContent } from '../data/projectContent';

export const BeforeAfter: React.FC = () => {
  return (
    <section id="compare" className="py-20 md:py-28 bg-white scroll-mt-20">
      <div className="max-w-[1200px] mx-auto px-6">
        
        {/* Section Header */}
        <SectionHeader
          eyebrow={projectContent.compare.eyebrow}
          title={projectContent.compare.title}
          subtitle={projectContent.compare.subtitle}
        />

        {/* Dynamic Compare Slider Presentation */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="relative max-w-4xl mx-auto rounded-[24px] overflow-hidden shadow-[0_10px_40px_rgba(44,44,44,0.06)] border border-brand-gray/40 bg-zinc-50"
        >
          {/* Main Compare Slider Component */}
          <div className="compare-container select-none">
            <ReactCompareSlider
              itemOne={
                <div className="relative w-full h-full aspect-[4/5] sm:aspect-video flex items-center justify-center bg-white">
                  <ReactCompareSliderImage
                    src={assets.plan1}
                    alt="2D Technical Floor Plan"
                    className="w-full h-full object-contain p-4 md:p-8"
                  />
                  {/* Left Custom Label Badge */}
                  <div className="absolute top-6 left-6 z-20 bg-brand-charcoal/90 text-white backdrop-blur-md px-4 py-2 border border-white/10 shadow-md">
                    <p className="text-[10px] tracking-widest uppercase font-sans font-medium">
                      {projectContent.compare.badgeLeft}
                    </p>
                  </div>
                </div>
              }
              itemTwo={
                <div className="relative w-full h-full aspect-[4/5] sm:aspect-video flex items-center justify-center bg-brand-beige">
                  <ReactCompareSliderImage
                    src={assets.floor1}
                    alt="AI-Generated 3D Floor Concept"
                    className="w-full h-full object-contain p-2 md:p-6"
                  />
                  {/* Right Custom Label Badge */}
                  <div className="absolute top-6 right-6 z-20 bg-brand-gold/95 text-white backdrop-blur-md px-4 py-2 border border-[#B99A6B]/20 shadow-md">
                    <p className="text-[10px] tracking-widest uppercase font-sans font-medium">
                      {projectContent.compare.badgeRight}
                    </p>
                  </div>
                </div>
              }
              className="w-full h-full"
            />
          </div>

          {/* Explanatory Overlay Banner */}
          <div className="bg-brand-beige/40 border-t border-brand-gray/30 p-6 text-center select-none">
            <p className="text-xs md:text-sm text-gray-500 font-sans font-light leading-relaxed">
              {projectContent.compare.explanatoryText}
            </p>
          </div>

        </motion.div>

        {/* Full Workflow Repetition Disclaimer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center space-x-2 text-xs text-brand-gold font-sans font-medium uppercase tracking-wider py-2 px-6 rounded-none bg-brand-beige select-none">
            <span className="w-2 h-2 rounded-full bg-brand-gold animate-ping"></span>
            <span>{projectContent.compare.disclaimer}</span>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default BeforeAfter;
