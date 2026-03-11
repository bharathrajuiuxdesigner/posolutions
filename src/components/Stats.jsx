import React from 'react';
import { Home, Building, DollarSign, MapPin } from 'lucide-react';

const stats = [
  { icon: Home, value: "15K+", label: "UNITS MANAGED" },
  { icon: Building, value: "20+", label: "PROPERTIES" },
  { icon: DollarSign, value: "$7.5M", label: "PORTFOLIO" },
  { icon: MapPin, value: "Georgia", label: "SERVICING" }
];

const Stats = () => {
  return (
    <section className="relative z-20 pb-20 -mt-16 md:-mt-24 px-6 max-w-7xl mx-auto">
      <div className="glass-panel p-2 rounded-[2rem] shadow-2xl overflow-hidden">
        <div className="bg-white rounded-[1.75rem] p-8 md:p-10 grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 divide-y md:divide-y-0 md:divide-x divide-gray-100">
          {stats.map((s, i) => {
            const Icon = s.icon;
            return (
              <div key={i} className={`flex flex-col items-center text-center group ${i > 1 ? 'pt-8 md:pt-0' : ''} ${i % 2 !== 0 && i < 2 ? 'pt-0' : ''}`}>
                <div className="w-12 h-12 rounded-full bg-brand-50 text-brand-500 group-hover:bg-brand-500 group-hover:text-white flex items-center justify-center mb-4 transition-colors duration-500">
                  <Icon size={20} />
                </div>
                <div className="text-3xl md:text-5xl font-extrabold text-navy-900 mb-1 tracking-tight">
                  {s.value}
                </div>
                <div className="text-[10px] md:text-xs font-extrabold text-slate-400 uppercase tracking-widest">
                  {s.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Stats;
