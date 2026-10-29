// import React from 'react';
// import { Mail, Phone, ArrowRight, Calendar } from 'lucide-react';

// const Contact = () => {
//   return (
//     // Changed to min-h-[100dvh] and flex items-center to ensure it perfectly frames on one screen without scrolling
//     <div className="relative min-h-[100dvh] flex items-center bg-brand-ivory pt-24 pb-12 overflow-hidden font-sans">
//       <div className="w-full max-w-7xl mx-auto px-6 lg:px-12 xl:px-24">
        
//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
//           {/* ==========================================
//               LEFT COLUMN: TEXT, INFO & SECONDARY CTA
//           ========================================== */}
//           <div className="lg:col-span-5 flex flex-col justify-center">
//             <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-brand-dark leading-[1.05] tracking-tightest mb-6 font-heading">
//               Let’s build your brand <br/> <span className="text-brand-primary">with clarity</span>
//             </h1>
            
//             <p className="text-base md:text-lg text-brand-dark/70 leading-relaxed font-medium mb-8 font-body max-w-md">
//               If your business has potential but your marketing, messaging, or digital ecosystem feels fragmented, TATTVAM can help you create a more structured path forward.
//             </p>

//             {/* Contact Details Grid */}
//             <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
//               <div>
//                 <span className="block text-xs font-bold text-brand-dark/50 uppercase tracking-widest mb-1.5 font-subheading">Email us:</span>
//                 <a href="mailto:hello@tattvam.com" className="text-brand-dark font-bold text-base hover:text-brand-primary transition-colors flex items-center">
//                   <Mail className="w-4 h-4 mr-2 text-brand-primary" />
//                   hello@tattvam.com
//                 </a>
//               </div>
//               <div>
//                 <span className="block text-xs font-bold text-brand-dark/50 uppercase tracking-widest mb-1.5 font-subheading">Call us:</span>
//                 <a href="tel:+919000000000" className="text-brand-dark font-bold text-base hover:text-brand-primary transition-colors flex items-center">
//                   <Phone className="w-4 h-4 mr-2 text-brand-primary" />
//                   +91 90000 00000
//                 </a>
//               </div>
//             </div>

//             {/* Moved "Book a Call" CTA here to clean up the form! */}
//             <div>
//               <p className="text-xs font-bold text-brand-dark/50 uppercase tracking-widest mb-3 font-subheading">Prefer to talk first?</p>
//               <button type="button" className="w-full sm:w-auto px-6 py-3.5 bg-white border border-gray-200 text-brand-dark font-bold text-xs uppercase tracking-widest rounded-full hover:border-brand-dark hover:bg-brand-dark hover:text-white transition-all flex items-center justify-center font-subheading shadow-sm">
//                 <Calendar className="mr-3 w-4 h-4" />
//                 Book a Discovery Call
//               </button>
//             </div>
//           </div>

//           {/* ==========================================
//               RIGHT COLUMN: ULTRA-COMPACT FORM CARD
//           ========================================== */}
//           <div className="lg:col-span-7 relative z-10 mt-8 lg:mt-0">
            
//             {/* The Dark Offset Shadow Background */}
//             <div className="absolute top-4 left-4 w-full h-full bg-brand-dark rounded-[2rem] pointer-events-none"></div>
            
//             {/* The Main White Form Card */}
//             <div className="relative bg-white p-6 md:p-8 rounded-[2rem] border border-gray-100 shadow-2xl z-10">
              
//               {/* Tight spacing (gap-4) to fit on one screen perfectly */}
//               <form className="space-y-4">
                
//                 {/* Row 1 */}
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                   <input type="text" className="w-full px-4 py-3 bg-brand-ivory/30 border border-gray-200 rounded-lg focus:outline-none focus:bg-white focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-all font-body text-brand-dark text-sm" placeholder="Full Name *" required />
//                   <input type="email" className="w-full px-4 py-3 bg-brand-ivory/30 border border-gray-200 rounded-lg focus:outline-none focus:bg-white focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-all font-body text-brand-dark text-sm" placeholder="Email Address *" required />
//                 </div>

//                 {/* Row 2 */}
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                   <input type="text" className="w-full px-4 py-3 bg-brand-ivory/30 border border-gray-200 rounded-lg focus:outline-none focus:bg-white focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-all font-body text-brand-dark text-sm" placeholder="Company / Brand Name" />
//                   <input type="tel" className="w-full px-4 py-3 bg-brand-ivory/30 border border-gray-200 rounded-lg focus:outline-none focus:bg-white focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-all font-body text-brand-dark text-sm" placeholder="Phone Number" />
//                 </div>

//                 {/* Row 3 */}
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                   <input type="url" className="w-full px-4 py-3 bg-brand-ivory/30 border border-gray-200 rounded-lg focus:outline-none focus:bg-white focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-all font-body text-brand-dark text-sm" placeholder="Website or Social Link" />
//                   <select className="w-full px-4 py-3 bg-brand-ivory/30 border border-gray-200 rounded-lg focus:outline-none focus:bg-white focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-all font-body text-brand-dark appearance-none text-sm">
//                     <option value="" disabled selected>Business Type...</option>
//                     <option value="Startup">Startup / Tech</option>
//                     <option value="Ecommerce">E-Commerce / D2C</option>
//                     <option value="Creator">Creator / Brand</option>
//                     <option value="B2B">B2B Service / Agency</option>
//                     <option value="Other">Other</option>
//                   </select>
//                 </div>

//                 {/* Row 4 */}
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                   <select className="w-full px-4 py-3 bg-brand-ivory/30 border border-gray-200 rounded-lg focus:outline-none focus:bg-white focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-all font-body text-brand-dark appearance-none text-sm">
//                     <option value="" disabled selected>Need help with...</option>
//                     <option value="Digital Ecosystem">Full Digital Ecosystem</option>
//                     <option value="Brand Strategy">Brand Strategy</option>
//                     <option value="Website Design">Website Design & Dev</option>
//                     <option value="AI Automation">AI & Automation</option>
//                   </select>
//                   <select className="w-full px-4 py-3 bg-brand-ivory/30 border border-gray-200 rounded-lg focus:outline-none focus:bg-white focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-all font-body text-brand-dark appearance-none text-sm">
//                     <option value="" disabled selected>Estimated Budget...</option>
//                     <option value="<50k">Below ₹50,000</option>
//                     <option value="50k-1L">₹50k - ₹1 Lakh</option>
//                     <option value="1L-3L">₹1 Lakh - ₹3 Lakhs</option>
//                     <option value="3L+">₹3 Lakhs+</option>
//                   </select>
//                 </div>

//                 {/* Row 5 - Textarea sized to 2 rows to save height */}
//                 <div>
//                   <textarea rows="2" className="w-full px-4 py-3 bg-brand-ivory/30 border border-gray-200 rounded-lg focus:outline-none focus:bg-white focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-all font-body text-brand-dark resize-none text-sm" placeholder="Briefly describe your challenge... *" required></textarea>
//                 </div>

//                 {/* Row 6 - Inline Timeline */}
//                 <div className="flex flex-col sm:flex-row sm:items-center gap-3">
//                   <span className="text-xs font-bold text-brand-dark/50 uppercase tracking-widest font-subheading shrink-0">Timeline:</span>
//                   <div className="flex flex-wrap gap-2">
//                     <label className="cursor-pointer">
//                       <input type="radio" name="timeline" className="peer sr-only" value="ASAP" />
//                       <div className="px-3 py-1.5 rounded-full border border-gray-200 peer-checked:border-brand-primary peer-checked:bg-brand-primary/5 text-brand-dark/70 peer-checked:text-brand-primary font-bold text-[11px] uppercase transition-all">ASAP</div>
//                     </label>
//                     <label className="cursor-pointer">
//                       <input type="radio" name="timeline" className="peer sr-only" value="1-2 Months" />
//                       <div className="px-3 py-1.5 rounded-full border border-gray-200 peer-checked:border-brand-primary peer-checked:bg-brand-primary/5 text-brand-dark/70 peer-checked:text-brand-primary font-bold text-[11px] uppercase transition-all">1-2 Months</div>
//                     </label>
//                     <label className="cursor-pointer">
//                       <input type="radio" name="timeline" className="peer sr-only" value="Flexible" />
//                       <div className="px-3 py-1.5 rounded-full border border-gray-200 peer-checked:border-brand-primary peer-checked:bg-brand-primary/5 text-brand-dark/70 peer-checked:text-brand-primary font-bold text-[11px] uppercase transition-all">Flexible</div>
//                     </label>
//                   </div>
//                 </div>

//                 {/* Single Powerful CTA for the form */}
//                 <div className="pt-2">
//                   <button type="submit" className="w-full px-6 py-3.5 bg-brand-dark text-white font-bold text-xs uppercase tracking-widest rounded-lg hover:bg-brand-primary transition-all flex items-center justify-center group font-subheading">
//                     Submit Inquiry
//                     <ArrowRight className="ml-3 w-4 h-4 group-hover:translate-x-1 transition-transform" />
//                   </button>
//                 </div>

//               </form>
//             </div>
//           </div>

//         </div>
//       </div>
//     </div>
//   );
// };

// export default Contact;

// import React from 'react';
// import { Mail, Phone, ArrowRight, Calendar } from 'lucide-react';
// import { motion } from 'framer-motion';

// const Contact = () => {
//   // Animation Variants
//   const containerVariants = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: { staggerChildren: 0.1, delayChildren: 0.2 }
//     }
//   };

//   const itemVariants = {
//     hidden: { opacity: 0, y: 20 },
//     visible: { 
//       opacity: 1, 
//       y: 0, 
//       transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } 
//     }
//   };

//   return (
//     <div className="relative min-h-[100dvh] flex items-center bg-brand-ivory pt-24 pb-12 overflow-hidden font-sans selection:bg-[#C82021] selection:text-white">
//       <div className="w-full max-w-7xl mx-auto px-6 lg:px-12 xl:px-24">
        
//         <motion.div 
//           initial="hidden"
//           animate="visible"
//           variants={containerVariants}
//           className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center"
//         >
          
//           {/* ==========================================
//               LEFT COLUMN: TEXT, INFO & SECONDARY CTA
//           ========================================== */}
//           <div className="lg:col-span-5 flex flex-col justify-center">
//             <motion.h1 variants={itemVariants} className="text-4xl md:text-5xl lg:text-6xl font-black text-zinc-900 leading-[1.05] tracking-tighter mb-6">
//               Let’s build your brand <br/> 
//               <span className="text-[#C82021] italic">with clarity</span>
//             </motion.h1>
            
//             <motion.p variants={itemVariants} className="text-base md:text-lg text-zinc-600 leading-relaxed font-medium mb-8 max-w-md">
//               If your business has potential but your marketing, messaging, or digital ecosystem feels fragmented, TATTVAM can help you create a more structured path forward.
//             </motion.p>

//             {/* Contact Details Grid */}
//             <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
//               <div>
//                 <span className="block text-[10px] font-black text-zinc-400 uppercase tracking-[0.2em] mb-1.5">Email us:</span>
//                 <a href="mailto:workwithtattvam@gmail.com" className="text-zinc-900 font-bold text-base hover:text-[#C82021] transition-colors flex items-center">
//                   <Mail className="w-4 h-4 mr-2 text-[#C82021]" />
//                   workwithtattvam@gmail.com
//                 </a>
//               </div>
//               <div>
//                 <span className="block text-[10px] font-black text-zinc-400 uppercase tracking-[0.2em] mb-1.5">Call us:</span>
//                 <a href="tel:+919000000000" className="text-zinc-900 font-bold text-base hover:text-[#C82021] transition-colors flex items-center">
//                   <Phone className="w-4 h-4 mr-2 text-[#C82021]" />
//                   +91 7240398641
//                 </a>
//               </div>
//             </motion.div>

//             {/* Book a Call CTA */}
//             <motion.div variants={itemVariants}>
//               <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-3">Prefer to talk first?</p>
//               <button type="button" className="w-full sm:w-auto px-6 py-3.5 bg-white border border-zinc-200 text-zinc-900 font-bold text-[11px] uppercase tracking-widest rounded-full hover:border-zinc-900 hover:bg-zinc-900 hover:text-white transition-all flex items-center justify-center shadow-sm active:scale-95 group">
//                 <Calendar className="mr-3 w-4 h-4 group-hover:rotate-12 transition-transform" />
//                 Book a Discovery Call
//               </button>
//             </motion.div>
//           </div>

//           {/* ==========================================
//               RIGHT COLUMN: ULTRA-COMPACT FORM CARD
//           ========================================== */}
//           <motion.div variants={itemVariants} className="lg:col-span-7 relative z-10 mt-8 lg:mt-0">
            
//             {/* The Dark Offset Shadow Background */}
//             <div className="absolute top-4 left-4 w-full h-full bg-zinc-900 rounded-[2rem] pointer-events-none"></div>
            
//             {/* The Main White Form Card */}
//             <div className="relative bg-white p-6 md:p-8 rounded-[2rem] border border-zinc-100 shadow-2xl z-10">
              
//               <form className="space-y-4">
                
//                 {/* Row 1 */}
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                   <input type="text" className="w-full px-4 py-3 bg-zinc-50 border border-zinc-100 rounded-xl focus:outline-none focus:bg-white focus:border-[#C82021] transition-all font-sans text-zinc-900 text-sm font-bold" placeholder="Full Name *" required />
//                   <input type="email" className="w-full px-4 py-3 bg-zinc-50 border border-zinc-100 rounded-xl focus:outline-none focus:bg-white focus:border-[#C82021] transition-all font-sans text-zinc-900 text-sm font-bold" placeholder="Email Address *" required />
//                 </div>

//                 {/* Row 2 */}
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                   <input type="text" className="w-full px-4 py-3 bg-zinc-50 border border-zinc-100 rounded-xl focus:outline-none focus:bg-white focus:border-[#C82021] transition-all font-sans text-zinc-900 text-sm font-bold" placeholder="Company / Brand Name" />
//                   <input type="tel" className="w-full px-4 py-3 bg-zinc-50 border border-zinc-100 rounded-xl focus:outline-none focus:bg-white focus:border-[#C82021] transition-all font-sans text-zinc-900 text-sm font-bold" placeholder="Phone Number" />
//                 </div>

//                 {/* Row 3 */}
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                   <input type="url" className="w-full px-4 py-3 bg-zinc-50 border border-zinc-100 rounded-xl focus:outline-none focus:bg-white focus:border-[#C82021] transition-all font-sans text-zinc-900 text-sm font-bold" placeholder="Website or Social Link" />
//                   <select className="w-full px-4 py-3 bg-zinc-50 border border-zinc-100 rounded-xl focus:outline-none focus:bg-white focus:border-[#C82021] transition-all font-sans text-zinc-500 font-bold appearance-none text-sm">
//                     <option value="" disabled selected>Business Type...</option>
//                     <option value="Startup">Startup / Tech</option>
//                     <option value="Ecommerce">E-Commerce / D2C</option>
//                     <option value="Creator">Creator / Brand</option>
//                     <option value="B2B">B2B Service / Agency</option>
//                     <option value="Other">Other</option>
//                   </select>
//                 </div>

//                 {/* Row 4 */}
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                   <select className="w-full px-4 py-3 bg-zinc-50 border border-zinc-100 rounded-xl focus:outline-none focus:bg-white focus:border-[#C82021] transition-all font-sans text-zinc-500 font-bold appearance-none text-sm">
//                     <option value="" disabled selected>Need help with...</option>
//                     <option value="Digital Ecosystem">Full Digital Ecosystem</option>
//                     <option value="Brand Strategy">Brand Strategy</option>
//                     <option value="Website Design">Website Design & Dev</option>
//                     <option value="AI Automation">AI & Automation</option>
//                   </select>
//                   <select className="w-full px-4 py-3 bg-zinc-50 border border-zinc-100 rounded-xl focus:outline-none focus:bg-white focus:border-[#C82021] transition-all font-sans text-zinc-500 font-bold appearance-none text-sm">
//                     <option value="" disabled selected>Estimated Budget...</option>
//                     <option value="<50k">Below ₹50,000</option>
//                     <option value="50k-1L">₹50k - ₹1 Lakh</option>
//                     <option value="1L-3L">₹1 Lakh - ₹3 Lakhs</option>
//                     <option value="3L+">₹3 Lakhs+</option>
//                   </select>
//                 </div>

//                 {/* Row 5 */}
//                 <div>
//                   <textarea rows="2" className="w-full px-4 py-3 bg-zinc-50 border border-zinc-100 rounded-xl focus:outline-none focus:bg-white focus:border-[#C82021] transition-all font-sans text-zinc-900 font-bold resize-none text-sm" placeholder="Briefly describe your challenge... *" required></textarea>
//                 </div>

//                 {/* Row 6 - Timeline (Radio buttons updated to Red) */}
//                 <div className="flex flex-col sm:flex-row sm:items-center gap-3">
//                   <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest shrink-0">Timeline:</span>
//                   <div className="flex flex-wrap gap-2">
//                     {['ASAP', '1-2 Months', 'Flexible'].map((time) => (
//                       <label key={time} className="cursor-pointer">
//                         <input type="radio" name="timeline" className="peer sr-only" value={time} />
//                         <div className="px-3 py-1.5 rounded-full border border-zinc-200 peer-checked:border-[#C82021] peer-checked:bg-[#C82021]/5 text-zinc-500 peer-checked:text-[#C82021] font-bold text-[11px] uppercase transition-all">
//                           {time}
//                         </div>
//                       </label>
//                     ))}
//                   </div>
//                 </div>

//                 {/* Submit Button (Updated to Tattvam Dark & Red Hover) */}
//                 <div className="pt-2">
//                   <button type="submit" className="w-full px-6 py-4 bg-zinc-900 text-white font-bold text-[11px] uppercase tracking-[0.2em] rounded-xl hover:bg-[#C82021] transition-all flex items-center justify-center group shadow-xl active:scale-[0.98]">
//                     Submit Inquiry
//                     <ArrowRight className="ml-3 w-4 h-4 group-hover:translate-x-2 transition-transform" />
//                   </button>
//                 </div>

//               </form>
//             </div>
//           </motion.div>

//         </motion.div>
//       </div>
//     </div>
//   );
// };

// export default Contact;

import React, { useState } from 'react';
import { Mail, Phone, ArrowRight, Calendar, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import Breadcrumbs from './Breadcrumbs';

const Contact = () => {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } 
    }
  };

  // 🔥 Form Submit Handler (For Google Sheets)
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const form = e.target;
    const formData = new FormData(form);

    // 🔴 YAHAN APNA GOOGLE APPS SCRIPT KA WEB APP URL DAALEIN 🔴
    const scriptURL = "https://script.google.com/macros/s/AKfycbxD1_Ov99KS0B-uscN4OtbPlG4y_3ycPpzhhe5HbxQIA0CwXVm20sDU8uxmMUIlL3tpDQ/exec";

    try {
      await fetch(scriptURL, {
        method: 'POST',
        body: formData,
        mode: 'no-cors' 
      });
      
      setSuccess(true);
      form.reset(); 
      setTimeout(() => setSuccess(false), 5000); 
    } catch (error) {
      console.error('Error!', error.message);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen pt-24 md:pt-32 pb-16 bg-brand-ivory font-sans selection:bg-[#C82021] selection:text-white overflow-x-hidden">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 xl:px-24">
        
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start lg:items-center"
        >
          
          {/* ==========================================
              LEFT COLUMN: TEXT, INFO & SECONDARY CTA
          ========================================== */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <Breadcrumbs className="mb-6" />
            <motion.h1 variants={itemVariants} className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-zinc-900 leading-[1.05] tracking-tighter mb-4 sm:mb-6">
              Let’s build your brand <br/> 
              <span className="text-[#C82021] italic">with clarity</span>
            </motion.h1>
            
            <motion.p variants={itemVariants} className="text-sm sm:text-base md:text-lg text-zinc-600 leading-relaxed font-medium mb-6 sm:mb-8 max-w-md">
              If your business has potential but your marketing, messaging, or digital ecosystem feels fragmented, TATTVAM can help you create a more structured path forward.
            </motion.p>

            {/* 🔥 Overlap Issue Fixed: Stacked vertically instead of a 2-column grid */}
            <motion.div variants={itemVariants} className="flex flex-col gap-5 mb-10">
              <div>
                <span className="block text-[10px] font-black text-zinc-400 uppercase tracking-[0.2em] mb-1.5">Email us:</span>
                <a href="mailto:workwithtattvam@gmail.com" className="text-zinc-900 font-bold text-base hover:text-[#C82021] transition-colors flex items-center">
                  <Mail className="w-4 h-4 mr-2 text-[#C82021] shrink-0" />
                  {/* break-all ensures long emails won't push the layout out of bounds on very tiny screens */}
                  <span className="break-all">workwithtattvam@gmail.com</span>
                </a>
              </div>
              <div>
                <span className="block text-[10px] font-black text-zinc-400 uppercase tracking-[0.2em] mb-1.5">Call us:</span>
                <a href="tel:+917240398641" className="text-zinc-900 font-bold text-base hover:text-[#C82021] transition-colors flex items-center">
                  <Phone className="w-4 h-4 mr-2 text-[#C82021] shrink-0" />
                  +91 7240398641
                </a>
              </div>
            </motion.div>

            {/* Book a Call CTA */}
            <motion.div variants={itemVariants}>
              <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-3">Prefer to talk first?</p>
              <button type="button" className="w-full sm:w-auto px-6 py-3.5 bg-white border border-zinc-200 text-zinc-900 font-bold text-[11px] uppercase tracking-widest rounded-full hover:border-zinc-900 hover:bg-zinc-900 hover:text-white transition-all flex items-center justify-center shadow-sm active:scale-95 group">
                <Calendar className="mr-3 w-4 h-4 group-hover:rotate-12 transition-transform" />
                Book a Discovery Call
              </button>
            </motion.div>
          </div>

          {/* ==========================================
              RIGHT COLUMN: ULTRA-COMPACT FORM CARD
          ========================================== */}
          <motion.div variants={itemVariants} className="lg:col-span-7 relative z-10 mt-8 lg:mt-0">
            
            {/* The Dark Offset Shadow Background */}
            <div className="absolute top-4 left-4 w-full h-full bg-zinc-900 rounded-[2rem] pointer-events-none"></div>
            
            {/* The Main White Form Card */}
            <div className="relative bg-white p-6 md:p-8 rounded-[2rem] border border-zinc-100 shadow-2xl z-10">
              
              <form className="space-y-4" onSubmit={handleSubmit}>
                
                {/* Row 1 */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input type="text" name="fullName" className="w-full px-4 py-3 bg-zinc-50 border border-zinc-100 rounded-xl focus:outline-none focus:bg-white focus:border-[#C82021] transition-all font-sans text-zinc-900 text-sm font-bold" placeholder="Full Name *" required />
                  <input type="email" name="email" className="w-full px-4 py-3 bg-zinc-50 border border-zinc-100 rounded-xl focus:outline-none focus:bg-white focus:border-[#C82021] transition-all font-sans text-zinc-900 text-sm font-bold" placeholder="Email Address *" required />
                </div>

                {/* Row 2 */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input type="text" name="company" className="w-full px-4 py-3 bg-zinc-50 border border-zinc-100 rounded-xl focus:outline-none focus:bg-white focus:border-[#C82021] transition-all font-sans text-zinc-900 text-sm font-bold" placeholder="Company / Brand Name" />
                  <input type="tel" name="phone" className="w-full px-4 py-3 bg-zinc-50 border border-zinc-100 rounded-xl focus:outline-none focus:bg-white focus:border-[#C82021] transition-all font-sans text-zinc-900 text-sm font-bold" placeholder="Phone Number" />
                </div>

                {/* Row 3 */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* 🔥 Optional tag added to placeholder */}
                  <input type="url" name="website" className="w-full px-4 py-3 bg-zinc-50 border border-zinc-100 rounded-xl focus:outline-none focus:bg-white focus:border-[#C82021] transition-all font-sans text-zinc-900 text-sm font-bold" placeholder="Website or Social Link (Optional)" />
                  <select name="businessType" defaultValue="" className="w-full px-4 py-3 bg-zinc-50 border border-zinc-100 rounded-xl focus:outline-none focus:bg-white focus:border-[#C82021] transition-all font-sans text-zinc-500 font-bold appearance-none text-sm">
                    <option value="" disabled>Business Type...</option>
                    <option value="Startup">Startup / Tech</option>
                    <option value="Ecommerce">E-Commerce / D2C</option>
                    <option value="Creator">Creator / Brand</option>
                    <option value="B2B">B2B Service / Agency</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                {/* Row 4 */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <select name="service" defaultValue="" className="w-full px-4 py-3 bg-zinc-50 border border-zinc-100 rounded-xl focus:outline-none focus:bg-white focus:border-[#C82021] transition-all font-sans text-zinc-500 font-bold appearance-none text-sm">
                    <option value="" disabled>Need help with...</option>
                    <option value="Digital Ecosystem">Full Digital Ecosystem</option>
                    <option value="Brand Strategy">Brand Strategy</option>
                    <option value="Website Design">Website Design & Dev</option>
                    <option value="AI Automation">AI & Automation</option>
                  </select>
                  <select name="budget" defaultValue="" className="w-full px-4 py-3 bg-zinc-50 border border-zinc-100 rounded-xl focus:outline-none focus:bg-white focus:border-[#C82021] transition-all font-sans text-zinc-500 font-bold appearance-none text-sm">
                    <option value="" disabled>Estimated Budget...</option>
                    <option value="<50k">Below ₹50,000</option>
                    <option value="50k-1L">₹50k - ₹1 Lakh</option>
                    <option value="1L-3L">₹1 Lakh - ₹3 Lakhs</option>
                    <option value="3L+">₹3 Lakhs+</option>
                  </select>
                </div>

                {/* Row 5 */}
                <div>
                  <textarea name="message" rows="2" className="w-full px-4 py-3 bg-zinc-50 border border-zinc-100 rounded-xl focus:outline-none focus:bg-white focus:border-[#C82021] transition-all font-sans text-zinc-900 font-bold resize-none text-sm" placeholder="Briefly describe your challenge... *" required></textarea>
                </div>

                {/* Row 6 - Timeline */}
                <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                  <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest shrink-0">Timeline:</span>
                  <div className="flex flex-wrap gap-2">
                    {['ASAP', '1-2 Months', 'Flexible'].map((time) => (
                      <label key={time} className="cursor-pointer">
                        <input type="radio" name="timeline" className="peer sr-only" value={time} required />
                        <div className="px-3 py-1.5 rounded-full border border-zinc-200 peer-checked:border-[#C82021] peer-checked:bg-[#C82021]/5 text-zinc-500 peer-checked:text-[#C82021] font-bold text-[11px] uppercase transition-all">
                          {time}
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Submit Button */}
                <div className="pt-2">
                  <button 
                    type="submit" 
                    disabled={loading}
                    className={`w-full px-6 py-4 font-bold text-[11px] uppercase tracking-[0.2em] rounded-xl transition-all flex items-center justify-center shadow-xl 
                      ${success ? 'bg-green-600 text-white' : 'bg-zinc-900 text-white hover:bg-[#C82021] group active:scale-[0.98]'} 
                      ${loading ? 'opacity-70 cursor-wait' : ''}`}
                  >
                    {loading ? (
                      'Sending Request...'
                    ) : success ? (
                      <>
                        <CheckCircle2 className="mr-2 w-4 h-4" /> Message Sent Successfully!
                      </>
                    ) : (
                      <>
                        Submit Inquiry
                        <ArrowRight className="ml-3 w-4 h-4 group-hover:translate-x-2 transition-transform" />
                      </>
                    )}
                  </button>
                </div>

              </form>
            </div>
          </motion.div>

        </motion.div>
      </div>
    </div>
  );
};

export default Contact;