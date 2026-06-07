import React from 'react';
import { motion } from 'motion/react';
import { assets } from '../assetsConfig';
import SkeletonImage from './SkeletonImage';
import SectionHeader from './SectionHeader';
import { projectContent } from '../data/projectContent';

interface PlanCard {
  label: string;
  image: string;
  caption: string;
  tag: string;
}

export const TechnicalPlans: React.FC = () => {
  const planImages = [
    assets.plan1,
    assets.plan2,
    assets.plan3,
    assets.plan4,
    assets.plan5,
    assets.plan6,
  ];

  const plans: PlanCard[] = projectContent.plans.items.map((card, idx) => ({
    label: card.label,
    image: planImages[idx] || assets.plan1,
    caption: card.caption,
    tag: `Sơ đồ Tầng ${idx + 1}`,
  }));

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
  };

  return (
    <section id="plans" className="py-20 md:py-28 bg-white border-t border-brand-gray/30 scroll-mt-20">
      <div className="max-w-[1200px] mx-auto px-6">
        
        {/* Section Header */}
        <SectionHeader
          eyebrow={projectContent.plans.eyebrow}
          title={projectContent.plans.title}
          subtitle={projectContent.plans.subtitle}
        />

        {/* 2x3 Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 mt-8"
        >
          {plans.map((plan, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ y: -6 }}
              className="bg-brand-beige/25 border border-brand-gray/40 rounded-[24px] overflow-hidden p-6 flex flex-col justify-between group transition-all duration-300 hover:shadow-[0_12px_36px_rgba(44,44,44,0.05)] hover:border-brand-gold/20"
            >
              
              {/* Image Canvas with Zoom hover */}
              <div className="relative overflow-hidden rounded-[16px] bg-white border border-brand-gray/30 p-4 shrink-0 transition-all duration-300 group-hover:border-brand-gold/20">
                <div className="aspect-[4/5] flex items-center justify-center relative overflow-hidden">
                  <img
                    src={plan.image}
                    alt={plan.label}
                    loading="lazy"
                    className="max-h-full max-w-full object-contain transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
              </div>

              {/* Text Meta info */}
              <div className="mt-6 flex flex-col justify-between flex-grow">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-serif text-lg text-brand-charcoal font-medium">
                      {plan.label}
                    </h3>
                    <span className="text-[10px] uppercase font-sans font-medium tracking-wide text-brand-gold bg-brand-beige py-1 px-2.5">
                      {plan.tag}
                    </span>
                  </div>
                  
                  <p className="text-xs font-sans font-light text-gray-500 leading-relaxed">
                    {plan.caption}
                  </p>
                </div>

                {/* Vector reference details indicator */}
                <div className="border-t border-brand-gray/50 pt-3 mt-4 flex items-center justify-between text-[10px] text-gray-400 font-mono">
                  <span>{projectContent.plans.captionScale}</span>
                  <span>CAD_DWG_REF_{idx + 1}</span>
                </div>
              </div>

            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default TechnicalPlans;
