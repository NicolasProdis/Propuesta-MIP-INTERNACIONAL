
import React from 'react';

const services = [
  {
    title: 'Carga Marítima Heavy',
    description: 'Transporte transoceánico de maquinaria amarilla y contenedores industriales con monitoreo satelital.',
    image: 'https://images.unsplash.com/photo-1494412519320-aa613dfb7738?q=80&w=2070&auto=format&fit=crop',
    icon: (
      <svg className="w-10 h-10 text-[#079c3c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
      </svg>
    )
  },
  {
    title: 'Puente Aéreo Global',
    description: 'Soluciones de logística aérea express para repuestos críticos y maquinaria ligera de alta precisión.',
    image: 'https://images.unsplash.com/photo-1540962351504-03099e0a754b?q=80&w=2070&auto=format&fit=crop',
    icon: (
      <svg className="w-10 h-10 text-[#079c3c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
      </svg>
    )
  },
  {
    title: 'Estrategia de Trading',
    description: 'Brokerage premium de equipos pesados Caterpillar, Sany y Komatsu directo de fábrica.',
    image: 'https://images.unsplash.com/photo-1533234433560-618778648011?q=80&w=2070&auto=format&fit=crop',
    icon: (
      <svg className="w-10 h-10 text-[#079c3c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
      </svg>
    )
  },
  {
    title: 'Consultoría de Obra',
    description: 'Acompañamiento técnico 24/7 y auditoría de flota para asegurar el rendimiento en megaproyectos.',
    image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=2070&auto=format&fit=crop',
    icon: (
      <svg className="w-10 h-10 text-[#079c3c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    )
  }
];

const Services: React.FC = () => {
  return (
    <section id="servicios-inner" className="py-16 md:py-20 bg-[#121212]">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl text-center md:text-left mx-auto md:mx-0">
            <h2 className="text-[#079c3c] text-xs uppercase tracking-[0.5em] mb-4 font-black">Excelencia Operativa</h2>
            <h3 className="text-4xl md:text-7xl lg:text-[100px] font-impact italic text-white uppercase leading-[0.8] tracking-tighter">Servicios <br/> de Élite.</h3>
          </div>
          <div className="hidden md:block">
            <p className="text-gray-500 max-w-[240px] text-[10px] uppercase tracking-[0.4em] leading-loose font-bold text-right italic">
              Integración de potencia técnica y logística global para la ingeniería moderna.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="relative h-[450px] md:h-[550px] lg:h-[700px] overflow-hidden group shadow-2xl border border-white/5"
            >
              <img 
                src={service.image} 
                className="absolute inset-0 w-full h-full object-cover grayscale brightness-[0.3] group-hover:grayscale-0 group-hover:brightness-100 group-hover:scale-110 transition-all duration-[1500ms]"
                alt={service.title}
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/70 to-transparent group-hover:via-[#0a0a0a]/30 transition-all duration-1000"></div>
              
              <div className="absolute inset-0 p-8 md:p-10 lg:p-14 flex flex-col justify-end">
                <div className="mb-6 transform group-hover:-translate-y-4 transition-transform duration-700">
                  {service.icon}
                </div>
                <h4 className="text-2xl md:text-3xl font-impact italic mb-4 md:mb-6 tracking-wide text-white group-hover:text-[#079c3c] transition-colors uppercase leading-none">
                  {service.title}
                </h4>
                <p className="text-gray-400 text-xs md:text-sm leading-relaxed mb-6 md:mb-10 opacity-0 group-hover:opacity-100 translate-y-6 group-hover:translate-y-0 transition-all duration-700 delay-100">
                  {service.description}
                </p>
                <div className="h-[1px] w-0 bg-gradient-to-r from-[#079c3c] to-transparent group-hover:w-full transition-all duration-1000"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
