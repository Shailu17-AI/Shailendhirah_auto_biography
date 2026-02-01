import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { OWNER } from '../constants';

const FloatingContact: React.FC = () => {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4">
      {/* WhatsApp Button */}
      <a
        href={`https://wa.me/${OWNER.phoneRaw}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="p-3.5 rounded-full bg-[#25D366] text-white shadow-lg hover:scale-110 transition-transform duration-300 hover:shadow-[0_0_20px_rgba(37,211,102,0.5)] flex items-center justify-center"
      >
        <MessageCircle size={24} />
      </a>

      {/* Call Button */}
      <a
        href={`tel:+${OWNER.phoneRaw}`}
        aria-label="Call Me"
        className="p-4 rounded-full bg-gradient-to-r from-brand-primary to-brand-secondary text-white shadow-lg hover:scale-110 transition-transform duration-300 hover:shadow-[0_0_20px_rgba(99,102,241,0.5)] flex items-center justify-center relative group"
      >
        {/* Ping Animation */}
        <span className="absolute inline-flex h-full w-full rounded-full bg-brand-primary opacity-20 animate-ping group-hover:animate-none"></span>
        <Phone size={24} className="relative z-10" />
      </a>
    </div>
  );
};

export default FloatingContact;