import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/logo.png';

const Footer = () => {
  return (
    <footer className="bg-navy-950 pt-32 pb-16 text-slate-400 relative overflow-hidden">
      {/* Mesh glow behind footer */}
      <div className="absolute top-0 right-1/2 w-full h-[600px] bg-brand-500 rounded-[100%] mix-blend-screen filter blur-[200px] opacity-10 pointer-events-none translate-x-1/2 -translate-y-1/2"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12 mb-24">
          
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center mb-8">
              <div className="bg-white p-2 rounded-xl shadow-[0_0_20px_rgba(255,255,255,0.1)] inline-flex items-center justify-center h-12 w-auto">
                 <img src={logo} alt="POSolutions Logo" className="h-[32px] w-auto object-contain" onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'block';
                }} />
                 <span className="ml-2 font-extrabold text-navy-900 tracking-tight hidden" style={{display: 'none'}}>POSolutions</span>
              </div>
            </Link>
            <p className="mb-8 max-w-sm text-lg leading-relaxed font-medium">
              Intelligent property and association management solutions engineered for the modern era.
            </p>
            <div className="flex space-x-4">
               {['TW', 'IN', 'FB', 'IG'].map((social, i) => (
                 <a key={i} href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center font-bold text-xs hover:bg-brand-500 hover:border-brand-500 hover:text-white transition-all transform hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(14,165,233,0.4)]">
                   {social}
                 </a>
               ))}
            </div>
          </div>

          <div className="lg:col-span-1">
            <h4 className="text-white font-extrabold mb-8 tracking-[0.2em] uppercase text-xs">Platform</h4>
            <ul className="space-y-4 font-medium">
              <li><Link to="/commercial" className="hover:text-brand-400 transition-colors">Asset Management</Link></li>
              <li><a href="#" className="hover:text-brand-400 transition-colors">Association Tools</a></li>
              <li><a href="#" className="hover:text-brand-400 transition-colors">Financial Hub</a></li>
              <li><a href="#" className="hover:text-brand-400 transition-colors">Brokerage</a></li>
            </ul>
          </div>

          <div className="lg:col-span-1">
            <h4 className="text-white font-extrabold mb-8 tracking-[0.2em] uppercase text-xs">Company</h4>
            <ul className="space-y-4 font-medium">
              <li><a href="#" className="hover:text-brand-400 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-brand-400 transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-brand-400 transition-colors">Blog & News</a></li>
              <li><a href="#" className="hover:text-brand-400 transition-colors">Contact</a></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-white font-extrabold mb-8 tracking-[0.2em] uppercase text-xs">Stay Updated</h4>
            <p className="mb-6 font-medium text-sm">Subscribe to our newsletter for the latest property management insights.</p>
            <form className="relative flex items-center">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="w-full bg-white/5 border border-white/10 rounded-full py-4 pl-6 pr-32 text-white placeholder-slate-500 focus:outline-none focus:border-brand-500 transition-colors"
              />
              <button 
                type="submit" 
                className="absolute right-2 top-2 bottom-2 bg-brand-500 text-white px-6 rounded-full font-bold text-sm hover:bg-brand-400 transition-colors shadow-lg"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-sm font-medium">
          <p>© {new Date().getFullYear()} POSolutions LLC. All rights reserved.</p>
          <div className="flex space-x-8 mt-6 md:mt-0 tracking-wider">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
