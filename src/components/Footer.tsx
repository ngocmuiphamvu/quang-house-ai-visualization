import React from 'react';
import { Landmark, ArrowUp } from 'lucide-react';
import { projectContent } from '../data/projectContent';

export const Footer: React.FC = () => {
  const links = projectContent.navbar.links;

  const handleScrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-charcoal py-16 md:py-20 text-[#DFD6C4] relative select-none">
      <div className="max-w-[1200px] mx-auto px-6">
        
        {/* Top Segment */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 border-b border-white/[0.05] pb-12">
          
          {/* Logo & Slogan Column */}
          <div className="md:col-span-5">
            <div className="flex items-center space-x-2.5 text-white mb-4">
              <Landmark size={20} className="text-brand-gold" />
              <span className="font-serif font-semibold text-lg md:text-xl tracking-tight">
                {projectContent.footer.studioTitle}
              </span>
            </div>
            <p className="text-xs text-gray-400 font-sans font-light leading-relaxed max-w-sm">
                {projectContent.footer.studioDesc}
            </p>
          </div>

          {/* Quick Nav Mappings Column */}
          <div className="md:col-span-4">
            <h4 className="text-[10px] font-sans font-semibold tracking-widest text-[#B99A6B] uppercase mb-4">
              {projectContent.footer.navHeader}
            </h4>
            <div className="grid grid-cols-2 gap-3">
              {links.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleScrollToSection(e, link.href)}
                  className="text-xs text-gray-300 hover:text-brand-gold transition-colors duration-200"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Visualization Studio Credits */}
          <div className="md:col-span-3">
            <h4 className="text-[10px] font-sans font-semibold tracking-widest text-[#B99A6B] uppercase mb-4">
              {projectContent.footer.creditsHeader}
            </h4>
            <div className="text-xs text-gray-300 font-sans leading-relaxed">
              <p className="font-semibold text-white">{projectContent.footer.designer}</p>
              {projectContent.footer.role ? (
                <p className="font-light text-gray-400 mt-0.5">{projectContent.footer.role}</p>
              ) : null}
              {projectContent.footer.subtitleCountry ? (
                <p className="font-light text-gray-400">{projectContent.footer.subtitleCountry}</p>
              ) : null}
            </div>
          </div>

        </div>

        {/* Bottom Segment */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-6 text-[10px] sm:text-xs text-gray-400 font-sans">
          
          <div>
            <p>© {currentYear} {projectContent.footer.rights}</p>
          </div>

          <div className="flex items-center space-x-6">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="group hover:text-brand-gold flex items-center space-x-1.5 transition-colors duration-200 cursor-pointer"
            >
              <span>{projectContent.footer.btnBackTop}</span>
              <ArrowUp size={12} className="transform transition-transform group-hover:-translate-y-0.5" />
            </a>
          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;
