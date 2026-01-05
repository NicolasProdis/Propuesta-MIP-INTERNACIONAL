
import React from 'react';

const Projects: React.FC = () => {
  return (
    <section id="proyectos" className="py-16 md:py-20 bg-[#0d0d0d] relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="mb-20 text-center lg:text-left flex flex-col lg:flex-row items-end justify-between gap-8">
          <div>
            <h2 className="text-[#079c3c] text-xs uppercase tracking-[0.6em] mb-4 font-black">Impacto en Infraestructura</h2>
            <h3 className="text-4xl md:text-7xl lg:text-8xl font-impact italic text-white leading-tight uppercase tracking-tighter">Ingeniería <br className="hidden lg:block" /> de Vanguardia</h3>
          </div>
          <p className="text-gray-500 text-[10px] uppercase tracking-[0.5em] font-black max-w-xs text-right hidden lg:block italic">
            "Transformamos la geografía mediante precisión técnica y logística de escala global."
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24">
          {/* Project 1: Metro */}
          <div className="p-1 bg-gradient-to-br from-white/5 to-transparent border border-white/5 group relative overflow-hidden reveal-on-scroll">
            <div className="h-[350px] md:h-[450px] lg:h-[600px] overflow-hidden relative">
              <img 
                src="https://i.postimg.cc/Y03R2s2j/IMG_7360.jpg" 
                alt="Proyecto Metro de Bogotá - MIP Internacional Trading SAS" 
                className="w-full h-full object-cover grayscale opacity-40 group-hover:scale-110 group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-[2000ms]" 
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d] to-transparent opacity-80"></div>
              <div className="absolute top-6 left-6 md:top-8 md:left-8">
                <span className="px-4 py-2 border border-[#079c3c] text-[#079c3c] text-[9px] md:text-[10px] uppercase tracking-[0.3em] font-black bg-[#0d0d0d]/80 backdrop-blur-sm">Metro de Bogotá</span>
              </div>
            </div>
            <div className="p-8 md:p-10 lg:p-14">
              <h4 className="text-4xl md:text-5xl font-impact mb-4 md:mb-6 italic text-[#079c3c] uppercase tracking-wide">Cimentación Pesada</h4>
              <p className="text-gray-400 mb-8 md:mb-10 text-base md:text-lg font-light leading-relaxed">Suministro de <span className="text-white font-medium">pilotadoras rotativas y excavadoras de ultra-alcance</span> para la Línea 1.</p>
              <div className="w-12 md:w-16 h-1 bg-[#079c3c]/30"></div>
            </div>
          </div>

          {/* Project 2: Bridges/Viaducts */}
          <div className="p-1 bg-gradient-to-br from-white/5 to-transparent border border-white/5 group relative overflow-hidden reveal-on-scroll delay-200">
            <div className="h-[350px] md:h-[450px] lg:h-[600px] overflow-hidden relative">
              <img 
                src="https://i.postimg.cc/FH1MqjGb/IMG-7388.jpg" 
                alt="Vías de 4ta Generación - Mega Proyectos MIP" 
                className="w-full h-full object-cover grayscale opacity-40 group-hover:scale-110 group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-[2000ms]" 
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d] to-transparent opacity-80"></div>
              <div className="absolute top-6 left-6 md:top-8 md:left-8">
                <span className="px-4 py-2 border border-[#079c3c] text-[#079c3c] text-[9px] md:text-[10px] uppercase tracking-[0.3em] font-black bg-[#0d0d0d]/80 backdrop-blur-sm">Vías de 4ta Generación</span>
              </div>
            </div>
            <div className="p-8 md:p-10 lg:p-14">
              <h4 className="text-4xl md:text-5xl font-impact mb-4 md:mb-6 italic text-[#079c3c] uppercase tracking-wide">Mega Estructuras</h4>
              <p className="text-gray-400 mb-8 md:mb-10 text-base md:text-lg font-light leading-relaxed">Despliegue de grúas torre y sistemas de elevación para la <span className="text-white font-medium">interconexión vial más compleja de los Andes</span>.</p>
              <div className="w-12 md:w-16 h-1 bg-[#079c3c]/30"></div>
            </div>
          </div>
        </div>

        {/* Technical Mosaic / Detail Gallery */}
        <div className="mt-20 md:mt-32 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10">
          <div className="group relative overflow-hidden h-[250px] md:h-[300px] border border-white/5 reveal-on-scroll bg-white">
            <img 
              src="https://i.postimg.cc/m2vVSCcC/Mesa_de_trabajo_14.png" 
              className="w-full h-full object-contain md:object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000" 
              alt="Armado Estructural - MIP Graphic" 
            />
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 flex items-end p-6 md:p-8">
              <span className="text-[9px] md:text-[10px] uppercase tracking-[0.4em] font-black text-[#079c3c]">01 // ARMADO ESTRUCTURAL</span>
            </div>
          </div>
          <div className="group relative overflow-hidden h-[250px] md:h-[300px] border border-white/5 reveal-on-scroll delay-100">
            <img 
              src="https://i.postimg.cc/VN3B1bMS/IMG-7363.jpg" 
              className="w-full h-full object-cover grayscale opacity-40 group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-1000" 
              alt="Movimiento de Tierras - Operación MIP" 
            />
            <div className="absolute inset-0 bg-black/60 group-hover:bg-black/20 flex items-end p-6 md:p-8">
              <span className="text-[9px] md:text-[10px] uppercase tracking-[0.4em] font-black text-[#079c3c]">02 // MOVIMIENTO DE TIERRAS</span>
            </div>
          </div>
          <div className="group relative overflow-hidden h-[250px] md:h-[300px] border border-white/5 reveal-on-scroll delay-200">
            <img 
              src="https://i.postimg.cc/rpCnhJ7K/Whats-App-Image-2025-12-23-at-12-22-08.jpg" 
              className="w-full h-full object-cover grayscale opacity-40 group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-1000" 
              alt="Topografía Láser - Ingeniería MIP" 
            />
            <div className="absolute inset-0 bg-black/60 group-hover:bg-black/20 flex items-end p-6 md:p-8">
              <span className="text-[9px] md:text-[10px] uppercase tracking-[0.4em] font-black text-[#079c3c]">03 // TOPOGRAFÍA LÁSER</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
