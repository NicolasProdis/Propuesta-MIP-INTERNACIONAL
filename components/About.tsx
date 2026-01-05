
import React from 'react';

const About: React.FC = () => {
  // Nueva imagen proporcionada por el usuario
  const corporateImage = "https://i.postimg.cc/xTwgPMkW/Mesa_de_trabajo_18.png";

  return (
    <div className="container mx-auto px-6 lg:px-12 max-w-7xl py-12">
      <div className="flex flex-col items-center text-center mb-24">
         <div className="h-[2px] w-20 bg-[#079c3c] mb-10"></div>
         <h2 className="text-6xl md:text-[100px] font-impact italic text-black leading-[0.8] uppercase tracking-tighter mb-8">Legado <span className="text-black/10">Estructural.</span></h2>
         <p className="text-gray-500 text-lg lg:text-xl font-light leading-relaxed max-w-3xl italic">
            "Suministramos soluciones logísticas para los desafíos de ingeniería civil más complejos de la región, conectando Asia con el desarrollo latinoamericano."
         </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        <div className="relative group">
          <div className="absolute -top-12 -left-12 text-[150px] md:text-[220px] font-impact text-black/[0.015] select-none leading-none pointer-events-none">MIP</div>
          <div className="relative rounded-sm overflow-hidden shadow-2xl border border-black/5 bg-gray-50">
            <img 
              src={corporateImage} 
              className="w-full transition-all duration-[2s] group-hover:scale-105 h-80 md:h-[550px] object-contain md:object-cover bg-white"
              alt="MIP Ingeniería y Proyectos"
            />
          </div>
          <div className="absolute -bottom-8 -right-6 bg-[#050505] p-6 lg:p-10 shadow-3xl border-l-4 border-[#079c3c] z-10">
            <span className="text-[9px] font-black uppercase tracking-[0.5em] text-[#079c3c] mb-2 block">Ingeniería Civil</span>
            <p className="text-2xl lg:text-3xl font-impact text-white italic tracking-[0.15em] leading-none uppercase">MEGA_PROJECTS</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 lg:gap-16">
          <div className="space-y-6 text-center sm:text-left">
            <span className="text-[11px] font-black uppercase tracking-[0.3em] text-black flex items-center justify-center sm:justify-start space-x-4">
              <span className="w-8 h-[2px] bg-[#079c3c]"></span>
              <span>Misión Técnica</span>
            </span>
            <p className="text-sm text-gray-500 leading-loose font-light">Asegurar la viabilidad de megaproyectos mediante activos de alta gama y logística sin interrupciones.</p>
          </div>
          <div className="space-y-6 text-center sm:text-left">
            <span className="text-[11px] font-black uppercase tracking-[0.3em] text-black flex items-center justify-center sm:justify-start space-x-4">
              <span className="w-8 h-[2px] bg-[#079c3c]"></span>
              <span>Visión 2030</span>
            </span>
            <p className="text-sm text-gray-500 leading-loose font-light">Ser el principal hub de ingeniería pesada, liderando la transformación de la infraestructura regional.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
