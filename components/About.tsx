import React from 'react';
import { GraduationCap, Calendar } from 'lucide-react';
import { EDUCATION } from '../constants';
import { Reveal } from './Reveal';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 relative bg-brand-dark/50 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-brand-primary/5 blur-[80px] rounded-full -translate-y-1/2" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <Reveal>
          <div className="text-center mb-20">
             <h2 className="text-4xl lg:text-5xl font-display font-bold mb-6">Education & <span className="text-gradient">Journey</span></h2>
             <div className="h-1 w-24 bg-gradient-to-r from-brand-primary to-brand-secondary mx-auto rounded-full" />
          </div>
        </Reveal>

        <div className="grid md:grid-cols-[1fr_auto_1fr] gap-8 relative">
          {/* Central Line */}
          <div className="hidden md:block w-px bg-gradient-to-b from-transparent via-brand-primary/50 to-transparent absolute left-1/2 top-0 bottom-0 transform -translate-x-1/2" />

          {EDUCATION.map((edu, index) => {
            const isLeft = index % 2 === 0;
            return (
              <React.Fragment key={index}>
                {/* Left Side */}
                <div className={`flex flex-col ${isLeft ? 'md:items-end md:text-right' : 'md:items-start'} items-center`}>
                  {isLeft ? (
                    <Reveal delay={index * 150} width="100%">
                      <EducationCard edu={edu} align="right" />
                    </Reveal>
                  ) : <div className="hidden md:block" />}
                </div>

                {/* Center Node */}
                <div className="hidden md:flex flex-col items-center pt-8 relative">
                  <div className="w-3 h-3 rounded-full bg-brand-accent shadow-[0_0_15px_rgba(6,182,212,0.8)] z-10 ring-4 ring-brand-dark" />
                </div>

                {/* Right Side */}
                <div className={`flex flex-col ${!isLeft ? 'md:items-start md:text-left' : 'md:items-end'} items-center`}>
                   {!isLeft ? (
                      <Reveal delay={index * 150} width="100%">
                        <EducationCard edu={edu} align="left" />
                      </Reveal>
                   ) : <div className="hidden md:block" />}
                   
                   <div className="md:hidden w-full">
                     {!isLeft && (
                        <div className="md:hidden">
                        </div>
                     )}
                   </div>
                </div>
                
                <div className="md:hidden col-span-3 w-full mb-8 last:mb-0">
                    <Reveal delay={index * 150} width="100%">
                      <EducationCard edu={edu} align="left" />
                    </Reveal>
                </div>

              </React.Fragment>
            );
          })}
        </div>
      </div>
    </section>
  );
};

const EducationCard = ({ edu, align = "left" }: { edu: any, align?: "left" | "right" }) => (
  <div className="relative group w-full">
    {/* Glow Border Effect */}
    <div className="absolute -inset-0.5 bg-gradient-to-r from-brand-primary to-brand-secondary rounded-2xl blur opacity-20 group-hover:opacity-50 transition duration-500"></div>
    
    {/* Card Body */}
    <div className="relative bg-slate-900/90 backdrop-blur-xl p-6 lg:p-8 rounded-2xl border border-white/10 group-hover:border-white/20 transition-all shadow-xl">
      <div className="flex flex-col gap-4">
        
        {/* Header Section */}
        <div className={`flex flex-col gap-2 ${align === "right" ? "md:items-end" : "md:items-start"}`}>
          <div className="flex items-center gap-3">
             <h3 className="text-xl lg:text-2xl font-bold text-white leading-tight">
                {edu.degree}
             </h3>
          </div>
          
          <div className="flex items-center gap-2 text-brand-primary font-medium">
             <GraduationCap size={18} />
             <span>{edu.institution}</span>
          </div>
          
          {edu.year && (
             <span className="w-fit px-3 py-1 rounded-full bg-brand-primary/10 border border-brand-primary/20 text-xs text-brand-accent font-semibold tracking-wide flex items-center gap-1.5">
                <Calendar size={12} />
                {edu.year}
             </span>
          )}
        </div>

        {/* Divider */}
        <div className={`h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent ${align === "right" ? "bg-gradient-to-l" : ""}`} />

        {/* Description */}
        <p className={`text-slate-400 text-sm leading-relaxed ${align === "right" ? "md:text-right" : "md:text-left"}`}>
          {edu.description}
        </p>
      </div>
    </div>
  </div>
);

export default About;