import React from 'react';
import { Home, Map, BarChart3, ShieldCheck, ArrowRight } from 'lucide-react';

const Services = () => {
  return (
    <section className="py-24 bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center md:text-left flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-xl">
            <h3 className="text-brand-500 font-extrabold uppercase tracking-[0.2em] text-sm mb-4">Ecosystem</h3>
            <h2 className="text-4xl md:text-5xl font-extrabold text-navy-900 tracking-tight leading-tight">Everything you need to thrive.</h2>
          </div>
          <button className="hidden md:inline-flex items-center text-navy-900 font-bold hover:text-brand-500 transition-colors group">
            View All Services
            <span className="ml-3 w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center border border-gray-100 group-hover:border-brand-200 transition-colors">
              <ArrowRight size={18} className="group-hover:text-brand-500 group-hover:translate-x-0.5 transition-transform" />
            </span>
          </button>
        </div>

        {/* Asymmetrical Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
          
          {/* Card 1: Spans 2 columns */}
          <div className="md:col-span-2 bento-card p-10 flex flex-col justify-between group overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-brand-100 to-transparent rounded-bl-full opacity-50 group-hover:scale-110 transition-transform duration-700"></div>
            <div className="relative z-10 w-16 h-16 rounded-2xl bg-brand-50 group-hover:bg-brand-500 flex items-center justify-center mb-6 transition-colors duration-500">
              <Home size={32} className="text-brand-500 group-hover:text-white transition-colors duration-500" />
            </div>
            <div className="relative z-10 mt-auto">
              <h3 className="text-3xl font-extrabold text-navy-900 mb-3 tracking-tight">Asset Management</h3>
              <p className="text-slate-500 text-lg leading-relaxed max-w-lg mb-6">Strategic management blueprints designed to quickly maximize property returns and ensure long-term sustainability.</p>
              <a href="#" className="inline-flex items-center text-brand-600 font-bold uppercase text-sm tracking-widest group-hover:text-brand-500">
                Explore <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bento-card p-10 flex flex-col justify-between group">
            <div className="w-14 h-14 rounded-2xl bg-accent-50 group-hover:bg-accent-500 flex items-center justify-center mb-6 transition-colors duration-500">
              <Map size={28} className="text-accent-500 group-hover:text-white transition-colors duration-500" />
            </div>
            <div className="mt-auto">
              <h3 className="text-2xl font-extrabold text-navy-900 mb-2 leading-tight">Association Management</h3>
              <p className="text-slate-500 leading-relaxed mb-6 block">Tools & resources to seamlessly scale your operations.</p>
              <button className="w-10 h-10 rounded-full border-2 border-slate-200 flex items-center justify-center group-hover:bg-accent-500 group-hover:border-accent-500 transition-colors">
                 <ArrowRight size={16} className="text-slate-400 group-hover:text-white" />
              </button>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bento-card p-10 flex flex-col justify-between group">
            <div className="w-14 h-14 rounded-2xl bg-slate-50 group-hover:bg-navy-900 flex items-center justify-center mb-6 transition-colors duration-500">
              <BarChart3 size={28} className="text-navy-900 group-hover:text-white transition-colors duration-500" />
            </div>
            <div className="mt-auto">
              <h3 className="text-2xl font-extrabold text-navy-900 mb-2 leading-tight">Financial Recovery</h3>
              <p className="text-slate-500 leading-relaxed mb-6 block">Professional debt recovery & financial optimization.</p>
              <button className="w-10 h-10 rounded-full border-2 border-slate-200 flex items-center justify-center group-hover:bg-navy-900 group-hover:border-navy-900 transition-colors">
                 <ArrowRight size={16} className="text-slate-400 group-hover:text-white" />
              </button>
            </div>
          </div>

          {/* Card 4: Spans 2 columns */}
          <div className="md:col-span-2 bento-card p-10 flex flex-col justify-between group overflow-hidden relative bg-navy-900 text-white">
            <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] mix-blend-overlay"></div>
            <div className="relative z-10 w-16 h-16 rounded-2xl bg-white/10 group-hover:bg-white flex items-center justify-center mb-6 transition-colors duration-500">
              <ShieldCheck size={32} className="text-white group-hover:text-navy-900 transition-colors duration-500" />
            </div>
            <div className="relative z-10 mt-auto">
              <h3 className="text-3xl font-extrabold text-white mb-3 tracking-tight">Real Estate Brokerage</h3>
              <p className="text-slate-400 text-lg leading-relaxed max-w-lg mb-6">Full-service, white-glove brokerage assistance for buying, selling, and leasing high-value properties.</p>
              <a href="#" className="inline-flex items-center text-white font-bold uppercase text-sm tracking-widest opacity-80 group-hover:opacity-100">
                Explore <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Services;
