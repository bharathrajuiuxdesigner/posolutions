import React from 'react';
import { Building2, ChartBar, Wrench, Shield, ArrowRight } from 'lucide-react';

const servicesList = [
  { icon: Building2, title: "Property Management", desc: "Comprehensive tenant relations, lease administration, and facility management." },
  { icon: ChartBar, title: "Asset Optimization", desc: "Financial analysis, portfolio strategy, and revenue enhancement programs." },
  { icon: Wrench, title: "Preventative Maintenance", desc: "24/7 scheduled and emergency maintenance handled by vetted professionals." },
  { icon: Shield, title: "Risk Mitigation", desc: "Insurance analysis, compliance audits, and strict legal adherence." }
];

const Commercial = () => {
  return (
    <div className="pt-32 pb-24 min-h-screen bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row justify-between items-end mb-24 gap-12 animate-fade-in-up">
          <div className="lg:w-2/3">
            <h3 className="text-brand-500 font-extrabold uppercase tracking-[0.2em] text-sm mb-6">Institutional Grade</h3>
            <h1 className="text-5xl md:text-7xl font-extrabold text-navy-900 tracking-tight leading-[1.05]">
              Commercial <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-navy-900 to-slate-400">Asset Management</span>
            </h1>
          </div>
          <div className="lg:w-1/3">
            <p className="text-xl text-slate-500 font-medium leading-relaxed">
              We protect and enhance the value of your commercial real estate investments through strategic foresight and meticulous operations.
            </p>
          </div>
        </div>

        {/* Main Banner Image */}
        <div className="relative w-full h-[500px] md:h-[600px] rounded-[3rem] overflow-hidden mb-24 bento-card p-2 animate-[fadeInUp_0.8s_ease-out_0.2s_forwards] opacity-0">
          <img 
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80" 
            alt="Commercial skyscraper" 
            className="w-full h-full object-cover rounded-[2.5rem]"
          />
          {/* Overlay card */}
          <div className="absolute bottom-10 left-10 md:bottom-16 md:left-16 glass-panel-dark p-8 rounded-3xl max-w-md backdrop-blur-3xl shadow-2xl border-white/20">
             <h3 className="text-3xl font-extrabold text-white tracking-tight mb-4">Maximize Returns</h3>
             <p className="text-slate-300 font-medium leading-relaxed mb-8">Our commercial division focuses entirely on increasing NOI while preserving capital assets.</p>
             <button className="group bg-brand-500 text-white px-8 py-4 rounded-full font-bold flex items-center justify-center hover:bg-brand-400 transition-all shadow-[0_0_20px_rgba(14,165,233,0.3)]">
               Request Audit
               <ArrowRight className="ml-3 group-hover:translate-x-1 transition-transform" size={20} />
             </button>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-[fadeInUp_0.8s_ease-out_0.4s_forwards] opacity-0">
          {servicesList.map((s, i) => {
            const Icon = s.icon;
            return (
              <div key={i} className="bento-card p-12 flex flex-col h-full group">
                <div className="w-16 h-16 rounded-2xl bg-brand-50 flex items-center justify-center mb-8 shrink-0 group-hover:bg-brand-500 group-hover:-translate-y-2 transition-all duration-500 shadow-sm group-hover:shadow-[0_15px_30px_-10px_rgba(14,165,233,0.4)]">
                  <Icon size={32} className="text-brand-600 group-hover:text-white transition-colors duration-500" />
                </div>
                <h3 className="text-3xl font-extrabold text-navy-900 tracking-tight mb-4 group-hover:text-brand-600 transition-colors">{s.title}</h3>
                <p className="text-slate-500 text-lg leading-relaxed font-medium mb-10 flex-grow">
                  {s.desc}
                </p>
                <div className="border-t border-slate-100 pt-6 mt-auto flex justify-between items-center group/btn cursor-pointer">
                  <span className="font-bold text-navy-900 tracking-wide uppercase text-sm group-hover/btn:text-brand-500 transition-colors">Learn More</span>
                  <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center group-hover/btn:bg-brand-500 transition-colors">
                    <ArrowRight size={16} className="text-slate-400 group-hover/btn:text-white transition-colors" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
};

export default Commercial;
