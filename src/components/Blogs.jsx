import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { ArrowRight, ArrowLeft, Clock, Share2, Bookmark, Quote as QuoteIcon, BookOpen, Check } from 'lucide-react';
import Navbar from './Navbar';
import Breadcrumbs from './Breadcrumbs';

// ==========================================
// 🔥 FULL 5 BLOGS DATA
// ==========================================
const blogsData = [
  {
    id: 1,
    title: "Why Do Most Brands Look Premium But Feel Forgettable?",
    excerpt: "Because aesthetics are no longer a differentiator. Clarity is. In 2026, building a 'good-looking' brand is easier than ever...",
    readTime: "4 min read",
    category: "Branding",
    date: "June 2026",
    content: (
      <div className="space-y-8">
        <p className="text-xl md:text-2xl font-medium text-zinc-800 leading-relaxed">
          In 2026, building a “good-looking” brand is easier than ever. 
          A clean logo. Minimal colors. Cinematic reels. Modern typography. AI-generated content. Everything looks polished. <br/><br/>
          And yet, most brands are instantly forgettable. Why?
        </p>

        <div className="border-l-4 border-[#C82021] pl-8 py-4 my-10">
           <QuoteIcon className="text-[#C82021] mb-4 w-8 h-8 opacity-40" />
           <p className="text-2xl md:text-3xl font-black text-zinc-900 tracking-tight leading-tight italic">
             "Aesthetics are no longer a differentiator. <span className="text-[#C82021]">Clarity is.</span>"
           </p>
        </div>

        <section>
          <h3 className="text-2xl font-black text-zinc-900 mb-4 uppercase tracking-tighter">The Problem With Modern Branding</h3>
          <p className="text-lg text-zinc-600 leading-relaxed mb-4">
            Most businesses today are building brands from the outside. They focus on how the feed looks, what trend is working, which style feels premium, and what competitors are doing. But very few ask the deeper question: <em>“What does this brand actually stand for?”</em>
          </p>
          <p className="text-lg text-zinc-600 leading-relaxed">
            That’s where most branding collapses. A brand without a clear essence becomes a collection of visuals—not an identity.
          </p>
        </section>

        <section className="bg-zinc-900 text-white p-8 md:p-10 rounded-[2rem] my-10 shadow-lg">
           <h3 className="text-xl font-bold mb-4 text-[#C82021]">Premium Is No Longer Rare</h3>
           <p className="text-zinc-300 leading-relaxed mb-4">
             A few years ago, good design alone could create an impact. Today, everyone has access to templates, everyone uses similar aesthetics, and everyone follows the same trends. As a result, brands begin to blend into each other.
           </p>
           <p className="text-zinc-300 leading-relaxed font-bold">
             Consumers may notice the design, but they don’t remember the brand. And in a world driven by attention overload, being forgettable is dangerous.
           </p>
        </section>

        <section>
          <h3 className="text-2xl font-black text-zinc-900 mb-4 uppercase tracking-tighter">The Real Reason People Remember Brands</h3>
          <p className="text-lg text-zinc-600 leading-relaxed mb-4">
            People remember brands that feel clear. Not loud. Not over-designed. <strong>Clear.</strong>
          </p>
          <p className="text-lg text-zinc-600 leading-relaxed">
            The strongest brands communicate who they are, what they believe, why they exist, and how they are different—without confusion. That clarity creates trust. And trust creates long-term relevance.
          </p>
        </section>

        <section>
          <h3 className="text-2xl font-black text-zinc-900 mb-4 uppercase tracking-tighter">The Shift Businesses Need to Make</h3>
          <p className="text-lg text-zinc-600 leading-relaxed mb-4">
            Instead of asking: <em>“How do we look premium?”</em> Businesses should ask: What is our real identity? Why should people trust us? What do we want to be remembered for?
          </p>
        </section>

        <div className="mt-12 p-8 bg-[#C82021]/5 border border-[#C82021]/20 rounded-2xl">
          <h4 className="text-xs font-black text-[#C82021] mb-2 uppercase tracking-[0.2em]">Tattvam Perspective</h4>
          <p className="text-lg font-bold text-zinc-800 leading-snug">
            Design matters. Strategy matters. But before all of that, a brand must understand its own essence. When clarity becomes the foundation, marketing stops feeling forced—and starts becoming memorable.
          </p>
        </div>
      </div>
    )
  },
  {
    id: 2,
    title: "When Should a Business Rebrand?",
    excerpt: "Most businesses think rebranding begins with dissatisfaction. But real rebranding starts much earlier...",
    readTime: "3 min read",
    category: "Strategy",
    date: "May 2026",
    content: (
      <div className="space-y-8">
        <p className="text-xl md:text-2xl font-medium text-zinc-800 leading-relaxed">
          Most businesses think rebranding begins with dissatisfaction. A new logo. A better website. A more modern Instagram feed.<br/><br/>
          But real rebranding starts much earlier. It begins when a business no longer feels aligned with the identity it is presenting to the world.
        </p>

        <section>
          <h3 className="text-2xl font-black text-zinc-900 mt-10 mb-4 uppercase tracking-tighter">It's Not About "Looking Different"</h3>
          <p className="text-lg text-zinc-600 leading-relaxed">
            One of the biggest misconceptions around rebranding is that it is purely visual. In reality, rebranding is about repositioning perception. A logo may change. Colors may evolve. But the real question is: <em>“Does the current brand still represent who the business has become?”</em>
          </p>
        </section>

        <section>
           <h3 className="text-2xl font-black text-zinc-900 mt-10 mb-6 uppercase tracking-tighter">Signs a Business Needs Rebranding</h3>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
             {[
               { t: "1. Generic Feel", d: "Your brand looks professional but communicates nothing unique." },
               { t: "2. Evolved Audience", d: "Your communication no longer resonates with your maturing target market." },
               { t: "3. Outgrown Identity", d: "What worked for a small local startup won't work for a premium global business." },
               { t: "4. Inconsistency", d: "Different tone on every platform indicates no solid brand foundation." },
               { t: "5. Wrong Audience", d: "Attracting low-quality leads because of unclear positioning." }
             ].map((item, i) => (
               <div key={i} className="p-6 border border-zinc-200 rounded-2xl bg-zinc-50 shadow-sm">
                  <h4 className="font-black text-[#C82021] mb-2">{item.t}</h4>
                  <p className="text-sm text-zinc-600 font-medium">{item.d}</p>
               </div>
             ))}
          </div>
        </section>

        <section>
          <h3 className="text-2xl font-black text-zinc-900 mt-10 mb-4 uppercase tracking-tighter">The Difference Between Redesign and Rebrand</h3>
          <p className="text-lg text-zinc-600 leading-relaxed mb-4">
            A redesign changes appearance. A rebrand changes meaning.
          </p>
          <p className="text-lg text-zinc-600 leading-relaxed">
            A redesign may improve aesthetics. A rebrand improves perception, clarity, and positioning. The strongest rebrands don’t just make brands look better. They make brands feel more intentional.
          </p>
        </section>

        <div className="mt-12 p-8 border-l-4 border-zinc-900 bg-white shadow-md">
          <h4 className="text-xl font-black text-zinc-900 mb-2">Final Thought</h4>
          <p className="text-zinc-600 font-medium leading-relaxed">
            Rebranding is not about abandoning your past. It’s about making sure your future has the right identity. The cost of confusion is rarely immediate but always expensive.
          </p>
        </div>
      </div>
    )
  },
  {
    id: 3,
    title: "What Actually Happens Inside a Branding Agency?",
    excerpt: "Most people think branding agencies only create logos. The real work happens much deeper...",
    readTime: "4 min read",
    category: "Agency Insights",
    date: "April 2026",
    content: (
        <div className="space-y-8">
            <p className="text-xl md:text-2xl font-medium text-zinc-800 leading-relaxed">
              Most people think branding agencies only create logos, social media posts, or advertisements. That’s the visible part. The real work happens much deeper.
            </p>
            <p className="text-lg text-zinc-600 leading-relaxed">
              A good branding agency does not simply “make things look good.” It helps businesses understand who they are, how they should communicate, and why people should trust them. In many cases, branding is less about design and more about clarity.
            </p>

            <section>
              <h3 className="text-2xl font-black text-zinc-900 mt-10 mb-4 uppercase tracking-tighter">Branding Starts Before Design</h3>
              <p className="text-lg text-zinc-600 leading-relaxed mb-4">
                The first thing strong agencies focus on is not aesthetics. It is understanding. Before visuals come questions:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-zinc-700 font-medium mb-6">
                <li>What does the business stand for?</li>
                <li>What is its positioning?</li>
                <li>What perception should people have?</li>
                <li>Who is the audience?</li>
              </ul>
              <p className="text-lg font-bold text-[#C82021]">Without these answers, branding becomes decoration.</p>
            </section>

            <section>
              <h3 className="text-2xl font-black text-zinc-900 mt-10 mb-4 uppercase tracking-tighter">Strategy Is the Invisible Foundation</h3>
              <p className="text-lg text-zinc-600 leading-relaxed">
                Most people never see the strategic layer behind branding. A branding agency defines brand tone, communication style, emotional positioning, and audience psychology. The design only expresses what strategy defines.
              </p>
            </section>

            <section>
              <h3 className="text-2xl font-black text-zinc-900 mt-10 mb-4 uppercase tracking-tighter">Agencies Also Solve Internal Confusion</h3>
              <p className="text-lg text-zinc-600 leading-relaxed">
                Many businesses struggle because they themselves are unclear. Different team members describe the brand differently. A branding agency acts as a clarifying force. It aligns internal vision, external communication, and market positioning.
              </p>
            </section>

            <div className="bg-zinc-50 p-8 rounded-2xl border border-zinc-200 mt-10">
                <p className="font-bold text-zinc-900 text-lg">
                  When branding is done well, audiences don’t consciously notice it. They simply feel: trust, familiarity, clarity, and emotional connection. That is the real power of branding.
                </p>
            </div>
        </div>
    )
  },
  {
    id: 4,
    title: "Why Reels Are Growing Your Reach But Not Your Brand",
    excerpt: "Reels can generate millions of views. But views and branding are not the same thing. Attention without identity disappears quickly...",
    readTime: "3 min read",
    category: "Marketing",
    date: "March 2026",
    content: (
      <div className="space-y-8">
        <p className="text-xl md:text-2xl font-medium text-zinc-800 leading-relaxed">
          Reels can generate millions of views. But views and branding are not the same thing.<br/><br/>
          Businesses celebrate reach, impressions, and virality while completely ignoring a more important question: <em>“What do people actually remember about us?”</em>
        </p>

        <section>
          <h3 className="text-2xl font-black text-zinc-900 mt-10 mb-4 uppercase tracking-tighter">Reach Is Temporary. Branding Is Memory.</h3>
          <p className="text-lg text-zinc-600 leading-relaxed">
            Social media platforms reward fast attention. That’s why short-form content spreads rapidly. But branding is about recall, perception, emotional association, and trust over time. A reel may reach thousands. But if people cannot describe your brand afterward, branding has not happened.
          </p>
        </section>

        <section className="bg-zinc-900 text-white p-8 rounded-2xl shadow-md my-10">
          <h3 className="text-xl font-bold mb-4 text-[#C82021]">Most Reels Are Built for Algorithms, Not Identity</h3>
          <p className="text-zinc-300 leading-relaxed">
            Many brands create content based entirely on trends. Trending audio. Fast edits. Viral formats. This increases visibility, but it also creates sameness. Identity disappears behind entertainment. Growth happens. Recognition doesn’t.
          </p>
        </section>

        <section>
          <h3 className="text-2xl font-black text-zinc-900 mt-10 mb-4 uppercase tracking-tighter">The Problem With “Content-First” Marketing</h3>
          <p className="text-lg text-zinc-600 leading-relaxed">
            Without a clear positioning strategy, content becomes scattered. One day educational. One day funny. One day luxury. One day emotional. No consistency means no memorability.
          </p>
        </section>

        <section>
          <h3 className="text-2xl font-black text-zinc-900 mt-10 mb-4 uppercase tracking-tighter">Strong Brands Use Reels Differently</h3>
          <p className="text-lg text-zinc-600 leading-relaxed">
            Strong brands don’t use reels only for attention. They use them for reinforcement. Every piece of content strengthens the same tone, the same identity, and the same perception. That consistency is what builds brand memory.
          </p>
        </section>

        <div className="border-l-4 border-[#C82021] pl-6 py-2 mt-10">
          <h4 className="text-lg font-black text-zinc-900 mb-2 uppercase tracking-widest">Final Thought</h4>
          <p className="text-zinc-700 font-medium m-0">
            Reels can grow your reach. But only clarity grows your brand. The goal is not just to be seen. The goal is to be remembered.
          </p>
        </div>
      </div>
    )
  },
  {
    id: 5,
    title: "AI Can Generate Content. But It Can’t Create Brand Essence.",
    excerpt: "AI can write captions in seconds and produce endless content at scale. But content generation and brand creation are not the same thing...",
    readTime: "4 min read",
    category: "Technology",
    date: "February 2026",
    content: (
      <div className="space-y-8">
        <p className="text-xl md:text-2xl font-medium text-zinc-800 leading-relaxed">
          AI can write captions in seconds. Generate logos instantly. Create websites quickly. Produce endless content at scale.<br/><br/>
          Many businesses believe branding has become easy. But content generation and brand creation are not the same thing.
        </p>

        <section>
          <h3 className="text-2xl font-black text-zinc-900 mt-10 mb-4 uppercase tracking-tighter">AI Has Made Average Content Infinite</h3>
          <p className="text-lg text-zinc-600 leading-relaxed">
            Today, anyone can create decent visuals, structured copy, and polished posts. The barrier to content creation has collapsed. As a result, the internet is now filled with content that looks good—but feels emotionally empty. Because execution alone does not create identity.
          </p>
        </section>

        <section>
          <h3 className="text-2xl font-black text-zinc-900 mt-10 mb-4 uppercase tracking-tighter">Brand Essence Comes From Human Clarity</h3>
          <p className="text-lg text-zinc-600 leading-relaxed">
            A real brand is built from vision, conviction, values, emotional intelligence, and lived understanding. These things cannot be automated fully. Because brand essence is not data. It is perspective.
          </p>
        </section>

        <section className="bg-zinc-50 p-8 rounded-2xl border border-zinc-200 mt-10">
          <h3 className="text-xl font-bold mb-4 text-[#C82021]">Why Most AI-Generated Brands Feel Similar</h3>
          <p className="text-zinc-700 leading-relaxed">
            AI learns from existing patterns. So naturally, it reproduces familiarity. That’s why many AI-generated brands feel generic, predictable, and emotionally flat. They may look polished, but they rarely feel distinct. And distinction is the foundation of branding.
          </p>
        </section>

        <section>
          <h3 className="text-2xl font-black text-zinc-900 mt-10 mb-4 uppercase tracking-tighter">The Real Competitive Advantage Now</h3>
          <p className="text-lg text-zinc-600 leading-relaxed">
            Earlier, good design was rare. Now, everyone has access to tools. This means the real advantage has shifted toward originality, depth, positioning, authenticity, and emotional resonance.
          </p>
        </section>

        <div className="border-t-2 border-zinc-200 pt-8 mt-12">
          <p className="text-xl font-bold text-zinc-900 leading-relaxed">
            AI can create content quickly. But it cannot answer why your brand exists, what it truly stands for, or what emotional space it should occupy. Only humans can define that level of meaning.
          </p>
        </div>
      </div>
    )
  }
];

// ==========================================
// 🔥 MAIN COMPONENT
// ==========================================
const Blogs = () => {
  const [selectedBlog, setSelectedBlog] = useState(null);
  
  // States for interactive buttons
  const [savedBlogs, setSavedBlogs] = useState([]);
  const [copied, setCopied] = useState(false);
  
  // Progress Bar Logic
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [selectedBlog]);

  // 🔥 Handle Share / Copy Link
  const handleShare = async () => {
    const shareUrl = window.location.href; // In a real app, you'd append ?id=1 etc.
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: selectedBlog?.title,
          text: 'Check out this amazing article by TATTVAM.',
          url: shareUrl
        });
      } catch (err) {
        console.log("Share cancelled or failed", err);
      }
    } else {
      // Fallback: Copy to Clipboard
      navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  // 🔥 Handle Bookmark / Save
  const toggleSave = () => {
    if (!selectedBlog) return;
    
    if (savedBlogs.includes(selectedBlog.id)) {
      setSavedBlogs(savedBlogs.filter(id => id !== selectedBlog.id));
    } else {
      setSavedBlogs([...savedBlogs, selectedBlog.id]);
    }
  };

  const isSaved = selectedBlog && savedBlogs.includes(selectedBlog.id);

  return (
    <div className="bg-brand-ivory min-h-screen font-sans text-zinc-900 selection:bg-[#C82021] selection:text-white flex flex-col">
      <Navbar />

      {/* Progress Bar (Only visible in reader) */}
      <AnimatePresence>
        {selectedBlog && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed top-0 left-0 right-0 h-1.5 bg-[#C82021] z-[110] origin-left"
            style={{ scaleX }}
          />
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {!selectedBlog ? (
          /* --- BLOG GRID VIEW --- */
          <motion.main 
            key="blog-grid"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="pt-24 sm:pt-36 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-12 max-w-[1400px] w-full mx-auto relative z-10 flex-1"
          >
            <div className="mb-8 sm:mb-16">
              <Breadcrumbs className="mb-6" />
              <h1 className="text-3xl sm:text-5xl md:text-7xl font-black text-zinc-900 tracking-tighter leading-none mb-3 sm:mb-4">
                Blogs<span className="text-[#C82021]">.</span>
              </h1>
              <p className="text-base sm:text-lg md:text-xl text-zinc-500 font-medium max-w-xl">
                Insights on strategy, branding, and why building digital ecosystems matters more than just looking good.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-10">
              {blogsData.map((blog, idx) => (
                <motion.div
                  key={blog.id}
                  whileHover={{ y: -10 }}
                  onClick={() => setSelectedBlog(blog)}
                  className="bg-white rounded-[2rem] sm:rounded-[3rem] p-6 sm:p-10 shadow-sm border border-zinc-100 cursor-pointer group flex flex-col h-[380px] sm:h-[450px] relative overflow-hidden transition-shadow hover:shadow-2xl"
                >
                  <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                    <BookOpen size={120} />
                  </div>
                  
                  <div className="flex items-center gap-3 sm:gap-4 mb-6 sm:mb-8 relative z-10">
                    <span className="text-[9px] sm:text-[10px] font-black uppercase tracking-widest text-white bg-zinc-900 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full">
                      {blog.category}
                    </span>
                    <div className="flex items-center text-zinc-400 text-[9px] sm:text-[10px] font-black uppercase tracking-widest">
                      <Clock className="w-3 h-3 mr-1.5" /> {blog.readTime}
                    </div>
                  </div>
                  
                  <h3 className="text-xl sm:text-3xl font-black text-zinc-900 leading-[1.1] mb-4 sm:mb-6 group-hover:text-[#C82021] transition-colors line-clamp-3 sm:line-clamp-4 tracking-tighter relative z-10">
                    {blog.title}
                  </h3>
                  
                  <p className="text-zinc-500 text-xs sm:text-sm font-medium leading-relaxed mb-6 sm:mb-8 line-clamp-2 sm:line-clamp-3 flex-1 relative z-10">
                    {blog.excerpt}
                  </p>

                  <div className="mt-auto flex items-center text-[9px] sm:text-[10px] font-black text-zinc-900 uppercase tracking-[0.3em] group-hover:text-[#C82021] transition-colors relative z-10">
                    View Article <ArrowRight className="w-4 h-4 ml-2 sm:ml-3 group-hover:translate-x-2 transition-transform" />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.main>

        ) : (
          /* --- PREMIUM FULL PAGE READER VIEW --- */
          <motion.main 
            key="blog-reader"
            initial={{ opacity: 0, scale: 0.98 }} 
            animate={{ opacity: 1, scale: 1 }} 
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="pt-24 sm:pt-32 pb-24 sm:pb-40 px-4 sm:px-6 lg:px-12 w-full mx-auto relative z-10 flex-1 min-h-screen bg-white"
          >
            <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">
              
              {/* Left Sidebar (Desktop Only) */}
              <div className="hidden lg:block lg:col-span-3 sticky top-40 h-fit">
                <button 
                  onClick={() => setSelectedBlog(null)} 
                  className="group flex items-center text-[10px] font-black uppercase tracking-[0.3em] text-zinc-400 hover:text-[#C82021] transition-colors mb-12 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4 mr-3 group-hover:-translate-x-2 transition-transform" />
                  Exit Reader
                </button>

                <div className="space-y-8 border-l border-zinc-100 pl-8">
                   <div>
                     <p className="text-[10px] font-black uppercase tracking-widest text-zinc-400 mb-2">Author</p>
                     <p className="font-bold text-zinc-900">Tattvam Editorial</p>
                   </div>
                   <div>
                     <p className="text-[10px] font-black uppercase tracking-widest text-zinc-400 mb-2">Published</p>
                     <p className="font-bold text-zinc-900">{selectedBlog.date}</p>
                   </div>
                   
                   {/* 🔥 Functional Interactive Buttons */}
                   <div className="flex items-center gap-5 pt-4">
                      {/* Share Button */}
                      <div className="relative flex items-center justify-center">
                        <motion.button 
                          whileTap={{ scale: 0.8 }}
                          onClick={handleShare}
                          className="text-zinc-300 hover:text-zinc-900 cursor-pointer transition-colors"
                        >
                          <Share2 className="w-5 h-5" />
                        </motion.button>
                        {/* Copy Toast popup */}
                        <AnimatePresence>
                          {copied && (
                            <motion.span 
                              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                              className="absolute -top-8 left-1/2 -translate-x-1/2 bg-zinc-900 text-white text-[9px] font-black uppercase tracking-widest px-2 py-1 rounded shadow-lg whitespace-nowrap flex items-center"
                            >
                              <Check className="w-3 h-3 mr-1" /> Copied!
                            </motion.span>
                          )}
                        </AnimatePresence>
                      </div>

                      {/* Bookmark Button */}
                      <motion.button 
                        whileTap={{ scale: 0.8 }}
                        onClick={toggleSave}
                        className={`${isSaved ? 'text-[#C82021]' : 'text-zinc-300 hover:text-zinc-900'} cursor-pointer transition-colors`}
                      >
                        <Bookmark className="w-5 h-5" fill={isSaved ? '#C82021' : 'none'} />
                      </motion.button>
                   </div>
                </div>
              </div>

              {/* Main Article Area */}
              <div className="lg:col-span-8 lg:col-start-5">
                
                {/* Mobile Back Button */}
                <button 
                  onClick={() => setSelectedBlog(null)} 
                  className="lg:hidden flex items-center text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 mb-6 sm:mb-10 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" /> Back
                </button>

                {/* Article Meta */}
                <div className="mb-6 sm:mb-8 flex items-center gap-3 sm:gap-4">
                  <span className="text-[10px] sm:text-[11px] font-black uppercase tracking-widest text-white bg-[#C82021] px-3 sm:px-4 py-1 sm:py-1.5 rounded-full">
                    {selectedBlog.category}
                  </span>
                  <span className="text-zinc-400 text-xs font-bold uppercase tracking-widest">
                    {selectedBlog.readTime}
                  </span>
                </div>
                
                <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-zinc-900 tracking-tighter leading-[1] mb-8 sm:mb-16">
                  {selectedBlog.title}
                </h1>

                {/* Main Content Reveal */}
                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.8 }}
                  className="article-content"
                >
                  {selectedBlog.content}
                </motion.div>

                {/* Article Footer */}
                <div className="mt-16 sm:mt-32 pt-8 sm:pt-12 border-t-2 border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-6 sm:gap-8">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 bg-zinc-900 rounded-full flex items-center justify-center text-white font-black text-xs">TV</div>
                    <div>
                      <p className="font-black text-zinc-900 uppercase text-xs sm:text-sm tracking-widest">Tattvam</p>
                      <p className="text-zinc-500 text-[11px] sm:text-xs font-medium">Clarity-driven Marketing Agency</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setSelectedBlog(null)} 
                    className="px-8 sm:px-10 py-4 sm:py-5 bg-zinc-900 text-white font-black text-[10px] uppercase tracking-[0.3em] rounded-full hover:bg-[#C82021] transition-all shadow-xl hover:-translate-y-1 cursor-pointer"
                  >
                    Finish Reading
                  </button>
                </div>

              </div>
            </div>
          </motion.main>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Blogs;