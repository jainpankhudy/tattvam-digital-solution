import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, PenTool, Image as ImageIcon, Box, Layers, Cpu, Zap, Globe, Lock, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import Breadcrumbs from './Breadcrumbs';
import { BsInstagram, BsLinkedin, BsMedium, BsQuora, BsReddit, BsTwitterX } from 'react-icons/bs';

// ==========================================
//  IMAGE CONFIGURATIONS
// ==========================================
const heroImages = ["/04.png", "/03.png", "/01.png", "/02.png", "/06.png", "/05.png"];
const showcaseImages = ["/1-1.png", "/1-2.png", "/1-3.png", "/1-4.png", "/1-5.png", "/1-6.png"];
const spreadImages = ["/2-1.png", "/2-2.png", "/2-3.png", "/2-4.png", "/2-5.png", "/2-6.png"];

const visionCategories = [
  { title: "Tech & Startups", image: "/11.png" },
  { title: "Academics & Education", image: "/21.png" },
  { title: "Personal Brands & Creators", image: "/31.png" },
  { title: "Events & Campaigns", image: "/41.png" },
  { title: "Aerospace & Niche Tech", image: "/51.png" },
  { title: "Automation & Service Businesses", image: "/61.png" }
];

const brandLogos = [
  { name: "JITO", url: "/logos/logo_1.png", heightClass: "h-14 sm:h-20 md:h-36" },
  { name: "Z", url: "/logos/logo_2.png", heightClass: "h-14 sm:h-20 md:h-24" },
  { name: "Project Jinam", url: "/logos/logo_3.png", heightClass: "h-14 sm:h-20 md:h-24" },
  { name: "Taraasha", url: "/logos/logo_4.png", heightClass: "h-20 sm:h-28 md:h-36" },
  { name: "JITO Youth", url: "/logos/logo_5.png", heightClass: "h-8 sm:h-10 md:h-12" },
  { name: "Brand 7", url: "/logos/logo_7.png", heightClass: "h-16 sm:h-22 md:h-28" }
];

// ==========================================
//  COMPONENTS
// ==========================================

const FanningCards = ({ mode = "hero", images }) => {
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1200);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isMobile = windowWidth < 640;
  const isTablet = windowWidth >= 640 && windowWidth < 1024;
  const scaleRatio = isMobile ? 0.38 : isTablet ? 0.65 : 1;

  const cards = [
    { rotate: isMobile ? -14 : -25, x: -300 * scaleRatio, y: isMobile ? 15 : 50, zIndex: 10, img: images[0] },
    { rotate: isMobile ? -8 : -15, x: -180 * scaleRatio, y: isMobile ? 8 : 20, zIndex: 20, img: images[1] },
    { rotate: -3, x: -60 * scaleRatio, y: 0, zIndex: 30, img: images[2], scale: 1.05 },
    { rotate: 3, x: 60 * scaleRatio, y: 0, zIndex: 30, img: images[3], scale: 1.05 },
    { rotate: isMobile ? 8 : 15, x: 180 * scaleRatio, y: isMobile ? 8 : 20, zIndex: 20, img: images[4] },
    { rotate: isMobile ? 14 : 25, x: 300 * scaleRatio, y: isMobile ? 15 : 50, zIndex: 10, img: images[5] },
  ];

  return (
    <div className={`relative w-full flex items-center justify-center ${mode === "hero" ? "h-[240px] sm:h-[340px] md:h-[400px]" : "h-full"}`}>
      {cards.map((card, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 100, x: 0, rotate: 0, scale: 0.8 }}
          whileInView={
            mode === "hero"
              ? { opacity: 1, y: card.y, x: card.x, rotate: card.rotate, scale: card.scale || 1 }
              : { x: (i * (isMobile ? 36 : isTablet ? 60 : 85)) - (isMobile ? 90 : isTablet ? 160 : 240), y: (i * (isMobile ? 15 : 35)) - (isMobile ? 35 : 80), rotate: (i * 2) - 5, scale: 1, opacity: 1 }
          }
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.2, delay: i * 0.15, type: "spring", stiffness: 75, damping: 15 }}
          className="absolute w-[105px] sm:w-[160px] md:w-[220px] aspect-[4/5] rounded-[1.2rem] sm:rounded-[1.5rem] md:rounded-[2rem] shadow-2xl overflow-hidden border-2 sm:border-4 border-white bg-white group"
          style={{ zIndex: mode === "stairs" ? i + 10 : card.zIndex }}
        >
          <img src={card.img} alt="" className="w-full h-full object-cover rounded-[0.8rem] sm:rounded-[1.5rem]" />
        </motion.div>
      ))}
    </div>
  );
};

const HorizontalSpreadSection = () => {
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1200);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isMobile = windowWidth < 640;
  const isTablet = windowWidth >= 640 && windowWidth < 1024;
  const stepX = isMobile ? 48 : isTablet ? 100 : 190;

  const spreadCards = [
    { id: 1, img: spreadImages[0] },
    { id: 2, img: spreadImages[1] },
    { id: 3, img: spreadImages[2] },
    { id: 4, img: spreadImages[3] },
    { id: 5, img: spreadImages[4] },
    { id: 6, img: spreadImages[5] },
  ];

  return (
    <section className="relative w-full min-h-[340px] sm:min-h-[420px] md:min-h-[560px] flex flex-col items-center justify-center bg-brand-ivory z-20 pt-8 pb-10 sm:pb-14 gap-6 overflow-visible">
      <motion.div
        initial={{ opacity: 0.15, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 1.5, delay: 0.4, ease: "easeOut" }}
        className="z-0 max-w-5xl text-center px-6 mb-2"
      >
        <h2 className="text-2xl sm:text-4xl md:text-5xl lg:text-[54px] font-medium tracking-tighter leading-tight text-zinc-900">
          We connect <span className="text-[#C82021]">Strategy, Technology, and Communication</span> into one System.
        </h2>
      </motion.div>

      <div className="relative z-10 w-full max-w-[1400px] h-[250px] sm:h-[320px] md:h-[380px] flex items-center justify-center pointer-events-none">
        {spreadCards.map((card, i) => {
          const spreadX = (i - 2.5) * stepX;
          const spreadY = (i % 2 === 0 ? -12 : 8) + Math.abs(i - 2.5) * (isMobile ? 3 : 8);
          const spreadRotate = i % 2 === 0 ? -4 : 4;

          return (
            <motion.div
              key={card.id}
              initial={{ x: 0, y: -40, rotate: (i - 2.5) * 10, opacity: 0, scale: 0.6 }}
              whileInView={{ x: spreadX, y: spreadY, rotate: spreadRotate, opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 1.4, delay: i * 0.1 + 0.2, type: "spring", stiffness: 55, damping: 14 }}
              style={{ zIndex: 10 - Math.abs(i - 2.5) }}
              className="absolute w-[100px] sm:w-[160px] md:w-[230px] aspect-[4/5] flex-shrink-0 pointer-events-auto"
            >
              <div className="w-full h-full rounded-[1rem] sm:rounded-[1.5rem] shadow-[0_20px_40px_-15px_rgba(0,0,0,0.2)] bg-white overflow-hidden border-[3px] sm:border-[6px] border-white">
                <img src={card.img} alt="" className="w-full h-full object-cover rounded-[0.8rem]" />
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

// ==========================================
//  SCROLL-LINKED PARALLAX FOOTER REVEAL 
// ==========================================
const InteractiveFooterReveal = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const footerRef = useRef(null);

  // Hook to track how much of the Footer is currently visible
  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"]
  });

  // Map the scroll progress. Shifts up perfectly by 15vh to center between Navbar and Footer
  const logoY = useTransform(scrollYProgress, [0, 1], ["0vh", "-15vh"]);

  useEffect(() => {
    const updateMousePosition = (e) => {
      if (isHovered) setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', updateMousePosition);
    return () => window.removeEventListener('mousemove', updateMousePosition);
  }, [isHovered]);

  return (
    <>
      <div
        className="fixed inset-0 z-0 flex items-center justify-center cursor-none bg-brand-dark"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <motion.div
          style={{ y: logoY }}
          className="w-full h-full flex items-center justify-center"
        >
          <Link to="/contact" className="w-full flex flex-col items-center justify-center outline-none px-6">
            <img
              src="/PNG Tattvam.png"
              alt="TATTVAM"
              className="w-[85vw] md:w-[70vw] lg:w-[60vw] max-w-5xl max-h-[35vh] object-contain opacity-95 hover:opacity-100 hover:scale-[1.03] transition-all duration-700 ease-out"
              style={{ filter: "brightness(0) invert(1)" }}
            />
          </Link>
        </motion.div>

        <motion.div
          className="fixed top-0 left-0 w-24 h-24 md:w-36 md:h-36 bg-brand-primary rounded-full hidden md:flex items-center justify-center pointer-events-none z-50 -ml-12 -mt-12 md:-ml-18 md:-mt-18 shadow-2xl shadow-brand-primary/50"
          animate={{ x: mousePosition.x, y: mousePosition.y, scale: isHovered ? 1 : 0, opacity: isHovered ? 1 : 0 }}
          transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.5 }}
        >
          <span className="text-white font-bold text-xs md:text-sm uppercase tracking-widest text-center leading-tight">
            Contact <br /> Us
          </span>
        </motion.div>
      </div>

      <div
        ref={footerRef}
        className="relative z-10 w-full bg-brand-dark pointer-events-auto shadow-[0_-20px_50px_rgba(0,0,0,0.5)]"
        onMouseEnter={() => setIsHovered(false)}
      >
        <Footer />
      </div>
    </>
  );
};

// ==========================================
//  MAIN HOME LAYOUT
// ==========================================
const Home = () => {
  const [visionTab, setVisionTab] = useState(0);

  const nextVisionTab = () => setVisionTab((prev) => (prev + 1) % visionCategories.length);
  const prevVisionTab = () => setVisionTab((prev) => (prev === 0 ? visionCategories.length - 1 : prev - 1));

  return (
    <div className="relative bg-brand-dark min-h-screen font-sans text-zinc-900 overflow-x-hidden selection:bg-zinc-900 selection:text-white">
      <Navbar />


      <main className="relative z-10 bg-brand-ivory mb-[40vh] sm:mb-[65vh] md:mb-[100dvh] shadow-[0_20px_50px_rgba(0,0,0,0.5)] rounded-b-[1.5rem] sm:rounded-b-[3rem] pt-24 sm:pt-32 pb-0">

        <section className="px-4 sm:px-6 lg:px-12 max-w-[1400px] mx-auto text-left pt-4 sm:pt-6">
          <Breadcrumbs className="justify-start mb-4 sm:mb-6" />
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-3xl sm:text-5xl md:text-7xl lg:text-[6rem] font-medium tracking-tighter leading-[1] sm:leading-[0.95] text-zinc-900">
              A System to Build, Scale, and  <br className="hidden md:block" /> Structure your Brand.
            </h1>
            <FanningCards mode="hero" images={heroImages} />
            <div className="flex flex-col items-center mt-6 sm:mt-8">
              <p className="text-zinc-500 font-medium max-w-md mx-auto mb-6 text-sm md:text-base px-2">
                Brands can display their ecosystems, and customers can discover and acquire value seamlessly.
              </p>
              <Link to="/contact" className="bg-zinc-900 text-white px-8 py-3.5 sm:py-4 rounded-full font-medium tracking-wide hover:bg-zinc-800 transition-all flex items-center shadow-xl hover:scale-105 active:scale-95 text-xs sm:text-sm">
                Let's Connect <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </section>

        <section className="px-4 sm:px-6 lg:px-12 max-w-[1400px] mx-auto mt-10 sm:mt-16 md:mt-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
            <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="max-w-xl sticky top-28 md:top-40">
              <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] text-zinc-400 mb-3 sm:mb-4 block">E-COMMERCE</span>
              <h2 className="text-3xl sm:text-5xl md:text-6xl font-medium tracking-tighter leading-tight mb-4 sm:mb-6 text-zinc-900">
                Build Brands with Clarity, <br /> <span className="text-[#C82021]">& Scale through </span> <br /> Digital Ecosystems.
              </h2>
              <p className="text-zinc-500 mb-6 sm:mb-8 text-base sm:text-lg font-medium">
                TATTVAM builds structured digital ecosystems through branding, websites, AI, and automation.
              </p>
              <div className="flex flex-wrap items-center gap-3 sm:gap-4 mt-6 sm:mt-8">
                <Link to="/contact" className="bg-zinc-900 text-white px-6 sm:px-8 py-3 sm:py-3.5 rounded-full text-xs sm:text-sm font-medium hover:bg-zinc-800 transition shadow-lg">
                  Book a Strategy Call
                </Link>
                <Link to="/services" className="bg-white text-zinc-900 border border-zinc-200 px-6 sm:px-8 py-3 sm:py-3.5 rounded-full text-xs sm:text-sm font-medium hover:bg-zinc-50 transition shadow-sm">
                  View Work
                </Link>
              </div>
            </motion.div>
            <div className="relative h-[300px] sm:h-[400px] md:h-[520px] w-full flex justify-center lg:justify-start overflow-visible">
              <div className="absolute left-0 top-0 w-full h-full pointer-events-auto">
                <FanningCards mode="stairs" images={showcaseImages} />
              </div>
            </div>
          </div>
        </section>

        <section className="mt-6 sm:mt-10 border-y border-zinc-200 py-6 sm:py-10 overflow-hidden bg-brand-ivory relative">
          <style>{`
            @keyframes custom-marquee { 0% { transform: translateX(0%); } 100% { transform: translateX(-50%); } }
            .animate-custom-marquee { animation: custom-marquee 25s linear infinite; }
            .group:hover .animate-custom-marquee { animation-play-state: paused; }
          `}</style>
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 mb-4 sm:mb-6 flex justify-between items-end">
            <h2 className="text-2xl sm:text-3xl font-medium tracking-tight">Trusted by the best.</h2>
            <p className="text-xs sm:text-sm text-zinc-500 max-w-xs text-right hidden md:block">Our ecosystems are powering brands across the globe.</p>
          </div>
          <div className="relative flex overflow-hidden group py-2">
            <div className="flex w-max animate-custom-marquee items-center">
              {[...brandLogos, ...brandLogos, ...brandLogos, ...brandLogos].map((logo, i) => (
                <div
                  key={i}
                  className="mx-6 sm:mx-10 md:mx-14 flex items-center justify-center h-24 sm:h-32 md:h-40 shrink-0"
                >
                  <img
                    src={logo.url}
                    alt={logo.name}
                    className={`${logo.heightClass || "h-12 sm:h-16 md:h-20"} w-auto object-contain transition-all duration-300 hover:scale-105 cursor-pointer`}
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = "https://placehold.co/150x80/transparent/3f3f46?text=" + encodeURIComponent(logo.name);
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        <HorizontalSpreadSection />

        <section className="px-4 sm:px-6 lg:px-12 max-w-[1400px] mx-auto mt-10 sm:mt-14 md:mt-18">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <h2 className="text-3xl sm:text-5xl md:text-6xl font-medium tracking-tighter leading-tight mb-4 sm:mb-6">A system that <br />brings clarity to <br />digital growth.</h2>
              <p className="text-zinc-500 mb-6 sm:mb-8 max-w-md font-medium text-base sm:text-lg leading-relaxed">
                We combine branding, websites, content, AI, and automation into one ecosystem.
              </p>
              <Link to="/services" className="inline-block text-zinc-900 font-bold border-b-2 border-zinc-900 pb-1 mb-8 sm:mb-12 hover:text-[#C82021] hover:border-[#C82021] transition-colors text-sm sm:text-base">
                Read more
              </Link>

              <div className="grid grid-cols-3 gap-3 sm:gap-4 w-full max-w-[240px]">
                {[
                  { Icon: BsInstagram, url: "https://www.instagram.com/workwithtattvam/" },
                  { Icon: BsTwitterX, url: "https://x.com/workwithtattvam" },
                  { Icon: BsReddit, url: "https://reddit.com/user/workwithtattvam" },
                  { Icon: BsLinkedin, url: "https://www.linkedin.com/company/workwithtattvam/" },
                  { Icon: BsMedium, url: "#" },
                  { Icon: BsQuora, url: "#" }
                ].map((social, i) => (
                  <a
                    key={i}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-zinc-200 flex items-center justify-center text-zinc-400 hover:text-[#C82021] hover:border-[#C82021] transition-all hover:scale-110 cursor-pointer"
                  >
                    <social.Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                  </a>
                ))}
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="bg-white rounded-[1.8rem] sm:rounded-[2.5rem] p-3 sm:p-4 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] border border-zinc-100">
              <div className="bg-zinc-50 rounded-[1.5rem] sm:rounded-[2rem] p-4 sm:p-6 h-[400px] sm:h-[480px] flex flex-col relative">
                <div className="flex justify-between items-center mb-4 sm:mb-6 z-10">
                  <h3 className="font-bold text-lg sm:text-xl">Projects</h3>
                  <div className="bg-white px-3 sm:px-4 py-1.5 sm:py-2 rounded-full shadow-sm text-xs sm:text-sm font-bold flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div> Create
                  </div>
                </div>
                <div className="bg-zinc-900 text-white rounded-2xl p-1.5 mb-4 sm:mb-6 flex items-center justify-between shadow-sm z-10 relative">
                  <button onClick={prevVisionTab} className="p-2 sm:p-2.5 hover:bg-zinc-800 rounded-xl transition-colors cursor-pointer active:scale-95">
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <div className="font-medium text-xs sm:text-sm text-center flex-1 truncate px-2 select-none">
                    <AnimatePresence mode="wait">
                      <motion.span key={visionTab} initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 5 }} transition={{ duration: 0.2 }} className="block">
                        {visionCategories[visionTab].title}
                      </motion.span>
                    </AnimatePresence>
                  </div>
                  <button onClick={nextVisionTab} className="p-2 sm:p-2.5 hover:bg-zinc-800 rounded-xl transition-colors cursor-pointer active:scale-95">
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex-1 relative overflow-hidden rounded-2xl mb-4">
                  <AnimatePresence mode="wait">
                    <motion.div key={visionTab} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.05 }} transition={{ duration: 0.3, ease: "easeInOut" }} className="absolute inset-0">
                      <img src={visionCategories[visionTab].image} className="w-full h-full object-cover rounded-2xl shadow-sm" alt={visionCategories[visionTab].title} />
                    </motion.div>
                  </AnimatePresence>
                </div>
                <div className="flex justify-center items-center gap-2 mt-2">
                  {visionCategories.map((_, index) => (
                    <button key={index} onClick={() => setVisionTab(index)} className={`h-2 rounded-full transition-all duration-300 ${index === visionTab ? "w-6 bg-zinc-900" : "w-2 bg-zinc-300 hover:bg-zinc-400"}`} />
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="h-8 sm:h-12 bg-brand-ivory"></section>
      </main>

      <InteractiveFooterReveal />

    </div>
  );
};

export default Home;
