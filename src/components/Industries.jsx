import React from 'react';
import { motion } from 'framer-motion';
import { 
  Cpu, BookOpen, UserCheck, MessageSquare, 
  Rocket, ArrowRight, CheckCircle2, Zap
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Industries = () => {
  const scaleUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.25, 1, 0.5, 1] } }
  };

  const industries = [
    {
      id: "01",
      title: "Tech-driven businesses",
      desc: "For SaaS, AI, and automation-led businesses that need sharp positioning, digital clarity, and systems to support scale.",
      icon: Cpu,
      img: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070&auto=format&fit=crop"
    },
    {
      id: "02",
      title: "Knowledge platforms",
      desc: "For educational institutions and scholars that need thoughtful communication and a strong digital identity.",
      icon: BookOpen,
      img: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=2070&auto=format&fit=crop"
    },
    {
      id: "03",
      title: "Personal brands",
      desc: "For creators and founders who want to turn visibility into a credible, structured brand ecosystem.",
      icon: UserCheck,
      img: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=2071&auto=format&fit=crop"
    },
    {
      id: "04",
      title: "WhatsApp automation",
      desc: "For businesses building conversational commerce, chatbot engagement, and messaging-based journeys.",
      icon: MessageSquare,
      img: "https://images.unsplash.com/photo-1611746872915-64382b5c76da?q=80&w=2070&auto=format&fit=crop"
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
    <div className="bg-brand-ivory min-h-screen pt-32 pb-24 font-sans selection:bg-brand-primary selection:text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 xl:px-24">
        
        {/* ==========================================
            1. HERO SECTION (Punchy & Airy)
        ========================================== */}
        <motion.section 
          initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
          className="mb-32 md:mb-48 border-l-2 border-brand-primary/20 pl-8 md:pl-12"
        >
          <motion.div variants={scaleUp} className="inline-block px-4 py-1.5 rounded-full bg-brand-primary/5 border border-brand-primary/10 mb-8">
            <span className="text-[10px] uppercase tracking-[0.4em] text-brand-primary font-black">Target Sectors</span>
          </motion.div>
          <motion.h1 variants={scaleUp} className="text-6xl sm:text-7xl lg:text-9xl font-black text-brand-dark leading-[0.85] tracking-tightest mb-12 font-heading uppercase">
            Who we <br/> <span className="text-brand-primary">build for.</span>
          </motion.h1>
          <motion.p variants={scaleUp} className="text-xl md:text-2xl text-brand-dark/60 leading-relaxed font-body max-w-3xl font-light">
            TATTVAM works with ambitious brands who value <span className="text-brand-dark font-semibold italic">structure over noise</span> and long-term depth over fragmented execution.
          </motion.p>
        </motion.section>

        {/* ==========================================
            2. INDUSTRIES ALTERNATING LIST
        ========================================== */}
        <section className="space-y-32 md:space-y-48 mb-48">
          {industries.map((item, i) => (
            <motion.div 
              key={i}
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={scaleUp}
              className={`flex flex-col ${i % 2 !== 0 ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-12 lg:gap-24`}
            >
              {/* Image Side */}
              <div className="w-full md:w-1/2 relative group">
                <div className="absolute inset-0 bg-brand-primary/10 rounded-[3rem] -rotate-3 group-hover:rotate-0 transition-transform duration-700"></div>
                <div className="relative aspect-[4/3] rounded-[3rem] overflow-hidden border border-brand-dark/5 shadow-2xl">
                  <img src={item.img} alt={item.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100" />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/40 to-transparent"></div>
                </div>
                <div className="absolute top-8 right-8 w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-xl border border-brand-ivory">
                  <item.icon className="w-6 h-6 text-brand-primary" />
                </div>
              </div>

              {/* Text Side */}
              <div className="w-full md:w-1/2">
                <span className="text-brand-primary font-black text-sm font-heading mb-4 block tracking-widest opacity-30">
                  {item.id} /
                </span>
                <h2 className="text-4xl md:text-5xl font-black text-brand-dark mb-6 leading-tight font-heading uppercase tracking-tighter">
                  {item.title}
                </h2>
                <p className="text-lg md:text-xl text-brand-dark/60 leading-relaxed font-body font-medium mb-10">
                  {item.desc}
                </p>
                <div className="w-20 h-1 bg-brand-gold/30"></div>
              </div>
            </motion.div>
          ))}
        </section>

        {/* ==========================================
            3. QUALIFICATION BLOCK (Advertising360 Signature Card)
        ========================================== */}
        <motion.section 
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={scaleUp}
          className="relative bg-brand-dark rounded-[4rem] p-10 md:p-20 overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.4)]"
        >
          {/* Background Detail */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-primary/10 rounded-full blur-[100px]"></div>
          
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-brand-gold mb-8">The Fit Test</h2>
              <h3 className="text-5xl md:text-6xl font-black text-white leading-none tracking-tighter uppercase font-heading">
                Is this <br/> <span className="text-brand-primary italic">for you?</span>
              </h3>
              <p className="mt-8 text-brand-ivory/50 text-lg font-body">
                We work best when the intent is clear and the ambition is serious.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {[
                "Already have a product, expertise, or platform",
                "Want strategic clarity, not just content output",
                "Ready to invest in serious brand growth",
                "Need a system, not isolated marketing tasks"
              ].map((text, idx) => (
                <div key={idx} className="flex items-center space-x-4 p-6 bg-white/5 rounded-3xl border border-white/10 hover:bg-white/10 transition-colors">
                  <CheckCircle2 className="w-6 h-6 text-brand-gold shrink-0" />
                  <span className="text-brand-ivory text-sm md:text-base font-semibold font-body tracking-wide">{text}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* ==========================================
            4. FINAL CTA
        ========================================== */}
        <section className="pt-48 text-center">
           <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={scaleUp}>
              <h2 className="text-5xl md:text-7xl font-black text-brand-dark mb-12 font-heading uppercase tracking-tighter leading-none">
                 Let's build <br/> <span className="text-brand-primary italic">your ecosystem.</span>
              </h2>
              <Link to="/contact" className="inline-flex items-center px-12 py-5 bg-brand-primary text-white font-bold text-xs uppercase tracking-[0.2em] rounded-full hover:bg-brand-dark transition-all shadow-2xl group">
                 Start a Conversation <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-2 transition-transform" />
              </Link>
           </motion.div>
        </section>

      </div>
    </div>
  );
};

export default Industries;