import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Play, Star } from 'lucide-react';

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section className="relative min-h-[90vh] bg-mesh-dark overflow-hidden flex items-center pt-24 pb-20 clip-diagonal">
      {/* Background Decorative Rings */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border-[1px] border-white/5 rounded-full opacity-50 animate-[spin_60s_linear_infinite] pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[1200px] border-[1px] border-white/5 rounded-full opacity-30 animate-[spin_90s_linear_reverse_infinite] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col lg:flex-row items-center gap-16">
        
        {/* Left Content */}
        <div className="lg:w-[55%] text-left mt-10 md:mt-0">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel-dark mb-8 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-500"></span>
            </span>
            <span className="text-xs font-bold uppercase tracking-widest text-brand-100">Setting the New Standard</span>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-[5rem] font-extrabold text-white leading-[1.05] tracking-tight mb-8 opacity-0 animate-[fadeInUp_0.8s_ease-out_0.2s_forwards]">
            Elevating <br />
            <span className="text-gradient">Property</span> <br />
            Management.
          </h1>
          
          <p className="text-lg md:text-xl text-slate-400 mb-12 max-w-xl leading-relaxed font-medium opacity-0 animate-[fadeInUp_0.8s_ease-out_0.3s_forwards]">
             We empower communities with intelligent, transparent, and proactive management solutions engineered for the modern era.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 opacity-0 animate-[fadeInUp_0.8s_ease-out_0.4s_forwards]">
            <button className="group bg-white text-navy-950 px-8 py-4 rounded-full font-bold hover:bg-brand-50 transition-all flex items-center justify-center hover:-translate-y-1 duration-300 shadow-[0_0_30px_rgba(255,255,255,0.15)] hover:shadow-[0_0_40px_rgba(255,255,255,0.3)]">
              Get Started
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </button>
            <button className="group glass-panel-dark text-white px-8 py-4 rounded-full font-bold hover:bg-white/10 transition-all flex items-center justify-center hover:-translate-y-1 duration-300">
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center mr-3 group-hover:bg-white/20 transition-colors">
                <Play size={14} className="ml-1 text-accent-400" fill="currentColor" />
              </div>
              See it in action
            </button>
          </div>

          <div className="mt-14 flex items-center gap-4 opacity-0 animate-[fadeInUp_0.8s_ease-out_0.5s_forwards]">
             <div className="flex -space-x-3">
                {[1,2,3,4].map((i) => (
                  <img key={i} src={`https://randomuser.me/api/portraits/men/${i+20}.jpg`} alt="User" className="w-10 h-10 rounded-full border-2 border-navy-950" />
                ))}
             </div>
             <div>
                <div className="flex text-accent-400 mb-0.5">
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                </div>
                <p className="text-xs font-semibold text-slate-400">Trusted by 500+ Board Members</p>
             </div>
          </div>
        </div>

        {/* Right Content - Abstract UI Graphic */}
        <div className="lg:w-[45%] relative w-full opacity-0 animate-reveal" style={{ animationDelay: '0.4s' }}>
          <div className="relative w-full aspect-[4/5] rounded-[2.5rem] overflow-hidden glass-panel-dark border-white/10 p-2 shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
              alt="Premium Architecture" 
              className="w-full h-full object-cover rounded-[2.2rem] opacity-80 mix-blend-luminosity hover:mix-blend-normal hover:opacity-100 transition-all duration-1000"
            />
            {/* Floating Glass Modules overlaying the image */}
            <div className="absolute top-10 -left-6 md:-left-12 glass-panel p-4 rounded-2xl w-48 shadow-2xl animate-float">
               <div className="flex items-center gap-3 mb-2">
                 <div className="w-8 h-8 rounded-full bg-brand-500/20 flex items-center justify-center">
                   <div className="w-4 h-4 rounded-full bg-brand-500"></div>
                 </div>
                 <p className="text-sm font-bold text-navy-900 leading-tight">Financial<br/>Health</p>
               </div>
               <div className="h-1.5 w-full bg-slate-100 rounded-full mt-3 overflow-hidden">
                 <div className="h-full bg-gradient-to-r from-brand-400 to-accent-400 w-[85%] rounded-full"></div>
               </div>
            </div>

            <div className="absolute bottom-12 -right-6 md:-right-10 glass-panel p-4 rounded-2xl shadow-2xl animate-float" style={{ animationDelay: '2s' }}>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Active Units</p>
              <p className="text-3xl font-extrabold text-navy-900">15,420<span className="text-accent-500 text-lg">+</span></p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
