// import React from 'react';
// import { Link } from 'react-router-dom';
// import { Mail } from 'lucide-react'; 
// import { FaInstagram, FaLinkedinIn, FaXTwitter } from 'react-icons/fa6'; 

// const Footer = () => {
//   const currentYear = new Date().getFullYear();

//   // Updated navLinks to match the new Navbar perfectly
//   const navLinks = [
//     { name: 'Home', path: '/' },
//     { name: 'About', path: '/about' },
//     { name: 'Services', path: '/services' },
//     { name: 'Industries', path: '/industries' },
//     { name: 'Process', path: '/process' },
//     { name: 'Case Studies', path: '/case-studies' },
//     { name: 'Blogs', path: '/blogs' },
//     { name: 'Contact', path: '/contact' },
//   ];

//   return (
//     <footer className="bg-brand-dark border-t border-white/10 pt-16 md:pt-20 pb-8 px-6 sm:px-12 lg:px-24 shrink-0">
//       <div className="max-w-7xl mx-auto">

//         <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-8 mb-12 lg:mb-16">

//           {/* Brand Column */}
//           <div className="lg:col-span-5 flex flex-col items-start">
//             {/* Logo Image with invert filter for dark background */}
//             <Link to="/" className="mb-6 inline-block">
//               <img 
//                 src="/PNG Tattvam.png" 
//                 alt="TATTVAM Logo" 
//                 className="h-10 md:h-12 object-contain" 
//                 style={{ filter: "brightness(0) invert(1)" }} 
//               />
//             </Link>
//             <p className="text-white/60 font-body text-sm leading-relaxed max-w-sm font-medium">
//               “TATTVAM builds clarity-driven digital ecosystems for brands that want trust, structure, and long-term growth.”
//             </p>
//           </div>

//           {/* Navigation Links - Updated to 2-Column Grid matching Screenshot */}
//           <div className="lg:col-span-3">
//             <h4 className="text-white font-bold mb-4 md:mb-6 text-lg font-subheading">Navigation</h4>
//             <ul className="grid grid-cols-2 gap-y-3 gap-x-4">
//               {navLinks.map((link) => (
//                 <li key={link.name}>
//                   <Link 
//                     to={link.path} 
//                     className="text-white/40 font-medium text-sm hover:text-brand-gold transition-colors font-body"
//                   >
//                     {link.name}
//                   </Link>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Contact Details */}
//           <div className="lg:col-span-2">
//             <h4 className="text-white font-bold mb-4 md:mb-6 text-lg font-subheading">Contact</h4>
//             <ul className="space-y-3">
//               <li>
//                 <a href="mailto:hello@tattvam.com" className="text-white/40 font-medium text-sm hover:text-brand-gold flex items-center group font-body transition-colors">
//                   <Mail className="w-4 h-4 mr-2 group-hover:text-brand-gold transition-colors" />
//                   hello@tattvam.com
//                 </a>
//               </li>
//             </ul>
//           </div>

//           {/* Social Links */}
//           <div className="lg:col-span-2">
//             <h4 className="text-white font-bold mb-4 md:mb-6 text-lg font-subheading">Socials</h4>
//             <div className="flex space-x-4">
//               <a href="#" className="text-white/40 hover:text-white transition-colors" aria-label="LinkedIn">
//                 <FaLinkedinIn className="w-5 h-5" />
//               </a>
//               <a href="#" className="text-white/40 hover:text-white transition-colors" aria-label="X (Twitter)">
//                 <FaXTwitter className="w-5 h-5" />
//               </a>
//               <a href="#" className="text-white/40 hover:text-white transition-colors" aria-label="Instagram">
//                 <FaInstagram className="w-5 h-5" />
//               </a>
//             </div>
//           </div>

//         </div>

//         {/* Bottom Section */}
//         <div className="pt-6 md:pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
//           <p className="text-white/30 font-medium text-xs font-body">
//             &copy; {currentYear} TATTVAM. All rights reserved.
//           </p>

//           <div className="flex space-x-6 text-xs font-medium text-white/30 font-body">
//             <Link to="/privacy-policy" className="hover:text-white transition-colors">
//               Privacy Policy
//             </Link>
//             <Link to="/terms-and-conditions" className="hover:text-white transition-colors">
//               Terms & Conditions
//             </Link>
//           </div>
//         </div>

//       </div>
//     </footer>
//   );
// };

// export default Footer;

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
    <footer className="bg-brand-dark border-t border-white/10 pt-16 md:pt-20 pb-8 px-6 sm:px-12 lg:px-24 shrink-0">
      <div className="max-w-7xl mx-auto">

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-8 mb-12 lg:mb-16">

          {/* Brand Column */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <Link to="/" className="mb-6 inline-block">
              <img
                src="/PNG Tattvam.png"
                alt="TATTVAM Logo"
                className="h-10 md:h-12 object-contain"
                style={{ filter: "brightness(0) invert(1)" }}
              />
            </Link>
            <p className="text-white/60 font-body text-sm leading-relaxed max-w-sm font-medium italic">
              “TATTVAM builds clarity-driven digital ecosystems for brands that want trust, structure, and long-term growth.”
            </p>
          </div>

          {/* Navigation Links - 2-Column Grid */}
          <div className="lg:col-span-3">
            <h4 className="text-white font-bold mb-4 md:mb-6 text-lg font-subheading tracking-tight">Navigation</h4>
            <ul className="grid grid-cols-2 gap-y-3 gap-x-4">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-white/40 font-medium text-sm hover:text-[#C82021] transition-colors font-body"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-2">
            <h4 className="text-white font-bold mb-4 md:mb-6 text-lg font-subheading tracking-tight">Contact</h4>
            <ul className="space-y-3">
              <li>
                <a href="mailto:workwithtattvam@gmail.com" className="text-white/40 font-medium text-[13px] hover:text-[#C82021] flex items-center group font-body transition-colors">
                  <Mail className="w-4 h-4 mr-2 group-hover:text-[#C82021] transition-colors shrink-0" />
                  workwithtattvam@gmail.com
                </a>
              </li>
            </ul>
          </div>

          {/* Social Links - Open in New Page Fixed */}
          <div className="lg:col-span-2">
            <h4 className="text-white font-bold mb-4 md:mb-6 text-lg font-subheading tracking-tight">Socials</h4>
            <div className="grid grid-cols-3 gap-4 max-w-[120px]">
              <a 
                href="https://www.linkedin.com/company/workwithtattvam/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-white/40 hover:text-white transition-colors" 
                aria-label="LinkedIn"
              >
                <FaLinkedinIn className="w-5 h-5" />
              </a>
              <a 
                href="https://x.com/workwithtattvam" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-white/40 hover:text-white transition-colors" 
                aria-label="X (Twitter)"
              >
                <FaXTwitter className="w-5 h-5" />
              </a>
              <a 
                href="https://www.instagram.com/workwithtattvam/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-white/40 hover:text-white transition-colors" 
                aria-label="Instagram"
              >
                <FaInstagram className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-white/40 hover:text-white transition-colors" 
                aria-label="Medium"
              >
                <FaMedium className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-white/40 hover:text-white transition-colors" 
                aria-label="Reddit"
              >
                <FaReddit className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-white/40 hover:text-white transition-colors" 
                aria-label="Quora"
              >
                <FaQuora className="w-5 h-5" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Section */}
        <div className="pt-6 md:pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-white/30 font-medium text-xs font-body">
            &copy; {currentYear} TATTVAM. All rights reserved.
          </p>

          <div className="flex space-x-6 text-xs font-medium text-white/30 font-body">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-white transition-colors">
              Terms & Conditions
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;