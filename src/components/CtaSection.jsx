import React from 'react';
import { ArrowRight } from 'lucide-react';

const CtaSection = () => {
  return (
    <section className="py-32 bg-white relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="relative rounded-[3rem] overflow-hidden bg-navy-950 p-1 lg:p-2 shadow-2xl">
          {/* Inner glass wrapper */}
          <div className="relative w-full h-full rounded-[2.8rem] bg-mesh-dark overflow-hidden flex flex-col items-center justify-center py-24 md:py-32 px-6 text-center">
            
            {/* Background glowing orbs */}
            <div className="absolute top-0 right-1/4 w-[400px] h-[400px] bg-brand-500 rounded-full mix-blend-screen filter blur-[100px] opacity-40 animate-float"></div>
            <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-accent-500 rounded-full mix-blend-screen filter blur-[100px] opacity-40 animate-float" style={{ animationDelay: '2s' }}></div>

            <h2 className="relative z-10 text-4xl md:text-5xl lg:text-7xl font-extrabold text-white mb-8 tracking-tight leading-[1.05] max-w-4xl">
              Transform your <br className="hidden md:block"/> community today.
            </h2>
            <p className="relative z-10 text-slate-300 text-lg md:text-2xl mb-14 max-w-2xl mx-auto font-medium leading-relaxed">
              Join over 15,000 homes currently experiencing effortless, transparent, and responsive community management.
            </p>
            
            <div className="relative z-10 flex flex-col sm:flex-row justify-center gap-6 w-full sm:w-auto">
              <button className="group bg-white text-navy-950 px-10 py-5 rounded-full font-extrabold text-lg hover:bg-brand-50 transition-all shadow-[0_0_30px_rgba(255,255,255,0.2)] hover:shadow-[0_0_50px_rgba(255,255,255,0.4)] hover:-translate-y-1 duration-300 flex items-center justify-center">
                Request a Proposal
                <ArrowRight className="ml-3 group-hover:translate-x-1 transition-transform" size={20} />
              </button>
              <button className="glass-panel-dark text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-white/10 transition-all flex items-center justify-center hover:-translate-y-1 duration-300">
                Call (800) 555-0199
              </button>
            </div>
            
          </div>
        </div>
      </div>
    </section>
  );
};

export default CtaSection;
