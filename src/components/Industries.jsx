import React from 'react';
import { motion } from 'framer-motion';
import { 
  Cpu, BookOpen, UserCheck, MessageSquare, 
  Rocket, ArrowRight, CheckCircle2, Zap
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Breadcrumbs from './Breadcrumbs';

const Industries = () => {
  const scaleUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.25, 1, 0.5, 1] } }
  };

  const industries = [
    {
      id: "01",
      title: "Tech, AI & SaaS Startups",
      desc: "For tech founders who need to turn complex code into clear, compelling value propositions.",
      icon: Cpu,
      img: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070&auto=format&fit=crop"
    },
    {
      id: "02",
      title: "Academic Institutions",
      desc: "For universities, research centers, and colleges seeking to modernize their identity and attract global talent.",
      icon: BookOpen,
      img: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2070&auto=format&fit=crop"
    },
    {
      id: "03",
      title: "Founders & Creators",
      desc: "For leaders building high-authority personal brands, podcasts, and digital ecosystems.",
      icon: UserCheck,
      img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070&auto=format&fit=crop"
    },
    {
      id: "04",
      title: "Automation & Services",
      desc: "For high-ticket service companies ready to digitize client intake and operational workflows.",
      icon: MessageSquare,
      img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop"
    },
    {
      id: "05",
      title: "Aerospace & Deep-tech",
      desc: "For engineering firms that need a sophisticated, trustworthy, and future-facing brand presence.",
      icon: Rocket,
      img: "https://images.unsplash.com/photo-1517976487492-5750f3195933?q=80&w=2070&auto=format&fit=crop"
    }
  ];

  return (
    <div className="bg-brand-ivory min-h-screen pt-24 sm:pt-32 pb-24 font-sans selection:bg-brand-primary selection:text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 xl:px-24">
        
        {/* ==========================================
            1. HERO SECTION
        ========================================== */}
        <motion.section 
          initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
          className="mb-20 sm:mb-32 md:mb-48 border-l-2 border-brand-primary/20 pl-4 sm:pl-8 md:pl-12"
        >
          <Breadcrumbs className="mb-6" />
          <motion.div variants={scaleUp} className="inline-block px-3 sm:px-4 py-1.5 rounded-full bg-brand-primary/5 border border-brand-primary/10 mb-6 sm:mb-8">
            <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.4em] text-brand-primary font-black">Target Sectors</span>
          </motion.div>
          <motion.h1 variants={scaleUp} className="text-4xl sm:text-7xl lg:text-9xl font-black text-brand-dark leading-[0.9] sm:leading-[0.85] tracking-tightest mb-8 sm:mb-12 font-heading uppercase">
            Who we <br/> <span className="text-brand-primary">build for.</span>
          </motion.h1>
          <motion.p variants={scaleUp} className="text-base sm:text-xl md:text-2xl text-brand-dark/60 leading-relaxed font-body max-w-3xl font-light">
            TATTVAM works with ambitious brands who value <span className="text-brand-dark font-semibold italic">structure over noise</span> and long-term depth over fragmented execution.
          </motion.p>
        </motion.section>

        {/* ==========================================
            2. INDUSTRIES ALTERNATING LIST
        ========================================== */}
        <section className="space-y-20 sm:space-y-32 md:space-y-48 mb-24 sm:mb-48">
          {industries.map((item, i) => (
            <motion.div 
              key={i}
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={scaleUp}
              className={`flex flex-col ${i % 2 !== 0 ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-8 lg:gap-24`}
            >
              {/* Image Side */}
              <div className="w-full md:w-1/2 relative group">
                <div className="absolute inset-0 bg-brand-primary/10 rounded-[2rem] sm:rounded-[3rem] -rotate-3 group-hover:rotate-0 transition-transform duration-700"></div>
                <div className="relative aspect-[4/3] rounded-[2rem] sm:rounded-[3rem] overflow-hidden border border-brand-dark/5 shadow-2xl">
                  <img src={item.img} alt={item.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100" />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/40 to-transparent"></div>
                </div>
                <div className="absolute top-4 right-4 sm:top-8 sm:right-8 w-12 h-12 sm:w-16 sm:h-16 bg-white rounded-full flex items-center justify-center shadow-xl border border-brand-ivory">
                  <item.icon className="w-5 h-5 sm:w-6 sm:h-6 text-brand-primary" />
                </div>
              </div>

              {/* Text Side */}
              <div className="w-full md:w-1/2">
                <span className="text-brand-primary font-black text-xs sm:text-sm font-heading mb-3 sm:mb-4 block tracking-widest opacity-30">
                  {item.id} /
                </span>
                <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-brand-dark mb-4 sm:mb-6 leading-tight font-heading uppercase tracking-tighter">
                  {item.title}
                </h2>
                <p className="text-base sm:text-lg md:text-xl text-brand-dark/60 leading-relaxed font-body font-medium mb-6 sm:mb-10">
                  {item.desc}
                </p>
                <div className="w-16 sm:w-20 h-1 bg-brand-gold/30"></div>
              </div>
            </motion.div>
          ))}
        </section>

        {/* ==========================================
            3. QUALIFICATION BLOCK (Advertising360 Signature Card)
        ========================================== */}
        <motion.section 
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={scaleUp}
          className="relative bg-brand-dark rounded-[2.5rem] sm:rounded-[4rem] p-6 sm:p-10 md:p-20 overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.4)]"
        >
          {/* Background Detail */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-primary/10 rounded-full blur-[100px]"></div>
          
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div>
              <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-brand-gold mb-4 sm:mb-8">The Fit Test</h2>
              <h3 className="text-3xl sm:text-5xl md:text-6xl font-black text-white leading-none tracking-tighter uppercase font-heading">
                Is this <br/> <span className="text-brand-primary italic">for you?</span>
              </h3>
              <p className="mt-4 sm:mt-8 text-brand-ivory/50 text-base sm:text-lg font-body">
                We work best when the intent is clear and the ambition is serious.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:gap-4">
              {[
                "Already have a product, expertise, or platform",
                "Want strategic clarity, not just content output",
                "Ready to invest in serious brand growth",
                "Need a system, not isolated marketing tasks"
              ].map((text, idx) => (
                <div key={idx} className="flex items-center space-x-3 sm:space-x-4 p-4 sm:p-6 bg-white/5 rounded-2xl sm:rounded-3xl border border-white/10 hover:bg-white/10 transition-colors">
                  <CheckCircle2 className="w-5 h-5 sm:w-6 sm:h-6 text-brand-gold shrink-0" />
                  <span className="text-brand-ivory text-xs sm:text-sm md:text-base font-semibold font-body tracking-wide">{text}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* ==========================================
            4. FINAL CTA
        ========================================== */}
        <section className="pt-24 sm:pt-48 text-center">
           <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={scaleUp}>
              <h2 className="text-3xl sm:text-5xl md:text-7xl font-black text-brand-dark mb-8 sm:mb-12 font-heading uppercase tracking-tighter leading-none">
                 Let's build <br/> <span className="text-brand-primary italic">your ecosystem.</span>
              </h2>
              <Link to="/contact" className="inline-flex items-center px-8 sm:px-12 py-4 sm:py-5 bg-brand-primary text-white font-bold text-[10px] sm:text-xs uppercase tracking-[0.2em] rounded-full hover:bg-brand-dark transition-all shadow-2xl group">
                 Start a Conversation <ArrowRight className="ml-2 sm:ml-3 w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-2 transition-transform" />
              </Link>
           </motion.div>
        </section>

      </div>
    </div>
  );
};

export default Industries;