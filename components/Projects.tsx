
import React from 'react';

const Projects: React.FC = () => {
  return (
    <section id="proyectos" className="py-24 md:py-32 bg-[#0d0d0d] relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="mb-20 text-center lg:text-left">
          <h2 className="text-[#10b981] text-xs uppercase tracking-[0.6em] mb-6 font-black">Impacto en Infraestructura</h2>
          <h3 className="text-5xl md:text-8xl font-impact italic text-white leading-tight uppercase">Proyectos <br className="hidden lg:block" /> de Alto Impacto</h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24">
          <div className="p-1 bg-gradient-to-br from-white/5 to-transparent border border-white/5 group relative overflow-hidden">
            <div className="h-[400px] lg:h-[500px] overflow-hidden relative">
              <img 
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=2070&auto=format&fit=crop" 
                alt="Infraestructura Metro Bogota Maquinaria" 
                className="w-full h-full object-cover grayscale opacity-50 group-hover:scale-110 group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-[2000ms]" 
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d] to-transparent opacity-60"></div>
              <div className="absolute top-8 left-8">
                <span className="px-5 py-2 border border-[#10b981] text-[#10b981] text-[10px] uppercase tracking-[0.3em] font-black bg-[#0d0d0d]/80 backdrop-blur-sm">Metro de Bogotá</span>
              </div>
            </div>
            <div className="p-10 lg:p-12">
              <h4 className="text-4xl font-impact mb-6 italic text-[#10b981] uppercase">Línea 1 del Metro</h4>
              <p className="text-gray-400 mb-10 text-lg font-light leading-relaxed">Suministro integral de <span className="text-white font-medium">unidades de excavación pesada</span> para el viaducto más importante de la capital colombiana.</p>
              <div className="grid grid-cols-2 gap-10">
                <div className="border-l border-[#10b981]/40 pl-6">
                  <div className="text-3xl font-impact text-white mb-1">99.8%</div>
                  <div className="text-[9px] uppercase tracking-widest text-gray-500 font-bold">Uptime de Equipo</div>
                </div>
                <div className="border-l border-[#10b981]/40 pl-6">
                  <div className="text-3xl font-impact text-white mb-1">Caterpillar</div>
                  <div className="text-[9px] uppercase tracking-widest text-gray-500 font-bold">Estándar Oro</div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between space-y-8">
            <div className="glass-card p-10 lg:p-12 border border-white/5 flex-grow">
               <h4 className="text-3xl font-impact mb-10 italic text-[#10b981] uppercase">Especialidades Técnicas</h4>
               <div className="space-y-8">
                {[
                  { t: "Movimiento de Tierras Masivo", d: "Excavadoras de 40+ toneladas CAT para excavaciones profundas y masivas." },
                  { t: "Compactación de Suelos", d: "Tecnología de vibración controlada para bases de pavimentación vial." },
                  { t: "Logística Portuaria", d: "Gestión de grúas pórtico y reach stackers para comercio exterior." },
                  { t: "Servicio Técnico en Sitio", d: "Talleres móviles con repuestos originales para cero paradas operativas." }
                ].map((item, i) => (
                  <div key={i} className="group cursor-default">
                    <div className="flex items-center space-x-6 mb-3">
                      <div className="w-2 h-2 bg-[#10b981] rounded-full group-hover:scale-150 transition-all"></div>
                      <span className="text-xs font-black uppercase tracking-[0.3em] text-white group-hover:text-[#10b981] transition-colors">{item.t}</span>
                    </div>
                    <p className="text-xs text-gray-500 pl-8 leading-relaxed font-medium">{item.d}</p>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="h-[250px] overflow-hidden border border-white/5 relative group shrink-0">
              <img 
                src="https://images.unsplash.com/photo-1589939705384-5185138a04b9?q=80&w=2070&auto=format&fit=crop" 
                className="w-full h-full object-cover grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-[2000ms]"
                alt="Maquinaria Amarilla Campo"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-[#0d0d0d]/40 group-hover:bg-transparent transition-all"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-[10px] uppercase tracking-[0.5em] text-white font-black border-b border-[#10b981] pb-2">Ver Galería Técnica</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
