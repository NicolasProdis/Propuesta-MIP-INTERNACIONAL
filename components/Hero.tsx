
import React, { useState, useEffect } from 'react';
import { Section } from '../App';

interface HeroProps {
  scrollTo: (id: Section) => void;
}

/** 
 * INSTRUCCIONES PARA TUS FOTOS:
 * 1. Sube tus fotos a un sitio como Postimages.org
 * 2. Copia el "Enlace Directo" (debe terminar en .jpg o .png)
 * 3. Reemplaza las URLs de abajo por tus nuevos enlaces.
 */
const images = [
  {
    url: "https://images.unsplash.com/photo-1541888946425-d81bb19480c5?q=80&w=2070",
    label: "OPERACIONES_01",
    description: "MAQUINARIA PESADA Y MOVIMIENTO DE TIERRAS"
  },
  {
    url: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=2070",
    label: "INGENIERÍA_02",
    description: "SOLUCIONES TÉCNICAS DE ALTA PRECISIÓN"
  },
  {
    url: "https://images.unsplash.com/photo-1494412519320-aa613dfb7738?q=80&w=2070",
    label: "LOGÍSTICA_03",
    description: "CONEXIÓN GLOBAL ASIA - LATINOAMÉRICA"
  }
];

const Hero: React.FC<HeroProps> = ({ scrollTo }) => {
  const [currentImg, setCurrentImg] = useState(0);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImg((prev) => (prev + 1) % images.length);
    }, 6000);

    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      clearInterval(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#050505]">
      
      {/* BACKGROUND ENGINE: OPTIMIZED FOR CUSTOM PHOTOS */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {images.map((img, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 transition-opacity duration-[2500ms] ease-in-out ${
              currentImg === idx ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
            }`}
          >
            <div 
              className={`absolute inset-0 bg-cover bg-center transition-transform duration-[10000ms] ease-linear ${
                currentImg === idx ? 'scale-110' : 'scale-100'
              }`}
              style={{ 
                backgroundImage: `url(${img.url})`,
                filter: 'grayscale(0.2) brightness(0.3) contrast(1.1)',
                transform: `translateY(${scrollY * 0.15}px)`
              }}
            />
          </div>
        ))}

        {/* LUXURY OVERLAYS */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-transparent to-[#050505] z-10 opacity-90"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_20%,_#050505_100%)] z-10 opacity-80"></div>
        
        {/* Cinematic Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.05] z-10" style={{ backgroundImage: 'radial-gradient(#ffffff 0.5px, transparent 0.5px)', backgroundSize: '30px 30px' }}></div>
      </div>

      {/* MAIN UI LAYER */}
      <div className="container mx-auto px-6 relative z-20 text-center pt-24">
        <div className="max-w-5xl mx-auto flex flex-col items-center">
          
          {/* Badge Dinámico */}
          <div className="inline-flex items-center space-x-4 mb-10 bg-white/5 border border-white/10 px-6 py-2.5 rounded-full backdrop-blur-3xl reveal-on-scroll">
            <span className="w-2 h-2 bg-[#079c3c] rounded-full animate-pulse shadow-[0_0_15px_#079c3c]"></span>
            <span className="text-[10px] font-black uppercase tracking-[0.6em] text-white/90">
              {images[currentImg].label} // {images[currentImg].description}
            </span>
          </div>
          
          <h1 className="text-6xl md:text-[110px] lg:text-[140px] font-impact leading-[0.85] italic uppercase tracking-tighter mb-10 reveal-on-scroll drop-shadow-[0_20px_40px_rgba(0,0,0,0.9)]">
            <span className="block text-white">Ingeniería</span>
            <span className="block text-gradient">Sin Límites.</span>
          </h1>

          <p className="text-gray-200 text-sm md:text-xl max-w-2xl mx-auto mb-16 font-light tracking-[0.1em] leading-relaxed reveal-on-scroll italic opacity-80">
            Conectamos la manufactura de clase mundial con la infraestructura de Latinoamérica.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 reveal-on-scroll w-full max-w-lg">
            <button 
              onClick={() => scrollTo('contacto')}
              className="w-full sm:w-64 py-5 bg-[#079c3c] text-black font-black uppercase tracking-[0.4em] text-[10px] transition-all duration-500 hover:bg-white hover:scale-105 shadow-[0_20px_50px_rgba(7,156,60,0.4)]"
            >
              Contactar
            </button>
            <button 
              onClick={() => scrollTo('brochure')}
              className="w-full sm:w-64 py-5 border border-white/40 text-white font-black uppercase tracking-[0.4em] text-[10px] hover:bg-white/10 transition-all backdrop-blur-2xl"
            >
              Portafolio
            </button>
          </div>
        </div>
      </div>

      {/* Discovery Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center z-30 opacity-40">
        <div className="w-[1px] h-16 bg-gradient-to-b from-[#079c3c] to-transparent"></div>
      </div>
    </section>
  );
};

export default Hero;
