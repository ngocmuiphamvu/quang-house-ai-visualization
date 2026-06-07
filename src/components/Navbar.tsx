import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { projectContent } from '../data/projectContent';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = projectContent.navbar.links;

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/90 backdrop-blur-md py-4 shadow-sm border-b border-brand-gray/30'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-[1200px] mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            className={`font-serif font-semibold text-lg md:text-xl tracking-tight transition-colors duration-300 ${
              isScrolled ? 'text-brand-charcoal' : 'text-white'
            }`}
          >
            {projectContent.navbar.logo} <span className="text-brand-gold font-sans font-light text-xs tracking-widest uppercase ml-1">{projectContent.navbar.logoBadge}</span>
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`text-xs font-semibold uppercase tracking-wider transition-all duration-300 hover:text-brand-gold relative group ${
                  isScrolled ? 'text-brand-charcoal' : 'text-white/90'
                }`}
              >
                {link.name}
                <span className="absolute bottom-[-4px] left-0 w-0 h-[1.5px] bg-brand-gold transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </div>

          {/* Mobile Menu Trigger */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`md:hidden p-2 rounded-lg transition-colors focus:outline-none ${
              isScrolled ? 'text-brand-charcoal hover:bg-brand-beige' : 'text-white hover:bg-white/10'
            }`}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 top-[60px] z-30 bg-white md:hidden border-t border-brand-gray"
          >
            <div className="flex flex-col p-8 space-y-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="text-base font-medium text-brand-charcoal hover:text-brand-gold border-b border-brand-gray/50 pb-3 block"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-6">
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    const target = document.querySelector('#video');
                    if (target) target.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="w-full text-center bg-brand-charcoal hover:bg-brand-gold text-white text-xs font-semibold uppercase tracking-wider py-4 px-6 rounded-none transition-all duration-300"
                >
                  {projectContent.navbar.watchVideoBtn}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
