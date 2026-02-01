import React from 'react';
import { Award, ExternalLink } from 'lucide-react';
import { CERTIFICATES } from '../constants';
import { Reveal } from './Reveal';

const Certificates: React.FC = () => {
  return (
    <section id="certificates" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-display font-bold mb-4">Certifications</h2>
            <p className="text-slate-400">Validating expertise through recognized institutions</p>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CERTIFICATES.map((cert, index) => {
             const CardContent = () => (
                <div className="bg-brand-dark/50 rounded-xl p-6 h-full flex flex-col items-center text-center relative overflow-hidden">
                  <div className="w-16 h-16 bg-brand-primary/10 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform z-10">
                    <Award className="text-brand-primary w-8 h-8" />
                  </div>
                  
                  <h3 className="text-lg font-bold text-white mb-2 z-10">{cert.title}</h3>
                  <p className="text-brand-accent text-sm font-medium mb-1 z-10">{cert.issuer}</p>
                  <p className="text-slate-500 text-xs z-10">{cert.date}</p>
                  
                  {/* Click Indication */}
                  {cert.image && (
                    <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity z-10 text-xs text-brand-secondary flex items-center gap-1">
                      View Certificate <ExternalLink size={12} />
                    </div>
                  )}

                  {/* Optional Image Hover Reveal or Background */}
                  {cert.image && (
                    <div className="absolute inset-0 bg-brand-dark opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center">
                      <div className="absolute inset-0 bg-black/60 z-0" />
                      <img src={cert.image} alt={cert.title} className="absolute inset-0 w-full h-full object-cover opacity-30 blur-[2px] scale-105" />
                      <div className="relative z-10 bg-brand-primary px-4 py-2 rounded-full text-white text-sm font-bold shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform">
                        View Full
                      </div>
                    </div>
                  )}
                </div>
             );

             return (
              <Reveal key={index} delay={index * 100}>
                {cert.image ? (
                   <a 
                     href={cert.image} 
                     target="_blank" 
                     rel="noopener noreferrer"
                     className="block glass-card p-1 rounded-2xl group hover:border-brand-primary/50 transition-colors cursor-pointer h-full"
                   >
                     <CardContent />
                   </a>
                ) : (
                  <div className="glass-card p-1 rounded-2xl group hover:border-brand-primary/50 transition-colors h-full">
                     <CardContent />
                  </div>
                )}
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Certificates;