import React from 'react';
import { motion } from 'motion/react';
import { assets } from '../assetsConfig';
import SkeletonImage from './SkeletonImage';
import SectionHeader from './SectionHeader';
import { projectContent } from '../data/projectContent';

interface ExteriorCard {
  title: string;
  vietnameseTitle: string;
  image: string;
  caption: string;
  label: string;
}

export const ExteriorGallery: React.FC = () => {
  const exteriorImages = [
    assets.exteriorDay,
    assets.exteriorNight,
    assets.fullHouse,
  ];

  const galleries: ExteriorCard[] = projectContent.exterior.items.map((card, idx) => ({
    title: card.title,
    vietnameseTitle: card.vietnameseTitle,
    image: exteriorImages[idx] || assets.exteriorDay,
    caption: card.caption,
    label: card.label,
  }));

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <section id="exterior" className="py-20 md:py-28 bg-brand-beige/50 scroll-mt-20">
      <div className="max-w-[1200px] mx-auto px-6">
        
        {/* Section Header */}
        <SectionHeader
          eyebrow={projectContent.exterior.eyebrow}
          title={projectContent.exterior.title}
          subtitle={projectContent.exterior.subtitle}
        />

        {/* 3-Column Premium Render Presentation */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-10 mt-8"
        >
          {galleries.map((item, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="bg-white rounded-[24px] overflow-hidden border border-brand-gray/40 shadow-[0_4px_30_rgba(44,44,44,0.02)] transition-all duration-300 flex flex-col group hover:shadow-[0_20px_50px_rgba(44,44,44,0.06)] hover:border-brand-gold/20"
            >
              
              {/* Image Container with Label overlay */}
              <div className="relative overflow-hidden aspect-[3/4] select-none">
                <SkeletonImage
                  src={item.image}
                  alt={item.title}
                  aspectRatio="auto"
                  className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                />
                
                {/* Visual Accent Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60 pointer-events-none" />

                {/* Subtitle / Badge Overlay */}
                <div className="absolute top-4 right-4 z-20">
                  <span className="text-[10px] font-sans font-semibold tracking-wider uppercase bg-brand-gold text-white px-3 py-1.5 shadow-sm">
                    {item.label}
                  </span>
                </div>

                <div className="absolute bottom-6 left-6 right-6 z-20 text-white pointer-events-none">
                  <p className="text-[10px] font-sans tracking-widest text-[#B99A6B] uppercase font-semibold">
                    {item.vietnameseTitle}
                  </p>
                  <h3 className="font-serif text-lg font-medium leading-tight mt-1">
                    {item.title}
                  </h3>
                </div>

              </div>

              {/* Explanatory Context */}
              <div className="p-6 md:p-8 flex-grow flex flex-col justify-between">
                <p className="text-gray-500 font-sans font-light text-xs md:text-sm leading-relaxed">
                  {item.caption}
                </p>

                <div className="border-t border-brand-gray/50 pt-4 mt-6 flex items-center justify-between text-[11px] uppercase tracking-wider text-brand-gold font-sans font-semibold">
                  <span>Bộ Hồ Sơ Trực Quan Hóa</span>
                  <span className="text-gray-300 group-hover:text-brand-gold transition-colors duration-300 font-bold">→</span>
                </div>
              </div>

            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default ExteriorGallery;
