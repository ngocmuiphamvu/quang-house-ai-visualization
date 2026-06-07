import React from 'react';
import { motion } from 'motion/react';
import SectionHeader from './SectionHeader';
import { MapPin, ArrowRightLeft, Layers, Landmark, Maximize, Ruler } from 'lucide-react';
import { projectContent } from '../data/projectContent';

export const ProjectOverview: React.FC = () => {
  const statIcons = [MapPin, Layers, Landmark, ArrowRightLeft, Ruler, Maximize];
  
  const stats = projectContent.overview.stats.map((stat, idx) => ({
    label: stat.label,
    value: stat.value,
    icon: statIcons[idx] || MapPin,
  }));

  const spaces = projectContent.overview.spaces;

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  return (
    <section id="overview" className="py-20 md:py-28 bg-white overflow-hidden scroll-mt-20">
      <div className="max-w-[1200px] mx-auto px-6">
        
        {/* Reusable Section Header */}
        <SectionHeader
          eyebrow={projectContent.overview.eyebrow}
          title={projectContent.overview.title}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mt-8">
          
          {/* Left Text Column */}
          <div className="lg:col-span-5 h-full flex flex-col justify-between">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8 }}
            >
              <h3 className="text-xl md:text-2xl font-serif text-brand-charcoal mb-4">
                {projectContent.overview.sectionTitle}
              </h3>
              <p className="text-gray-500 font-sans font-light leading-relaxed mb-6">
                {projectContent.overview.paragraph1}
              </p>
              <p className="text-gray-500 font-sans font-light leading-relaxed mb-8">
                {projectContent.overview.paragraph2}
              </p>
            </motion.div>

            {/* Main Spaces Tag Layout */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="border-t border-brand-gray/60 pt-8"
            >
              <h4 className="text-xs font-semibold uppercase tracking-wider text-brand-gold mb-4">
                {projectContent.overview.programTitle}
              </h4>
              <div className="flex flex-wrap gap-2">
                {spaces.map((space, idx) => (
                  <span
                    key={idx}
                    className="text-xs font-sans text-brand-charcoal bg-brand-beige border border-brand-charcoal/[0.04] px-4 py-2 hover:bg-brand-gray hover:text-brand-gold transition-colors duration-300"
                  >
                    {space}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Stats Column Grid */}
          <div className="lg:col-span-7">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-100px' }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {stats.map((stat, i) => {
                const IconComponent = stat.icon;
                return (
                  <motion.div
                    key={i}
                    variants={itemVariants}
                    className="p-6 bg-brand-beige/50 border border-brand-gray/50 flex flex-col justify-between h-40 transition-all duration-300 hover:bg-brand-beige hover:border-brand-gold/30 hover:shadow-sm"
                  >
                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-brand-gold shadow-sm">
                      <IconComponent size={18} />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-gray-400 font-sans font-medium mb-1">
                        {stat.label}
                      </p>
                      <h4 className="text-sm md:text-base font-serif font-semibold text-brand-charcoal">
                        {stat.value}
                      </h4>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default ProjectOverview;
