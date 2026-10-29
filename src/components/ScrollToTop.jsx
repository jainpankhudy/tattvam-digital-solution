import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // Jaise hi route (URL) change hoga, page turant top par aa jayega
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant' // 'smooth' nahi rakha taaki page load hote hi direct top par dikhe
    });
  }, [pathname]);

  return null;
};

export default ScrollToTop;