// import React from 'react';
// import { Link, useLocation } from 'react-router-dom';

// const Navbar = () => {
//   const location = useLocation();

//   const navLinks = [
//     { name: "Home", path: "/" },
//     { name: "About", path: "/about" },
//     { name: "Services", path: "/services" },
//     { name: "Industries", path: "/industries" },
//     { name: "Process", path: "/process" },
//     { name: "Case Studies", path: "/case-studies" },
//     { name: "Blogs", path: "/blogs" },
//     { name: "Contact", path: "/contact" }
//   ];

//   return (
//     <nav className="fixed top-0 left-0 w-full z-50 bg-brand-ivory/95 backdrop-blur-xl border-b border-brand-primary/10">
//       <div className="max-w-[90rem] mx-auto px-6 lg:px-12 xl:px-24 h-20 flex items-center justify-between">
        
//         {/* --- UPDATED LOGO IMAGE --- */}
//         <Link to="/" className="shrink-0 flex items-center outline-none">
//           <img 
//             src="/PNG Tattvam.png" 
//             alt="TATTVAM" 
//             className="h-12 md:h-14 object-contain hover:opacity-80 transition-opacity" 
//             // Yahan humne koi filter nahi lagaya kyunki navbar light hai aur logo dark hai
//           />
//         </Link>
        
//         {/* Navigation Links */}
//         <div className="hidden lg:flex items-center space-x-6 xl:space-x-8 font-bold text-[14px] xl:text-[15px] tracking-wide font-subheading">
//           {navLinks.map((link) => {
//             const isActive = location.pathname === link.path;
//             return (
//               <Link 
//                 key={link.name} 
//                 to={link.path} 
//                 className={`transition-colors ${
//                   isActive ? "text-brand-primary" : "text-brand-dark/70 hover:text-brand-primary"
//                 }`}
//               >
//                 {link.name}
//               </Link>
//             );
//           })}
//         </div>
        
//         {/* CTA Button */}
//         <button className="px-7 py-3 bg-brand-dark text-brand-ivory font-bold text-xs uppercase tracking-widest rounded-full hover:bg-brand-primary transition-all shadow-xl shadow-brand-dark/20 font-subheading shrink-0">
//           Let's Talk
//         </button>

//       </div>
//     </nav>
//   );
// };

// export default Navbar;

import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Blogs", path: "/blogs" }
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-brand-ivory/95 backdrop-blur-xl border-b border-zinc-200/50">
      <div className="max-w-[90rem] mx-auto px-6 lg:px-12 xl:px-24 h-24 flex items-center justify-between">
        
        {/* --- LOGO (Size Increased) --- */}
        <Link to="/" className="shrink-0 flex items-center outline-none">
          <img 
            src="/PNG Tattvam.png" 
            alt="TATTVAM" 
            className="h-16 md:h-20 w-auto object-contain hover:opacity-80 transition-opacity" 
          />
        </Link>
        
        {/* Navigation Links */}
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
        
        {/* Let's Talk Button */}
        <Link 
          to="/contact" 
          className="px-8 py-3 bg-zinc-900 text-white font-bold text-[11px] uppercase tracking-widest rounded-full hover:bg-[#C82021] transition-all shadow-xl active:scale-95 shrink-0"
        >
          Let's Talk
        </Link>

      </div>
    </nav>
  );
};

export default Navbar;