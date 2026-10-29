import React from 'react';
import { Link } from 'react-router-dom';
import { Mail } from 'lucide-react';
import { FaInstagram, FaLinkedinIn, FaMedium, FaQuora, FaReddit, FaXTwitter } from 'react-icons/fa6';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  // Navigation Links
  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Blogs', path: '/blogs' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <footer className="bg-brand-dark border-t border-white/10 pt-6 sm:pt-12 md:pt-16 pb-6 px-4 sm:px-8 lg:px-16 shrink-0">
      <div className="max-w-7xl mx-auto">

        {/* Main Grid: 2 columns on mobile, 12 columns on desktop */}
        <div className="grid grid-cols-2 md:grid-cols-12 gap-6 lg:gap-10 mb-6 md:mb-12">

          {/* Brand Column (Full width 2 cols on mobile) */}
          <div className="col-span-2 md:col-span-5 flex flex-col items-start pb-4 md:pb-0 border-b border-white/5 md:border-none">
            <Link to="/" className="mb-2 inline-block">
              <img
                src="/PNG Tattvam.png"
                alt="TATTVAM Logo"
                className="h-7 sm:h-9 md:h-11 object-contain"
                style={{ filter: "brightness(0) invert(1)" }}
              />
            </Link>
            <p className="text-white/60 font-body text-[11px] sm:text-xs md:text-sm leading-snug max-w-sm font-medium italic">
              TATTVAM builds clarity-driven digital ecosystems for brands that want trust, structure, and long-term growth.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="col-span-1 md:col-span-3">
            <h4 className="text-white font-bold mb-2 text-xs sm:text-sm uppercase tracking-wider font-subheading">Navigation</h4>
            <ul className="space-y-1 sm:space-y-2">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-white/50 font-medium text-[11px] sm:text-xs md:text-sm hover:text-[#C82021] transition-colors font-body block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Socials Column */}
          <div className="col-span-1 md:col-span-4 flex flex-col gap-4">
            <div>
              <h4 className="text-white font-bold mb-2 text-xs sm:text-sm uppercase tracking-wider font-subheading">Contact</h4>
              <a href="mailto:workwithtattvam@gmail.com" className="text-white/50 font-medium text-[11px] sm:text-xs md:text-sm hover:text-[#C82021] flex items-center group font-body transition-colors">
                <Mail className="w-3.5 h-3.5 mr-1.5 group-hover:text-[#C82021] transition-colors shrink-0" />
                <span className="truncate">workwithtattvam@gmail.com</span>
              </a>
            </div>

            <div>
              <h4 className="text-white font-bold mb-2 text-xs sm:text-sm uppercase tracking-wider font-subheading">Socials</h4>
              <div className="flex flex-wrap gap-2">
                <a 
                  href="https://www.linkedin.com/company/workwithtattvam/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:border-white/30 transition-colors" 
                  aria-label="LinkedIn"
                >
                  <FaLinkedinIn className="w-3 h-3" />
                </a>
                <a 
                  href="https://x.com/workwithtattvam" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:border-white/30 transition-colors" 
                  aria-label="X (Twitter)"
                >
                  <FaXTwitter className="w-3 h-3" />
                </a>
                <a 
                  href="https://www.instagram.com/workwithtattvam/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:border-white/30 transition-colors" 
                  aria-label="Instagram"
                >
                  <FaInstagram className="w-3 h-3" />
                </a>
                <a 
                  href="#" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:border-white/30 transition-colors" 
                  aria-label="Medium"
                >
                  <FaMedium className="w-3 h-3" />
                </a>
                <a 
                  href="#" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:border-white/30 transition-colors" 
                  aria-label="Reddit"
                >
                  <FaReddit className="w-3 h-3" />
                </a>
                <a 
                  href="#" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:border-white/30 transition-colors" 
                  aria-label="Quora"
                >
                  <FaQuora className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Section: Single row on all devices */}
        <div className="pt-4 border-t border-white/5 flex flex-row justify-between items-center text-[10px] sm:text-xs text-white/30 font-body">
          <p>&copy; {currentYear} TATTVAM.</p>

          <div className="flex space-x-3 sm:space-x-6">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-white transition-colors">
              Terms
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;