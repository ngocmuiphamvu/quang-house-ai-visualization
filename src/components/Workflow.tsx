import React from 'react';
import { motion } from 'motion/react';
import { Ruler, Layers, Award, Aperture, Video, Sparkles } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { projectContent } from '../data/projectContent';

interface WorkflowStep {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  icon: React.ElementType;
}

export const Workflow: React.FC = () => {
  const stepIcons = [Ruler, Layers, Sparkles, Aperture, Video, Award];
  
  const steps: WorkflowStep[] = projectContent.workflow.steps.map((step, idx) => ({
    step: step.step,
    title: step.title,
    subtitle: step.subtitle,
    description: step.description,
    icon: stepIcons[idx] || Ruler,
  }));

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section id="workflow" className="py-20 md:py-28 bg-white border-t border-brand-gray/30 scroll-mt-20">
      <div className="max-w-[1200px] mx-auto px-6">
        
        {/* Section Header */}
        <SectionHeader
          eyebrow={projectContent.workflow.eyebrow}
          title={projectContent.workflow.title}
          subtitle={projectContent.workflow.subtitle}
        />

        {/* Timeline Structure */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          className="relative mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10"
        >
          {steps.map((item, idx) => {
            const IconComponent = item.icon;
            return (
              <motion.div
                key={idx}
                variants={cardVariants}
                whileHover={{ y: -8 }}
                className="bg-brand-beige/30 p-8 border border-brand-gray/50 rounded-[24px] flex flex-col justify-between h-auto relative group hover:bg-brand-beige hover:border-brand-gold/30 hover:shadow-[0_12px_40px_rgba(44,44,44,0.04)] transition-all duration-300"
              >
                
                {/* Numeric Indicator top right */}
                <div className="absolute top-6 right-8 text-3xl font-serif font-semibold text-[#B99A6B]/20 group-hover:text-brand-gold/40 transition-colors duration-300">
                  {item.step}
                </div>

                <div>
                  
                  {/* Icon Circle Container */}
                  <div className="w-12 h-12 rounded-full bg-white border border-brand-charcoal/[0.03] text-brand-gold flex items-center justify-center mb-10 shadow-sm transition-transform duration-500 group-hover:rotate-6 group-hover:bg-brand-charcoal group-hover:text-white">
                    <IconComponent size={20} />
                  </div>

                  <p className="text-[10px] tracking-widest text-[#B99A6B] uppercase font-sans font-semibold mb-1">
                    {item.subtitle}
                  </p>
                  
                  <h3 className="font-serif text-xl font-medium text-brand-charcoal mb-4">
                    {item.title}
                  </h3>

                  <p className="text-gray-500 font-sans font-light text-xs md:text-sm leading-relaxed mb-6">
                    {item.description}
                  </p>

                </div>

                {/* Card Border Bottom Accent */}
                <div className="w-10 h-[2.5px] bg-brand-gray/80 group-hover:w-full group-hover:bg-brand-gold transition-all duration-500" />

              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
};

export default Workflow;
