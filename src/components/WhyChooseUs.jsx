import React from 'react';
import { CheckCircle2, ShieldCheck, Clock, FileText } from 'lucide-react';

const reasons = [
  { icon: BarChart3 => <BarChart3 size={24} className="text-white" />, title: "Transparency First", desc: "Real-time access to financial data and vendor contracts for all board members." },
  { icon: Clock => <Clock size={24} className="text-white" />, title: "Proactive Maintenance", desc: "Rigorous facility inspections and verified secure contractor access." },
  { icon: FileText => <FileText size={24} className="text-white" />, title: "Legal Compliance", desc: "Strict adherence to state statutes, minimizing community liability." }
];

const WhyChooseUs = () => {
  return (
    <section className="bg-navy-950 py-32 text-white relative overflow-hidden">
      {/* Background Deep Glows */}
      <div className="absolute top-1/4 -right-1/4 w-[800px] h-[800px] bg-brand-600 rounded-full mix-blend-screen filter blur-[200px] opacity-20 pointer-events-none"></div>
      <div className="absolute -bottom-1/4 -left-1/4 w-[600px] h-[600px] bg-accent-600 rounded-full mix-blend-screen filter blur-[150px] opacity-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-20">
          
          {/* Text Content */}
          <div className="lg:w-1/2 order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel-dark mb-8">
              <ShieldCheck size={16} className="text-accent-400" />
              <span className="text-xs font-bold uppercase tracking-widest text-slate-300">Why Choose Us</span>
            </div>

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-10 leading-[1.1] tracking-tight">
              Why Communities <br/>
              <span className="text-gradient">Trust POSolutions</span>
            </h2>
            <p className="text-slate-400 text-lg md:text-xl mb-14 leading-relaxed max-w-lg font-medium">
              We combine deep local market expertise with cutting-edge SaaS technology to deliver completely transparent management and unparalleled peace of mind.
            </p>
            
            <div className="space-y-8 mb-14">
              {reasons.map((r, i) => (
                <div key={i} className="flex items-start group/item">
                  <div className="w-14 h-14 rounded-2xl glass-panel-dark flex items-center justify-center mr-6 group-hover/item:border-brand-500 transition-colors duration-500 shrink-0">
                    {r.icon()}
                  </div>
                  <div>
                    <h4 className="font-bold text-white mb-2 text-xl tracking-wide group-hover/item:text-brand-400 transition-colors">{r.title}</h4>
                    <p className="text-slate-400 leading-relaxed text-sm md:text-base font-medium">{r.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Image Display */}
          <div className="lg:w-1/2 order-1 lg:order-2 w-full relative">
             <div className="relative aspect-square md:aspect-auto md:h-[700px] rounded-[3rem] overflow-hidden glass-panel-dark p-2 animate-float" style={{ animationDelay: '0s', animationDuration: '10s' }}>
                <img 
                  src="https://images.unsplash.com/photo-1556761175-5973dc0f32d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                  alt="Corporate team" 
                  className="w-full h-full object-cover rounded-[2.5rem] mix-blend-luminosity hover:mix-blend-normal transition-all duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-transparent opacity-60"></div>

                {/* Glass card overlap */}
                <div className="absolute bottom-10 left-10 right-10 glass-panel border-white/20 p-6 rounded-3xl backdrop-blur-2xl">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-brand-500 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="text-white" size={24} />
                    </div>
                    <div>
                      <p className="text-white font-bold text-lg leading-tight mb-1">Board Meeting Approved</p>
                      <p className="text-slate-300 text-sm">Voted #1 management firm in local polls.</p>
                    </div>
                  </div>
                </div>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
