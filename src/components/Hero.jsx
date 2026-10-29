// import React, { useState, useEffect } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import { 
//   ArrowRight, CheckCircle2, Plus, Minus, Zap, Target, 
//   BarChart3, ShieldCheck, PenTool, Bot, MessageCircle, 
//   Workflow, Layers, Cpu, Code
// } from 'lucide-react';
// import { Link } from 'react-router-dom';

// import Navbar from './Navbar'; 
// import Footer from './Footer'; 

// // ==========================================
// // 1. IMMERSIVE FIXED FOOTER (Schbang Reveal)
// // ==========================================
// const InteractiveFooterReveal = () => {
//   const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
//   const [isHovered, setIsHovered] = useState(false);

//   useEffect(() => {
//     const updateMousePosition = (e) => {
//       if (isHovered) setMousePosition({ x: e.clientX, y: e.clientY });
//     };
//     window.addEventListener('mousemove', updateMousePosition);
//     return () => window.removeEventListener('mousemove', updateMousePosition);
//   }, [isHovered]);

//   return (
//     <div className="w-full h-[100dvh] bg-brand-dark flex flex-col justify-between pt-20">
//       <section
//         className="flex-1 relative w-full flex items-center justify-center cursor-none group min-h-0"
//         onMouseEnter={() => setIsHovered(true)}
//         onMouseLeave={() => setIsHovered(false)}
//       >
//         <Link to="/contact" className="z-10 w-full h-full flex items-center justify-center outline-none px-6">
//           <img 
//             src="/PNG Tattvam.png" 
//             alt="TATTVAM" 
//             className="w-[85vw] md:w-[70vw] lg:w-[60vw] max-w-5xl max-h-[40vh] object-contain opacity-95 group-hover:opacity-100 group-hover:scale-[1.03] transition-all duration-700 ease-out"
//             style={{ filter: "brightness(0) invert(1)" }} 
//           />
//         </Link>
//         <motion.div
//           className="fixed top-0 left-0 w-28 h-28 md:w-36 md:h-36 bg-brand-primary rounded-full flex items-center justify-center pointer-events-none z-50 -ml-14 -mt-14 md:-ml-18 md:-mt-18 shadow-2xl shadow-brand-primary/50"
//           animate={{ x: mousePosition.x, y: mousePosition.y, scale: isHovered ? 1 : 0, opacity: isHovered ? 1 : 0 }}
//           transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.5 }}
//         >
//           <span className="text-white font-bold text-xs md:text-sm uppercase tracking-widest text-center leading-tight">
//             Contact <br /> Us
//           </span>
//         </motion.div>
//       </section>

//       <div onMouseEnter={() => setIsHovered(false)}>
//         <Footer />
//       </div>
//     </div>
//   );
// };

// // ==========================================
// // MAIN HOME PAGE COMPONENT
// // ==========================================
// const Home = () => {
//   const [faqOpen, setFaqOpen] = useState(null);

//   const scaleUp = {
//     hidden: { opacity: 0, scale: 0.95, y: 30 },
//     visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] } }
//   };

//   const staggerContainer = {
//     hidden: { opacity: 0 },
//     visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
//   };

//   return (
//     <div className="relative bg-brand-dark overflow-hidden">

//       <Navbar />

//       <main className="relative z-10 bg-brand-ivory mb-[100dvh] shadow-[0_20px_50px_rgba(0,0,0,0.5)] rounded-b-[2rem] sm:rounded-b-[3rem] overflow-hidden pt-20">

//         {/* ==========================================
//             1. HERO SECTION (Updated: Animated Background Logo)
//         ========================================== */}
//         <section className="relative min-h-[90vh] flex items-center px-6 lg:px-24 overflow-hidden bg-brand-ivory py-20">

//           {/* --- NEW: FLOATING BACKGROUND LOGO --- */}
//           <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center overflow-hidden">
//              {/* Large Transparent Logo with Slow Horizontal Movement */}
//              <motion.div 
//                initial={{ x: "-10%", opacity: 0 }}
//                animate={{ x: "10%", opacity: 0.04 }} // High transparency (0.04) ensures it doesn't distract
//                transition={{ duration: 20, repeat: Infinity, repeatType: "reverse", ease: "linear" }}
//                className="w-[150vw] flex justify-center"
//              >
//                 <img 
//                   src="/PNG Tattvam.png" 
//                   alt="" 
//                   className="w-full max-w-[1200px] object-contain grayscale"
//                 />
//              </motion.div>

//              {/* Secondary Grid Overlay for Texture */}
//              <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: `linear-gradient(to right, #4D4CFF 1px, transparent 1px), linear-gradient(to bottom, #4D4CFF 1px, transparent 1px)`, backgroundSize: '3rem 3rem' }}></div>
//           </div>

//           <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center max-w-7xl mx-auto relative z-10 w-full">

//             {/* LEFT COLUMN: Text & CTAs */}
//             <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="lg:col-span-7 text-center lg:text-left flex flex-col items-center lg:items-start">
//               <motion.div variants={scaleUp} className="inline-block px-5 py-2 rounded-full bg-brand-gold/10 border border-brand-gold/30 mb-8">
//                 <span className="text-[11px] uppercase tracking-[0.2em] text-brand-dark font-black font-subheading">Where Digital Meets Depth</span>
//               </motion.div>

//               <motion.h1 variants={scaleUp} className="text-5xl sm:text-6xl md:text-7xl xl:text-8xl font-black text-brand-dark leading-[0.95] tracking-tighter mb-8 font-heading">
//                 Build a <span className="text-brand-primary">structured path</span> to growth.
//               </motion.h1>

//               <motion.p variants={scaleUp} className="text-lg md:text-xl text-brand-dark/70 leading-relaxed font-medium mb-12 font-body max-w-xl">
//                 TATTVAM helps founders, creators, institutions, and tech-driven businesses build clear, trusted, and scalable digital ecosystems through branding, storytelling, websites, AI, and automation.
//               </motion.p>

//               <motion.div variants={scaleUp} className="flex flex-col sm:flex-row items-center gap-4">
//                 <Link to="/contact" className="w-full sm:w-auto px-8 py-4 bg-brand-primary text-white font-bold text-sm uppercase tracking-widest rounded-full hover:bg-brand-dark transition-all flex items-center justify-center group shadow-xl shadow-brand-primary/20 font-subheading">
//                   Book A Strategy Call <ArrowRight className="ml-3 w-4 h-4 group-hover:translate-x-1 transition-transform" />
//                 </Link>
//                 <Link to="/services" className="w-full sm:w-auto px-8 py-4 bg-transparent border border-brand-dark/20 text-brand-dark font-bold text-sm uppercase tracking-widest rounded-full hover:bg-brand-dark hover:text-white transition-all flex items-center justify-center font-subheading">
//                   View Our Services
//                 </Link>
//               </motion.div>
//             </motion.div>

//             {/* RIGHT COLUMN: Premium Clear Image */}
//             <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1 }} className="lg:col-span-5 h-[500px] lg:h-[650px] w-full">
//                <motion.div 
//                  animate={{ y: [0, -15, 0] }}
//                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
//                  className="relative h-full w-full rounded-[2.5rem] md:rounded-[3rem] overflow-hidden shadow-2xl border border-gray-100 group flex items-end p-10 bg-white"
//                >
//                   <img 
//                     src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop" 
//                     className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
//                     alt="Digital Ecosystem Structure" 
//                   />
//                   <div className="absolute inset-0 bg-gradient-to-t from-white via-white/70 to-transparent"></div>
//                   <div className="relative z-10">
//                     <div className="inline-flex items-center space-x-2 px-3 py-1 bg-brand-primary/10 text-brand-primary rounded-full mb-4">
//                       <Layers className="w-4 h-4" />
//                       <span className="text-xs font-bold font-subheading">Ecosystem</span>
//                     </div>
//                     <h3 className="text-3xl font-black text-brand-dark mb-3 leading-tight font-heading">
//                       Structured Digital Systems
//                     </h3>
//                     <p className="text-brand-dark/70 font-medium font-body max-w-sm">
//                       Strategy, websites, and automation integrated for serious scale.
//                     </p>
//                   </div>
//                </motion.div>
//             </motion.div>
//           </div>
//         </section>

//         {/* ==========================================
//             2. BRAND POSITIONING SECTION
//         ========================================== */}
//         <section className="py-32 px-6 lg:px-24 bg-white border-y border-brand-primary/5">
//           <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer} className="max-w-7xl mx-auto">
//             <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
//               <motion.div variants={scaleUp} className="md:col-span-7 bg-brand-dark p-10 md:p-14 rounded-[2.5rem] shadow-xl flex flex-col justify-center relative overflow-hidden group">
//                 <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-brand-primary/10 rounded-full blur-[50px] group-hover:bg-brand-primary/20 transition-all duration-700"></div>
//                 <h2 className="text-xs font-bold text-brand-gold uppercase tracking-widest font-subheading mb-6 relative z-10">Not another marketing agency</h2>
//                 <p className="text-3xl md:text-4xl font-black text-white leading-[1.2] font-heading relative z-10">
//                   Most agencies deliver content, ads, and websites in fragments. 
//                 </p>
//                 <p className="mt-8 text-white/60 font-body text-base max-w-xl font-medium relative z-10">
//                   TATTVAM builds complete digital ecosystems where brand strategy, storytelling, technology, and automation work together for long-term growth.
//                 </p>
//               </motion.div>

//               <motion.div variants={scaleUp} className="md:col-span-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-4">
//                  {[
//                    { icon: Target, text: "Brand-first thinking" },
//                    { icon: Layers, text: "System-driven execution" },
//                    { icon: Cpu, text: "AI with intent, not novelty" },
//                    { icon: ShieldCheck, text: "Long-term clarity over hacks" }
//                  ].map((item, i) => (
//                    <div key={i} className="bg-brand-ivory/50 p-6 rounded-3xl border border-brand-primary/10 flex items-center space-x-4 group hover:bg-white hover:shadow-md transition-all">
//                       <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shrink-0 group-hover:bg-brand-primary transition-colors">
//                         <item.icon className="w-5 h-5 text-brand-primary group-hover:text-white" />
//                       </div>
//                       <span className="font-bold text-brand-dark text-sm font-subheading">{item.text}</span>
//                    </div>
//                  ))}
//               </motion.div>
//             </div>
//           </motion.div>
//         </section>

//         {/* ==========================================
//             3. PROBLEM SECTION
//         ========================================== */}
//         <section className="py-32 px-6 lg:px-24 bg-brand-ivory relative overflow-hidden">
//           <div className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-64 bg-brand-primary/5 rounded-full blur-[80px]"></div>
//           <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="max-w-4xl mx-auto text-center relative z-10">
//             <motion.h2 variants={scaleUp} className="text-xs font-bold text-brand-dark/40 uppercase tracking-widest font-subheading mb-8">
//                Why Brands Stay Stuck
//             </motion.h2>
//             <motion.p variants={scaleUp} className="text-xl md:text-2xl text-brand-dark/70 leading-relaxed font-body font-medium mb-12">
//               Many businesses are already putting in effort. They are posting content, running campaigns, hiring freelancers, and testing tools, yet growth still feels inconsistent. The real problem is rarely effort. It is the absence of clarity, positioning, and a system that connects every part of the brand experience.
//             </motion.p>
//             <motion.div variants={scaleUp} className="p-8 md:p-10 bg-white rounded-[2rem] border border-brand-gold/30 shadow-xl relative">
//                <Zap className="absolute -top-4 -left-4 w-10 h-10 text-brand-gold bg-white rounded-full p-2 shadow-sm border border-brand-gold/20" />
//                <p className="text-2xl md:text-3xl font-black text-brand-dark font-heading leading-tight">
//                  Brands do not fail because they lack activity. <span className="text-brand-primary">They fail because they lack clarity.</span>
//                </p>
//             </motion.div>
//           </motion.div>
//         </section>

//         {/* ==========================================
//             4. SERVICES PREVIEW SECTION
//         ========================================== */}
//         <section className="py-32 px-6 lg:px-24 bg-brand-dark border-y border-brand-primary/10">
//           <div className="max-w-7xl mx-auto">
//             <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="mb-20 text-center md:text-left flex flex-col md:flex-row md:items-end md:justify-between gap-8">
//               <div className="max-w-2xl">
//                 <h2 className="text-5xl md:text-6xl font-black text-white tracking-tightest mb-6 font-heading">What TATTVAM builds</h2>
//                 <p className="text-white/60 text-lg font-medium font-body">We design growth systems that combine strategy, identity, digital experience, and automation into one cohesive foundation for scale.</p>
//               </div>
//               <Link to="/services" className="hidden md:inline-flex items-center text-xs font-bold uppercase tracking-widest text-brand-gold border-b border-brand-gold pb-1 hover:text-white hover:border-white transition-all font-subheading shrink-0">
//                 View All Services <ArrowRight className="w-4 h-4 ml-2" />
//               </Link>
//             </motion.div>

//             <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//               {[
//                 { title: "Brand Strategy & Positioning", icon: Target },
//                 { title: "Website Design & Development", icon: Code },
//                 { title: "Storytelling & Content Systems", icon: PenTool },
//                 { title: "AI Automation & Chatbots", icon: Bot },
//                 { title: "WhatsApp Business Workflows", icon: MessageCircle },
//                 { title: "Digital Growth Ecosystem Design", icon: Workflow }
//               ].map((service, idx) => (
//                 <motion.div key={idx} variants={scaleUp} className="group p-8 bg-white/5 rounded-[2rem] border border-white/10 hover:bg-brand-primary hover:border-brand-primary transition-all duration-300">
//                   <service.icon className="w-8 h-8 text-brand-gold mb-6 group-hover:text-white transition-colors" />
//                   <h3 className="text-xl font-black text-white leading-tight font-heading">{service.title}</h3>
//                 </motion.div>
//               ))}
//             </motion.div>
//           </div>
//         </section>

//         {/* ==========================================
//             5. INDUSTRIES PREVIEW SECTION
//         ========================================== */}
//         <section className="py-32 px-6 lg:px-24 bg-white">
//           <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 lg:items-center">
//              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="flex-1">
//                 <motion.div variants={scaleUp} className="inline-block px-4 py-2 rounded-full bg-brand-primary/5 border border-brand-primary/10 mb-6">
//                   <span className="font-subheading text-xs uppercase tracking-[0.2em] text-brand-primary font-bold">Who We Serve</span>
//                 </motion.div>
//                 <motion.h2 variants={scaleUp} className="text-4xl md:text-5xl font-black text-brand-dark leading-[1.05] mb-6 font-heading">
//                   Built for ambitious <span className="text-brand-primary">brands and institutions</span>
//                 </motion.h2>
//                 <motion.p variants={scaleUp} className="text-brand-dark/60 text-lg font-medium font-body mb-8">
//                   TATTVAM works best with businesses and leaders who value depth, structure, and serious digital growth over noise and shortcuts.
//                 </motion.p>
//              </motion.div>

//              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="flex-1">
//                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                  {[
//                    "Tech and SaaS brands",
//                    "AI and automation businesses",
//                    "Knowledge platforms & institutions",
//                    "Personal brands & creators",
//                    "WhatsApp commerce ecosystems",
//                    "Aerospace and deep-tech firms"
//                  ].map((industry, i) => (
//                    <motion.div variants={scaleUp} key={i} className="p-5 bg-brand-ivory/50 rounded-2xl border border-gray-100 flex items-start space-x-3">
//                       <CheckCircle2 className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
//                       <span className="font-bold text-brand-dark text-sm font-subheading leading-snug">{industry}</span>
//                    </motion.div>
//                  ))}
//                </div>
//              </motion.div>
//           </div>
//         </section>

//         {/* ==========================================
//             6. PROCESS PREVIEW SECTION
//         ========================================== */}
//         <section className="py-32 px-6 lg:px-24 bg-brand-ivory border-t border-brand-primary/5">
//           <div className="max-w-7xl mx-auto">
//             <div className="text-center mb-20">
//               <h2 className="text-5xl md:text-6xl font-black text-brand-dark tracking-tightest font-heading">A system that brings clarity</h2>
//             </div>

//             <div className="relative">
//               <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-brand-primary/20 via-brand-primary to-transparent -translate-x-1/2"></div>

//               <div className="space-y-12 lg:space-y-24">
//                 {[
//                   { step: "01", title: "Discover", desc: "Understand brand, offer, audience, and gaps." },
//                   { step: "02", title: "Position", desc: "Define message, identity, and strategic direction." },
//                   { step: "03", title: "Build", desc: "Create website, brand assets, and digital touchpoints." },
//                   { step: "04", title: "Automate", desc: "Implement AI, workflows, and conversion systems." },
//                   { step: "05", title: "Scale", desc: "Refine, optimize, and support long-term growth." }
//                 ].map((item, idx) => (
//                   <motion.div 
//                     initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} 
//                     variants={{
//                       hidden: { opacity: 0, y: 20 },
//                       visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
//                     }} 
//                     key={idx} 
//                     className={`flex flex-col lg:flex-row items-center justify-between gap-8 ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
//                   >
//                     <div className="hidden lg:block w-5/12"></div>

//                     <div className="w-16 h-16 bg-white border-4 border-brand-ivory rounded-full shadow-lg flex items-center justify-center relative z-10 shrink-0">
//                       <span className="font-black text-brand-primary text-xl font-heading">{item.step}</span>
//                     </div>

//                     <div className="w-full lg:w-5/12 bg-white p-8 rounded-[2rem] border border-gray-100 shadow-xl hover:shadow-2xl hover:border-brand-primary/20 transition-all text-center lg:text-left">
//                       <h3 className="text-2xl font-black text-brand-dark mb-3 font-heading">{item.title}</h3>
//                       <p className="text-brand-dark/60 font-medium font-body">{item.desc}</p>
//                     </div>
//                   </motion.div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* ==========================================
//             7. PROOF / CREDIBILITY SECTION
//         ========================================== */}
//         <section className="py-32 px-6 lg:px-24 bg-brand-dark">
//           <div className="max-w-7xl mx-auto">
//             <div className="mb-20 max-w-3xl">
//               <h2 className="text-5xl md:text-6xl font-black text-white tracking-tightest mb-6 font-heading">Credibility over hype</h2>
//               <p className="text-white/60 text-lg font-medium font-body">We believe proof should be visible in the structure, clarity, and outcomes of the work. This is why our process is built around meaningful systems, not inflated claims or trend-driven execution.</p>
//             </div>

//             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//               <div className="group relative h-[400px] rounded-[2.5rem] overflow-hidden cursor-pointer border border-white/10">
//                 <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Case Study" />
//                 <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/60 to-transparent"></div>
//                 <div className="absolute bottom-0 left-0 p-8 md:p-10 w-full">
//                   <span className="inline-block px-3 py-1 rounded-full bg-brand-gold text-brand-dark font-bold text-[10px] uppercase tracking-widest mb-4">Case Study</span>
//                   <h3 className="text-2xl font-black text-white font-heading mb-2">Ecosystem Build for SaaS Startup</h3>
//                   <p className="text-white/70 text-sm font-body">Brand Strategy • Web Design • AI Workflows</p>
//                 </div>
//               </div>

//               <div className="group relative h-[400px] rounded-[2.5rem] overflow-hidden cursor-pointer border border-white/10">
//                 <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Case Study" />
//                 <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/60 to-transparent"></div>
//                 <div className="absolute bottom-0 left-0 p-8 md:p-10 w-full">
//                   <span className="inline-block px-3 py-1 rounded-full bg-brand-primary text-white font-bold text-[10px] uppercase tracking-widest mb-4">Case Study</span>
//                   <h3 className="text-2xl font-black text-white font-heading mb-2">Academic Institution Automation</h3>
//                   <p className="text-white/70 text-sm font-body">WhatsApp Bots • Lead Nurturing • UI/UX</p>
//                 </div>
//               </div>
//             </div>

//             <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
//               <div className="bg-white/5 p-10 rounded-[2.5rem] border border-white/10 flex flex-col justify-center">
//                 <svg className="w-8 h-8 text-brand-gold/50 mb-6" fill="currentColor" viewBox="0 0 24 24"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h4v10h-10z"/></svg>
//                 <p className="text-xl font-medium text-white/90 italic font-body mb-6">"TATTVAM brought the clarity we didn't know we were missing. They built a system, not just a website."</p>
//                 <p className="text-sm font-bold text-brand-gold uppercase tracking-widest font-subheading">Tech Founder, Client</p>
//               </div>
//               <div className="bg-brand-primary p-10 rounded-[2.5rem] flex items-center justify-center flex-col text-center shadow-xl">
//                  <BarChart3 className="w-12 h-12 text-white/50 mb-4" />
//                  <h3 className="text-4xl font-black text-white font-heading mb-2">Data-Backed</h3>
//                  <p className="text-white/80 font-medium font-body">Every strategy mapped to measurable business outcomes.</p>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* ==========================================
//             8. FOUNDER PHILOSOPHY SECTION (Effect REUSED Here!)
//         ========================================== */}
//         <section className="py-32 px-6 lg:px-24 bg-brand-ivory border-t border-brand-primary/5">
//           <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="max-w-5xl mx-auto text-center flex flex-col items-center">
//             <motion.h2 variants={scaleUp} className="text-sm font-bold text-brand-dark/40 uppercase tracking-widest font-subheading mb-6">Why TATTVAM exists</motion.h2>
//             <motion.p variants={scaleUp} className="text-2xl md:text-3xl text-brand-dark leading-relaxed font-medium font-body mb-16 max-w-4xl mx-auto">
//               TATTVAM was built from a simple realization: businesses are doing marketing without understanding branding. In a world chasing trends, visibility, and shortcuts, TATTVAM exists to bring back depth, meaning, and long-term thinking.
//             </motion.p>

//             {/* THIS IS THE EFFECT FROM PILLARS/HERO MOVED HERE */}
//             <motion.div variants={scaleUp} className="w-full">
//                <div className="group p-8 md:p-12 lg:p-16 bg-brand-dark rounded-[2.5rem] md:rounded-[3rem] shadow-2xl border border-brand-primary/10 overflow-hidden relative cursor-pointer min-h-[300px] flex items-center justify-center">

//                   {/* Image Reveal Layer (Low opacity starts, high on hover) */}
//                   <div className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity duration-700 mix-blend-overlay">
//                     <img src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2070&auto=format&fit=crop" className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-[1.5s]" alt="Soulful Marketing" />
//                   </div>

//                   {/* Quote Content (Centrally aligned, color shifts on hover) */}
//                   <div className="relative z-10 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
//                     <p className="font-heading text-3xl md:text-5xl text-brand-primary font-black leading-[1.2]">
//                       “Marketing has lost its soul. <br className="hidden md:block"/><span className="text-brand-ivory group-hover:text-white transition-colors duration-300">TATTVAM brings it back.”</span>
//                     </p>
//                   </div>
//                </div>
//             </motion.div>
//           </motion.div>
//         </section>

//         {/* ==========================================
//             9. FINAL CTA SECTION
//         ========================================== */}
//         <section className="py-32 px-6 lg:px-24 bg-white border-y border-brand-primary/5">
//           <div className="max-w-5xl mx-auto text-center">
//             <h2 className="text-5xl md:text-7xl font-black text-brand-dark tracking-tightest mb-8 font-heading">
//               Ready to build <br className="hidden sm:block"/> <span className="text-brand-primary">with clarity?</span>
//             </h2>
//             <p className="text-xl text-brand-dark/60 font-medium max-w-2xl mx-auto font-body mb-12">
//               If your business has the product, capability, or knowledge but lacks a clear growth system, TATTVAM helps turn scattered effort into a focused digital ecosystem.
//             </p>
//             <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
//                <Link to="/contact" className="w-full sm:w-auto px-10 py-5 bg-brand-dark text-white font-bold text-sm uppercase tracking-widest rounded-full hover:bg-brand-primary transition-all flex items-center justify-center group shadow-xl font-subheading">
//                  Book A Strategy Call <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform" />
//                </Link>
//                <Link to="/contact" className="w-full sm:w-auto px-10 py-5 bg-transparent border-2 border-brand-dark text-brand-dark font-bold text-sm uppercase tracking-widest rounded-full hover:bg-brand-dark hover:text-white transition-all flex items-center justify-center font-subheading">
//                  Start a Project
//                </Link>
//             </div>
//           </div>
//         </section>

//       </main>

//       {/* FOOTER REVEAL */}
//       <div className="fixed bottom-0 left-0 w-full h-[100dvh] z-0 pointer-events-auto flex flex-col">
//         <InteractiveFooterReveal />
//       </div>

//     </div>
//   );
// };

// export default Home;


// import React, { useState } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import { ArrowRight, Play, PenTool, Image as ImageIcon, Box, Layers, Cpu, Zap, Globe, Lock, ChevronLeft, ChevronRight } from 'lucide-react';
// import { Link } from 'react-router-dom';
// import Navbar from './Navbar';
// import Footer from './Footer';
// import { BsInstagram, BsLinkedin, BsMedium, BsQuora, BsReddit, BsTwitterX } from 'react-icons/bs';

// // ==========================================
// // 🔥 IMAGE CONFIGURATIONS (EASY TO CHANGE LATER)
// // ==========================================

// // 1. Hero Section Images
// const heroImages = [
//   "/04.png",
//   "/03.png",
//   "/01.png",
//   "/02.png",
//   "/06.png",
//   "/05.png"
// ];

// // 2. Showcase Section Images ("Build brands with clarity...")
// const showcaseImages = [
//   "/1-1.png", "/1-2.png", "/1-3.png", "/1-4.png", "/1-5.png", "/1-6.png"
// ];

// // 3. Horizontal Spread Section Images
// const spreadImages = [
//   "/2-1.png", "/2-2.png", "/2-3.png", "/2-4.png", "/2-5.png", "/2-6.png"
// ];

// // 4. Bento Box Images (Section 8)
// const bentoImages = [
//   "/bento-1.png", "/bento-2.png" 
// ];

// // 5. Vision Carousel Images
// const visionCategories = [
//   { title: "Tech & Startups", image: "/11.png" },
//   { title: "Academics & Education", image: "/21.png" },
//   { title: "Personal Brands & Creators", image: "/31.png" },
//   { title: "Events & Campaigns", image: "/41.png" },
//   { title: "Aerospace & Niche Tech", image: "/51.png" },
//   { title: "Automation & Service Businesses", image: "/61.png" }
// ];

// // 6. Real Brand Logos for Sliding Marquee
// const brandLogos = [
//   { name: "Apple", url: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg" },
//   { name: "Google", url: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" },
//   { name: "Amazon", url: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg" },
//   { name: "Microsoft", url: "https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg" },
//   { name: "Nike", url: "https://upload.wikimedia.org/wikipedia/commons/a/a6/Logo_NIKE.svg" },
//   { name: "Netflix", url: "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg" },
//   { name: "Tesla", url: "https://upload.wikimedia.org/wikipedia/commons/b/bd/Tesla_Motors.svg" },
//   { name: "Meta", url: "https://upload.wikimedia.org/wikipedia/commons/7/7b/Meta_Platforms_Inc._logo.svg" }
// ];

// const avatarsList = [
//   "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop",
//   "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200&auto=format&fit=crop",
//   "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop",
//   "https://images.unsplash.com/photo-1528892952291-009c663ce843?q=80&w=200&auto=format&fit=crop",
//   "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&auto=format&fit=crop",
//   "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop",
//   "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop",
//   "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
// ];

// const dnaAvatars = [...avatarsList, ...avatarsList];

// // 🔥 FanningCards updated to accept an `images` array prop
// const FanningCards = ({ mode = "hero", images }) => {
//   const cards = [
//     { rotate: -25, x: -300, y: 50, zIndex: 10, img: images[0] },
//     { rotate: -15, x: -180, y: 20, zIndex: 20, img: images[1] },
//     { rotate: -5,  x: -60,  y: 0,  zIndex: 30, img: images[2], scale: 1.05 },
//     { rotate: 5,   x: 60,   y: 0,  zIndex: 30, img: images[3], scale: 1.05 },
//     { rotate: 15,  x: 180,  y: 20, zIndex: 20, img: images[4] },
//     { rotate: 25,  x: 300,  y: 50, zIndex: 10, img: images[5] },
//   ];

//   return (
//     <div className={`relative w-full flex items-center justify-center ${mode === "hero" ? "h-[400px]" : "h-full"}`}>
//       {cards.map((card, i) => (
//         <motion.div
//           key={i}
//           initial={{ opacity: 0, y: 100, x: 0, rotate: 0, scale: 0.8 }}
//           whileInView={
//             mode === "hero"
//               ? { opacity: 1, y: card.y, x: card.x, rotate: card.rotate, scale: card.scale || 1 }
//               : { x: (i * 85) - 240, y: (i * 35) - 80, rotate: (i * 2) - 5, scale: 1, opacity: 1 }
//           }
//           viewport={{ once: true, amount: 0.2 }}
//           transition={{ duration: 1.2, delay: i * 0.15, type: "spring", stiffness: 75, damping: 15 }}
//           className="absolute w-[180px] md:w-[220px] aspect-[4/5] rounded-[2rem] shadow-2xl overflow-hidden border-4 border-white bg-white group"
//           style={{ zIndex: mode === "stairs" ? i + 10 : card.zIndex }}
//         >
//           <img src={card.img} alt="" className="w-full h-full object-cover rounded-[1.5rem]" />
//         </motion.div>
//       ))}
//     </div>
//   );
// };


// // ==========================================
// // 🔥 PERFECTED: AUTOMATIC HORIZONTAL SPREAD
// // ==========================================

// const HorizontalSpreadSection = () => {
//   // Mapping spreadImages here
//   const spreadCards = [
//     { id: 1, img: spreadImages[0] },
//     { id: 2, img: spreadImages[1] },
//     { id: 3, img: spreadImages[2] },
//     { id: 4, img: spreadImages[3] },
//     { id: 5, img: spreadImages[4] },
//     { id: 6, img: spreadImages[5] },
//   ];

//   return (
//     <section className="relative w-full min-h-[560px] flex flex-col items-center justify-center overflow-visible bg-brand-ivory z-20 py-12 gap-8">

//       <motion.div 
//         initial={{ opacity: 0.15, y: 30 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         viewport={{ once: true, amount: 0.4 }}
//         transition={{ duration: 1.5, delay: 0.4, ease: "easeOut" }}
//         className="z-0 max-w-5xl text-center px-6 mb-4"
//       >
//         <h2 className="text-4xl md:text-5xl lg:text-[54px] font-medium tracking-tighter leading-tight text-zinc-900">
//           We connects <span className="text-[#C82021]">Strategy, Technology, and Communication</span> into one System.
//         </h2>
//       </motion.div>

//       <div className="relative z-10 w-full max-w-[1400px] h-[320px] flex items-center justify-center pointer-events-none">
//         {spreadCards.map((card, i) => {
//           const spreadX = (i - 2.5) * 190; 
//           const spreadY = (i % 2 === 0 ? -10 : 20) + Math.abs(i - 2.5) * 15; 
//           const spreadRotate = i % 2 === 0 ? -4 : 4; 

//           return (
//             <motion.div
//               key={card.id}
//               initial={{ x: 0, y: -40, rotate: (i - 2.5) * 10, opacity: 0, scale: 0.6 }}
//               whileInView={{ x: spreadX, y: spreadY + 60, rotate: spreadRotate, opacity: 1, scale: 1 }}
//               viewport={{ once: true, amount: 0.4 }}
//               transition={{ 
//                 duration: 1.4, 
//                 delay: i * 0.1 + 0.2, 
//                 type: "spring", stiffness: 55, damping: 14 
//               }}
//               style={{ zIndex: 10 - Math.abs(i - 2.5) }} 
//               className="absolute w-[180px] md:w-[230px] aspect-[4/5] flex-shrink-0 pointer-events-auto"
//             >
//               <div className="w-full h-full rounded-[1.5rem] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)] bg-white overflow-hidden border-[6px] border-white">
//                 <img src={card.img} alt="" className="w-full h-full object-cover rounded-[1rem]" />
//               </div>

//               <motion.div 
//                 initial={{ opacity: 0, scale: 0 }}
//                 whileInView={{ opacity: 1, scale: 1 }}
//                 viewport={{ once: true }}
//                 transition={{ delay: 1.2 + i * 0.1 }}
//                 className={`absolute text-white px-4 py-1.5 rounded-full text-[11px] font-bold shadow-xl whitespace-nowrap z-20 ${card.color}`}
//                 style={card.tagPos}
//               >
//                 {card.tag}
//               </motion.div>
//             </motion.div>
//           );
//         })}
//       </div>

//     </section>
//   );
// };


// const Home = () => {
//   const [visionTab, setVisionTab] = useState(0);

//   const nextVisionTab = () => {
//     setVisionTab((prev) => (prev + 1) % visionCategories.length);
//   };

//   const prevVisionTab = () => {
//     setVisionTab((prev) => (prev === 0 ? visionCategories.length - 1 : prev - 1));
//   };

//   return (
//     <div className="bg-brand-ivory min-h-screen font-sans text-zinc-900 overflow-x-hidden selection:bg-zinc-900 selection:text-white">
//       <Navbar />

//       <main className="relative z-10 pt-32 pb-0">

//         {/* ==========================================
//             1. HERO SECTION
//         ========================================== */}
//         <section className="px-6 lg:px-12 max-w-[1400px] mx-auto text-center pt-10">
//           <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
//             <h1 className="text-5xl md:text-7xl lg:text-[6rem] font-medium tracking-tighter leading-[0.95] text-zinc-900">
//               A System to Build, Scale, and  <br className="hidden md:block" /> Structure your Brand.
//             </h1>

//             {/* Passing heroImages here */}
//             <FanningCards mode="hero" images={heroImages} />

//             <div className="flex flex-col items-center mt-8">
//               <p className="text-zinc-500 font-medium max-w-md mx-auto mb-6 text-sm md:text-base">
//                 Brands can display their ecosystems, and customers can discover and acquire value seamlessly.
//               </p>
//               <Link to="/contact" className="bg-zinc-900 text-white px-8 py-4 rounded-full font-medium tracking-wide hover:bg-zinc-800 transition-all flex items-center shadow-xl hover:scale-105 active:scale-95">
//                 Let's Connect <ArrowRight className="ml-2 w-4 h-4" />
//               </Link>
//             </div>
//           </motion.div>
//         </section>

//         {/* ==========================================
//             2. SHOWCASE SECTION (Horizontal Stairs)
//         ========================================== */}
//         <section className="px-6 lg:px-12 max-w-[1400px] mx-auto mt-40">
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

//             <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="max-w-xl sticky top-40">
//               <span className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-400 mb-4 block">E-COMMERCE</span>
//               <h2 className="text-5xl md:text-6xl font-medium tracking-tighter leading-tight mb-6 text-zinc-900">
//                 Build Brands with Clarity, <br /> <span className="text-[#C82021]">& Scale through </span> <br /> Digital Ecosystems.
//               </h2>
//               <p className="text-zinc-500 mb-8 text-lg font-medium">
//                 TATTVAM builds structured digital ecosystems through branding, websites, AI, and automation.
//               </p>

//               <div className="flex flex-wrap items-center gap-4 mt-8">
//                 <Link to="/contact" className="bg-zinc-900 text-white px-8 py-3.5 rounded-full text-sm font-medium hover:bg-zinc-800 transition shadow-lg">
//                   Book a Strategy Call
//                 </Link>
//                 <Link to="/services" className="bg-white text-zinc-900 border border-zinc-200 px-8 py-3.5 rounded-full text-sm font-medium hover:bg-zinc-50 transition shadow-sm">
//                   View Work
//                 </Link>
//               </div>
//             </motion.div>

//             <div className="relative h-[550px] w-full flex justify-center lg:justify-start overflow-visible">
//               <div className="absolute left-0 top-0 w-full h-full pointer-events-auto">
//                 {/* Passing showcaseImages here (1-1.png to 1-6.png) */}
//                 <FanningCards mode="stairs" images={showcaseImages} />
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* ==========================================
//             3. GATEWAY SECTION
//         ========================================== */}
//         <section className="px-6 lg:px-12 max-w-[1400px] mx-auto mt-20 pb-20">
//           <div className="mb-12">
//             <span className="text-xs font-bold uppercase tracking-widest text-zinc-400 block mb-4">What tattvam says?</span>
//             <h2 className="text-5xl md:text-6xl font-medium tracking-tighter">Built for Brands that Value<br /> Clarity over Noise.</h2>
//           </div>
//           <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="w-full h-[400px] md:h-[600px] rounded-[3rem] overflow-hidden relative shadow-2xl">
//             {/* Using a placeholder for Gateway, user can update this later too */}
//             <img src="/gateway.png" className="w-full h-full object-cover" alt="Gateway Mockup" />
//             <div className="absolute bottom-8 left-8 bg-white px-6 py-3 rounded-full flex items-center gap-3 cursor-pointer hover:scale-105 transition-transform shadow-xl">
//               <Play className="w-4 h-4 fill-zinc-900" />
//               <span className="font-bold text-sm">See Who We Work With</span>
//             </div>
//           </motion.div>
//         </section>

//         {/* ==========================================
//             🔥 4. UPDATED: LOGO MARQUEE (PAUSE ON HOVER + DARK MODE)
//         ========================================== */}
//         <section className="mt-12 border-y border-zinc-200 py-16 overflow-hidden bg-brand-ivory relative">

//           <style>{`
//             @keyframes custom-marquee {
//               0% { transform: translateX(0%); }
//               100% { transform: translateX(-50%); }
//             }
//             .animate-custom-marquee {
//               animation: custom-marquee 25s linear infinite;
//             }
//             .group:hover .animate-custom-marquee {
//               animation-play-state: paused;
//             }
//           `}</style>

//           <div className="max-w-[1400px] mx-auto px-6 mb-12 flex justify-between items-end">
//             <h2 className="text-3xl font-medium tracking-tight">Trusted by the best.</h2>
//             <p className="text-sm text-zinc-500 max-w-xs text-right hidden md:block">Our ecosystems are powering brands across the globe.</p>
//           </div>

//           <div className="relative flex overflow-hidden group">
//             <div className="flex w-max animate-custom-marquee">
//               {[...brandLogos, ...brandLogos, ...brandLogos, ...brandLogos].map((logo, i) => (
//                 <div 
//                   key={i} 
//                   className="mx-12 flex items-center justify-center w-32 h-12 grayscale brightness-0 opacity-80 hover:grayscale-0 hover:brightness-100 hover:opacity-100 transition-all duration-300 cursor-pointer"
//                 >
//                   <img src={logo.url} alt={logo.name} className="max-w-full max-h-full object-contain" />
//                 </div>
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* ==========================================
//             5. HORIZONTAL SPREAD SECTION
//         ========================================== */}
//         {/* Horizontal spread now uses spreadImages array (2-1.png to 2-6.png) */}
//         <HorizontalSpreadSection />


//         {/* ==========================================
//             6. OUR VISION (Single Image + Dots Carousel)
//         ========================================== */}
//         <section className="px-6 lg:px-12 max-w-[1400px] mx-auto mt-20">
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
//             <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
//               <h2 className="text-5xl md:text-6xl font-medium tracking-tighter leading-tight mb-6">A system that <br/>brings clarity to <br/>digital growth.</h2>
//               <p className="text-zinc-500 mb-8 max-w-md font-medium text-lg leading-relaxed">
//                 We combine branding, websites, content, AI, and automation into one ecosystem.
//               </p>
//               <Link to="/services" className="inline-block text-zinc-900 font-bold border-b-2 border-zinc-900 pb-1 mb-12 hover:text-brand-primary hover:border-brand-primary transition-colors">
//                 Read more
//               </Link>
//               <div className="grid grid-cols-3 gap-4 w-full max-w-[240px]">
//                 {[BsInstagram, BsTwitterX, BsReddit, BsLinkedin, BsMedium, BsQuora].map((Icon, i) => (
//                   <div key={i} className="w-12 h-12 rounded-full border border-zinc-200 flex items-center justify-center text-zinc-400 hover:text-zinc-900 hover:border-zinc-900 transition-colors cursor-pointer">
//                     <Icon className="w-5 h-5" />
//                   </div>
//                 ))}
//               </div>
//             </motion.div>
//             <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="bg-white rounded-[2.5rem] p-4 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] border border-zinc-100">
//               <div className="bg-zinc-50 rounded-[2rem] p-6 h-[500px] flex flex-col relative">
//                 <div className="flex justify-between items-center mb-6 z-10">
//                   <h3 className="font-bold text-xl">Projects</h3>
//                   <div className="bg-white px-4 py-2 rounded-full shadow-sm text-sm font-bold flex items-center gap-2">
//                     <div className="w-2 h-2 bg-green-500 rounded-full"></div> Create
//                   </div>
//                 </div>
//                 <div className="bg-zinc-900 text-white rounded-2xl p-1.5 mb-6 flex items-center justify-between shadow-sm z-10 relative">
//                   <button onClick={prevVisionTab} className="p-2.5 hover:bg-zinc-800 rounded-xl transition-colors cursor-pointer active:scale-95">
//                     <ChevronLeft className="w-4 h-4" />
//                   </button>
//                   <div className="font-medium text-sm text-center flex-1 truncate px-2 select-none">
//                     <AnimatePresence mode="wait">
//                       <motion.span key={visionTab} initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 5 }} transition={{ duration: 0.2 }} className="block">
//                         {visionCategories[visionTab].title}
//                       </motion.span>
//                     </AnimatePresence>
//                   </div>
//                   <button onClick={nextVisionTab} className="p-2.5 hover:bg-zinc-800 rounded-xl transition-colors cursor-pointer active:scale-95">
//                     <ChevronRight className="w-4 h-4" />
//                   </button>
//                 </div>
//                 <div className="flex-1 relative overflow-hidden rounded-2xl mb-4">
//                   <AnimatePresence mode="wait">
//                     <motion.div key={visionTab} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.05 }} transition={{ duration: 0.3, ease: "easeInOut" }} className="absolute inset-0">
//                       <img src={visionCategories[visionTab].image} className="w-full h-full object-cover rounded-2xl shadow-sm" alt={visionCategories[visionTab].title} />
//                     </motion.div>
//                   </AnimatePresence>
//                 </div>
//                 <div className="flex justify-center items-center gap-2 mt-2">
//                   {visionCategories.map((_, index) => (
//                     <button key={index} onClick={() => setVisionTab(index)} className={`h-2 rounded-full transition-all duration-300 ${index === visionTab ? "w-6 bg-zinc-900" : "w-2 bg-zinc-300 hover:bg-zinc-400"}`} />
//                   ))}
//                 </div>
//               </div>
//             </motion.div>
//           </div>
//         </section>

//         {/* ==========================================
//             7. AMONG US WAVE
//         ========================================== */}
//         {/* <section className="relative px-6 lg:px-12 max-w-[1400px] mx-auto mt-40 min-h-[600px] flex flex-col justify-center text-center overflow-hidden">
//           <div className="relative z-20 pointer-events-auto">
//             <h2 className="text-5xl md:text-6xl lg:text-[5rem] font-medium tracking-tighter leading-[1] mb-6">You will find yourself <br/> among us</h2>
//             <p className="text-zinc-500 font-medium max-w-md mx-auto">
//               Dive into a dynamic community where ambitious brands and creators seamlessly merge.
//             </p>
//           </div>
//           <div className="absolute inset-0 z-10 pointer-events-none">
//             {dnaAvatars.map((avatar, i) => {
//               const isTopRow = i < 8; 
//               const indexInRow = i % 8;
//               const leftPosition = `${10 + indexInRow * 11.4}%`;
//               const topPosition = isTopRow ? '15%' : '75%';
//               const size = indexInRow % 2 === 0 ? 70 : 90;
//               const animationDelay = indexInRow * 0.4;
//               return (
//                 <motion.div
//                   key={i}
//                   initial={{ opacity: 0, scale: 0, y: 0 }}
//                   whileInView={{ 
//                     opacity: 1, 
//                     scale: 1, 
//                     y: isTopRow ? [0, 40, 0, -40, 0] : [0, -40, 0, 40, 0] 
//                   }}
//                   viewport={{ once: true }}
//                   transition={{ 
//                     opacity: { duration: 0.8 },
//                     scale: { duration: 0.8, type: "spring" },
//                     y: { repeat: Infinity, duration: 4, ease: "easeInOut", delay: animationDelay }
//                   }}
//                   className="absolute rounded-full border-4 border-white shadow-2xl overflow-hidden"
//                   style={{ top: topPosition, left: leftPosition, width: size, height: size }}
//                 >
//                   <img src={avatar} className="w-full h-full object-cover" alt="Community Member" />
//                 </motion.div>
//               );
//             })}
//           </div>
//         </section> */}

//         {/* ==========================================
//             8. BENTO STORY
//         ========================================== */}
//         {/* <section className="px-6 lg:px-12 max-w-[1400px] mx-auto mt-20">
//           <div className="text-center mb-16">
//             <span className="text-xs font-bold uppercase tracking-widest text-zinc-400 block mb-4">YOUR STORY TELLING</span>
//             <h2 className="text-5xl md:text-6xl font-medium tracking-tighter">Every piece of art <br/> tells a story</h2>
//           </div>
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//             <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-white rounded-[2rem] p-8 shadow-sm border border-zinc-100 flex flex-col justify-between">
//               <div>
//                 <h3 className="text-2xl font-bold mb-4 tracking-tight">Connect, Create, Commerce</h3>
//                 <p className="text-zinc-500 text-sm mb-6">Offering buyers a chance to own a piece of that narrative...</p>
//               </div>
//               <div className="aspect-video bg-zinc-100 rounded-2xl overflow-hidden relative">
//                 {/* Using bentoImages here */}
//                 {/* <img src={bentoImages[0]} className="w-full h-full object-cover" alt="" />
//                 <div className="absolute top-4 left-4 bg-white/90 px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-2 shadow-sm"><Play className="w-3 h-3"/> Play Video</div>
//               </div>
//             </motion.div>
//             <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="bg-white rounded-[2rem] p-8 shadow-sm border border-zinc-100 flex flex-col justify-between">
//               <div className="aspect-square bg-blue-600 rounded-2xl overflow-hidden relative mb-6">
//                  <div className="absolute inset-0 flex items-center justify-center text-white text-6xl font-black">@</div>
//               </div>
//               <div>
//                 <h3 className="text-2xl font-bold mb-4 tracking-tight">Where Art Breathes Commerce</h3>
//                 <p className="text-zinc-500 text-sm mb-4">Artistic spirit with commercial viability, providing a platform where creativity...</p>
//                 <Link to="/services" className="text-sm font-bold border-b border-zinc-900 pb-0.5 inline-block">Read more</Link>
//               </div>
//             </motion.div>
//             <div className="flex flex-col gap-6">
//               <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="bg-white rounded-[2rem] p-8 shadow-sm border border-zinc-100 flex-1 flex flex-col justify-center">
//                 <h3 className="text-2xl font-bold mb-2 tracking-tight">Spin Your Art into Gold</h3>
//                 <p className="text-zinc-500 text-sm mb-4">Unleash your artistic potential where innovation and creativity converge.</p>
//                 <Link to="/services" className="bg-zinc-100 px-4 py-2 rounded-full text-sm font-bold w-max hover:bg-zinc-200 transition-colors inline-block">Get full access</Link>
//               </motion.div>
//               <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }} className="bg-zinc-900 text-white rounded-[2rem] p-8 shadow-sm flex-1 flex flex-col items-center justify-center text-center">
//                 <h3 className="text-2xl font-bold mb-2 tracking-tight">Personal Identity</h3>
//                 <p className="text-zinc-400 text-sm">Where boundaries blur.</p>
//               </motion.div>
//             </div>
//           </div>
//         </section> */} 

//         {/* ==========================================
//             9. PRICING
//         ========================================== */}
//         {/* <section className="px-6 lg:px-12 max-w-[1400px] mx-auto mt-40 pb-20 border-b border-zinc-200">
//           <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
//             <div className="lg:col-span-5 flex flex-col justify-center">
//               <h2 className="text-5xl md:text-6xl font-medium tracking-tighter leading-tight mb-6">How we work</h2>
//               <p className="text-zinc-500 font-medium text-lg leading-relaxed max-w-md">
//                 Offering buyers a chance to own a piece of that narrative. This platform is where stories come alive through art.
//               </p>
//             </div>
//             <div className="lg:col-span-7 flex flex-col md:flex-row gap-6 items-center lg:justify-end">
//               <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-white p-8 rounded-[2rem] shadow-sm border border-zinc-100 w-full md:w-1/3 flex flex-col items-center text-center hover:shadow-xl transition-shadow cursor-pointer">
//                 <p className="text-zinc-500 font-bold text-sm mb-4">Monthly</p>
//                 <div className="flex items-start justify-center">
//                   <span className="text-xl font-bold mt-2">$</span>
//                   <span className="text-5xl font-black tracking-tighter">9</span>
//                   <span className="text-xl font-bold mt-2">.99</span>
//                 </div>
//               </motion.div>
//               <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="bg-brand-primary text-white p-8 rounded-[2rem] shadow-xl w-full md:w-1/3 flex flex-col items-center text-center transform md:scale-110 relative z-10 cursor-pointer">
//                 <div className="absolute -top-4 bg-zinc-900 text-white px-4 py-1 rounded-full text-xs font-bold">Popular</div>
//                 <p className="text-white/80 font-bold text-sm mb-4 mt-2">Quarterly</p>
//                 <div className="flex items-start justify-center">
//                   <span className="text-xl font-bold mt-2">$</span>
//                   <span className="text-5xl font-black tracking-tighter">12</span>
//                   <span className="text-xl font-bold mt-2">.00</span>
//                 </div>
//               </motion.div>
//               <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="bg-white p-8 rounded-[2rem] shadow-sm border border-zinc-100 w-full md:w-1/3 flex flex-col items-center text-center hover:shadow-xl transition-shadow cursor-pointer">
//                 <p className="text-zinc-500 font-bold text-sm mb-4">Annually</p>
//                 <div className="flex items-start justify-center">
//                   <span className="text-xl font-bold mt-2">$</span>
//                   <span className="text-5xl font-black tracking-tighter">19</span>
//                   <span className="text-xl font-bold mt-2">.99</span>
//                 </div>
//               </motion.div>
//             </div>
//           </div>
//         </section> */}

//         <section className="h-20 bg-brand-ivory"></section>
//       </main>

//       <Footer />
//     </div>
//   );
// };



// export default Home;


// import React, { useState, useEffect, useRef } from 'react';
// import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
// import { ArrowRight, Play, PenTool, Image as ImageIcon, Box, Layers, Cpu, Zap, Globe, Lock, ChevronLeft, ChevronRight } from 'lucide-react';
// import { Link } from 'react-router-dom';
// import Navbar from './Navbar';
// import Footer from './Footer';
// import { BsInstagram, BsLinkedin, BsMedium, BsQuora, BsReddit, BsTwitterX } from 'react-icons/bs';

// // ==========================================
// // 🔥 IMAGE CONFIGURATIONS
// // ==========================================
// const heroImages = ["/04.png", "/03.png", "/01.png", "/02.png", "/06.png", "/05.png"];
// const showcaseImages = ["/1-1.png", "/1-2.png", "/1-3.png", "/1-4.png", "/1-5.png", "/1-6.png"];
// const spreadImages = ["/2-1.png", "/2-2.png", "/2-3.png", "/2-4.png", "/2-5.png", "/2-6.png"];

// const visionCategories = [
//   { title: "Tech & Startups", image: "/11.png" },
//   { title: "Academics & Education", image: "/21.png" },
//   { title: "Personal Brands & Creators", image: "/31.png" },
//   { title: "Events & Campaigns", image: "/41.png" },
//   { title: "Aerospace & Niche Tech", image: "/51.png" },
//   { title: "Automation & Service Businesses", image: "/61.png" }
// ];

// const brandLogos = [
//   { name: "Brand 1", url: "/logos/logo_1.png" },
//   { name: "Brand 2", url: "/logos/logo_2.png" },
//   { name: "Brand 3", url: "/logos/logo_3.png" },
//   { name: "Brand 4", url: "/logos/logo_4.png" },
//   { name: "Brand 5", url: "/logos/logo_5.png" },
//   { name: "Brand 6", url: "/logos/logo_6.png" },
//   { name: "Brand 7", url: "/logos/logo_7.png" }
// ];

// // ==========================================
// // 🔥 COMPONENTS
// // ==========================================

// const FanningCards = ({ mode = "hero", images }) => {
//   const cards = [
//     { rotate: -25, x: -300, y: 50, zIndex: 10, img: images[0] },
//     { rotate: -15, x: -180, y: 20, zIndex: 20, img: images[1] },
//     { rotate: -5, x: -60, y: 0, zIndex: 30, img: images[2], scale: 1.05 },
//     { rotate: 5, x: 60, y: 0, zIndex: 30, img: images[3], scale: 1.05 },
//     { rotate: 15, x: 180, y: 20, zIndex: 20, img: images[4] },
//     { rotate: 25, x: 300, y: 50, zIndex: 10, img: images[5] },
//   ];

//   return (
//     <div className={`relative w-full flex items-center justify-center ${mode === "hero" ? "h-[400px]" : "h-full"}`}>
//       {cards.map((card, i) => (
//         <motion.div
//           key={i}
//           initial={{ opacity: 0, y: 100, x: 0, rotate: 0, scale: 0.8 }}
//           whileInView={
//             mode === "hero"
//               ? { opacity: 1, y: card.y, x: card.x, rotate: card.rotate, scale: card.scale || 1 }
//               : { x: (i * 85) - 240, y: (i * 35) - 80, rotate: (i * 2) - 5, scale: 1, opacity: 1 }
//           }
//           viewport={{ once: true, amount: 0.2 }}
//           transition={{ duration: 1.2, delay: i * 0.15, type: "spring", stiffness: 75, damping: 15 }}
//           className="absolute w-[180px] md:w-[220px] aspect-[4/5] rounded-[2rem] shadow-2xl overflow-hidden border-4 border-white bg-white group"
//           style={{ zIndex: mode === "stairs" ? i + 10 : card.zIndex }}
//         >
//           <img src={card.img} alt="" className="w-full h-full object-cover rounded-[1.5rem]" />
//         </motion.div>
//       ))}
//     </div>
//   );
// };

// const HorizontalSpreadSection = () => {
//   const spreadCards = [
//     { id: 1, img: spreadImages[0] },
//     { id: 2, img: spreadImages[1] },
//     { id: 3, img: spreadImages[2] },
//     { id: 4, img: spreadImages[3] },
//     { id: 5, img: spreadImages[4] },
//     { id: 6, img: spreadImages[5] },
//   ];

//   return (
//     <section className="relative w-full min-h-[560px] flex flex-col items-center justify-center overflow-visible bg-brand-ivory z-20 py-12 gap-8">
//       <motion.div
//         initial={{ opacity: 0.15, y: 30 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         viewport={{ once: true, amount: 0.4 }}
//         transition={{ duration: 1.5, delay: 0.4, ease: "easeOut" }}
//         className="z-0 max-w-5xl text-center px-6 mb-4"
//       >
//         <h2 className="text-4xl md:text-5xl lg:text-[54px] font-medium tracking-tighter leading-tight text-zinc-900">
//           We connects <span className="text-[#C82021]">Strategy, Technology, and Communication</span> into one System.
//         </h2>
//       </motion.div>

//       <div className="relative z-10 w-full max-w-[1400px] h-[320px] flex items-center justify-center pointer-events-none">
//         {spreadCards.map((card, i) => {
//           const spreadX = (i - 2.5) * 190;
//           const spreadY = (i % 2 === 0 ? -10 : 20) + Math.abs(i - 2.5) * 15;
//           const spreadRotate = i % 2 === 0 ? -4 : 4;

//           return (
//             <motion.div
//               key={card.id}
//               initial={{ x: 0, y: -40, rotate: (i - 2.5) * 10, opacity: 0, scale: 0.6 }}
//               whileInView={{ x: spreadX, y: spreadY + 60, rotate: spreadRotate, opacity: 1, scale: 1 }}
//               viewport={{ once: true, amount: 0.4 }}
//               transition={{ duration: 1.4, delay: i * 0.1 + 0.2, type: "spring", stiffness: 55, damping: 14 }}
//               style={{ zIndex: 10 - Math.abs(i - 2.5) }}
//               className="absolute w-[180px] md:w-[230px] aspect-[4/5] flex-shrink-0 pointer-events-auto"
//             >
//               <div className="w-full h-full rounded-[1.5rem] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)] bg-white overflow-hidden border-[6px] border-white">
//                 <img src={card.img} alt="" className="w-full h-full object-cover rounded-[1rem]" />
//               </div>
//             </motion.div>
//           );
//         })}
//       </div>
//     </section>
//   );
// };

// // ==========================================
// // 🔥 SCROLL-LINKED PARALLAX FOOTER REVEAL 
// // ==========================================
// const InteractiveFooterReveal = () => {
//   const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
//   const [isHovered, setIsHovered] = useState(false);
//   const footerRef = useRef(null);

//   // Hook to track how much of the Footer is currently visible
//   const { scrollYProgress } = useScroll({
//     target: footerRef,
//     offset: ["start end", "end end"]
//   });

//   // Map the scroll progress. Shifts up perfectly by 15vh to center between Navbar and Footer
//   const logoY = useTransform(scrollYProgress, [0, 1], ["0vh", "-15vh"]);

//   useEffect(() => {
//     const updateMousePosition = (e) => {
//       if (isHovered) setMousePosition({ x: e.clientX, y: e.clientY });
//     };
//     window.addEventListener('mousemove', updateMousePosition);
//     return () => window.removeEventListener('mousemove', updateMousePosition);
//   }, [isHovered]);

//   return (
//     <>
//       {/* BACKGROUND WRAPPER - Always fixed at the back */}
//       <div
//         className="fixed inset-0 z-0 flex items-center justify-center cursor-none bg-brand-dark"
//         onMouseEnter={() => setIsHovered(true)}
//         onMouseLeave={() => setIsHovered(false)}
//       >
//         {/* THE LOGO - Moves UP based on scroll, stopping exactly in the middle */}
//         <motion.div
//           style={{ y: logoY }}
//           className="w-full h-full flex items-center justify-center"
//         >
//           <Link to="/contact" className="w-full flex flex-col items-center justify-center outline-none px-6">
//             <img
//               src="/PNG Tattvam.png"
//               alt="TATTVAM"
//               className="w-[85vw] md:w-[70vw] lg:w-[60vw] max-w-5xl max-h-[35vh] object-contain opacity-95 hover:opacity-100 hover:scale-[1.03] transition-all duration-700 ease-out"
//               style={{ filter: "brightness(0) invert(1)" }}
//             />
//           </Link>
//         </motion.div>

//         {/* CUSTOM MOUSE BUBBLE */}
//         <motion.div
//           className="fixed top-0 left-0 w-28 h-28 md:w-36 md:h-36 bg-brand-primary rounded-full flex items-center justify-center pointer-events-none z-50 -ml-14 -mt-14 md:-ml-18 md:-mt-18 shadow-2xl shadow-brand-primary/50"
//           animate={{ x: mousePosition.x, y: mousePosition.y, scale: isHovered ? 1 : 0, opacity: isHovered ? 1 : 0 }}
//           transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.5 }}
//         >
//           <span className="text-white font-bold text-xs md:text-sm uppercase tracking-widest text-center leading-tight">
//             Contact <br /> Us
//           </span>
//         </motion.div>
//       </div>

//       {/* THE FOOTER CONTAINER - Ref attached here to track its scroll position */}
//       <div
//         ref={footerRef}
//         className="relative z-10 w-full bg-brand-dark pointer-events-auto shadow-[0_-20px_50px_rgba(0,0,0,0.5)]"
//         onMouseEnter={() => setIsHovered(false)}
//       >
//         <Footer />
//       </div>
//     </>
//   );
// };

// // ==========================================
// // 🔥 MAIN HOME LAYOUT
// // ==========================================
// const Home = () => {
//   const [visionTab, setVisionTab] = useState(0);

//   const nextVisionTab = () => setVisionTab((prev) => (prev + 1) % visionCategories.length);
//   const prevVisionTab = () => setVisionTab((prev) => (prev === 0 ? visionCategories.length - 1 : prev - 1));

//   return (
//     <div className="relative bg-brand-dark min-h-screen font-sans text-zinc-900 overflow-x-hidden selection:bg-zinc-900 selection:text-white">
//       <Navbar />

//       {/* White Main Page. Margin Bottom (mb-[100dvh]) creates the exact empty gap to reveal the fixed logo first */}
//       <main className="relative z-10 bg-brand-ivory mb-[100dvh] shadow-[0_20px_50px_rgba(0,0,0,0.5)] rounded-b-[2rem] sm:rounded-b-[3rem] pt-32 pb-0">

//         <section className="px-6 lg:px-12 max-w-[1400px] mx-auto text-center pt-10">
//           <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
//             <h1 className="text-5xl md:text-7xl lg:text-[6rem] font-medium tracking-tighter leading-[0.95] text-zinc-900">
//               A System to Build, Scale, and  <br className="hidden md:block" /> Structure your Brand.
//             </h1>
//             <FanningCards mode="hero" images={heroImages} />
//             <div className="flex flex-col items-center mt-8">
//               <p className="text-zinc-500 font-medium max-w-md mx-auto mb-6 text-sm md:text-base">
//                 Brands can display their ecosystems, and customers can discover and acquire value seamlessly.
//               </p>
//               <Link to="/contact" className="bg-zinc-900 text-white px-8 py-4 rounded-full font-medium tracking-wide hover:bg-zinc-800 transition-all flex items-center shadow-xl hover:scale-105 active:scale-95">
//                 Let's Connect <ArrowRight className="ml-2 w-4 h-4" />
//               </Link>
//             </div>
//           </motion.div>
//         </section>

//         <section className="px-6 lg:px-12 max-w-[1400px] mx-auto mt-40">
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
//             <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="max-w-xl sticky top-40">
//               <span className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-400 mb-4 block">E-COMMERCE</span>
//               <h2 className="text-5xl md:text-6xl font-medium tracking-tighter leading-tight mb-6 text-zinc-900">
//                 Build Brands with Clarity, <br /> <span className="text-[#C82021]">& Scale through </span> <br /> Digital Ecosystems.
//               </h2>
//               <p className="text-zinc-500 mb-8 text-lg font-medium">
//                 TATTVAM builds structured digital ecosystems through branding, websites, AI, and automation.
//               </p>
//               <div className="flex flex-wrap items-center gap-4 mt-8">
//                 <Link to="/contact" className="bg-zinc-900 text-white px-8 py-3.5 rounded-full text-sm font-medium hover:bg-zinc-800 transition shadow-lg">
//                   Book a Strategy Call
//                 </Link>
//                 <Link to="/services" className="bg-white text-zinc-900 border border-zinc-200 px-8 py-3.5 rounded-full text-sm font-medium hover:bg-zinc-50 transition shadow-sm">
//                   View Work
//                 </Link>
//               </div>
//             </motion.div>
//             <div className="relative h-[550px] w-full flex justify-center lg:justify-start overflow-visible">
//               <div className="absolute left-0 top-0 w-full h-full pointer-events-auto">
//                 <FanningCards mode="stairs" images={showcaseImages} />
//               </div>
//             </div>
//           </div>
//         </section>

//         <section className="px-6 lg:px-12 max-w-[1400px] mx-auto mt-20 pb-20">
//           <div className="mb-12">
//             <span className="text-xs font-bold uppercase tracking-widest text-zinc-400 block mb-4">What tattvam says?</span>
//             <h2 className="text-5xl md:text-6xl font-medium tracking-tighter">Built for Brands that Value<br /> Clarity over Noise.</h2>
//           </div>
//           <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="w-full h-[400px] md:h-[600px] rounded-[3rem] overflow-hidden relative shadow-2xl">
//             <img src="/gateway.png" className="w-full h-full object-cover" alt="Gateway Mockup" />
//             <div className="absolute bottom-8 left-8 bg-white px-6 py-3 rounded-full flex items-center gap-3 cursor-pointer hover:scale-105 transition-transform shadow-xl">
//               <Play className="w-4 h-4 fill-zinc-900" />
//               <span className="font-bold text-sm">See Who We Work With</span>
//             </div>
//           </motion.div>
//         </section>

//         <section className="mt-12 border-y border-zinc-200 py-16 overflow-hidden bg-brand-ivory relative">
//           <style>{`
//             @keyframes custom-marquee { 0% { transform: translateX(0%); } 100% { transform: translateX(-50%); } }
//             .animate-custom-marquee { animation: custom-marquee 25s linear infinite; }
//             .group:hover .animate-custom-marquee { animation-play-state: paused; }
//           `}</style>
//           <div className="max-w-[1400px] mx-auto px-6 mb-12 flex justify-between items-end">
//             <h2 className="text-3xl font-medium tracking-tight">Trusted by the best.</h2>
//             <p className="text-sm text-zinc-500 max-w-xs text-right hidden md:block">Our ecosystems are powering brands across the globe.</p>
//           </div>
//           <div className="relative flex overflow-hidden group">
//             <div className="flex w-max animate-custom-marquee">
//               {[...brandLogos, ...brandLogos, ...brandLogos, ...brandLogos].map((logo, i) => (
//                 <div key={i} className="mx-12 flex items-center justify-center w-32 h-12 grayscale brightness-0 opacity-80 hover:grayscale-0 hover:brightness-100 hover:opacity-100 transition-all duration-300 cursor-pointer">
//                   <img src={logo.url} alt={logo.name} className="max-w-full max-h-full object-contain" />
//                 </div>
//               ))}
//             </div>
//           </div>
//         </section>

//         <HorizontalSpreadSection />

//         <section className="px-6 lg:px-12 max-w-[1400px] mx-auto mt-20">
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
//             <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
//               <h2 className="text-5xl md:text-6xl font-medium tracking-tighter leading-tight mb-6">A system that <br />brings clarity to <br />digital growth.</h2>
//               <p className="text-zinc-500 mb-8 max-w-md font-medium text-lg leading-relaxed">
//                 We combine branding, websites, content, AI, and automation into one ecosystem.
//               </p>
//               <Link to="/services" className="inline-block text-zinc-900 font-bold border-b-2 border-zinc-900 pb-1 mb-12 hover:text-[#C82021] hover:border-[#C82021] transition-colors">
//                 Read more
//               </Link>

//               {/* --- SOCIAL LINKS GRID --- */}
//               <div className="grid grid-cols-3 gap-4 w-full max-w-[240px]">
//                 {[
//                   { Icon: BsInstagram, url: "https://www.instagram.com/workwithtattvam/" },
//                   { Icon: BsTwitterX, url: "https://x.com/workwithtattvam" },
//                   { Icon: BsReddit, url: "https://reddit.com/user/workwithtattvam" }, // Update if needed
//                   { Icon: BsLinkedin, url: "https://www.linkedin.com/company/workwithtattvam/" },
//                   { Icon: BsMedium, url: "#" },
//                   { Icon: BsQuora, url: "#" }
//                 ].map((social, i) => (
//                   <a
//                     key={i}
//                     href={social.url}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="w-12 h-12 rounded-full border border-zinc-200 flex items-center justify-center text-zinc-400 hover:text-[#C82021] hover:border-[#C82021] transition-all hover:scale-110 cursor-pointer"
//                   >
//                     <social.Icon className="w-5 h-5" />
//                   </a>
//                 ))}
//               </div>
//             </motion.div>
//             <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="bg-white rounded-[2.5rem] p-4 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] border border-zinc-100">
//               <div className="bg-zinc-50 rounded-[2rem] p-6 h-[500px] flex flex-col relative">
//                 <div className="flex justify-between items-center mb-6 z-10">
//                   <h3 className="font-bold text-xl">Projects</h3>
//                   <div className="bg-white px-4 py-2 rounded-full shadow-sm text-sm font-bold flex items-center gap-2">
//                     <div className="w-2 h-2 bg-green-500 rounded-full"></div> Create
//                   </div>
//                 </div>
//                 <div className="bg-zinc-900 text-white rounded-2xl p-1.5 mb-6 flex items-center justify-between shadow-sm z-10 relative">
//                   <button onClick={prevVisionTab} className="p-2.5 hover:bg-zinc-800 rounded-xl transition-colors cursor-pointer active:scale-95">
//                     <ChevronLeft className="w-4 h-4" />
//                   </button>
//                   <div className="font-medium text-sm text-center flex-1 truncate px-2 select-none">
//                     <AnimatePresence mode="wait">
//                       <motion.span key={visionTab} initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 5 }} transition={{ duration: 0.2 }} className="block">
//                         {visionCategories[visionTab].title}
//                       </motion.span>
//                     </AnimatePresence>
//                   </div>
//                   <button onClick={nextVisionTab} className="p-2.5 hover:bg-zinc-800 rounded-xl transition-colors cursor-pointer active:scale-95">
//                     <ChevronRight className="w-4 h-4" />
//                   </button>
//                 </div>
//                 <div className="flex-1 relative overflow-hidden rounded-2xl mb-4">
//                   <AnimatePresence mode="wait">
//                     <motion.div key={visionTab} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.05 }} transition={{ duration: 0.3, ease: "easeInOut" }} className="absolute inset-0">
//                       <img src={visionCategories[visionTab].image} className="w-full h-full object-cover rounded-2xl shadow-sm" alt={visionCategories[visionTab].title} />
//                     </motion.div>
//                   </AnimatePresence>
//                 </div>
//                 <div className="flex justify-center items-center gap-2 mt-2">
//                   {visionCategories.map((_, index) => (
//                     <button key={index} onClick={() => setVisionTab(index)} className={`h-2 rounded-full transition-all duration-300 ${index === visionTab ? "w-6 bg-zinc-900" : "w-2 bg-zinc-300 hover:bg-zinc-400"}`} />
//                   ))}
//                 </div>
//               </div>
//             </motion.div>
//           </div>
//         </section>

//         <section className="h-20 bg-brand-ivory"></section>
//       </main>

//       {/* Our Animated Parallax Reveal Footer is placed here at the bottom */}
//       <InteractiveFooterReveal />

//     </div>
//   );
// };

// export default Home;

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Play, PenTool, Image as ImageIcon, Box, Layers, Cpu, Zap, Globe, Lock, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import Breadcrumbs from './Breadcrumbs';
import { BsInstagram, BsLinkedin, BsMedium, BsQuora, BsReddit, BsTwitterX } from 'react-icons/bs';

// ==========================================
// 🔥 IMAGE CONFIGURATIONS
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
  { name: "Power Platform PROS", url: "/logos/logo_6.png", heightClass: "h-16 sm:h-22 md:h-28" },
  { name: "Brand 7", url: "/logos/logo_7.png", heightClass: "h-16 sm:h-22 md:h-28" }
];

// ==========================================
// 🔥 COMPONENTS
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
// 🔥 SCROLL-LINKED PARALLAX FOOTER REVEAL 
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
      {/* BACKGROUND WRAPPER - Always fixed at the back */}
      <div
        className="fixed inset-0 z-0 flex items-center justify-center cursor-none bg-brand-dark"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* THE LOGO - Moves UP based on scroll, stopping exactly in the middle */}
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

        {/* CUSTOM MOUSE BUBBLE */}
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

      {/* THE FOOTER CONTAINER - Ref attached here to track its scroll position */}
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
// 🔥 MAIN HOME LAYOUT
// ==========================================
const Home = () => {
  const [visionTab, setVisionTab] = useState(0);

  const nextVisionTab = () => setVisionTab((prev) => (prev + 1) % visionCategories.length);
  const prevVisionTab = () => setVisionTab((prev) => (prev === 0 ? visionCategories.length - 1 : prev - 1));

  return (
    <div className="relative bg-brand-dark min-h-screen font-sans text-zinc-900 overflow-x-hidden selection:bg-zinc-900 selection:text-white">
      <Navbar />

      {/* White Main Page. Margin Bottom creates the empty gap to reveal the fixed logo first */}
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

        <section className="px-4 sm:px-6 lg:px-12 max-w-[1400px] mx-auto mt-10 sm:mt-14 md:mt-20 pb-10 sm:pb-14">
          <div className="mb-6 sm:mb-10">
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-zinc-400 block mb-2 sm:mb-3">What tattvam says?</span>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-medium tracking-tighter">Built for Brands that Value<br className="hidden sm:block" /> Clarity over Noise.</h2>
          </div>
          <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="w-full h-[260px] sm:h-[380px] md:h-[550px] rounded-[1.8rem] sm:rounded-[3rem] overflow-hidden relative shadow-2xl">
            <img src="/gateway.png" className="w-full h-full object-cover" alt="Gateway Mockup" />
            <div className="absolute bottom-4 sm:bottom-8 left-4 sm:left-8 bg-white px-4 sm:px-6 py-2.5 sm:py-3 rounded-full flex items-center gap-2 sm:gap-3 cursor-pointer hover:scale-105 transition-transform shadow-xl">
              <Play className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-zinc-900" />
              <span className="font-bold text-xs sm:text-sm">See Who We Work With</span>
            </div>
          </motion.div>
        </section>

        {/* 🔥 UNIFORM & UNCLIPPED LOGO MARQUEE SECTION */}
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

              {/* --- SOCIAL LINKS GRID --- */}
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

      {/* Our Animated Parallax Reveal Footer is placed here at the bottom */}
      <InteractiveFooterReveal />

    </div>
  );
};

export default Home;