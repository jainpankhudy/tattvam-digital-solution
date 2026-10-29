import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Blogs", path: "/blogs" }
  ];

  // Close mobile menu when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-brand-ivory/95 backdrop-blur-xl border-b border-zinc-200/50">
      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-12 xl:px-24 h-20 md:h-24 flex items-center justify-between">
        
        {/* --- LOGO --- */}
        <Link to="/" className="shrink-0 flex items-center outline-none z-50">
          <img 
            src="/PNG Tattvam.png" 
            alt="TATTVAM" 
            className="h-12 sm:h-16 md:h-20 w-auto object-contain hover:opacity-80 transition-opacity" 
          />
        </Link>
        
        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center space-x-8 xl:space-x-10 font-bold text-[13px] xl:text-[14px] uppercase tracking-[0.15em] font-sans">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link 
                key={link.name} 
                to={link.path} 
                className={`transition-all duration-300 relative group ${
                  isActive ? "text-[#C82021]" : "text-zinc-600 hover:text-[#C82021]"
                }`}
              >
                {link.name}
                {isActive && (
                  <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-[#C82021] rounded-full" />
                )}
              </Link>
            );
          })}
        </div>
        
        {/* Desktop Let's Talk Button & Mobile Toggle */}
        <div className="flex items-center space-x-4">
          <Link 
            to="/contact" 
            className="hidden sm:inline-flex px-6 sm:px-8 py-2.5 sm:py-3 bg-zinc-900 text-white font-bold text-[10px] sm:text-[11px] uppercase tracking-widest rounded-full hover:bg-[#C82021] transition-all shadow-xl active:scale-95 shrink-0"
          >
            Let's Talk
          </Link>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2.5 rounded-full bg-zinc-100 text-zinc-900 hover:bg-[#C82021] hover:text-white transition-colors focus:outline-none z-50 cursor-pointer"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

      </div>

      {/* --- MOBILE NAVIGATION DRAWER --- */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 w-full h-[100dvh] bg-brand-ivory z-40 flex flex-col justify-between pt-24 sm:pt-28 pb-8 px-6 overflow-y-auto lg:hidden"
          >
            <div className="flex flex-col space-y-4 pt-2">
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#C82021] mb-1">Navigation Menu</span>
              {navLinks.map((link, idx) => {
                const isActive = location.pathname === link.path;
                return (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + idx * 0.04 }}
                  >
                    <Link
                      to={link.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`text-lg font-bold uppercase tracking-wider flex items-center justify-between border-b border-zinc-200/60 pb-3 transition-colors ${
                        isActive ? "text-[#C82021]" : "text-zinc-900 hover:text-[#C82021]"
                      }`}
                    >
                      <span>{link.name}</span>
                      <ArrowRight className={`w-4 h-4 ${isActive ? "text-[#C82021]" : "text-zinc-400"}`} />
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            <div className="pt-6 border-t border-zinc-200/80 flex flex-col gap-3">
              <Link
                to="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-3.5 bg-zinc-900 text-white font-bold text-center text-xs uppercase tracking-widest rounded-full hover:bg-[#C82021] transition-all shadow-lg active:scale-95"
              >
                Book a Strategy Call
              </Link>
              <div className="text-center text-[11px] text-zinc-400 font-medium">
                workwithtattvam@gmail.com
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;