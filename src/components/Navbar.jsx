import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';
import logo from '../assets/logo.png';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`fixed w-full z-50 transition-all duration-700 ${scrolled ? 'top-4 px-4 sm:px-6' : 'top-0 px-0'}`}>
      <nav className={`mx-auto transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${scrolled ? 'max-w-6xl glass-panel rounded-full shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)]' : 'max-w-7xl bg-transparent'}`}>
        <div className={`flex justify-between items-center transition-all duration-500 ${scrolled ? 'px-6 h-16 sm:h-20' : 'px-6 sm:px-10 h-28'}`}>
          {/* Logo */}
          <Link to="/" className="flex items-center group relative z-10">
            <div className={`transition-all duration-500 rounded-xl flex items-center justify-center overflow-hidden ${scrolled ? 'h-10' : 'h-12'}`}>
              <img src={logo} alt="POSolutions Logo" className="h-full w-auto object-contain group-hover:scale-105 transition-transform duration-500" onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'flex';
              }} />
              <div className="hidden bg-gradient-to-br from-brand-500 to-accent-500 h-full aspect-square text-white font-bold items-center justify-center rounded-xl shadow-lg" style={{display: 'none'}}>
                PO
              </div>
            </div>
            <span className={`ml-3 font-extrabold tracking-tight hidden group-hover:text-brand-500 transition-colors duration-300 ${scrolled ? 'text-xl text-navy-900' : 'text-2xl text-white'}`} style={{display: 'none'}}>POSolutions</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center space-x-1">
            {['Home', 'Services', 'Our Company', 'Blogs'].map((item, i) => (
              <a key={i} href={item === 'Home' ? '#/' : '#'} className={`px-5 py-2.5 rounded-full font-semibold text-sm transition-all duration-300 hover:bg-black/5 ${scrolled ? 'text-navy-900 hover:text-brand-600' : 'text-white/90 hover:text-white hover:bg-white/10'}`}>
                {item}
              </a>
            ))}
          </div>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center space-x-3">
             <Link to="/homeowners" className={`font-semibold text-sm px-4 py-2 rounded-full transition-all ${scrolled ? 'text-navy-700 hover:text-brand-600' : 'text-white/90 hover:text-white'}`}>
              Login
            </Link>
            <button className={`group px-6 py-2.5 rounded-full font-bold text-sm flex items-center transition-all duration-300 shadow-xl ${scrolled ? 'bg-navy-900 text-white hover:bg-brand-600 hover:shadow-brand-500/30' : 'bg-white text-navy-900 hover:bg-brand-50'}`}>
              Get Proposal
              <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center relative z-10">
            <button onClick={() => setIsOpen(!isOpen)} className={`p-2 rounded-full transition-colors ${scrolled ? 'text-navy-900 hover:bg-gray-100' : 'text-white hover:bg-white/20'}`}>
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Nav Overlay */}
      <div className={`lg:hidden fixed inset-0 bg-navy-950/95 backdrop-blur-2xl transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${isOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'}`}>
        <div className="flex flex-col h-full justify-center px-8 space-y-6">
          {['Home', 'Services', 'Our Company', 'Blogs'].map((item, i) => (
            <a key={i} href="#" onClick={() => setIsOpen(false)} className="text-3xl font-extrabold text-white/90 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-brand-400 hover:to-accent-400 transition-all transform hover:translate-x-2">
              {item}
            </a>
          ))}
          <div className="pt-8 border-t border-white/10 flex flex-col space-y-4">
            <Link to="/homeowners" onClick={() => setIsOpen(false)} className="text-xl font-bold text-white/70 hover:text-white transition-colors">Homeowner Login</Link>
            <button className="bg-brand-500 text-white py-4 rounded-full font-bold text-lg hover:bg-brand-400 transition-colors">
              Request a Proposal
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
