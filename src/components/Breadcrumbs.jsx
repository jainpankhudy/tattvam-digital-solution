import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, ChevronRight } from 'lucide-react';

const Breadcrumbs = ({ className = "" }) => {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter((x) => x);

  // Map route paths to clean human-readable names
  const routeNameMap = {
    about: 'About Us',
    services: 'Services',
    industries: 'Industries',
    blogs: 'Blogs',
    contact: 'Contact Us',
    'privacy-policy': 'Privacy Policy',
    'terms-and-conditions': 'Terms & Conditions',
  };

  return (
    <nav className={`flex items-center justify-start space-x-2 text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] text-zinc-400 ${className}`} aria-label="Breadcrumb">
      <Link 
        to="/" 
        className="flex items-center hover:text-[#C82021] transition-colors group"
      >
        <Home className="w-3.5 h-3.5 mr-1.5 text-zinc-400 group-hover:text-[#C82021] transition-colors" />
        <span>Home</span>
      </Link>

      {pathnames.length > 0 && (
        <ChevronRight className="w-3 h-3 text-zinc-300 shrink-0" />
      )}

      {pathnames.map((value, index) => {
        const to = `/${pathnames.slice(0, index + 1).join('/')}`;
        const isLast = index === pathnames.length - 1;
        const displayName = routeNameMap[value] || value.replace(/-/g, ' ');

        return (
          <React.Fragment key={to}>
            {isLast ? (
              <span className="text-[#C82021] font-black tracking-widest truncate">
                {displayName}
              </span>
            ) : (
              <>
                <Link to={to} className="hover:text-[#C82021] transition-colors truncate">
                  {displayName}
                </Link>
                <ChevronRight className="w-3 h-3 text-zinc-300 shrink-0" />
              </>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
};

export default Breadcrumbs;
