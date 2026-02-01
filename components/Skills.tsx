import React from 'react';
import { SKILLS } from '../constants';
import { Reveal } from './Reveal';

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-brand-secondary/10 blur-[100px] rounded-full" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-brand-primary/10 blur-[100px] rounded-full" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <Reveal>
          <div className="mb-16">
            <h2 className="text-4xl lg:text-6xl font-display font-bold mb-6">
              Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-brand-primary">Arsenal</span>
            </h2>
            <p className="text-slate-400 max-w-2xl text-lg">
              A robust set of tools and technologies I use to architect secure, scalable, and intelligent digital solutions.
            </p>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SKILLS.map((category, index) => (
            <Reveal key={category.title} delay={index * 100} className="h-full">
              <div className="glass-card p-8 rounded-3xl h-full hover:-translate-y-2 transition-transform duration-300 group">
                <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-brand-primary/20 transition-colors">
                  <category.icon className="text-brand-accent w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white mb-6">{category.title}</h3>
                <div className="space-y-3">
                  {category.skills.map((skill) => (
                    <div key={skill} className="flex items-center gap-3 text-slate-300">
                      <div className="w-1.5 h-1.5 bg-brand-secondary rounded-full" />
                      <span className="text-sm font-medium">{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;