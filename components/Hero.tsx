import React from 'react';
import { ArrowRight } from 'lucide-react';
import { OWNER } from '../constants';
import { Reveal } from './Reveal';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-28 pb-12 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-brand-secondary/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-brand-primary/10 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center relative z-10">
        
        {/* Text Content Column - Left on Desktop */}
        <div className="space-y-8 relative text-center lg:text-left order-1">
          
          <div className="space-y-6">
            <Reveal delay={200}>
              <h1 className="text-5xl lg:text-7xl font-display font-bold leading-[1.1]">
                Hello, I'm <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent via-brand-primary to-brand-secondary inline-block mt-2 pb-2">
                  {OWNER.name}
                </span>
              </h1>
            </Reveal>

            <Reveal delay={300}>
              <div className="text-xl lg:text-2xl text-slate-300 font-light max-w-2xl mx-auto lg:mx-0 space-y-3">
                {OWNER.title.split('|').map((part, i) => (
                  <p key={i} className="flex items-center justify-center lg:justify-start gap-4 group">
                    <span className="hidden lg:inline-block w-8 h-[1px] bg-white/20 group-hover:w-12 group-hover:bg-brand-accent transition-all duration-300" />
                    <span className="font-display tracking-wide group-hover:text-white transition-colors">{part.trim()}</span>
                  </p>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={400}>
            <p className="text-slate-400 max-w-xl mx-auto lg:mx-0 leading-relaxed text-lg lg:border-l-2 lg:border-brand-primary/30 lg:pl-6 py-2">
              {OWNER.about}
            </p>
          </Reveal>

          <Reveal delay={500}>
            <div className="flex flex-wrap gap-4 pt-4 justify-center lg:justify-start">
              <button 
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                className="group px-8 py-4 rounded-full bg-white text-brand-dark font-bold flex items-center gap-2 hover:bg-slate-200 transition-all hover:scale-105 active:scale-95"
              >
                View Projects
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </Reveal>
        </div>

        {/* Profile Image Column - Right on Desktop */}
        <div className="flex justify-center lg:justify-end order-2">
           <Reveal delay={100} width="100%" className="flex justify-center lg:justify-end">
            <div className="relative group w-fit mx-auto lg:mx-0">
                
                {/* Decorative Elements Behind */}
                <div className="absolute -z-10 top-0 -right-4 w-full h-full bg-gradient-to-tr from-brand-primary to-brand-secondary rounded-[3rem] blur-2xl opacity-20 animate-pulse" />
                
                {/* Card Container with Gradient Border */}
                <div className="relative p-[3px] rounded-[3rem] bg-gradient-to-br from-brand-accent via-brand-primary to-brand-secondary shadow-2xl shadow-brand-primary/20 transition-transform duration-500 hover:-translate-y-2">
                    
                    {/* Inner Dark/Glass Background providing padding */}
                    <div className="bg-brand-dark/90 backdrop-blur-xl rounded-[calc(3rem-3px)] p-4 relative overflow-hidden">
                       
                       {/* Subtle inner shine */}
                       <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />

                       {/* The Image */}
                       <div className="relative w-72 h-[26rem] md:w-80 md:h-[30rem] rounded-[2.2rem] overflow-hidden shadow-inner">
                          <img 
                            src={OWNER.profileImage} 
                            alt={OWNER.name}
                            className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                          />
                          {/* Inner overlay for contrast integration */}
                          <div className="absolute inset-0 ring-1 ring-inset ring-black/10 rounded-[2.2rem]" />
                       </div>
                    </div>
                </div>

                {/* Optional floating badge for extra polish */}
                <div className="absolute -bottom-6 -left-6 z-20 hidden md:block">
                    <div className="glass-card p-4 rounded-2xl flex items-center gap-3 animate-bounce shadow-lg shadow-brand-primary/20 delay-700 bg-[#0f172a]/80 backdrop-blur-md border border-white/10">
                        <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                        <span className="text-sm font-medium text-white">Open to Work</span>
                    </div>
                </div>
            </div>
           </Reveal>
        </div>

      </div>
    </section>
  );
};

export default Hero;