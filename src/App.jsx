// import React from 'react';
// import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';

// // Saare components ko import kar rahe hain (Make sure Home is imported!)
// import Navbar from './components/Navbar';
// import Home from './components/Hero';
// import Footer from './components/Footer';
// import About from './components/About';
// import Contact from './components/Contact';
// import Services from './components/Services';
// import Industries from './components/Industries';
// import Blogs from './components/Blogs';

// // ==========================================
// // APP LAYOUT COMPONENT
// // ==========================================
// // Humne layout ko ek alag component mein rakha hai taaki hum 'useLocation' hook use kar sakein
// const AppLayout = () => {
//   const location = useLocation();

//   // Check kar rahe hain ki kya user Home page ('/') par hai
//   const isHomePage = location.pathname === '/';

//   return (
//     // Base background ko brand-dark rakha hai jisse scroll edge pe white gap na aaye
//     <div className="relative min-h-screen flex flex-col bg-brand-dark text-brand-dark font-body font-light selection:bg-brand-primary selection:text-brand-ivory">

//       {/* 1. GLOBAL NAVBAR: Sirf tab dikhega jab user Home page par NAHI hai */}
//       {!isHomePage && <Navbar />}

//       {/* MAIN ROUTES */}
//       <div className="flex-grow bg-brand-ivory">
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/about" element={<About />} />
//           <Route path="/contact" element={<Contact />} />
//           <Route path="/services" element={<Services />} />
//           <Route path="/industries" element={<Industries />} />
//           <Route path="/blogs" element={<Blogs />} />
//           {/* Aap apne baaki routes yahan add kar sakte hain (e.g., Services, Process) */}
//         </Routes>
//       </div>

//       {/* 2. GLOBAL FOOTER: Sirf tab dikhega jab user Home page par NAHI hai */}
//       {!isHomePage && <Footer />}

//     </div>
//   );
// };

// // ==========================================
// // MAIN APP WRAPPER
// // ==========================================
// function App() {
//   return (
//     <Router>
//       <AppLayout />
//     </Router>
//   );
// }

// export default App;

import React, { useEffect } from 'react'; // 🔥 useEffect import kiya
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';

// Saare components ko import kar rahe hain
import Navbar from './components/Navbar';
import Home from './components/Hero';
import Footer from './components/Footer';
import About from './components/About';
import Contact from './components/Contact';
import Services from './components/Services';
import Industries from './components/Industries';
import Blogs from './components/Blogs';

// ==========================================
// APP LAYOUT COMPONENT
// ==========================================
const AppLayout = () => {
  const location = useLocation();

  // 🔥 AUTO SCROLL TO TOP LOGIC
  // Jaise hi route (URL) change hoga, ye page ko turant top (0,0) par bhej dega
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant' 
    });
  }, [location.pathname]);

  // Check kar rahe hain ki kya user Home page ('/') par hai
  const isHomePage = location.pathname === '/';

  return (
    // Base background ko brand-dark rakha hai jisse scroll edge pe white gap na aaye
    <div className="relative min-h-screen flex flex-col bg-brand-dark text-brand-dark font-body font-light selection:bg-brand-primary selection:text-brand-ivory">

      {/* 1. GLOBAL NAVBAR: Sirf tab dikhega jab user Home page par NAHI hai */}
      {!isHomePage && <Navbar />}

      {/* MAIN ROUTES */}
      <div className="flex-grow bg-brand-ivory">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/services" element={<Services />} />
          <Route path="/industries" element={<Industries />} />
          <Route path="/blogs" element={<Blogs />} />
          {/* Aap apne baaki routes yahan add kar sakte hain */}
        </Routes>
      </div>

      {/* 2. GLOBAL FOOTER: Sirf tab dikhega jab user Home page par NAHI hai */}
      {!isHomePage && <Footer />}

    </div>
  );
};

// ==========================================
// MAIN APP WRAPPER
// ==========================================
function App() {
  return (
    <Router>
      <AppLayout />
    </Router>
  );
}

export default App;