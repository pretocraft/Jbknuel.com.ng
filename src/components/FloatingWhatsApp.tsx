import { motion } from 'motion/react';

export default function FloatingWhatsApp() {
  const handleWhatsAppClick = () => {
    const rawMsg = "Hello JKB NUEL ENTERPRISES, I am interested in inquiring about your building materials supply rates and services.";
    const encodedMsg = encodeURIComponent(rawMsg);
    window.open(`https://wa.me/2347083486046?text=${encodedMsg}`, '_blank');
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 sm:bottom-8 sm:right-8 group flex items-center">
      {/* Interactive Tooltip showing on hover */}
      <div className="mr-3 bg-[#141414] border border-[#D4AF37]/30 text-white text-[11px] font-heading uppercase tracking-widest px-3 py-1.5 rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-300 pointer-events-none whitespace-nowrap">
        Chat With JKB NUEL <span className="text-[#D4AF37]">• ONLINE</span>
      </div>

      <button
        id="floating-whatsapp-btn"
        onClick={handleWhatsAppClick}
        aria-label="Contact JKB NUEL via WhatsApp"
        className="w-14 h-14 bg-gradient-to-tr from-[#25D366] to-[#128C7E] rounded-full flex items-center justify-center text-white shadow-[0_4px_24px_rgba(37,211,102,0.4)] md:hover:scale-110 active:scale-95 transition-transform duration-300 relative cursor-pointer"
      >
        {/* Animated breathing pulse ring around the button */}
        <span className="absolute inset-0 rounded-full bg-[#25D366]/30 animate-ping pointer-events-none scale-105" />
        
        {/* Decorative gold badge border to tie it to the brand */}
        <span className="absolute -inset-[2px] rounded-full border-2 border-[#D4AF37]/50 pointer-events-none" />

        {/* Brand visual indicator */}
        <span className="absolute -top-1 -right-1 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span>
        </span>

        {/* WhatsApp Icon */}
        <svg
          className="w-7 h-7 text-white fill-current"
          viewBox="0 0 24 24"
        >
          <path d="M12.031 6c-3.313 0-6 2.687-6 6 0 1.25.391 2.406 1.047 3.375L6 21l5.859-1.531A5.928 5.859 0 0012.031 18c3.313 0 6-2.687 6-6s-2.687-6-6-6zm0 11c-2.766 0-5-2.234-5-5s2.234-5 5-5 5 2.234 5 5-2.234 5-5 5z" />
          <path d="M12.031 2C6.531 2 2 6.531 2 12c0 2.203.719 4.25 1.938 5.922L2 24l6.25-1.641A9.92 9.92 0 0012.031 24c5.5 0 10-4.5 10-10s-4.5-10-10-10zm0 20c-1.875 0-3.641-.5-5.188-1.375l-.375-.219L2.578 21.5l1.109-3.875-.25-.391A7.904 7.904 0 013 12c0-4.969 4.031-9 9.031-9s9 4.031 9 9-4.031 9-9 9z" />
        </svg>
      </button>
    </div>
  );
}
