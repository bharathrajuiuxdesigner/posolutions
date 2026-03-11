import React from 'react';
import { ClipboardCheck, Target, Cog, BarChart, ArrowRight } from 'lucide-react';

const steps = [
  { icon: ClipboardCheck, title: "1. Audit", desc: "Comprehensive review of all operations, vendor relations, and previous financials." },
  { icon: Target, title: "2. Strategy", desc: "An actionable, data-driven roadmap uniquely tailored to your community goals." },
  { icon: Cog, title: "3. Management", desc: "Active day-to-day oversight, tight enforcement, and seamless resident support." },
  { icon: BarChart, title: "4. Optimization", desc: "Continuous performance reviews, cost reductions, and structural enhancements." }
];

const Roadmap = () => {
  return (
    <section className="py-32 bg-[#f8fafc] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-24">
          <h3 className="text-accent-600 font-extrabold uppercase tracking-[0.2em] text-sm mb-4">Framework</h3>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-navy-900 tracking-tight">The Path to <span className="text-transparent bg-clip-text bg-gradient-to-r from-navy-900 to-slate-400">Excellence</span></h2>
        </div>

        <div className="relative">
          {/* Animated Connecting Line */}
          <div className="hidden lg:block absolute top-1/2 -translate-y-1/2 left-0 right-0 h-[2px] bg-slate-200 z-0">
             <div className="absolute top-0 left-0 h-full w-1/3 bg-gradient-to-r from-transparent via-brand-400 to-transparent opacity-50 animate-[float_4s_linear_infinite]" style={{ transformOrigin: 'left' }}></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative z-10">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <div key={i} className="flex flex-col group relative">
                  {/* Arrow for mobile/tablet */}
                  {i < steps.length - 1 && (
                    <div className="hidden md:block lg:hidden absolute top-12 -right-10 text-slate-300">
                      <ArrowRight size={32} />
                    </div>
                  )}

                  <div className="w-24 h-24 rounded-full bg-white border border-slate-200 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.1)] flex items-center justify-center mb-8 mx-auto lg:mx-0 relative group-hover:bg-navy-900 group-hover:scale-110 group-hover:border-navy-900 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]">
                    <Icon size={32} className="text-navy-900 group-hover:text-white transition-colors duration-500" />
                    
                    {/* Glow behind icon */}
                    <div className="absolute inset-0 rounded-full bg-brand-500 opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500"></div>
                  </div>
                  
                  <div className="text-center lg:text-left">
                    <h4 className="text-2xl font-extrabold text-navy-900 mb-4 tracking-tight group-hover:text-brand-600 transition-colors">{step.title}</h4>
                    <p className="text-base text-slate-500 leading-relaxed font-medium">
                      {step.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Roadmap;
