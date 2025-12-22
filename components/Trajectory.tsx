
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
    <section id="trayectoria" className="py-20 md:py-40 bg-[#F8F9FA] relative overflow-hidden">
      {/* Background Decorative Element */}
      <div className="absolute top-0 right-0 w-1/4 h-full bg-white opacity-40 -skew-x-12 translate-x-1/2"></div>
      
      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <div className="mb-20 md:mb-32 flex flex-col md:flex-row md:items-end md:justify-between gap-10">
          <div className="reveal-on-scroll">
            <h2 className="text-[#079c3c] text-[10px] font-black uppercase tracking-[0.8em] mb-4 md:mb-6">Línea de Evolución</h2>
            <h3 className="text-5xl md:text-7xl lg:text-8xl font-impact italic leading-[0.85] uppercase text-[#050505] tracking-tighter">Trayectoria <br /> <span className="text-black/10">Corporativa.</span></h3>
          </div>
          <div className="md:text-right reveal-on-scroll">
             <p className="text-gray-400 text-[9px] uppercase tracking-[0.6em] font-bold mb-3 md:mb-4 italic">Documentando el Progreso</p>
             <div className="w-20 md:w-24 h-[1px] bg-[#079c3c] ml-auto"></div>
          </div>
        </div>

        <div className="relative">
          {/* Subtle Vertical Line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-[0.5px] bg-black/10 transform md:-translate-x-1/2"></div>
          
          <div className="space-y-24 md:space-y-40">
            {timeline.map((item, idx) => (
              <div key={idx} className={`relative flex flex-col ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center`}>
                
                {/* Connection Node */}
                <div className="absolute left-6 md:left-1/2 w-3 h-3 bg-white border border-[#079c3c] rounded-full transform -translate-x-1/2 z-10 flex items-center justify-center">
                  <div className="w-1 h-1 bg-[#079c3c] rounded-full animate-pulse shadow-[0_0_5px_#079c3c]"></div>
                </div>
                
                {/* Content Block */}
                <div className={`w-full md:w-1/2 pl-16 md:pl-0 ${idx % 2 === 0 ? 'md:pr-16 lg:pr-32 text-left md:text-right' : 'md:pl-16 lg:pl-32 text-left'} reveal-on-scroll`}>
                  <div className="relative inline-block mb-4 md:mb-6">
                    <span className="text-6xl md:text-8xl font-impact text-[#079c3c] leading-none opacity-90">{item.year}</span>
                    <div className={`absolute bottom-0 ${idx % 2 === 0 ? 'right-0 translate-x-1/2' : 'left-0 -translate-x-1/2'} w-12 h-[1px] bg-black/10 hidden md:block`}></div>
                  </div>
                  
                  <h4 className="text-lg md:text-2xl font-black uppercase tracking-[0.3em] text-[#050505] mb-3 md:mb-4">
                    {item.title}
                  </h4>
                  
                  <div className={`flex ${idx % 2 === 0 ? 'md:justify-end' : 'justify-start'}`}>
                    <p className="text-gray-500 max-w-sm font-light leading-relaxed text-xs md:text-base italic">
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
      
      {/* HUD Coordinate Decor */}
      <div className="absolute bottom-20 right-20 opacity-[0.05] pointer-events-none hidden lg:block">
        <div className="font-mono text-[10px] text-black tracking-widest text-right">
          <div>HISTORY_LOG_REF: 2018_2025</div>
          <div>LOCATION: LATAM_CHN_BRIDGE</div>
          <div>STATUS: COMPLIANT</div>
        </div>
      </div>
    </section>
  );
};

export default Trajectory;
