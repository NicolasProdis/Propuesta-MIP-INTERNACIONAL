
import React from 'react';

const timeline = [
  { year: '2018', title: 'Fundación', desc: 'Inicio de operaciones estratégicas en Changzhou, China, enfocadas en la exportación de tecnología logística avanzada.' },
  { year: '2020', title: 'Diversificación', desc: 'Ampliación del portafolio al sector de infraestructura pesada e importación de maquinaria certificada.' },
  { year: '2022', title: 'Fortalecimiento', desc: 'Consolidación como partner estratégico de CAT, SANY y Shacman para el mercado latinoamericano.' },
  { year: '2024', title: 'Metro Bogotá', desc: 'Despliegue de flota especializada para la construcción de la Línea 1 del Metro de Bogotá.' },
  { year: '2025', title: 'Liderazgo Global', desc: 'Consolidación del puente comercial Asia-Latam con una ejecución proyectada del 60% en obras civiles.' }
];

const Trajectory: React.FC = () => {
  return (
    <section id="trayectoria" className="py-24 md:py-40 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        
        <div className="flex flex-col items-center text-center mb-24 md:mb-32 reveal-on-scroll">
          <h2 className="text-[#079c3c] text-[10px] font-black uppercase tracking-[1em] mb-6">Línea de Evolución</h2>
          <h3 className="text-6xl md:text-8xl lg:text-[100px] font-impact italic leading-none uppercase text-black tracking-tighter mb-8">Trayectoria <br /> <span className="text-black/10">Corporativa.</span></h3>
          <div className="h-[2px] w-24 bg-[#079c3c]"></div>
        </div>

        <div className="relative">
          {/* Subtle Vertical Line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-[0.5px] bg-black/10 transform md:-translate-x-1/2"></div>
          
          <div className="space-y-24 md:space-y-40">
            {timeline.map((item, idx) => (
              <div key={idx} className={`relative flex flex-col ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center`}>
                
                {/* Connection Node */}
                <div className="absolute left-6 md:left-1/2 w-3 h-3 bg-white border border-[#079c3c] rounded-full transform -translate-x-1/2 z-10 flex items-center justify-center">
                  <div className="w-1.5 h-1.5 bg-[#079c3c] rounded-full shadow-[0_0_5px_#079c3c]"></div>
                </div>
                
                {/* Content Block */}
                <div className={`w-full md:w-1/2 pl-16 md:pl-0 ${idx % 2 === 0 ? 'md:pr-16 lg:pr-32 text-left md:text-right' : 'md:pl-16 lg:pl-32 text-left'} reveal-on-scroll`}>
                  <div className="relative inline-block mb-4 md:mb-6">
                    <span className="text-6xl md:text-9xl font-impact text-black/5 leading-none absolute -top-10 left-0 md:relative md:top-0 md:text-[#079c3c] md:opacity-90">{item.year}</span>
                  </div>
                  
                  <h4 className="text-lg md:text-2xl font-black uppercase tracking-[0.3em] text-black mb-3 md:mb-4">
                    {item.title}
                  </h4>
                  
                  <div className={`flex ${idx % 2 === 0 ? 'md:justify-end' : 'justify-start'}`}>
                    <p className="text-gray-500 max-w-sm font-light leading-relaxed text-sm md:text-base italic">
                      {item.desc}
                    </p>
                  </div>
                </div>
                
                {/* Empty space for the other side of the timeline */}
                <div className="hidden md:block w-1/2"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Trajectory;
