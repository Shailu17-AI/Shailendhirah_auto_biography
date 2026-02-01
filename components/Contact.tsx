import React from 'react';
import { Mail, ArrowUp, Phone, MessageCircle } from 'lucide-react';
import { OWNER, SOCIALS } from '../constants';
import { Reveal } from './Reveal';

const Contact: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contact" className="relative pt-24 pb-12 bg-black border-t border-white/10 overflow-hidden">
      {/* Footer Gradients */}
      <div className="absolute bottom-0 left-0 w-full h-[500px] bg-gradient-to-t from-brand-primary/10 to-transparent pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 mb-20">
          <Reveal>
            <div>
              <h2 className="text-5xl lg:text-7xl font-display font-bold mb-8">
                Let's Work <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-secondary to-brand-accent">Together</span>
              </h2>
              <div className="flex flex-col gap-4">
                {/* Emails */}
                {OWNER.emails.map((email) => (
                  <a 
                    key={email} 
                    href={`mailto:${email}`} 
                    className="flex items-center gap-3 text-xl lg:text-2xl text-slate-300 hover:text-white transition-colors group w-fit"
                  >
                    <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-brand-primary transition-colors">
                      <Mail size={20} />
                    </div>
                    {email}
                  </a>
                ))}

                {/* Phone */}
                <a 
                  href={`tel:+${OWNER.phoneRaw}`}
                  className="flex items-center gap-3 text-xl lg:text-2xl text-slate-300 hover:text-white transition-colors group w-fit"
                >
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-brand-secondary transition-colors">
                    <Phone size={20} />
                  </div>
                  {OWNER.phone}
                </a>

                {/* WhatsApp Quick Link */}
                <a 
                  href={`https://wa.me/${OWNER.phoneRaw}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-xl lg:text-2xl text-slate-300 hover:text-white transition-colors group w-fit"
                >
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-[#25D366] transition-colors">
                    <MessageCircle size={20} />
                  </div>
                  WhatsApp Chat
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={200}>
            <div className="glass-card p-8 rounded-3xl border border-white/5 bg-white/[0.02]">
              <h3 className="text-2xl font-bold mb-6">Send a Message</h3>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div className="grid md:grid-cols-2 gap-4">
                  <input type="text" placeholder="Name" className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-primary transition-colors" />
                  <input type="email" placeholder="Email" className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-primary transition-colors" />
                </div>
                <textarea placeholder="Tell me about your project..." rows={4} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-primary transition-colors resize-none"></textarea>
                <button className="w-full py-4 bg-gradient-to-r from-brand-primary to-brand-secondary rounded-xl text-white font-bold hover:shadow-[0_0_20px_rgba(168,85,247,0.5)] transition-shadow">
                  Send Message
                </button>
              </form>
            </div>
          </Reveal>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex gap-6">
            {SOCIALS.map((social) => (
              <a 
                key={social.platform} 
                href={social.url} 
                target="_blank" 
                rel="noreferrer"
                className="text-slate-400 hover:text-brand-accent transition-colors"
                aria-label={social.platform}
              >
                <social.icon size={24} />
              </a>
            ))}
          </div>

          <p className="text-slate-500 text-sm text-center md:text-right">
            © {new Date().getFullYear()} {OWNER.name}. All rights reserved.<br />
            Designed with <span className="text-red-500">♥</span> & React.
          </p>

          <button 
            onClick={scrollToTop}
            className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-primary transition-colors text-white"
            aria-label="Scroll to top"
          >
            <ArrowUp size={20} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Contact;