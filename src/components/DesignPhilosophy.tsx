import React from 'react';
import { motion } from 'motion/react';
import { Compass, Sparkles, MessageSquare } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { projectContent } from '../data/projectContent';

export const DesignPhilosophy: React.FC = () => {
  const phiIcons = [Compass, Sparkles, MessageSquare];
  const philosophies = projectContent.philosophy.cards.map((card, idx) => ({
    title: card.title,
    description: card.description,
    icon: phiIcons[idx] || Compass,
  }));

  return (
    <section id="philosophy" className="py-20 md:py-28 bg-brand-beige/50 scroll-mt-20">
      <div className="max-w-[1200px] mx-auto px-6">
        
        {/* Section Header */}
        <SectionHeader
          eyebrow={projectContent.philosophy.eyebrow}
          title={projectContent.philosophy.title}
          centered={true}
        />

        {/* Core Introductory Statement */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-gray-500 font-sans font-light leading-relaxed text-sm md:text-base"
          >
            {projectContent.philosophy.paragraph}
          </motion.p>
        </div>

        {/* 3 Philosophy Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {philosophies.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.7, delay: index * 0.15 }}
                whileHover={{ y: -6 }}
                className="relative bg-white border border-brand-gray/30 p-8 flex flex-col justify-between h-auto shadow-[0_4px_24px_rgba(44,44,44,0.02)] transition-all duration-300 group hover:shadow-[0_12px_40px_rgba(185,154,107,0.06)] hover:border-brand-gold/20"
              >
                
                {/* Visual Top Decorative Corner */}
                <div className="absolute top-0 right-0 w-12 h-12 bg-gradient-to-bl from-brand-beige to-transparent pointer-events-none group-hover:from-brand-gold/10 transition-colors duration-300" />

                <div>
                  {/* Circular Icon Container */}
                  <div className="w-12 h-12 rounded-full bg-brand-beige flex items-center justify-center text-brand-charcoal mb-8 border border-brand-charcoal/[0.02] group-hover:bg-brand-charcoal group-hover:text-white transition-all duration-300">
                    <Icon size={20} className="transition-transform duration-500 group-hover:rotate-12" />
                  </div>

                  <h3 className="text-xl font-serif text-brand-charcoal font-medium mb-4 group-hover:text-brand-gold transition-colors duration-300">
                    {item.title}
                  </h3>

                  <p className="text-gray-500 font-sans font-light text-xs md:text-sm leading-relaxed mb-6">
                    {item.description}
                  </p>
                </div>

                {/* Bottom line decorator */}
                <div className="w-8 h-[2px] bg-brand-gray/60 group-hover:w-full group-hover:bg-brand-gold transition-all duration-500" />

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default DesignPhilosophy;
