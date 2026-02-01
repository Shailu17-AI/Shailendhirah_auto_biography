import React from 'react';
import { ExternalLink, Github, Zap } from 'lucide-react';
import { PROJECTS } from '../constants';
import { Reveal } from './Reveal';

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-24 bg-black/20">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <h2 className="text-4xl lg:text-5xl font-display font-bold mb-4">Featured <span className="text-gradient">Projects</span></h2>
              <p className="text-slate-400 max-w-xl">
                Highlighting my work in AI, Cloud Computing, and Full Stack Development.
              </p>
            </div>
            <a 
              href="https://github.com/Shailu17-AI" 
              target="_blank" 
              rel="noreferrer"
              className="flex items-center gap-2 text-brand-accent hover:text-white transition-colors font-medium"
            >
              View Github <Github size={18} />
            </a>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project, index) => (
            <Reveal key={index} delay={index * 150} className={project.featured ? "md:col-span-2 lg:col-span-2" : ""}>
              <div className="group relative rounded-3xl overflow-hidden h-full glass-card border-0">
                {/* Image Background */}
                <div className="absolute inset-0">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-brand-dark/80 group-hover:bg-brand-dark/60 transition-colors duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/50 to-transparent" />
                </div>

                {/* Content */}
                <div className="relative p-8 h-full flex flex-col justify-end">
                  {project.featured && (
                    <div className="absolute top-6 left-6 px-3 py-1 bg-brand-primary text-white text-xs font-bold uppercase tracking-wider rounded-full flex items-center gap-1">
                      <Zap size={12} fill="currentColor" /> Featured
                    </div>
                  )}
                  
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-brand-accent transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-slate-300 mb-6 line-clamp-3 text-sm leading-relaxed">
                      {project.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.technologies.map((tech) => (
                        <span key={tech} className="px-3 py-1 bg-white/10 backdrop-blur-md rounded-lg text-xs font-medium text-slate-200 border border-white/5">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex gap-4 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-100">
                      {project.github && (
                        <a href={project.github} target="_blank" rel="noreferrer" className="p-2 rounded-full bg-white/10 hover:bg-brand-primary transition-colors text-white">
                          <Github size={20} />
                        </a>
                      )}
                      {project.link && (
                        <a href={project.link} target="_blank" rel="noreferrer" className="p-2 rounded-full bg-white/10 hover:bg-brand-accent transition-colors text-white">
                          <ExternalLink size={20} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;