
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-32 items-center">
        
        <div className="relative">
          <div className="absolute -top-16 -left-16 text-[280px] font-impact text-black/[0.03] select-none leading-none pointer-events-none">MIP</div>
          <div className="relative rounded-sm overflow-hidden shadow-[60px_60px_120px_rgba(0,0,0,0.12)] border border-black/5 group">
            <img 
              src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=2070&auto=format&fit=crop" 
              className="w-full contrast-110 grayscale transition-all duration-[3s] group-hover:grayscale-0 group-hover:scale-105"
              alt="Industrial Site Deployment"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
          </div>
          
          <div className="absolute -bottom-12 -right-12 bg-[#050505] p-12 shadow-3xl hidden xl:block border-l-8 border-[#10b981]">
            <span className="text-[10px] font-black uppercase tracking-[0.6em] text-[#10b981] mb-4 block">Regional Logistics</span>
            <p className="text-4xl font-impact text-white italic tracking-[0.2em] leading-none uppercase">LATAM_HUB</p>
          </div>
        </div>

        <div className="space-y-20">
          <div className="space-y-8">
            <div className="h-1.5 w-24 bg-[#10b981]"></div>
            <h2 className="text-6xl md:text-[100px] font-impact italic text-black leading-[0.8] uppercase tracking-tighter">Legado <br/><span className="text-black/10">Industrial.</span></h2>
          </div>

          <p className="text-gray-400 text-xl font-light leading-relaxed border-l-4 border-[#10b981]/20 pl-10 italic">
            "MIP Internacional Trading SAS es la respuesta estratégica a los desafíos de infraestructura de la región. Entregamos activos críticos con precisión quirúrgica."
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <div className="space-y-6 group">
              <span className="text-[11px] font-black uppercase tracking-widest text-black flex items-center space-x-3">
                <span className="w-8 h-px bg-[#10b981]"></span>
                <span>Misión</span>
              </span>
              <p className="text-sm text-gray-500 leading-loose font-medium group-hover:text-black transition-colors">Liderar el suministro de maquinaria de élite, garantizando inventarios inmediatos y el mejor costo-beneficio del mercado global.</p>
            </div>
            <div className="space-y-6 group">
              <span className="text-[11px] font-black uppercase tracking-widest text-black flex items-center space-x-3">
                <span className="w-8 h-px bg-[#10b981]"></span>
                <span>Visión</span>
              </span>
              <p className="text-sm text-gray-500 leading-loose font-medium group-hover:text-black transition-colors">Consolidar el puente de ingeniería más eficiente entre Asia y Latinoamérica, redefiniendo la logística de activos pesados para 2030.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
