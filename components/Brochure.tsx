
import React, { useState } from 'react';

type PageId = 'empresa' | 'maquinaria' | 'logistica' | 'certificaciones';

const Brochure: React.FC = () => {
  const [activePage, setActivePage] = useState<PageId>('empresa');

  const pages = [
    { id: 'empresa', label: 'Estructura Corporativa', icon: 'M' },
    { id: 'maquinaria', label: 'Catálogo de Activos', icon: 'T' },
    { id: 'logistica', label: 'Operación Global', icon: 'G' },
    { id: 'certificaciones', label: 'Marco de Calidad', icon: 'Q' },
  ];

  const renderContent = () => {
    switch (activePage) {
      case 'empresa':
        return (
          <div key="empresa" className="animate-reveal space-y-16">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
              <div className="space-y-8">
                <span className="text-[#00a859] text-[10px] font-bold uppercase tracking-[0.7em] block">Ref: MIP_DOCUMENT_001</span>
                <h3 className="text-6xl font-impact italic text-black uppercase leading-none">Nuestra <br/> Filosofía.</h3>
                <p className="text-gray-500 leading-loose text-lg font-light">
                  Establecemos el estándar en el suministro de infraestructura crítica. Somos el enlace directo entre las fábricas líderes de Asia y los desarrollos más ambiciosos en suelo colombiano.
                </p>
                <div className="grid grid-cols-1 gap-6">
                   <div className="p-6 bg-white border-l-4 border-[#10b981] shadow-sm">
                     <h4 className="text-xs font-black uppercase text-black mb-2 tracking-widest">Compromiso 2025</h4>
                     <p className="text-sm text-gray-500 font-light italic">"Entregamos eficiencia, no solo máquinas. Nuestra trazabilidad técnica es absoluta."</p>
                   </div>
                </div>
              </div>
              <div className="relative group overflow-hidden shadow-2xl">
                <img src="https://images.unsplash.com/photo-1581094288338-2314dddb7ecc?q=80&w=2070&auto=format&fit=crop" className="w-full h-full object-cover grayscale transition-all duration-[2s] group-hover:grayscale-0 group-hover:scale-110" alt="Executive Leadership" />
                <div className="absolute inset-0 bg-black/10"></div>
              </div>
            </div>
          </div>
        );
      case 'maquinaria':
        return (
          <div key="maquinaria" className="animate-reveal space-y-12">
            <h4 className="text-xs font-black uppercase tracking-[0.5em] text-[#00a859] mb-4">Líneas de Maquinaria Amarilla</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {[
                { name: 'CAT Excavation', desc: 'Máxima potencia hidráulica para terrenos críticos.', tag: 'HIGH_PERFORMANCE' },
                { name: 'SANY Lifting', desc: 'Sistemas de elevación inteligentes y precisos.', tag: 'HEAVY_LIFT' },
                { name: 'XCMG Road', desc: 'Compactación y pavimentación de estándar vial.', tag: 'PAVING' },
              ].map((m, i) => (
                <div key={i} className="group cursor-default border-t border-black/10 pt-8 transition-all hover:pt-10">
                  <span className="text-4xl font-impact text-black/10 mb-4 block group-hover:text-[#10b981]/20">0{i+1}</span>
                  <h4 className="text-2xl font-impact uppercase text-black mb-4 tracking-wider italic">{m.name}</h4>
                  <p className="text-sm text-gray-400 leading-relaxed mb-6">{m.desc}</p>
                  <span className="text-[9px] font-black tracking-widest text-[#00a859] border border-[#10b981] px-3 py-1">{m.tag}</span>
                </div>
              ))}
            </div>
          </div>
        );
      case 'logistica':
        return (
          <div key="logistica" className="animate-reveal bg-[#050505] text-white p-16 relative overflow-hidden">
            <div className="absolute -top-10 -right-10 opacity-[0.03] text-[200px] font-impact leading-none pointer-events-none">CHINA</div>
            <h3 className="text-5xl font-impact italic text-[#10b981] mb-10 uppercase tracking-wide">Estrategia de Trading Directo</h3>
            <p className="text-xl font-light text-gray-400 max-w-3xl mb-16 leading-relaxed">
              Eliminamos los márgenes de intermediarios. Nuestra oficina técnica en <span className="text-white font-bold underline decoration-[#10b981]">Changzhou, China</span>, gestiona la auditoría de calidad directamente en la línea de ensamble.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border-t border-white/10 pt-10">
              {['Quality Control', 'Customs Priority', 'Global Transit', 'Local Deployment'].map((step, i) => (
                <div key={i} className="space-y-3">
                  <span className="text-[10px] font-mono text-[#10b981]">Module_0{i+1}</span>
                  <span className="block text-sm font-bold uppercase tracking-widest">{step}</span>
                </div>
              ))}
            </div>
          </div>
        );
      case 'certificaciones':
        return (
          <div key="certificaciones" className="animate-reveal grid grid-cols-1 md:grid-cols-2 gap-16">
            <div className="p-12 bg-white border-t-8 border-[#10b981] shadow-xl group hover:-translate-y-2 transition-transform">
              <h4 className="text-3xl font-impact uppercase text-black mb-6 italic">ISO 9001 Compliance</h4>
              <p className="text-gray-500 leading-loose mb-10 text-sm">
                Nuestros procesos de importación están blindados bajo normas internacionales de gestión de calidad. Garantizamos transparencia en cada fase del trading global.
              </p>
              <div className="w-12 h-[1px] bg-black/20 group-hover:w-full transition-all"></div>
            </div>
            <div className="p-12 bg-[#1a1a1a] text-white border-t-8 border-white shadow-xl group hover:-translate-y-2 transition-transform">
              <h4 className="text-3xl font-impact uppercase mb-6 italic">Estándar ONAC</h4>
              <p className="text-gray-400 leading-loose mb-10 text-sm">
                Validamos cada activo bajo los requerimientos del Organismo Nacional de Acreditación de Colombia. Seguridad y precisión certificada en sitio.
              </p>
              <div className="w-12 h-[1px] bg-white/20 group-hover:w-full transition-all"></div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
        
        {/* Navigation - High End Minimalist */}
        <div className="lg:col-span-4 lg:sticky lg:top-32 space-y-16">
          <div className="space-y-6">
            <span className="text-[#00a859] text-[10px] font-black uppercase tracking-[0.8em] block">Digital_Folder_25</span>
            <h2 className="text-8xl font-impact italic text-black leading-none uppercase tracking-tighter">Portafolio.</h2>
            <div className="w-24 h-1.5 bg-black"></div>
          </div>

          <div className="space-y-1">
            {pages.map((page) => (
              <button
                key={page.id}
                onClick={() => setActivePage(page.id as PageId)}
                className={`w-full flex items-center justify-between py-8 transition-all duration-500 border-b border-black/10 group ${
                  activePage === page.id ? 'pl-8 border-black text-black bg-gray-100' : 'hover:pl-4 text-gray-400'
                }`}
              >
                <div className="flex items-center space-x-8">
                  <span className={`text-2xl font-impact transition-colors ${activePage === page.id ? 'text-[#00a859]' : 'text-gray-300 group-hover:text-black'}`}>{page.icon}</span>
                  <span className="text-[11px] font-black uppercase tracking-[0.3em]">{page.label}</span>
                </div>
                {activePage === page.id && <span className="w-2 h-2 bg-[#10b981] rounded-full"></span>}
              </button>
            ))}
          </div>

          <button className="flex items-center justify-center space-x-4 w-full py-6 bg-black text-white text-[11px] font-black uppercase tracking-widest hover:bg-[#10b981] transition-all group">
            <svg className="w-4 h-4 transition-transform group-hover:translate-y-1" fill="currentColor" viewBox="0 0 20 20"><path d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" /></svg>
            <span>Descargar Documentación</span>
          </button>
        </div>

        {/* Content Viewer */}
        <div className="lg:col-span-8 min-h-[700px] flex flex-col justify-center border-l border-black/5 lg:pl-20 overflow-hidden">
           {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default Brochure;
