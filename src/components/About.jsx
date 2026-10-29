// import React from 'react';
// import { motion } from 'framer-motion';
// import { ArrowRight, Sparkles, ShieldCheck, Layers, Gem, Cpu, Target, Eye, Quote } from 'lucide-react';
// import { Link } from 'react-router-dom';

// const About = () => {
//   const scaleUp = {
//     hidden: { opacity: 0, scale: 0.95, y: 30 },
//     visible: { 
//       opacity: 1, scale: 1, y: 0, 
//       transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] } 
//     }
//   };

//   const staggerContainer = {
//     hidden: { opacity: 0 },
//     visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
//   };

//   const coreValueCards = [
//     { 
//       title: 'Clarity', subtitle: 'over Noise', desc: 'Purposeful strategy over random activity.', icon: Sparkles,
//       theme: { bg: 'bg-blue-50', iconColor: 'text-blue-600', border: 'border-blue-100 hover:border-blue-300' }
//     },
//     { 
//       title: 'Credibility', subtitle: 'over Hype', desc: 'Trust built through substance, not exaggerated claims.', icon: ShieldCheck,
//       theme: { bg: 'bg-emerald-50', iconColor: 'text-emerald-600', border: 'border-emerald-100 hover:border-emerald-300' }
//     },
//     { 
//       title: 'Consistency', subtitle: 'over Hacks', desc: 'Systems outperform shortcuts over time.', icon: Layers,
//       theme: { bg: 'bg-purple-50', iconColor: 'text-purple-600', border: 'border-purple-100 hover:border-purple-300' }
//     },
//     { 
//       title: 'Craft', subtitle: 'over Virality', desc: 'Thoughtful quality matters more than trend-chasing.', icon: Gem,
//       theme: { bg: 'bg-amber-50', iconColor: 'text-amber-600', border: 'border-amber-100 hover:border-amber-300' }
//     },
//     { 
//       title: 'Innovation', subtitle: 'over Random Automation', desc: 'Technology and AI should be used with intent.', icon: Cpu,
//       theme: { bg: 'bg-rose-50', iconColor: 'text-rose-600', border: 'border-rose-100 hover:border-rose-300' }
//     }
//   ];

//   return (
//     <div className="relative pt-32 pb-24 font-sans bg-brand-ivory overflow-hidden min-h-screen">

//       {/* Background Glow */}
//       <div className="absolute top-0 right-0 w-[50vw] h-[50vw] bg-brand-primary/5 rounded-full blur-[120px] pointer-events-none -z-10"></div>

//       <div className="max-w-7xl mx-auto px-6 lg:px-12 xl:px-24">

//         {/* ==========================================
//             1. HERO SECTION
//         ========================================== */}
//         <motion.section 
//           initial="hidden" animate="visible" variants={staggerContainer}
//           className="mb-32 md:mb-40"
//         >
//           <motion.div variants={scaleUp} className="inline-block px-4 py-2 rounded-full bg-brand-primary/5 border border-brand-primary/10 mb-8">
//             <span className="font-subheading text-[10px] uppercase tracking-[0.3em] text-brand-primary font-black">Who We Are</span>
//           </motion.div>

//           <motion.h1 variants={scaleUp} className="text-5xl sm:text-7xl lg:text-[7rem] font-black text-brand-dark leading-[0.9] tracking-tightest mb-10 font-heading">
//             TATTVAM means <span className="text-brand-primary italic">essence.</span>
//           </motion.h1>

//           <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
//             <div className="lg:col-span-8">
//               <motion.p variants={scaleUp} className="text-xl md:text-2xl text-brand-dark/70 leading-relaxed font-medium font-body">
//                 TATTVAM was created for brands that want more than visibility. It was built for businesses, institutions, and creators who want strategic clarity, authentic positioning, and systems that support long-term growth.
//               </motion.p>
//             </div>
//             <div className="lg:col-span-4 flex lg:justify-end">
//               <motion.div variants={scaleUp} className="w-20 h-20 bg-brand-dark rounded-full flex items-center justify-center text-white rotate-12 shadow-2xl">
//                  <Target className="w-8 h-8" />
//               </motion.div>
//             </div>
//           </div>
//         </motion.section>

//         {/* ==========================================
//             2. MISSION & VISION (AS PER IMAGE)
//         ========================================== */}
//         <section className="mx-[-1.5rem] sm:mx-[-3rem] lg:mx-[-6rem] bg-brand-dark py-32 px-6 sm:px-12 lg:px-24 relative overflow-hidden mb-40">
//           <div className="max-w-7xl mx-auto relative z-10">
//             <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">

//               {/* Mission Block */}
//               <motion.div 
//                 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={scaleUp}
//                 className="relative pl-8 md:pl-12 border-l-2 border-brand-gold py-4"
//               >
//                 <div className="flex items-center space-x-4 mb-8">
//                   <div className="w-8 h-[1px] bg-brand-gold/50"></div>
//                   <span className="text-brand-gold text-xs font-black uppercase tracking-[0.3em] font-subheading">Our Mission</span>
//                 </div>
//                 <p className="text-2xl md:text-4xl font-black text-white leading-tight font-heading">
//                   To build brands that are not just seen, but <span className="text-brand-primary">trusted, remembered, and scaled</span> through clarity, systems, and intelligent execution.
//                 </p>
//               </motion.div>

//               {/* Vision Block */}
//               <motion.div 
//                 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={scaleUp}
//                 className="relative pl-8 md:pl-12 border-l-2 border-brand-primary py-4"
//               >
//                 <div className="flex items-center space-x-4 mb-8">
//                   <div className="w-8 h-[1px] bg-brand-primary/50"></div>
//                   <span className="text-brand-primary text-xs font-black uppercase tracking-[0.3em] font-subheading">Our Vision</span>
//                 </div>
//                 <p className="text-2xl md:text-4xl font-black text-white leading-tight font-heading">
//                   To become India’s most respected conscious marketing agency, where brands grow with <span className="text-brand-gold">clarity, authenticity, and long-term impact.</span>
//                 </p>
//               </motion.div>

//             </div>
//           </div>
//         </section>

//         {/* ==========================================
//             3. CORE VALUES SECTION
//         ========================================== */}
//         <motion.section 
//           initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={staggerContainer}
//           className="mb-40"
//         >
//           <motion.div variants={scaleUp} className="mb-16">
//             <h2 className="text-4xl md:text-6xl font-black text-brand-dark font-heading">The Principles <br/><span className="text-brand-primary">We Build On.</span></h2>
//           </motion.div>

//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {coreValueCards.map((card, index) => {
//               const Icon = card.icon;
//               return (
//                 <motion.div 
//                   variants={scaleUp}
//                   key={index} 
//                   className={`${card.theme.bg} ${card.theme.border} p-10 rounded-[2.5rem] border transition-all duration-500 hover:-translate-y-2 flex flex-col group h-full shadow-sm hover:shadow-xl`}
//                 >
//                   <div className={`w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-8 shadow-sm`}>
//                     <Icon className={`w-6 h-6 ${card.theme.iconColor}`} />
//                   </div>
//                   <h3 className="text-2xl font-black text-brand-dark mb-1 font-heading">
//                     {card.title}
//                   </h3>
//                   <p className={`text-[11px] font-bold uppercase tracking-widest ${card.theme.iconColor} mb-5 font-subheading`}>
//                     {card.subtitle}
//                   </p>
//                   <p className="text-sm font-medium text-brand-dark/60 leading-relaxed font-body mt-auto">
//                     {card.desc}
//                   </p>
//                 </motion.div>
//               )
//             })}

//             {/* Value Closing Card */}
//             <motion.div 
//               variants={scaleUp}
//               className="bg-brand-dark p-10 rounded-[2.5rem] flex flex-col justify-center items-start group relative overflow-hidden"
//             >
//               <p className="text-2xl font-black text-white leading-tight font-heading mb-6 z-10">
//                 Engineering brand ecosystems designed for trust.
//               </p>
//               <Link to="/contact" className="text-xs font-bold uppercase tracking-widest text-brand-gold border-b border-brand-gold pb-1 hover:text-white hover:border-white transition-all font-subheading z-10">
//                 Let's talk scale
//               </Link>
//             </motion.div>
//           </div>
//         </motion.section>

//         {/* ==========================================
//             4. FOUNDER STORY SECTION
//         ========================================== */}
//         <motion.section 
//           initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer}
//           className="border-t border-brand-primary/10 pt-32 mb-20"
//         >
//           <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">

//             {/* Left: Heading */}
//             <div className="lg:col-span-5">
//               <motion.h2 variants={scaleUp} className="text-xs font-black uppercase tracking-[0.4em] text-brand-primary mb-8 font-subheading flex items-center">
//                  <span className="w-10 h-[2px] bg-brand-primary mr-4"></span>
//                  The Gap We Saw
//               </motion.h2>
//               <motion.h3 variants={scaleUp} className="text-4xl md:text-5xl lg:text-6xl font-black text-brand-dark leading-[1.05] font-heading tracking-tightest">
//                  Why we <br/> <span className="text-brand-primary italic">started.</span>
//               </motion.h3>
//             </div>

//             {/* Right: Content Story */}
//             <div className="lg:col-span-7">
//               <motion.div variants={scaleUp} className="space-y-8 font-body">
//                 <p className="text-xl md:text-2xl text-brand-dark font-medium leading-relaxed">
//                   TATTVAM emerged from observing a recurring problem across modern business growth: <span className="text-brand-primary">companies were investing in marketing activity without first building brand clarity.</span>
//                 </p>
//                 <p className="text-lg text-brand-dark/70 leading-loose font-medium">
//                   Content was being produced, websites were being launched, and campaigns were being run, but the brand underneath remained unclear. That insight shaped the foundation of TATTVAM. 
//                 </p>
//                 <p className="text-lg text-brand-dark/70 leading-loose font-medium">
//                   Brands do not fail because they lack effort. They fail because they lack positioning, coherence, and a system that connects identity, communication, technology, and growth.
//                 </p>

//                 {/* Closing Quote Box */}
//                 <div className="p-8 md:p-12 bg-white rounded-[2.5rem] border-2 border-brand-dark/5 shadow-2xl relative overflow-hidden group mt-12">
//                    <Quote className="absolute top-8 right-8 w-16 h-16 text-brand-primary opacity-5" />
//                    <p className="text-2xl md:text-3xl font-black text-brand-dark leading-tight font-heading relative z-10">
//                      “TATTVAM does not simply execute marketing tasks. <span className="text-brand-primary underline decoration-brand-gold decoration-4 underline-offset-8">It engineers brand ecosystems</span> designed for trust, clarity, and scale.”
//                    </p>
//                 </div>
//               </motion.div>
//             </div>

//           </div>
//         </motion.section>

//       </div>
//     </div>
//   );
// };

// export default About;

// import React from 'react';
// import { motion } from 'framer-motion';
// import { 
//   Target, 
//   Eye, 
//   ArrowRight,
//   CheckCircle2,
//   Workflow,
//   Zap,
//   LayoutTemplate,
//   TrendingUp,
//   MessageSquare,
//   Quote,
//   Compass,
//   Timer
// } from 'lucide-react';
// import { Link } from 'react-router-dom';
// import Navbar from './Navbar';

// const About = () => {
//   // ==========================================
//   // 🔥 ANIMATION VARIANTS
//   // ==========================================
//   const fadeInUp = {
//     hidden: { opacity: 0, y: 30 },
//     visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
//   };

//   const staggerContainer = {
//     hidden: { opacity: 0 },
//     visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
//   };

//   const coreValues = [
//     { title: "Clarity over Noise", tag: "Purposeful strategy over random activity.", img: "/2-1.png", span: "lg:col-span-3" },
//     { title: "Credibility over Hype", tag: "Trust built through substance, not exaggerated claims.", img: "/2-2.png", span: "lg:col-span-3" },
//     { title: "Consistency over Hacks", tag: "Systems outperform shortcuts over time.", img: "/2-3.png", span: "lg:col-span-2" },
//     { title: "Craft over Virality", tag: "Quality and depth matters more than trends.", img: "/2-4.png", span: "lg:col-span-2" },
//     { title: "Conscious Innovation", tag: "Technology and AI should be used with intent.", img: "/2-5.png", span: "lg:col-span-2" }
//   ];

//   return (
//     <div className="bg-brand-ivory min-h-screen font-sans text-zinc-900 overflow-x-hidden selection:bg-zinc-900 selection:text-white relative">

//       {/* Global Background Depth */}
//       <div className="fixed top-20 left-20 w-[60rem] h-[60rem] rounded-full bg-brand-primary/5 blur-[160px] pointer-events-none -z-10"></div>
//       <div className="fixed bottom-20 right-20 w-[60rem] h-[60rem] rounded-full bg-[#DCCBC1] opacity-[0.15] blur-[160px] pointer-events-none -z-10"></div>

//       <Navbar />

//       <main className="relative z-10 pt-40 pb-0">

//         {/* ==========================================
//             1. HERO & INTRO SECTION
//         ========================================== */}
//         <section className="px-6 lg:px-12 max-w-[1400px] mx-auto text-center relative mb-32">
//           <div className="absolute inset-x-0 -top-20 h-96 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white via-transparent to-transparent -z-10 opacity-60 blur-[100px]"></div>

//           <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="flex flex-col items-center">

//             <motion.h1 
//               variants={fadeInUp}
//               className="text-4xl md:text-6xl lg:text-[5.5rem] font-medium tracking-tighter leading-[1.1] text-zinc-900 mb-10"
//             >
//               <span className="block">TATTVAM means</span>
//               <span className="block text-[#C82021] italic py-1">essence, reality, and marketing</span>
//               <span className="block">with meaning.</span>
//             </motion.h1>

//             <motion.p 
//               variants={fadeInUp}
//               className="text-xl md:text-2xl text-zinc-500 font-medium leading-relaxed max-w-4xl mx-auto mb-10"
//             >
//               TATTVAM was created for brands that want more than visibility. It is built for businesses, institutions, and creators who seek clarity, authentic positioning, and systems that support long-term growth.
//             </motion.p>

//             <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row items-center gap-4">
//               <Link to="/contact" className="w-full sm:w-auto px-8 py-4 bg-zinc-900 text-white font-bold text-sm uppercase tracking-widest rounded-full hover:bg-zinc-800 transition-all flex items-center justify-center group shadow-xl">
//                 Book a Strategy Call <ArrowRight className="ml-3 w-4 h-4 group-hover:translate-x-1 transition-transform" />
//               </Link>
//               <Link to="/contact" className="w-full sm:w-auto px-8 py-4 bg-transparent border-2 border-zinc-900 text-zinc-900 font-bold text-sm uppercase tracking-widest rounded-full hover:bg-zinc-900 hover:text-white transition-all flex items-center justify-center">
//                 Start a Project
//               </Link>
//             </motion.div>
//           </motion.div>
//         </section>

//         {/* ==========================================
//             2 & 3. WHO WE ARE & WHY WE EXIST
//         ========================================== */}
//         <section className="px-6 lg:px-12 max-w-[1400px] mx-auto mb-40">
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
//             <motion.div 
//               initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
//               className="bg-white rounded-[2.5rem] p-10 md:p-14 shadow-sm border border-zinc-100 flex flex-col justify-center"
//             >
//               <span className="text-xs font-bold uppercase tracking-widest text-[#C82021] block mb-4">WHO WE ARE</span>
//               <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">A clarity-driven digital ecosystem builder.</h2>
//               <p className="text-zinc-500 text-lg leading-relaxed">
//                 TATTVAM is not a traditional marketing agency. It operates as a strategic growth partner that builds complete digital ecosystems. <br/><br/>
//                 We work at the intersection of strategy, branding, technology, and automation to create structured systems that drive trust, consistency, and scalable growth.
//               </p>
//             </motion.div>

//             <motion.div 
//               initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }}
//               className="bg-gradient-to-br from-zinc-900 to-zinc-800 text-white rounded-[2.5rem] p-10 md:p-14 shadow-xl border border-zinc-800 flex flex-col justify-center"
//             >
//               <span className="text-xs font-bold uppercase tracking-widest text-zinc-400 block mb-4">WHY TATTVAM EXISTS</span>
//               <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">The problem we solve.</h2>
//               <p className="text-zinc-300 text-lg leading-relaxed">
//                 Most brands today are active, but not effective. They create content, run campaigns, build websites, and adopt tools, yet growth remains inconsistent.<br/><br/>
//                 The issue is not effort, but the absence of clarity, positioning, and connected systems. TATTVAM exists to eliminate fragmentation and bring structure to how brands grow.
//               </p>
//             </motion.div>
//           </div>
//         </section>

//         {/* ==========================================
//             4. MISSION & VISION (Bento Style)
//         ========================================== */}
//         <section className="px-6 lg:px-12 max-w-[1400px] mx-auto mb-40">
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             <motion.div 
//               initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeInUp}
//               className="bg-gradient-to-b from-white to-[#F9F7F5] rounded-[2.5rem] p-10 md:p-14 shadow-[0_15px_60px_-15px_rgba(0,0,0,0.05)] border border-zinc-100 flex flex-col justify-between hover:shadow-xl transition-all duration-500"
//             >
//               <div className="w-16 h-16 bg-zinc-900 text-white rounded-2xl flex items-center justify-center mb-10 shadow-lg">
//                 <Target className="w-8 h-8" />
//               </div>
//               <div>
//                 <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">Our Mission</h2>
//                 <p className="text-zinc-500 text-lg font-medium leading-relaxed">
//                   To build brands that are not just seen, but trusted, remembered, and scaled through clarity, systems, and intelligent execution.
//                 </p>
//               </div>
//             </motion.div>

//             <motion.div 
//               initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeInUp} transition={{ delay: 0.2 }}
//               className="bg-white text-zinc-900 rounded-[2.5rem] p-10 md:p-14 shadow-[0_15px_60px_-15px_rgba(0,0,0,0.05)] border border-zinc-100 flex flex-col justify-between hover:shadow-xl transition-all duration-500"
//             >
//               <div className="w-16 h-16 bg-[#C82021] text-white rounded-2xl flex items-center justify-center mb-10 shadow-lg">
//                 <Eye className="w-8 h-8" />
//               </div>
//               <div>
//                 <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">Our Vision</h2>
//                 <p className="text-zinc-500 text-lg font-medium leading-relaxed">
//                   To become India’s most respected conscious marketing agency, where brands grow with clarity, authenticity, and long-term impact.
//                 </p>
//               </div>
//             </motion.div>
//           </div>
//         </section>

//         {/* ==========================================
//             5. CORE VALUES: THE 5 C's (MASONRY GRID)
//         ========================================== */}
//         <section className="px-6 lg:px-12 max-w-[1400px] mx-auto mb-40 relative">
//           <div className="text-center mb-16">
//             <span className="text-xs font-bold uppercase tracking-widest text-[#C82021] block mb-4">OUR PRINCIPLES</span>
//             <h2 className="text-5xl md:text-6xl font-medium tracking-tighter">The 5 C's of TATTVAM</h2>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
//             {coreValues.map((value, idx) => (
//               <motion.div 
//                 key={idx}
//                 initial={{ opacity: 0, y: 30 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ duration: 0.6, delay: idx * 0.1 }}
//                 className={`relative group overflow-hidden rounded-[2.5rem] h-[350px] shadow-lg ${value.span}`}
//               >
//                 <img 
//                   src={value.img} 
//                   alt={value.title} 
//                   className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
//                 />
//                 <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
//                 <div className="absolute inset-0 p-8 flex flex-col justify-end text-white z-10">
//                   <h3 className="text-2xl md:text-3xl font-bold tracking-tight mb-2">{value.title}</h3>
//                   <div className="w-12 h-1 bg-[#C82021] rounded-full mb-4 transform origin-left transition-all duration-300 group-hover:w-24"></div>
//                   <p className="text-zinc-300 text-sm md:text-base font-medium leading-relaxed max-w-sm">{value.tag}</p>
//                 </div>
//               </motion.div>
//             ))}
//           </div>
//         </section>

//         {/* ==========================================
//             6. THE FOUNDER STORY
//         ========================================== */}
//         <section className="mx-6 lg:mx-auto max-w-[1400px] mb-40 bg-zinc-950 text-white rounded-[3rem] p-10 md:p-20 relative overflow-hidden shadow-2xl">
//           <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-[#C82021] opacity-10 blur-[120px] rounded-full pointer-events-none"></div>

//           <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start relative z-10">
//             <div className="lg:col-span-5">
//               <Quote className="w-12 h-12 text-[#C82021] mb-6 opacity-80" />
//               <h2 className="text-5xl md:text-7xl font-medium tracking-tighter leading-tight mb-6">
//                 The gap <br /> <span className="text-[#C82021]">we saw.</span>
//               </h2>
//               <p className="text-zinc-400 text-xl leading-relaxed">
//                 TATTVAM emerged from observing a recurring problem across modern business growth.
//               </p>
//             </div>

//             <div className="lg:col-span-7 space-y-10 text-lg md:text-xl text-zinc-300 font-medium leading-relaxed">
//               <p>
//                 Companies were investing in marketing activity without building brand clarity first. Content was being produced, websites were being launched, and campaigns were being run, but the brand underneath remained unclear.
//               </p>
//               <p>
//                 This created weak positioning, inconsistent communication, and fragmented digital experiences.
//               </p>
//               <div className="p-8 md:p-10 border border-zinc-800 bg-zinc-900/50 rounded-[2rem] shadow-inner">
//                 <p className="text-white font-bold text-2xl md:text-3xl leading-snug">
//                   "Brands do not fail because they lack effort. They fail because they lack positioning, coherence, and a system that connects identity, communication, technology, and growth."
//                 </p>
//               </div>
//               <p>
//                 That insight shaped the foundation of TATTVAM.
//               </p>
//             </div>
//           </div>
//         </section>

//         {/* ==========================================
//             🔥 7. WHAT MAKES US DIFFERENT
//         ========================================== */}
//         <section className="px-6 lg:px-12 max-w-[1400px] mx-auto mb-40">
//           <div className="text-center max-w-4xl mx-auto mb-16">
//             <span className="text-xs font-bold uppercase tracking-widest text-[#C82021] block mb-4">WHAT MAKES US DIFFERENT</span>
//             <h2 className="text-5xl md:text-6xl lg:text-[5rem] font-medium tracking-tighter leading-tight text-zinc-900 mb-6">
//               Not services. <span className="text-[#C82021] italic">Systems.</span><br/>Speed with structure.
//             </h2>
//             <p className="text-zinc-500 text-lg md:text-xl font-medium leading-relaxed">
//               TATTVAM does not execute isolated marketing tasks. We design integrated digital ecosystems where everything works together as a single system.
//             </p>
//           </div>

//           {/* 4 Pillars Ecosystem Grid */}
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
//             {[
//               { title: "Brand Strategy", desc: "Defines direction", icon: Compass },
//               { title: "Storytelling", desc: "Builds perception", icon: MessageSquare },
//               { title: "Websites", desc: "Create experience", icon: LayoutTemplate },
//               { title: "Automation", desc: "Enables scale", icon: Zap }
//             ].map((item, idx) => (
//               <motion.div 
//                 key={idx}
//                 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: idx * 0.1 }}
//                 className="bg-white rounded-[2rem] p-8 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.05)] border border-zinc-100 hover:shadow-xl transition-all group"
//               >
//                 <div className="w-14 h-14 bg-brand-ivory rounded-2xl flex items-center justify-center mb-6 group-hover:bg-[#C82021] transition-colors duration-300">
//                   <item.icon className="w-7 h-7 text-zinc-900 group-hover:text-white transition-colors duration-300" />
//                 </div>
//                 <h3 className="text-xl font-bold tracking-tight mb-2">{item.title}</h3>
//                 <p className="text-zinc-500 font-medium">{item.desc}</p>
//               </motion.div>
//             ))}
//           </div>

//           {/* 🔥 48h High-Impact Animated Speed Banner */}
//           <motion.div 
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: true, amount: 0.4 }}
//             variants={{
//               hidden: { opacity: 0, y: 40 },
//               visible: { 
//                 opacity: 1, y: 0, 
//                 transition: { duration: 0.8, ease: "easeOut", staggerChildren: 0.2 } 
//               }
//             }}
//             className="bg-zinc-950 text-white rounded-[3rem] p-10 md:p-16 shadow-2xl relative overflow-hidden flex flex-col lg:flex-row items-center gap-12 lg:gap-20 group"
//           >
//             {/* CSS for Shimmer Animation */}
//             <style>{`
//               @keyframes shimmer {
//                 0% { transform: translateX(-150%) skewX(-15deg); }
//                 50%, 100% { transform: translateX(200%) skewX(-15deg); }
//               }
//             `}</style>

//             {/* Breathing Red Glow */}
//             <motion.div 
//               animate={{ scale: [1, 1.15, 1], opacity: [0.15, 0.35, 0.15] }}
//               transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
//               className="absolute top-1/2 left-0 -translate-y-1/2 w-[30rem] h-[30rem] bg-[#C82021] blur-[120px] rounded-full pointer-events-none"
//             ></motion.div>

//             {/* Shimmer Light Sweep */}
//             <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-[shimmer_4s_infinite] pointer-events-none z-0"></div>

//             {/* Huge Floating 48h Typography */}
//             <div className="lg:w-1/3 flex justify-center relative z-10">
//               <motion.div 
//                 animate={{ y: [-8, 8, -8] }}
//                 transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
//                 className="text-[8rem] md:text-[11rem] font-black tracking-tighter leading-none text-transparent bg-clip-text bg-gradient-to-br from-white via-zinc-200 to-zinc-600 drop-shadow-[0_15px_30px_rgba(200,32,33,0.2)] select-none"
//               >
//                 48h
//               </motion.div>
//             </div>

//             {/* Content Context */}
//             <div className="lg:w-2/3 relative z-10 text-center lg:text-left">

//               <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/10 rounded-full text-sm font-bold tracking-wide mb-6 backdrop-blur-sm border border-white/10 shadow-lg">
//                 <motion.div animate={{ rotate: 360 }} transition={{ duration: 5, ease: "linear", repeat: Infinity }}>
//                   <Timer className="w-4 h-4 text-[#C82021]" />
//                 </motion.div>
//                 Clarity-first execution
//               </motion.div>

//               <motion.h3 variants={fadeInUp} className="text-2xl md:text-3xl font-medium leading-relaxed mb-6">
//                 We can design and launch a complete, conversion-focused website within <strong className="text-white font-bold relative inline-block">48 hours<span className="absolute -bottom-1 left-0 w-full h-1 bg-[#C82021]/80 rounded-full"></span></strong>, without compromising on structure, positioning, or user experience.
//               </motion.h3>

//               <motion.p variants={fadeInUp} className="text-zinc-400 text-lg border-l-4 border-[#C82021] pl-6 py-2 bg-gradient-to-r from-[#C82021]/5 to-transparent">
//                 Speed is not achieved by cutting corners. It is achieved by having a clear system, defined process, and execution precision.
//               </motion.p>

//             </div>
//           </motion.div>

//         </section>

//         {/* ==========================================
//             8. APPROACH (How we build)
//         ========================================== */}
//         <section className="px-6 lg:px-12 max-w-[1400px] mx-auto mb-40 text-center">
//           <span className="text-xs font-bold uppercase tracking-widest text-[#C82021] block mb-4">OUR PROCESS</span>
//           <h2 className="text-5xl md:text-6xl font-medium tracking-tighter mb-16">How we build</h2>

//           <div className="grid grid-cols-1 md:grid-cols-5 gap-4 lg:gap-6 relative">
//             <div className="hidden md:block absolute top-[40px] left-10 right-10 h-0.5 bg-zinc-200 -z-10"></div>

//             {[
//               { num: "1", title: "Strategy", desc: "Define positioning, audience, and direction.", icon: Target },
//               { num: "2", title: "Identity", desc: "Create messaging and communication systems.", icon: MessageSquare },
//               { num: "3", title: "Experience", desc: "Design website and digital touchpoints.", icon: LayoutTemplate },
//               { num: "4", title: "Automation", desc: "Implement AI and workflow systems.", icon: Workflow },
//               { num: "5", title: "Scale", desc: "Optimize and grow the ecosystem.", icon: TrendingUp }
//             ].map((step, idx) => (
//               <motion.div 
//                 key={idx}
//                 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: idx * 0.1 }}
//                 className="flex flex-col items-center bg-white p-8 rounded-[2rem] shadow-sm border border-zinc-100 hover:shadow-xl transition-all relative group"
//               >
//                 <div className="w-20 h-20 rounded-full bg-brand-ivory border-4 border-white shadow-md flex items-center justify-center mb-6 relative z-10 group-hover:bg-[#C82021] group-hover:text-white transition-colors duration-300">
//                   <step.icon className="w-8 h-8" />
//                 </div>
//                 <h3 className="text-xl font-bold tracking-tight mb-2 text-zinc-900">{step.title}</h3>
//                 <p className="text-sm text-zinc-500 font-medium">{step.desc}</p>
//               </motion.div>
//             ))}
//           </div>
//         </section>

//         {/* ==========================================
//             9 & 10. CLOSING & FINAL CTA
//         ========================================== */}
//         <section className="px-6 lg:px-12 max-w-[1400px] mx-auto pb-32 text-center relative">
//           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[500px] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#C82021]/5 via-transparent to-transparent -z-10 blur-3xl pointer-events-none"></div>

//           <motion.div 
//             initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
//             className="flex flex-col items-center justify-center border border-zinc-200/60 bg-white/50 backdrop-blur-md rounded-[3rem] p-12 md:p-24 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)]"
//           >
//             <Zap className="w-12 h-12 text-[#C82021] mb-8" />
//             <h2 className="text-4xl md:text-6xl font-medium tracking-tighter mb-6 text-zinc-900">
//               Built for clarity. <br className="hidden md:block"/> Designed for scale.
//             </h2>
//             <p className="text-zinc-500 text-lg md:text-xl font-medium max-w-2xl mx-auto mb-10 leading-relaxed">
//               TATTVAM does not simply deliver marketing. It engineers clarity-driven brand ecosystems designed for trust, structure, and long-term growth.<br/><br/>
//               If your business has the product, capability, or knowledge but lacks a structured growth system, TATTVAM helps turn scattered effort into a focused digital ecosystem.
//             </p>
//             <h3 className="text-2xl font-bold text-zinc-900 mb-8">Ready to build with clarity?</h3>

//             <div className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center">
//               <Link to="/contact" className="w-full sm:w-auto px-10 py-4 bg-zinc-900 text-white font-bold text-sm uppercase tracking-widest rounded-full hover:bg-[#C82021] transition-colors flex items-center justify-center group shadow-xl">
//                 Book a Strategy Call <ArrowRight className="ml-3 w-4 h-4 group-hover:translate-x-1 transition-transform" />
//               </Link>
//               <Link to="/contact" className="w-full sm:w-auto px-10 py-4 bg-white border-2 border-zinc-900 text-zinc-900 font-bold text-sm uppercase tracking-widest rounded-full hover:bg-zinc-100 transition-colors flex items-center justify-center">
//                 Start a Project
//               </Link>
//             </div>
//           </motion.div>
//         </section>

//       </main>
//     </div>
//   );
// };

// export default About;

import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  Target,
  Eye,
  ArrowRight,
  Workflow,
  Zap,
  LayoutTemplate,
  TrendingUp,
  MessageSquare,
  Quote,
  Compass,
  Timer,
  Sparkles
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from './Navbar';
import Breadcrumbs from './Breadcrumbs';

const About = () => {
  const { scrollYProgress } = useScroll();
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);

  const containerReveal = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.3 }
    }
  };

  const itemReveal = {
    hidden: { opacity: 0, y: 40, filter: 'blur(10px)' },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { duration: 1, ease: [0.22, 1, 0.36, 1] }
    }
  };

  const coreValues = [
    { title: "Clarity over Noise", tag: "Purposeful strategy over random activity.", color: "from-blue-500/20 to-transparent", icon: Compass, iconColor: "#3B82F6" },
    { title: "Credibility over Hype", tag: "Trust built through substance, not exaggerated claims.", color: "from-[#C82021]/20 to-transparent", icon: Target, iconColor: "#C82021" },
    { title: "Consistency over Hacks", tag: "Systems outperform shortcuts over time.", color: "from-amber-500/20 to-transparent", icon: Workflow, iconColor: "#F59E0B" },
    { title: "Craft over Virality", tag: "Quality and depth matters more than trends.", color: "from-emerald-500/20 to-transparent", icon: LayoutTemplate, iconColor: "#10B981" },
    { title: "Conscious Innovation", tag: "Technology and AI should be used with intent.", color: "from-purple-500/20 to-transparent", icon: Zap, iconColor: "#8B5CF6" }
  ];

  return (
    <div className="bg-brand-ivory min-h-screen font-sans text-zinc-900 overflow-x-hidden selection:bg-[#C82021] selection:text-white relative">

      {/* Dynamic Background Elements */}
      <motion.div
        style={{ y: backgroundY }}
        className="fixed inset-0 pointer-events-none -z-10"
      >
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-[#C82021]/5 blur-[120px]" />
        <div className="absolute bottom-[10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-zinc-900/[0.03] blur-[100px]" />
      </motion.div>

      <Navbar />

      <main className="relative z-10 pt-28 sm:pt-36">

        {/* 1. HERO SECTION */}
        <section className="px-4 sm:px-6 lg:px-12 max-w-[1440px] mx-auto text-left mb-12 sm:mb-16 md:mb-24">
          <Breadcrumbs className="justify-start mb-6" />
          <motion.div
            initial="hidden" animate="visible" variants={containerReveal}
            className="flex flex-col items-center"
          >
            <motion.div variants={itemReveal} className="flex items-center gap-2 px-4 py-2 bg-zinc-100 rounded-full mb-8 border border-zinc-200/50">
              <Sparkles className="w-4 h-4 text-[#C82021]" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-600">The Essence of Growth</span>
            </motion.div>

            <motion.h1
              variants={itemReveal}
              className="text-3xl sm:text-5xl md:text-7xl lg:text-[5.5rem] font-bold tracking-tight leading-[1.1] sm:leading-[1] text-zinc-900 mb-8 sm:mb-12 text-center"
            >
              TATTVAM means <br />
              <span className="relative inline-block text-[#C82021]">
                Essence, Reality, and Marketing
                <svg className="absolute -bottom-2 left-0 w-full h-3 text-[#C82021]/20" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0 5 Q 25 0 50 5 T 100 5" fill="none" stroke="currentColor" strokeWidth="2" />
                </svg>
              </span>
            </motion.h1>

            <motion.p
              variants={itemReveal}
              className="text-base sm:text-xl md:text-2xl text-zinc-500 font-medium leading-relaxed max-w-3xl mx-auto mb-8 sm:mb-12 text-center"
            >
              A strategic growth partner for brands, institutions, and creators seeking <span className="text-zinc-900 font-semibold">authentic positioning</span> and systems for long-term scale.
            </motion.p>

            <motion.div variants={itemReveal} className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
              <Link to="/contact" className="px-8 sm:px-10 py-4 sm:py-5 bg-zinc-900 text-white font-bold text-xs sm:text-sm uppercase tracking-widest rounded-full hover:bg-[#C82021] transition-all duration-500 shadow-2xl group flex items-center">
                Book Strategy <ArrowRight className="ml-2 sm:ml-3 w-4 h-4 group-hover:translate-x-2 transition-transform" />
              </Link>
              <Link to="/contact" className="px-8 sm:px-10 py-4 sm:py-5 bg-white text-zinc-900 border border-zinc-200 font-bold text-xs sm:text-sm uppercase tracking-widest rounded-full hover:border-zinc-900 transition-all duration-500 flex items-center group">
                Start a Project
              </Link>
            </motion.div>
          </motion.div>
        </section>


        {/* 3. WHO & WHY */}
        <section className="px-4 sm:px-6 lg:px-12 max-w-[1440px] mx-auto mb-12 sm:mb-16 md:mb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8">
            <motion.div
              initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
              className="lg:col-span-7 bg-white rounded-[2rem] sm:rounded-[3rem] p-6 sm:p-10 md:p-16 shadow-[0_20px_80px_-20px_rgba(0,0,0,0.05)] border border-zinc-100 flex flex-col justify-center relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                <Workflow className="w-40 h-40" />
              </div>
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#C82021] mb-3 sm:mb-4 block">WHO WE ARE</span>
              <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4 sm:mb-6 leading-tight">A clarity-driven digital ecosystem builder.</h2>
              <p className="text-zinc-500 text-base sm:text-lg leading-relaxed max-w-2xl">
                TATTVAM is a strategic growth partner and not a traditional agency. We build complete digital ecosystems by merging <span className="text-zinc-900 font-bold">strategy, branding, technology, and automation</span> to drive trust, consistency, and scalable growth.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
              className="lg:col-span-5 bg-zinc-900 text-white rounded-[2rem] sm:rounded-[3rem] p-6 sm:p-10 md:p-14 flex flex-col justify-center relative overflow-hidden group shadow-2xl"
            >
              <div className="absolute bottom-0 right-0 w-64 h-64 bg-[#C82021] blur-[120px] opacity-20 group-hover:opacity-40 transition-opacity" />
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#C82021] mb-3 sm:mb-4 block">WHY TATTVAM EXISTS?</span>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight mb-4 sm:mb-6">The problem we solve</h2>
              <p className="text-zinc-400 text-base sm:text-lg leading-relaxed relative z-10">
                Most brands are active but ineffective , with inconsistent growth due to <span className="text-white">fragmented efforts</span>. TATTVAM brings structure to brand growth by eliminating this fragmentation.
              </p>
            </motion.div>
          </div>
        </section>

        {/* 4. MISSION & VISION */}
        <section className="px-4 sm:px-6 lg:px-12 max-w-[1440px] mx-auto mb-12 sm:mb-16 md:mb-24 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          <motion.div
            whileHover={{ y: -10 }}
            className="p-1 border border-zinc-200/60 rounded-[2.2rem] sm:rounded-[3.5rem] bg-gradient-to-br from-zinc-100 to-white shadow-xl"
          >
            <div className="bg-white h-full rounded-[2rem] sm:rounded-[3.2rem] p-6 sm:p-10 md:p-12 flex flex-col items-center text-center">
              <div className="w-14 h-14 sm:w-18 sm:h-18 bg-zinc-900 text-white rounded-2xl sm:rounded-3xl flex items-center justify-center mb-5 sm:mb-8 rotate-3 shadow-lg shrink-0">
                <Target className="w-7 h-7 sm:w-9 sm:h-9" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4 tracking-tight">Mission</h3>
              <p className="text-zinc-500 text-base sm:text-lg font-medium leading-relaxed">
                To build brands that are not just seen, but trusted, remembered, and scaled through <span className="text-zinc-900 font-bold">clarity, systems, and intelligent execution.</span>
              </p>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ y: -10 }}
            className="p-1 border border-zinc-200/60 rounded-[2.2rem] sm:rounded-[3.5rem] bg-gradient-to-br from-zinc-100 to-white shadow-xl"
          >
            <div className="bg-white h-full rounded-[2rem] sm:rounded-[3.2rem] p-6 sm:p-10 md:p-12 flex flex-col items-center text-center">
              <div className="w-14 h-14 sm:w-18 sm:h-18 bg-[#C82021] text-white rounded-2xl sm:rounded-3xl flex items-center justify-center mb-5 sm:mb-8 -rotate-3 shadow-lg shrink-0">
                <Eye className="w-7 h-7 sm:w-9 sm:h-9" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4 tracking-tight">Vision</h3>
              <p className="text-zinc-500 text-base sm:text-lg font-medium leading-relaxed">
                To become India’s most respected <span className="text-zinc-900 font-bold">conscious marketing agency</span> where brands grow with clarity, authenticity, and long-term impact.
              </p>
            </div>
          </motion.div>
        </section>

        {/* 🔥 5. THE 5 C'S (Mobile Horizontal Scrollable) */}
        <section className="px-4 sm:px-6 lg:px-12 max-w-[1440px] mx-auto mb-12 sm:mb-16 md:mb-24">
          <div className="text-center mb-8 sm:mb-14">
            <motion.span
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
              className="text-[10px] font-black uppercase tracking-[0.4em] text-[#C82021] mb-2 sm:mb-3 block"
            >
              Core Principles
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-4"
            >
              The 5 C's of Essence
            </motion.h2>
            <div className="w-20 sm:w-24 h-1.5 bg-[#C82021] mx-auto rounded-full" />
          </div>

          <div className="flex md:hidden items-center justify-end gap-1 text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-3 pr-1">
            <span>Swipe horizontal</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#C82021]" />
          </div>

          <motion.div
            variants={containerReveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="flex md:grid overflow-x-auto md:overflow-visible gap-4 sm:gap-6 snap-x snap-mandatory scrollbar-none pb-4 -mx-4 px-4 sm:mx-0 sm:px-0 md:grid-cols-3 lg:grid-cols-5"
          >
            {coreValues.map((val, idx) => (
              <motion.div
                key={idx}
                variants={itemReveal}
                whileHover={{ y: -10, transition: { duration: 0.3 } }}
                className="flex-none w-[75vw] sm:w-[280px] md:w-auto snap-center bg-white border border-zinc-100 rounded-[2rem] sm:rounded-[2.5rem] p-6 sm:p-8 flex flex-col items-center text-center shadow-[0_10px_40px_-15px_rgba(0,0,0,0.05)] relative overflow-hidden group"
              >
                {/* Gradient Background Decoration */}
                <div className={`absolute inset-0 bg-gradient-to-b ${val.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                <div
                  className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center mb-4 sm:mb-6 relative z-10 shadow-sm"
                  style={{ backgroundColor: `${val.iconColor}10` }}
                >
                  <val.icon className="w-7 h-7 sm:w-8 sm:h-8" style={{ color: val.iconColor }} />
                </div>

                <h3 className="text-xl sm:text-2xl font-bold tracking-tight mb-2 sm:mb-3 relative z-10">{val.title}</h3>
                <p className="text-zinc-500 text-xs sm:text-sm font-medium leading-relaxed relative z-10">{val.tag}</p>

                {/* Corner Accent */}
                <div className="absolute top-4 right-4 text-[10px] font-black text-zinc-300 group-hover:text-[#C82021]/30 transition-colors">0{idx + 1}</div>
              </motion.div>
            ))}
          </motion.div>
        </section>


        {/* 6. FOUNDER STORY */}
        <section className="px-4 sm:px-6 lg:px-12 max-w-[1440px] mx-auto mb-12 sm:mb-16 md:mb-24">
          <div className="bg-zinc-950 text-white rounded-[2rem] sm:rounded-[4rem] p-6 sm:p-12 md:p-20 relative overflow-hidden shadow-2xl">
            <motion.div
              animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
              transition={{ duration: 8, repeat: Infinity }}
              className="absolute -top-40 -right-40 w-[60rem] h-[60rem] bg-[#C82021] rounded-full blur-[160px]"
            />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center relative z-10">
              <div>
                <Quote className="w-10 h-10 sm:w-14 sm:h-14 text-[#C82021] mb-4 sm:mb-8" />
                <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.1] mb-4 sm:mb-6">
                  The gap <br /> <span className="text-[#C82021]">we saw.</span>
                </h2>
              </div>
              <div className="space-y-4 sm:space-y-6">
                <p className="text-zinc-400 text-base sm:text-lg leading-relaxed">
                  TATTVAM was founded on the insight that companies often invest in marketing without first building brand clarity, leading to weak positioning, inconsistent communication, and fragmented experiences.
                </p>
                <div className="p-5 sm:p-7 border-l-4 border-[#C82021] bg-white/5 rounded-2xl">
                  <p className="text-base sm:text-xl font-medium leading-snug">
                    "Brands fail due to a lack of positioning, coherence, and a system connecting identity, communication, technology, and growth, not a lack of effort."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7. WHAT MAKES US DIFFERENT */}
        <section className="px-4 sm:px-6 lg:px-12 max-w-[1440px] mx-auto mb-12 sm:mb-16 md:mb-24">
          <div className="text-center max-w-4xl mx-auto mb-8 sm:mb-14">
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#C82021] block mb-2 sm:mb-3">WHAT MAKES US DIFFERENT</span>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-4 sm:mb-6 leading-tight italic">Not services. Systems. Speed with structure.</h2>
            <p className="text-zinc-500 text-base sm:text-lg leading-relaxed">TATTVAM designs integrated digital ecosystems where strategy, storytelling, websites, and automation work as a single system, unlike isolated marketing tasks.</p>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-zinc-900 text-white rounded-[2rem] sm:rounded-[3rem] p-6 sm:p-10 md:p-14 flex flex-col lg:flex-row items-center gap-6 lg:gap-12"
          >
            <div className="lg:w-1/3 text-6xl sm:text-8xl md:text-[10rem] font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-white to-zinc-600">48h</div>
            <div className="lg:w-2/3">
              <h3 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4">Execution Precision</h3>
              <p className="text-zinc-400 text-base sm:text-lg border-l-4 border-[#C82021] pl-4 sm:pl-6 py-2 leading-relaxed">We focus on clarity-first execution with speed, able to design and launch a complete, conversion-focused website within 48 hours. This speed comes from a clear system, defined process, and execution precision, not by cutting corners.</p>
            </div>
          </motion.div>
        </section>


        {/* 8. APPROACH (How we build - Mobile Horizontal Scrollable) */}
        <section className="px-4 sm:px-6 lg:px-12 max-w-[1440px] mx-auto mb-12 sm:mb-16 md:mb-24 text-center">
          <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#C82021] block mb-2 sm:mb-3">APPROACH</span>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-8 sm:mb-14">How we build</h2>

          <div className="flex md:hidden items-center justify-end gap-1 text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-3 pr-1">
            <span>Swipe horizontal</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#C82021]" />
          </div>

          <div className="flex overflow-x-auto md:overflow-visible md:flex-wrap justify-start md:justify-center gap-4 sm:gap-6 snap-x snap-mandatory scrollbar-none pb-4 -mx-4 px-4 sm:mx-0 sm:px-0">
            {[
              { title: "Strategy", icon: Target, bg: "bg-blue-50" },
              { title: "Identity", icon: MessageSquare, bg: "bg-red-50" },
              { title: "Experience", icon: LayoutTemplate, bg: "bg-amber-50" },
              { title: "Automation", icon: Workflow, bg: "bg-emerald-50" },
              { title: "Scale", icon: TrendingUp, bg: "bg-purple-50" }
            ].map((step, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -15, scale: 1.05 }}
                className="flex-none w-[60vw] sm:w-[220px] md:flex-1 md:min-w-[170px] snap-center bg-white border border-zinc-100 p-6 sm:p-8 rounded-[2rem] sm:rounded-[2.5rem] shadow-sm hover:shadow-2xl transition-all duration-500 flex flex-col items-center group"
              >
                <div className={`w-14 h-14 sm:w-20 sm:h-20 ${step.bg} rounded-full flex items-center justify-center mb-5 sm:mb-7 group-hover:scale-110 transition-transform shrink-0`}>
                  <step.icon className="w-6 h-6 sm:w-9 sm:h-9 text-zinc-900" />
                </div>
                <span className="text-[10px] sm:text-xs font-black text-[#C82021] mb-1 sm:mb-2">STEP 0{idx + 1}</span>
                <h3 className="text-lg sm:text-2xl font-bold tracking-tight">{step.title}</h3>
              </motion.div>
            ))}
          </div>
        </section>

        {/* FINAL CTA SECTION */}
        <section className="px-4 sm:px-6 lg:px-12 max-w-[1440px] mx-auto pb-24 sm:pb-40 relative z-30">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative bg-zinc-900 rounded-[2.5rem] sm:rounded-[5rem] p-8 sm:p-16 md:p-32 text-center overflow-hidden shadow-2xl"
          >
            <div className="absolute inset-0 bg-black/20 pointer-events-none" />
            <Zap className="w-12 h-12 sm:w-16 sm:h-16 text-[#C82021] mx-auto mb-6 sm:mb-10 animate-pulse relative z-10" />
            <h2 className="text-3xl sm:text-5xl md:text-7xl font-bold text-white tracking-tight mb-6 sm:mb-8 relative z-10">
              Built for clarity. <br /> Designed for scale.
            </h2>
            <p className="text-zinc-400 text-base sm:text-xl md:text-2xl max-w-6xl mx-auto mb-8 sm:mb-12 relative z-10">
              TATTVAM engineers clarity-driven brand ecosystems for trust, structure, and long-term growth, going beyond simple marketing delivery. <br className="hidden sm:block" />If your business has the product/capability but lacks a structured growth system, TATTVAM converts scattered effort into a focused digital ecosystem.
            </p>

            <div className="flex flex-wrap justify-center gap-4 sm:gap-6 relative z-40">
              <Link
                to="/contact"
                className="inline-block px-8 sm:px-12 py-4 sm:py-6 bg-[#C82021] text-white font-bold rounded-full hover:scale-110 transition-transform shadow-xl uppercase tracking-widest text-[10px] sm:text-xs cursor-pointer pointer-events-auto"
              >
                Book Strategy Call
              </Link>
              <Link
                to="/contact"
                className="inline-block px-8 sm:px-12 py-4 sm:py-6 bg-white text-zinc-900 font-bold rounded-full hover:bg-zinc-100 transition-all shadow-xl uppercase tracking-widest text-[10px] sm:text-xs cursor-pointer pointer-events-auto"
              >
                Start a Project
              </Link>
            </div>
          </motion.div>
        </section>

      </main>
    </div>
  );
};

export default About;