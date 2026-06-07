import React from 'react';
import { motion } from 'motion/react';
import { assets } from '../assetsConfig';
import SkeletonImage from './SkeletonImage';
import SectionHeader from './SectionHeader';
import { projectContent } from '../data/projectContent';

interface FloorCard {
  level: string;
  title: string;
  image: string;
  description: string;
  details: string[];
}

export const FloorBreakdown: React.FC = () => {
  const floorImages = [
    assets.floor1,
    assets.floor2,
    assets.floor3,
    assets.floor4,
    assets.floor5,
    assets.floor6,
  ];

  const floors: FloorCard[] = projectContent.floors.items.map((card, idx) => ({
    level: card.level,
    title: card.title,
    image: floorImages[idx] || assets.floor1,
    description: card.description,
    details: card.details,
  }));

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 1, 0.5, 1] } }
  };

  return (
    <section id="floors" className="py-20 md:py-28 bg-brand-beige/20 scroll-mt-20">
      <div className="max-w-[1200px] mx-auto px-6">
        
        {/* Section Header */}
        <SectionHeader
          eyebrow={projectContent.floors.eyebrow}
          title={projectContent.floors.title}
          subtitle={projectContent.floors.subtitle}
        />

        {/* 6-Story Premium Grid Layout */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 mt-8"
        >
          {floors.map((floor, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="bg-white rounded-[24px] overflow-hidden border border-brand-gray/40 shadow-[0_4px_24px_rgba(44,44,44,0.02)] transition-all duration-300 flex flex-col group hover:shadow-[0_16px_48px_rgba(44,44,44,0.08)] hover:border-brand-gold/30"
            >
              
              {/* Image Container with Hover Scale */}
              <div className="relative overflow-hidden select-none">
                <SkeletonImage
                  src={floor.image}
                  alt={floor.title}
                  aspectRatio="portrait"
                  className="transition-transform duration-700 ease-out group-hover:scale-105"
                />
                
                {/* Level Label Overlay */}
                <div className="absolute top-4 left-4 bg-brand-charcoal/90 text-white font-sans text-[10px] tracking-widest uppercase font-semibold py-1.5 px-3 z-20 border border-white/10">
                  {floor.level}
                </div>
              </div>

              {/* Card Meta Content */}
              <div className="p-6 md:p-8 flex flex-col justify-between flex-grow">
                <div>
                  <h3 className="font-serif text-xl text-brand-charcoal font-medium mb-3 group-hover:text-brand-gold transition-colors duration-300">
                    {floor.title}
                  </h3>
                  
                  <p className="font-sans font-light text-xs md:text-sm text-gray-500 mb-6 leading-relaxed">
                    {floor.description}
                  </p>
                </div>

                {/* Bullets List */}
                <div className="border-t border-brand-gray/60 pt-4 mt-auto">
                  <h4 className="text-[10px] font-sans font-semibold text-brand-gold tracking-wider uppercase mb-2">
                    {projectContent.floors.spatialTitle}
                  </h4>
                  <ul className="grid grid-cols-2 gap-x-2 gap-y-1">
                    {floor.details.map((detail, dIdx) => (
                      <li key={dIdx} className="text-[10px] md:text-xs font-sans font-normal text-gray-400 flex items-center">
                        <span className="w-1 h-1 rounded-full bg-brand-gold mr-1.5 shrink-0" />
                        <span className="truncate">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>

            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default FloorBreakdown;
