
import React, { useState, useEffect } from 'react';
import { Section } from '../App';

interface HeroProps {
  scrollTo: (id: Section) => void;
}

const Hero: React.FC<HeroProps> = ({ scrollTo }) => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-32 md:pt-48 pb-16 md:pb-24">
      {/* Cinematic Background Video */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/60 z-10"></div>
        <video 
          autoPlay 
          muted 
          loop 
          playsInline
          className="w-full h-full object-cover brightness-[0.25] contrast-125 transition-transform duration-700"
          style={{ transform: `scale(1.1) translateY(${scrollY * 0.1}px)` }}
        >
          <source 
            src="https://assets.mixkit.co/videos/preview/mixkit-excavator-moving-earth-in-a-quarry-1440-large.mp4" 
            type="video/mp4" 
          />
          <img 
            src="https://images.unsplash.com/photo-1541888946425-d81bb19480c5?q=80&w=2070&auto=format&fit=crop" 
            className="w-full h-full object-cover"
            alt="Heavy Industrial Assets"
          />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-transparent to-[#050505] z-20"></div>
      </div>

      {/* Technical Elements Overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none z-30 hidden md:block" style={{ backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', backgroundSize: '80px 80px' }}></div>

      <div className="container mx-auto px-6 relative z-40">
        <div className="max-w-7xl mx-auto text-center flex flex-col items-center">
          
          {/* Refined Badge - Reduced on mobile */}
          <div className="inline-flex items-center space-x-3 md:space-x-8 mb-12 md:mb-24 bg-white/[0.03] border border-white/10 px-6 md:px-12 py-3 md:py-4 rounded-full backdrop-blur-3xl reveal-on-scroll">
            <div className="flex items-center space-x-3">
              <span className="w-1.5 h-1.5 bg-[#079c3c] rounded-full animate-pulse shadow-[0_0_10px_#079c3c]"></span>
              <span className="text-[8px] md:text-[10px] font-black uppercase tracking-[0.5em] md:tracking-[0.9em] text-white/90">OPERACIONES GLOBALES // 2025</span>
            </div>
          </div>
          
          <h1 className="text-5xl md:text-[120px] lg:text-[180px] font-impact leading-[0.9] mb-8 md:mb-14 italic uppercase tracking-tighter reveal-on-scroll drop-shadow-2xl">
            <span className="block text-white opacity-95">Ingeniería</span>
            <span className="block text-gradient">Sin Límites.</span>
          </h1>

          <p className="text-gray-300 text-xs sm:text-sm md:text-xl max-w-4xl mx-auto mb-16 md:mb-24 font-light tracking-wide md:tracking-[0.06em] leading-relaxed reveal-on-scroll opacity-80 italic">
            Articulamos infraestructura de alta complejidad conectando los centros de manufactura global con el futuro de Latinoamérica.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 md:gap-12 reveal-on-scroll w-full max-w-md md:max-w-none">
            <button 
              onClick={() => scrollTo('contacto')}
              className="w-full sm:w-auto px-10 md:px-20 py-5 md:py-7 bg-[#079c3c] text-[#050505] font-black uppercase tracking-[0.4em] md:tracking-[0.6em] text-[10px] md:text-[12px] transition-all duration-700 hover:scale-105 btn-glow shadow-2xl"
            >
              Contactar Ahora
            </button>
            <button 
              onClick={() => scrollTo('brochure')}
              className="w-full sm:w-auto px-10 md:px-20 py-5 md:py-7 border border-white/20 text-white font-black uppercase tracking-[0.4em] md:tracking-[0.6em] text-[10px] md:text-[12px] hover:bg-white/10 transition-all backdrop-blur-md"
            >
              Catálogo VIP
            </button>
          </div>
        </div>
      </div>

      {/* Decorative HUD Details - Hidden on very small screens */}
      <div className="absolute left-10 md:left-20 bottom-10 md:bottom-20 hidden sm:flex flex-col opacity-20 transition-opacity hover:opacity-80 duration-1000 z-40">
        <div className="h-10 md:h-20 w-[0.5px] bg-white/40 mb-4 md:mb-8"></div>
        <span className="text-[7px] md:text-[9px] font-mono tracking-[0.5em] text-white uppercase mb-2">MIP_SECURE_NODE</span>
        <span className="text-[9px] md:text-[11px] font-black tracking-[0.4em] text-[#079c3c] uppercase text-left">ACTIVE_24_7</span>
      </div>

      {/* Scroll indicator - Hidden on mobile to save space */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center opacity-40 animate-bounce z-40">
        <span className="text-[8px] uppercase tracking-[0.8em] text-white mb-4">Descubrir</span>
        <div className="w-[1px] h-16 bg-gradient-to-b from-white to-transparent"></div>
      </div>
    </section>
  );
};

export default Hero;
