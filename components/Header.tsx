import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { NAV_ITEMS, OWNER } from '../constants';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        scrolled ? 'bg-brand-dark/80 backdrop-blur-md border-white/5 py-3' : 'bg-transparent border-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Professional Logo Area */}
        <div className="flex items-center gap-3 cursor-pointer group" onClick={() => handleNavClick('#home')}>
          {/* Custom DevSecOps Logo */}
          <div className="relative w-11 h-11">
            <div className="absolute inset-0 bg-brand-primary/40 blur-xl rounded-full opacity-50 group-hover:opacity-100 transition-opacity duration-500" />
            <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="relative w-full h-full transform transition-transform duration-700 group-hover:rotate-[360deg]">
              <defs>
                <linearGradient id="logoGrad" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#06b6d4" />
                  <stop offset="100%" stopColor="#6366f1" />
                </linearGradient>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                  <feMerge>
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
              </defs>
              {/* Hexagon Outer (Ops) */}
              <path d="M32 2L58 17V47L32 62L6 47V17L32 2Z" stroke="url(#logoGrad)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="rgba(15, 23, 42, 0.5)" />
              {/* Shield Inner (Security) */}
              <path d="M32 14C32 14 50 18 50 30C50 44 32 54 32 54C32 54 14 44 14 30C14 18 32 14 32 14Z" stroke="white" strokeWidth="1.5" strokeOpacity="0.8" />
              {/* Circuit Node Center (Dev/Stack) */}
              <circle cx="32" cy="32" r="4" fill="#06b6d4" filter="url(#glow)" />
              <path d="M32 36V44" stroke="#06b6d4" strokeWidth="2" strokeLinecap="round" />
              <path d="M32 20V28" stroke="#06b6d4" strokeWidth="2" strokeLinecap="round" />
              <path d="M22 32H28" stroke="#06b6d4" strokeWidth="2" strokeLinecap="round" />
              <path d="M36 32H42" stroke="#06b6d4" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
          
          {/* Brand Text */}
          <div className="flex flex-col md:flex-row md:items-baseline gap-0 md:gap-1">
            <span className="font-display font-bold text-xl md:text-2xl text-white tracking-tight leading-none">
              Shailendhirah
            </span>
            <span className="font-display font-medium text-sm md:text-lg text-transparent bg-clip-text bg-gradient-to-r from-brand-secondary to-brand-accent leading-none">
              .Autobiography
            </span>
          </div>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.label}
              onClick={() => handleNavClick(item.href)}
              className="text-sm font-medium text-slate-300 hover:text-white relative group py-1"
            >
              {item.label}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-secondary transition-all duration-300 group-hover:w-full" />
            </button>
          ))}
        </nav>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-slate-200 hover:text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-brand-dark/95 backdrop-blur-xl z-40 flex flex-col items-center justify-center gap-8 transition-all duration-300 ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        {NAV_ITEMS.map((item) => (
          <button
            key={item.label}
            onClick={() => handleNavClick(item.href)}
            className="text-2xl font-display font-bold text-slate-300 hover:text-brand-primary transition-colors"
          >
            {item.label}
          </button>
        ))}
        
        <div className="w-16 h-px bg-white/10" />
        
        <a 
          href={`tel:+${OWNER.phoneRaw}`}
          className="flex items-center gap-3 text-xl font-display font-bold text-brand-accent hover:text-white transition-colors"
        >
          <Phone size={24} />
          {OWNER.phone}
        </a>

        <button 
          onClick={() => setIsOpen(false)}
          className="absolute top-6 right-6 p-2 rounded-full bg-white/5"
        >
          <X size={24} />
        </button>
      </div>
    </header>
  );
};

export default Header;