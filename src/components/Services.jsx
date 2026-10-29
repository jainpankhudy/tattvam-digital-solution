// import React, { useState } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import { Swiper, SwiperSlide } from 'swiper/react';
// import { Navigation, EffectCoverflow, Autoplay } from 'swiper/modules';
// import { Target, Code, PenTool, Bot, MessageCircle, X, ArrowRight, ChevronLeft, ChevronRight, Layers, Workflow } from 'lucide-react';

// // Swiper Styles
// import 'swiper/css';
// import 'swiper/css/effect-coverflow';
// import 'swiper/css/navigation';

// const baseServicesData = [
//   {
//     title: "Brand Strategy & Positioning",
//     category: "Strategy",
//     desc: "We define what your brand stands for, how it should be perceived, and how it should communicate in a crowded digital environment. This includes brand foundations, positioning, messaging, audience clarity, and strategic direction.",
//     icon: Target,
//     color: "from-blue-600 to-indigo-800",
//     image: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1000&auto=format&fit=crop",
//     deliverables: ["Brand positioning", "Messaging framework", "Voice & tone direction", "Audience clarity", "Brand architecture", "Narrative strategy"]
//   },
//   {
//     title: "Identity & Comm Systems",
//     category: "Identity",
//     desc: "A brand is not only how it looks, but how consistently and intelligently it communicates. We help shape the verbal and visual identity that makes the business recognisable and credible.",
//     icon: Layers,
//     color: "from-purple-600 to-fuchsia-900",
//     image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=1000&auto=format&fit=crop",
//     deliverables: ["Website copy direction", "Visual consistency", "Messaging pillars", "Brand guidelines", "Content tone system", "Comm templates"]
//   },
//   {
//     title: "Website Design & Development",
//     category: "Web Architecture",
//     desc: "We build conversion-focused websites that present the brand clearly, strengthen trust, and create a better user journey from first impression to inquiry.",
//     icon: Code,
//     color: "from-zinc-800 to-black",
//     image: "https://images.unsplash.com/photo-1507238692062-810ce5c898de?q=80&w=1000&auto=format&fit=crop",
//     deliverables: ["Website strategy", "UX & wireframing", "UI design", "Landing pages", "Conversion messaging", "Responsive dev"]
//   },
//   {
//     title: "Storytelling & Content Systems",
//     category: "Content",
//     desc: "Content should not exist as random output. We build storytelling systems that make content purposeful, consistent, and aligned with the brand’s long-term positioning.",
//     icon: PenTool,
//     color: "from-brand-primary to-blue-900",
//     image: "https://images.unsplash.com/photo-1542435503-956c469947f6?q=80&w=1000&auto=format&fit=crop",
//     deliverables: ["Content strategy", "Social frameworks", "Reels & carousel", "Storytelling themes", "Brand hooks", "Editorial planning"]
//   },
//   {
//     title: "AI Automation & Bots",
//     category: "Efficiency",
//     desc: "TATTVAM uses AI where it creates clarity, speed, and scale. We design automation systems that improve workflows, audience experience, and operational efficiency.",
//     icon: Bot,
//     color: "from-emerald-600 to-teal-900",
//     image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1000&auto=format&fit=crop",
//     deliverables: ["Chatbot integration", "Lead qualification", "Conversational AI", "Internal automation", "Smart response", "Assisted flows"]
//   },
//   {
//     title: "WhatsApp Business Systems",
//     category: "Messaging",
//     desc: "For brands using WhatsApp as a serious business channel, we design structured messaging systems that improve communication, nurture leads, and support conversions.",
//     icon: MessageCircle,
//     color: "from-orange-500 to-amber-700",
//     image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1000&auto=format&fit=crop",
//     deliverables: ["Journey design", "Automated flows", "Customer systems", "Lead nurturing", "CRM logic", "Conversational setup"]
//   },
//   {
//     title: "Digital Growth Ecosystems",
//     category: "Ecosystem",
//     desc: "This is where strategy, website, content, automation, and brand communication come together. We create an end-to-end system so growth does not depend on scattered effort.",
//     icon: Workflow,
//     color: "from-rose-600 to-red-900",
//     image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1000&auto=format&fit=crop",
//     deliverables: ["End-to-end planning", "Funnel mapping", "Platform integration", "Brand alignment", "Long-term structure", "Growth tracking"]
//   }
// ];

// // Double array for seamless infinite looping
// const servicesData = [...baseServicesData, ...baseServicesData];

// const Services = () => {
//   const [selectedService, setSelectedService] = useState(null);

//   return (
//     <div className="bg-brand-ivory min-h-screen pt-32 pb-24 font-sans relative overflow-x-hidden">
      
//       {/* --- HEADER (FIXED TYPOGRAPHY) --- */}
//       <div className="max-w-7xl mx-auto px-6 mb-12 text-center lg:text-left">
//         <div className="inline-block border-l-4 border-brand-primary pl-6 mb-6">
//           <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-brand-primary mb-3">Service Ecosystem</h2>
//           {/* Removed uppercase, improved line-height and font-sizing for readability */}
//           <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-brand-dark tracking-tight leading-[1.1] max-w-4xl">
//             Integrated services for brands that want <br className="hidden md:block"/> 
//             <span className="text-brand-primary">structure, clarity, & scale.</span>
//           </h1>
//         </div>
//         <p className="text-lg md:text-xl text-brand-dark/70 font-medium font-body leading-relaxed max-w-3xl lg:ml-7 mt-4">
//           TATTVAM combines brand strategy, digital execution, and intelligent automation into one connected growth system. Each service is designed to strengthen how a brand is understood, experienced, and scaled.
//         </p>
//       </div>

//       {/* --- CAROUSEL WRAPPER (FIXED DEPTH/STRETCH) --- */}
//       <div className="w-full relative mt-16">
//         <Swiper
//           effect={'coverflow'}
//           grabCursor={true}
//           centeredSlides={true}
//           loop={true} 
//           speed={800} 
//           autoplay={{
//             delay: 3000, 
//             disableOnInteraction: false, 
//             pauseOnMouseEnter: true, 
//           }}
//           slidesPerView={'auto'} // Keeps the dynamic card logic
//           coverflowEffect={{
//             rotate: 5, // Reduced rotation for a flatter, cleaner look
//             stretch: 0, // Normal spacing between cards
//             depth: 120, // REDUCED DEPTH: prevents side cards from shrinking too much
//             modifier: 2, // Smooth scaling
//             slideShadows: false,
//           }}
//           navigation={{ nextEl: '.next-btn-static', prevEl: '.prev-btn-static' }}
//           modules={[EffectCoverflow, Navigation, Autoplay]}
//           className="w-full !overflow-visible py-12" 
//         >
//           {servicesData.map((service, index) => (
//             <SwiperSlide 
//               key={index} 
//               style={{ width: '320px' }} // Precise width for consistency
//               className="shrink-0 pt-16 pb-8" // Padding prevents cut-offs
//             >
//               <motion.div 
//                 onClick={() => setSelectedService(service)}
//                 className={`relative w-full h-[400px] md:h-[440px] rounded-[2.5rem] bg-gradient-to-br ${service.color} cursor-pointer shadow-xl group flex flex-col justify-end p-8 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2`}
//               >
//                 {/* POP-OUT IMAGE */}
//                 <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-[85%] h-[200px] md:h-[220px] z-20 transition-transform duration-500 group-hover:scale-105">
//                   <img 
//                     src={service.image} 
//                     alt={service.title}
//                     className="w-full h-full object-cover rounded-3xl shadow-[0_20px_40px_-10px_rgba(0,0,0,0.5)] border-4 border-white/20 bg-brand-dark"
//                   />
//                 </div>

//                 {/* CARD CONTENT */}
//                 <div className="relative z-10 text-center mt-auto">
//                   <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white/60 mb-2">{service.category}</p>
//                   {/* line-clamp-2 prevents long titles from breaking layout */}
//                   <h3 className="text-xl md:text-2xl font-black text-white uppercase tracking-tight leading-tight mb-6 line-clamp-2">
//                     {service.title}
//                   </h3>
//                   <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center mx-auto border border-white/30 group-hover:bg-white group-hover:text-brand-dark transition-all duration-300 shadow-lg">
//                     <ArrowRight className="w-5 h-5 text-white group-hover:text-brand-dark" />
//                   </div>
//                 </div>

//                 {/* MASK / TEXTURE */}
//                 <div className="absolute inset-0 opacity-10 pointer-events-none rounded-[2.5rem] bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
//               </motion.div>
//             </SwiperSlide>
//           ))}
//         </Swiper>

//         {/* --- NAVIGATION BUTTONS --- */}
//         <div className="flex justify-center items-center space-x-8 mt-6 pb-12 relative z-30">
//           <button className="prev-btn-static w-14 h-14 rounded-full border-2 border-brand-dark/20 flex items-center justify-center text-brand-dark hover:bg-brand-primary hover:text-white hover:border-brand-primary transition-all shadow-sm active:scale-95 cursor-pointer">
//             <ChevronLeft className="w-6 h-6" />
//           </button>
//           <button className="next-btn-static w-14 h-14 rounded-full border-2 border-brand-dark/20 flex items-center justify-center text-brand-dark hover:bg-brand-primary hover:text-white hover:border-brand-primary transition-all shadow-sm active:scale-95 cursor-pointer">
//             <ChevronRight className="w-6 h-6" />
//           </button>
//         </div>
//       </div>

//       {/* --- DETAIL OVERLAY (Disney Reveal) --- */}
//       <AnimatePresence>
//         {selectedService && (
//           <motion.div 
//             initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
//             className="fixed inset-0 z-[100] bg-brand-dark/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-8 overflow-y-auto"
//           >
//             <motion.div 
//               initial={{ scale: 0.9, y: 30 }} animate={{ scale: 1, y: 0 }}
//               className="max-w-5xl w-full bg-white rounded-[3rem] overflow-hidden relative shadow-2xl grid grid-cols-1 md:grid-cols-2 my-auto"
//             >
//               <button onClick={() => setSelectedService(null)} className="absolute top-6 right-6 z-30 w-10 h-10 bg-brand-dark text-white rounded-full flex items-center justify-center hover:rotate-90 transition-transform">
//                 <X className="w-5 h-5" />
//               </button>

//               <div className={`bg-gradient-to-br ${selectedService.color} p-12 items-center justify-center hidden md:flex`}>
//                 <img src={selectedService.image} className="w-full aspect-square object-cover rounded-3xl shadow-2xl rotate-3" alt="" />
//               </div>

//               <div className="p-8 md:p-12 flex flex-col justify-center bg-white">
//                 <span className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-primary mb-3 block">{selectedService.category}</span>
//                 <h3 className="text-3xl md:text-4xl font-black text-brand-dark uppercase mb-4 leading-none tracking-tighter">{selectedService.title}</h3>
//                 <p className="text-brand-dark/70 font-medium mb-8 leading-relaxed text-sm md:text-base">{selectedService.desc}</p>
                
//                 <div className="space-y-4">
//                   <p className="text-[10px] font-black uppercase tracking-widest text-brand-gold border-b border-brand-gold/20 pb-2">Deliverables</p>
//                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-3">
//                     {selectedService.deliverables.map((item, i) => (
//                       <div key={i} className="flex items-start space-x-2 text-brand-dark font-bold text-[10px] md:text-[11px] uppercase">
//                         <div className="w-1.5 h-1.5 rounded-full bg-brand-primary mt-1 shrink-0"></div>
//                         <span className="leading-snug">{item}</span>
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               </div>
//             </motion.div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// };

// export default Services;


import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import { 
  ArrowRight, 
  ChevronLeft, 
  ChevronRight, 
  Workflow,
  Palette,
  Megaphone,
  Share2,
  Video,
  LayoutTemplate,
  X
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from './Navbar';
import Breadcrumbs from './Breadcrumbs';

// Swiper Styles
import 'swiper/css';
import 'swiper/css/navigation';

// ==========================================
// 🔥 EXACTLY 6 SERVICES DATA
// ==========================================
const servicesData = [
  {
    title: "Automation & Funnels",
    category: "Efficiency",
    desc: "Build smart systems that automate workflows, capture leads, and streamline customer journeys.",
    icon: Workflow,
    color: "from-blue-600 to-indigo-800",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop",
    subcategories: [
      { name: "CRM Integration", detail: "Connect your tools and manage customer data efficiently." },
      { name: "Lead Funnels", detail: "Design structured funnels to capture and convert leads." },
      { name: "WhatsApp Automation", detail: "Automate conversations and build seamless communication flows." }
    ]
  },
  {
    title: "Brand Identity & Print",
    category: "Visual Identity",
    desc: "Create a strong visual identity that builds recognition and trust across all touchpoints.",
    icon: Palette,
    color: "from-purple-600 to-fuchsia-900",
    image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=1000&auto=format&fit=crop",
    subcategories: [
      { name: "Brand Guidelines", detail: "Define rules for consistent brand usage." },
      { name: "Logo Design", detail: "Create a distinctive and memorable brand mark." },
      { name: "Color Palette & Typography", detail: "Define visual language and style system." },
      { name: "Brochures & Flyers", detail: "Design informative and promotional documents." },
      { name: "Business Cards", detail: "Professional identity for offline networking." },
      { name: "Posters", detail: "High-impact visual communication designs." }
    ]
  },
  {
    title: "Marketing & Ad Creatives",
    category: "Performance",
    desc: "Design high-performing creatives that drive attention, engagement, and conversions.",
    icon: Megaphone,
    color: "from-orange-500 to-amber-700",
    image: "https://images.unsplash.com/photo-1542435503-956c469947f6?q=80&w=1000&auto=format&fit=crop",
    subcategories: [
      { name: "Ad Creatives", detail: "Visuals designed specifically for paid campaigns." },
      { name: "Campaign Design", detail: "Creative direction for complete marketing campaigns." },
      { name: "Funnel Visuals", detail: "Design assets aligned with marketing funnel stages." },
      { name: "Offer Creatives", detail: "Promotional creatives focused heavily on conversions." }
    ]
  },
  {
    title: "Social Media Creatives",
    category: "Engagement",
    desc: "Build a consistent and engaging presence across social platforms to grow your audience.",
    icon: Share2,
    color: "from-pink-600 to-rose-900",
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1000&auto=format&fit=crop",
    subcategories: [
      { name: "Instagram Posts", detail: "Daily content visuals perfectly aligned with brand." },
      { name: "Story Designs", detail: "Short-form visual content to drive daily engagement." },
      { name: "Carousel Designs", detail: "Structured multi-slide storytelling posts." },
      { name: "Content Templates", detail: "Reusable and scalable formats for consistency." },
      { name: "Ad Creatives", detail: "Performance-focused visuals for social media ads." }
    ]
  },
  {
    title: "Video & Motion Content",
    category: "Motion",
    desc: "Create dynamic video content that captures attention and communicates your message clearly.",
    icon: Video,
    color: "from-rose-600 to-red-900",
    image: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=1000&auto=format&fit=crop",
    subcategories: [
      { name: "Promotional Videos", detail: "High-quality brand and product-focused videos." },
      { name: "Motion Graphics", detail: "Animated visuals for better, engaging storytelling." },
      { name: "Instagram Reels", detail: "Short-form vertical content for viral social growth." },
      { name: "YouTube Shorts", detail: "Short vertical videos for massive reach and engagement." },
      { name: "Ad Videos", detail: "Video creatives optimized specifically for ad platforms." }
    ]
  },
  {
    title: "Website UI/UX Design",
    category: "Digital Experience",
    desc: "Design modern, user-focused interfaces that improve brand experience and drive conversions.",
    icon: LayoutTemplate,
    color: "from-zinc-800 to-black",
    image: "https://images.unsplash.com/photo-1507238692062-810ce5c898de?q=80&w=1000&auto=format&fit=crop",
    subcategories: [
      { name: "Full Website Design", detail: "Complete, scalable website design systems." },
      { name: "Landing Pages", detail: "High-performance, conversion-focused page design." },
      { name: "Dashboard UI", detail: "Clean, intuitive, and functional admin interfaces." },
      { name: "Mobile UI", detail: "Flawlessly optimized interfaces for mobile users." },
      { name: "Wireframes & Prototyping", detail: "Structure and test user experience before development." }
    ]
  }
];

const Services = () => {
  const [selectedService, setSelectedService] = useState(null);

  return (
    <div className="bg-brand-ivory min-h-screen pt-24 sm:pt-32 pb-16 sm:pb-24 font-sans relative overflow-x-hidden selection:bg-zinc-900 selection:text-white">
      
      <Navbar />

      {/* --- HEADER --- */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-6 sm:mb-8 text-left relative z-10">
        <Breadcrumbs className="mb-6 justify-start" />
        <div className="inline-block border-l-4 border-[#C82021] pl-4 sm:pl-6 mb-4 sm:mb-6">
          <h2 className="text-[10px] sm:text-[11px] font-black uppercase tracking-[0.4em] text-[#C82021] mb-2 sm:mb-3">Service Ecosystem</h2>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-zinc-900 tracking-tight leading-[1.1] max-w-4xl">
            Services built for <br className="hidden md:block"/> 
            <span className="text-[#C82021]">clarity and scale.</span>
          </h1>
        </div>
        <p className="text-base sm:text-lg md:text-xl text-zinc-600 font-medium font-body leading-relaxed max-w-3xl lg:ml-7 mt-2 sm:mt-4 mb-6 sm:mb-8">
          We design systems, not just services. TATTVAM combines strategy, digital execution, and automation into one connected growth system.
        </p>
        <div className="lg:ml-7 flex flex-wrap gap-4 justify-center lg:justify-start">
          <Link to="/contact" className="inline-flex items-center px-6 sm:px-8 py-3.5 sm:py-4 bg-zinc-900 text-white font-bold text-xs sm:text-sm uppercase tracking-widest rounded-full hover:bg-[#C82021] transition-colors shadow-xl hover:scale-105 active:scale-95 group duration-300">
            Book a Strategy Call <ArrowRight className="ml-2 sm:ml-3 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </div>
      </div>

      {/* --- HORIZONTAL SLIDER WRAPPER --- */}
      <div className="w-full relative mt-12 sm:mt-20 z-10 px-4 sm:px-6 lg:px-12 max-w-[1400px] mx-auto">
        
        <Swiper
          grabCursor={true}
          centeredSlides={false}
          loop={false}
          speed={600}
          spaceBetween={20} 
          slidesPerView={'auto'} 
          breakpoints={{
            640: { spaceBetween: 28 },
            1024: { spaceBetween: 32 }
          }}
          navigation={{ nextEl: '.next-btn-static', prevEl: '.prev-btn-static' }}
          modules={[Navigation, Autoplay]}
          className="w-full !overflow-visible pt-16 sm:pt-24 pb-4" 
        >
          {servicesData.map((service, index) => (
            <SwiperSlide 
              key={index} 
              style={{ width: 'min(310px, 80vw)' }} 
              className="shrink-0" 
            >
              {/* RESTORED POP-OUT CARD DESIGN */}
              <div 
                onClick={() => setSelectedService(service)}
                className={`relative w-full h-[350px] sm:h-[400px] md:h-[440px] rounded-[2rem] sm:rounded-[2.5rem] bg-gradient-to-br ${service.color} cursor-pointer shadow-[0_10px_20px_-5px_rgba(0,0,0,0.1)] group flex flex-col justify-end p-5 sm:p-8 transition-all duration-300 hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.3)] hover:-translate-y-2`}
              >
                {/* POP-OUT IMAGE */}
                <div className="absolute -top-12 sm:-top-16 left-1/2 -translate-x-1/2 w-[86%] h-[160px] sm:h-[200px] md:h-[220px] z-20 transition-transform duration-300 group-hover:scale-105">
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-full object-cover rounded-2xl sm:rounded-3xl shadow-xl border-[3px] border-white/10 bg-zinc-900 transition-all duration-300"
                  />
                  <div className="absolute inset-0 bg-white/10 blur-xl -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl"></div>
                </div>

                {/* CARD CONTENT */}
                <div className="relative z-10 text-center mt-auto">
                  <p className="text-[9px] sm:text-[10px] font-black uppercase tracking-[0.3em] text-white/60 mb-2 sm:mb-3 group-hover:text-white/90 transition-colors duration-300">{service.category}</p>
                  <h3 className="text-lg sm:text-xl md:text-2xl font-black text-white uppercase tracking-tight leading-tight mb-6 sm:mb-8 line-clamp-2 drop-shadow-md">
                    {service.title}
                  </h3>
                  <div className="w-12 h-12 sm:w-14 sm:h-14 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center mx-auto border border-white/20 group-hover:bg-white group-hover:text-zinc-900 transition-all duration-300 shadow-xl">
                    <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 text-white group-hover:text-zinc-900 transition-colors duration-300" />
                  </div>
                </div>

                {/* MASK / TEXTURE */}
                <div className="absolute inset-0 opacity-10 pointer-events-none rounded-[2rem] sm:rounded-[2.5rem] bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] group-hover:opacity-20 transition-opacity duration-300"></div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* --- NAVIGATION BUTTONS (BOTTOM CENTER) --- */}
        <div className="flex justify-center items-center space-x-6 mt-6 sm:mt-8 pb-8 sm:pb-12 relative z-30">
          <button className="prev-btn-static w-12 h-12 sm:w-14 sm:h-14 bg-white rounded-full border border-zinc-200 flex items-center justify-center text-zinc-900 hover:bg-[#C82021] hover:text-white hover:border-[#C82021] transition-all shadow-sm active:scale-95 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed">
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
          <button className="next-btn-static w-12 h-12 sm:w-14 sm:h-14 bg-white rounded-full border border-zinc-200 flex items-center justify-center text-zinc-900 hover:bg-[#C82021] hover:text-white hover:border-[#C82021] transition-all shadow-sm active:scale-95 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed">
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </div>
      </div>

      {/* --- DETAIL OVERLAY (Modal) --- */}
      <AnimatePresence>
        {selectedService && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-zinc-900/95 backdrop-blur-xl flex items-center justify-center p-3 sm:p-6 md:p-8 overflow-y-auto"
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="max-w-5xl w-full bg-white rounded-[2rem] sm:rounded-[3rem] overflow-hidden relative shadow-2xl grid grid-cols-1 md:grid-cols-2 my-auto max-h-[90vh] overflow-y-auto"
            >
              <button onClick={() => setSelectedService(null)} className="absolute top-4 right-4 sm:top-6 sm:right-6 z-30 w-9 h-9 sm:w-10 sm:h-10 bg-zinc-900 text-white rounded-full flex items-center justify-center hover:bg-[#C82021] hover:rotate-90 transition-all shadow-lg cursor-pointer duration-300">
                <X className="w-5 h-5" />
              </button>

              <div className={`bg-gradient-to-br ${selectedService.color} p-8 sm:p-12 items-center justify-center hidden md:flex relative overflow-hidden`}>
                <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
                <img src={selectedService.image} className="w-full aspect-square object-cover rounded-3xl shadow-2xl rotate-3 relative z-10" alt={selectedService.title} />
              </div>

              <div className="p-6 sm:p-8 md:p-12 flex flex-col justify-center bg-white relative z-10">
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#C82021] mb-2 sm:mb-3 block">{selectedService.category}</span>
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-black text-zinc-900 uppercase mb-3 sm:mb-4 leading-none tracking-tighter">{selectedService.title}</h3>
                <p className="text-zinc-500 font-medium mb-6 sm:mb-8 leading-relaxed text-xs sm:text-sm md:text-base border-b border-zinc-100 pb-6 sm:pb-8">{selectedService.desc}</p>
                
                <div className="space-y-4">
                  <p className="text-[10px] sm:text-[11px] font-black uppercase tracking-widest text-zinc-400 mb-3 sm:mb-4">Core Deliverables</p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 sm:gap-y-6">
                    {selectedService.subcategories.map((sub, i) => (
                      <div key={i} className="flex items-start space-x-3 text-left">
                        <div className="w-2 h-2 rounded-full bg-[#C82021] mt-1.5 shrink-0 shadow-sm"></div>
                        <div>
                          <h4 className="font-bold text-zinc-900 text-xs sm:text-sm md:text-[13px] uppercase tracking-wide mb-1 leading-snug">{sub.name}</h4>
                          <p className="text-[10px] sm:text-[11px] md:text-xs text-zinc-500 font-medium leading-relaxed">{sub.detail}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 sm:mt-10 pt-6 sm:pt-8 border-t border-zinc-100">
                   <Link to="/contact" onClick={() => setSelectedService(null)} className="w-max inline-flex items-center text-xs sm:text-sm font-bold text-zinc-900 border-b-2 border-[#C82021] pb-1 hover:text-[#C82021] transition-colors duration-300">
                     Discuss this service <ArrowRight className="ml-2 w-4 h-4" />
                   </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default Services;