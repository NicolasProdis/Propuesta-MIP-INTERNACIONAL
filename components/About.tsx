
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-32 items-center">
        
        <div className="relative order-2 lg:order-1 mt-10 lg:mt-0">
          <div className="absolute -top-10 md:-top-16 -left-6 md:-left-16 text-[150px] md:text-[280px] font-impact text-black/[0.03] select-none leading-none pointer-events-none">MIP</div>
          <div className="relative rounded-sm overflow-hidden shadow-2xl border border-black/5 group">
            <img 
              src="https://images.unsplash.com/photo-1517089534706-3d5ebb1d50a4?q=80&w=2070&auto=format&fit=crop" 
              className="w-full contrast-110 grayscale transition-all duration-[3s] group-hover:grayscale-0 group-hover:scale-105 h-64 md:h-full object-cover"
              alt="Civil Engineering Bridge Infrastructure"
            />
          </div>
          
          <div className="absolute -bottom-6 md:-bottom-12 -right-6 md:-right-12 bg-[#050505] p-6 md:p-12 shadow-3xl border-l-4 md:border-l-8 border-[#079c3c]">
            <span className="text-[8px] md:text-[10px] font-black uppercase tracking-[0.4em] md:tracking-[0.6em] text-[#079c3c] mb-2 md:mb-4 block">Ingeniería Civil</span>
            <p className="text-2xl md:text-4xl font-impact text-white italic tracking-[0.1em] md:tracking-[0.2em] leading-none uppercase">MEGA_PROJECTS</p>
          </div>
        </div>

        <div className="space-y-12 md:space-y-20 order-1 lg:order-2">
          <div className="space-y-4 md:space-y-8">
            <div className="h-1 w-16 md:w-24 bg-[#079c3c]"></div>
            <h2 className="text-5xl md:text-[100px] font-impact italic text-black leading-[0.9] md:leading-[0.8] uppercase tracking-tighter">Legado <br/><span className="text-black/10">Estructural.</span></h2>
          </div>

          <p className="text-gray-400 text-base md:text-xl font-light leading-relaxed border-l-2 md:border-l-4 border-[#079c3c]/20 pl-6 md:pl-10 italic">
            "Suministramos soluciones logísticas para los desafíos de ingeniería civil más complejos de la región."
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-16">
            <div className="space-y-4 group">
              <span className="text-[9px] md:text-[11px] font-black uppercase tracking-widest text-black flex items-center space-x-3">
                <span className="w-6 md:w-8 h-px bg-[#079c3c]"></span>
                <span>Misión Técnica</span>
              </span>
              <p className="text-xs md:text-sm text-gray-500 leading-loose">Asegurar la viabilidad técnica de megaproyectos mediante activos de alta gama.</p>
            </div>
            <div className="space-y-4 group">
              <span className="text-[9px] md:text-[11px] font-black uppercase tracking-widest text-black flex items-center space-x-3">
                <span className="w-6 md:w-8 h-px bg-[#079c3c]"></span>
                <span>Visión 2030</span>
              </span>
              <p className="text-xs md:text-sm text-gray-500 leading-loose">Ser el principal hub de ingeniería pesada conectando Asia con Latinoamérica.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
