import React from 'react';
import { CreditCard, Wrench, FileText, Bell, ChevronRight } from 'lucide-react';

const features = [
  { icon: CreditCard, title: "Online Payments", desc: "Easily pay your HOA dues or rent securely using credit card or bank transfer." },
  { icon: Wrench, title: "Maintenance Requests", desc: "Submit, track, and review maintenance work orders instantly." },
  { icon: FileText, title: "Important Documents", desc: "Access community guidelines, newsletters, and financial reports 24/7." },
  { icon: Bell, title: "Community Updates", desc: "Receive immediate notifications about critical community news and events." }
];

const Homeowners = () => {
  return (
    <div className="pt-32 pb-24 min-h-screen bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-20 animate-fade-in-up">
          <h1 className="text-5xl md:text-6xl font-extrabold text-navy-900 tracking-tight leading-[1.1] mb-6">
            Welcome to your <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-500 to-accent-500">Homeowner Portal</span>
          </h1>
          <p className="text-xl text-slate-500 font-medium">
            Manage your account, submit requests, and stay connected with your community all in one secure place.
          </p>
        </div>

        {/* Action Panel */}
        <div className="bento-card max-w-4xl mx-auto p-1 text-center mb-24 animate-[fadeInUp_0.8s_ease-out_0.2s_forwards] opacity-0">
          <div className="bg-navy-950 p-12 md:p-16 rounded-[2rem] relative overflow-hidden flex flex-col items-center">
            {/* Dark mesh glow */}
            <div className="absolute inset-0 opacity-40 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] mix-blend-overlay"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-500 rounded-full mix-blend-screen filter blur-[150px] opacity-20 pointer-events-none"></div>

            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-8 relative z-10">Access Your Account</h2>
            <form className="w-full max-w-md flex flex-col gap-5 relative z-10">
              <input type="email" placeholder="Email Address" className="w-full bg-white/10 border border-white/20 rounded-xl py-4 px-6 text-white placeholder-slate-400 focus:outline-none focus:border-brand-500 transition-colors" />
              <input type="password" placeholder="Password" className="w-full bg-white/10 border border-white/20 rounded-xl py-4 px-6 text-white placeholder-slate-400 focus:outline-none focus:border-brand-500 transition-colors" />
              <button type="submit" className="w-full bg-brand-500 text-white py-4 rounded-xl font-bold text-lg hover:bg-brand-400 transition-all shadow-[0_0_20px_rgba(14,165,233,0.3)] hover:shadow-[0_0_30px_rgba(14,165,233,0.5)] flex justify-center items-center group">
                Sign In to Portal 
                <ChevronRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
              <div className="flex justify-between text-sm mt-4 font-medium text-slate-400">
                <a href="#" className="hover:text-white transition-colors">Forgot Password?</a>
                <a href="#" className="hover:text-brand-400 transition-colors">Register for Access</a>
              </div>
            </form>
          </div>
        </div>

        {/* Features Grid */}
        <div className="text-center mb-16 animate-[fadeInUp_0.8s_ease-out_0.4s_forwards] opacity-0">
           <h3 className="text-2xl md:text-3xl font-extrabold text-navy-900 tracking-tight">Portal Features</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto animate-[fadeInUp_0.8s_ease-out_0.6s_forwards] opacity-0">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <div key={i} className="bento-card p-10 flex items-start group">
                <div className="w-14 h-14 rounded-2xl bg-brand-50 flex items-center justify-center mr-6 shrink-0 group-hover:bg-brand-500 transition-colors duration-500">
                  <Icon size={24} className="text-brand-600 group-hover:text-white transition-colors duration-500" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-navy-900 mb-3 tracking-wide">{f.title}</h4>
                  <p className="text-slate-500 leading-relaxed font-medium">{f.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
};

export default Homeowners;
