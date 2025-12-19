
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
    <section className="relative h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Cinematic Background */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1541888946425-d81bb19480c5?q=80&w=2070&auto=format&fit=crop" 
          className="w-full h-full object-cover brightness-[0.12] animate-subtle"
          alt="Heavy Industrial Assets"
          style={{ transform: `translateY(${scrollY * 0.15}px)` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/60 via-transparent to-[#050505]"></div>
      </div>

      {/* Technical Elements Overlay */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', backgroundSize: '80px 80px' }}></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-7xl mx-auto text-center flex flex-col items-center">
          
          {/* Refined Badge - Pushed further down from Navbar */}
          <div className="inline-flex items-center space-x-6 mb-16 bg-white/[0.03] border border-white/10 px-10 py-3 rounded-full backdrop-blur-3xl reveal-on-scroll">
            <div className="flex items-center space-x-2">
              <span className="w-1.5 h-1.5 bg-[#10b981] rounded-full animate-pulse shadow-[0_0_12px_#10b981]"></span>
              <span className="text-[9px] font-black uppercase tracking-[0.8em] text-white/90">OPERACIONES GLOBALES // 2025</span>
            </div>
          </div>
          
          <h1 className="text-7xl md:text-[160px] lg:text-[190px] font-impact leading-[0.82] mb-12 italic uppercase tracking-tighter reveal-on-scroll">
            <span className="block text-white opacity-95">Ingeniería</span>
            <span className="block text-gradient">Sin Límites.</span>
          </h1>

          <p className="text-gray-400 text-sm md:text-lg lg:text-xl max-w-3xl mx-auto mb-20 font-light tracking-[0.05em] leading-relaxed reveal-on-scroll opacity-70">
            Conectamos los centros de manufactura pesada de Asia con los proyectos de infraestructura más ambiciosos de Latinoamérica mediante una logística de precisión absoluta.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-10 reveal-on-scroll">
            <button 
              onClick={() => scrollTo('contacto')}
              className="group relative px-16 py-6 bg-[#10b981] text-[#050505] font-black uppercase tracking-[0.6em] text-[11px] transition-all duration-700 hover:bg-white hover:scale-105 btn-glow shadow-2xl shadow-[#10b981]/10"
            >
              Contactar Ahora
            </button>
            <button 
              onClick={() => scrollTo('brochure')}
              className="px-16 py-6 border border-white/10 text-white font-black uppercase tracking-[0.6em] text-[11px] hover:bg-white/5 hover:border-white/40 transition-all duration-700"
            >
              Catálogo VIP
            </button>
          </div>
        </div>
      </div>

      {/* Decorative HUD Details - Minimal & Sophisticated */}
      <div className="absolute left-16 bottom-16 hidden 2xl:flex flex-col opacity-10 transition-opacity hover:opacity-60 duration-1000">
        <div className="h-16 w-[0.5px] bg-white/40 mb-6"></div>
        <span className="text-[8px] font-mono tracking-[0.6em] text-white uppercase mb-1">MIP_SECURE_NODE</span>
        <span className="text-[10px] font-black tracking-[0.5em] text-[#10b981] uppercase">ACTIVE_24_7_STATUS</span>
      </div>

      <div className="absolute right-16 bottom-16 hidden 2xl:flex flex-col items-end opacity-10 transition-opacity hover:opacity-60 duration-1000">
        <div className="h-16 w-[0.5px] bg-white/40 mb-6"></div>
        <span className="text-[8px] font-mono tracking-[0.6em] text-white uppercase mb-1 text-right">GEO_COORDINATES</span>
        <span className="text-[10px] font-black tracking-[0.5em] text-[#10b981] uppercase text-right">CHN_LATAM_BRIDGE</span>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center opacity-30 animate-bounce">
        <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent"></div>
      </div>
    </section>
  );
};

export default Hero;
