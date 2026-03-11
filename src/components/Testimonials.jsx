import React from 'react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  { 
    name: "Sarah Johnson", 
    role: "HOA President", 
    company: "Oak Creek Community",
    text: "Our community was struggling heavily with unpaid dues and deferred maintenance. POSolutions stepped in and completely turned things around. Their financial reporting is beautiful and entirely transparent.", 
    img: "https://randomuser.me/api/portraits/women/44.jpg" 
  },
  { 
    name: "Michael Chen", 
    role: "Board Member", 
    company: "Lakeside Towers",
    text: "The transition to POSolutions was seamless. The technology they provide makes complex board approvals so much easier, and the residents deeply appreciate the modern homeowner portal.", 
    img: "https://randomuser.me/api/portraits/men/32.jpg" 
  },
  { 
    name: "David Williams", 
    role: "Portfolio Owner", 
    company: "Williams Commercial",
    text: "I trust POSolutions with my entire commercial portfolio. They handle absolutely everything from leasing to preventative maintenance, giving me the freedom to focus entirely on new acquisitions.", 
    img: "https://randomuser.me/api/portraits/men/68.jpg" 
  }
];

const Testimonials = () => {
  return (
    <section className="py-32 bg-white relative overflow-hidden">
      {/* Soft background shape */}
      <div className="absolute top-0 right-0 w-[50%] h-[100%] bg-slate-50 rounded-l-[10rem] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <h3 className="text-brand-500 font-extrabold uppercase tracking-[0.2em] text-sm mb-4">Reviews</h3>
          <h2 className="text-4xl md:text-5xl font-extrabold text-navy-900 tracking-tight">Trusted by hundreds of board members.</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div key={i} className="bento-card p-10 flex flex-col h-full relative group hover:border-brand-200">
              <Quote size={60} className="absolute -top-4 -right-4 text-slate-100 opacity-50 group-hover:text-brand-50 transition-colors duration-500 transform rotate-12" />
              
              <div className="flex gap-1 text-accent-400 mb-8 relative z-10">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} size={18} fill="currentColor" className="group-hover:scale-110 transition-transform duration-300" style={{ transitionDelay: `${j * 50}ms` }} />
                ))}
              </div>
              
              <p className="text-navy-800 text-lg leading-relaxed mb-10 flex-grow relative z-10 font-medium">"{t.text}"</p>
              
              <div className="flex items-center mt-auto border-t border-slate-100 pt-6 relative z-10">
                <img src={t.img} alt={t.name} className="w-14 h-14 rounded-full mr-5 object-cover" />
                <div>
                  <h4 className="font-extrabold text-navy-900 text-base">{t.name}</h4>
                  <p className="text-[12px] text-slate-500 font-bold uppercase tracking-widest mt-1">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
