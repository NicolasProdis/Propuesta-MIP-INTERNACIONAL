
import React, { useState } from 'react';

type PageId = 'empresa' | 'maquinaria' | 'logistica' | 'certificaciones';

const Brochure: React.FC = () => {
  const [activePage, setActivePage] = useState<PageId>('empresa');

  const pages = [
    { id: 'empresa', label: 'Estructura', icon: 'M' },
    { id: 'maquinaria', label: 'Catálogo', icon: 'T' },
    { id: 'logistica', label: 'Operación', icon: 'G' },
    { id: 'certificaciones', label: 'Calidad', icon: 'Q' },
  ];

  const renderContent = () => {
    switch (activePage) {
      case 'empresa':
        return (
          <div key="empresa" className="animate-reveal space-y-10 md:space-y-16">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-start">
              <div className="space-y-6 md:space-y-8">
                <span className="text-[#079c3c] text-[8px] md:text-[10px] font-bold uppercase tracking-[0.5em] block">Ref: MIP_DOCUMENT_001</span>
                <h3 className="text-5xl md:text-6xl font-impact italic text-black uppercase leading-none">Nuestra <br/> Filosofía.</h3>
                <p className="text-gray-500 leading-loose text-base md:text-lg font-light">
                  Establecemos el estándar en el suministro de infraestructura crítica. Somos el enlace directo entre las fábricas líderes de Asia y los desarrollos más ambiciosos en suelo colombiano.
                </p>
                <div className="p-5 md:p-6 bg-white border-l-4 border-[#079c3c] shadow-sm">
                   <h4 className="text-[10px] font-black uppercase text-black mb-1 tracking-widest">Compromiso 2025</h4>
                   <p className="text-xs md:text-sm text-gray-500 font-light italic">"Entregamos eficiencia, no solo máquinas."</p>
                </div>
              </div>
              <div className="relative group overflow-hidden shadow-2xl rounded-sm bg-white">
                <img 
                  src="https://i.postimg.cc/MKCtYVct/Mesa_de_trabajo_16.png" 
                  className="w-full h-64 md:h-full object-contain md:object-cover transition-all duration-[2s] group-hover:scale-105" 
                  alt="Filosofía Corporativa MIP" 
                />
              </div>
            </div>
          </div>
        );
      case 'maquinaria':
        return (
          <div key="maquinaria" className="animate-reveal space-y-8 md:space-y-12">
            <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-[#079c3c] mb-4">Líneas de Maquinaria</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10">
              {[
                { name: 'CAT Excavation', tag: 'HIGH_PERFORMANCE' },
                { name: 'SANY Lifting', tag: 'HEAVY_LIFT' },
                { name: 'XCMG Road', tag: 'PAVING' },
              ].map((m, i) => (
                <div key={i} className="group cursor-default border-t border-black/10 pt-6">
                  <span className="text-3xl font-impact text-black/10 mb-2 block">0{i+1}</span>
                  <h4 className="text-xl font-impact uppercase text-black mb-3 tracking-wider italic">{m.name}</h4>
                  <span className="text-[8px] font-black tracking-widest text-[#079c3c] border border-[#079c3c] px-2 py-1">{m.tag}</span>
                </div>
              ))}
            </div>
          </div>
        );
      case 'logistica':
        return (
          <div key="logistica" className="animate-reveal bg-[#050505] text-white p-8 md:p-16 relative overflow-hidden rounded-sm">
            <h3 className="text-3xl md:text-5xl font-impact italic text-[#079c3c] mb-6 md:mb-10 uppercase tracking-wide">Trading Directo</h3>
            <p className="text-base md:text-xl font-light text-gray-400 max-w-3xl mb-10 leading-relaxed">
              Gestionamos la auditoría de calidad directamente en la línea de ensamble en <span className="text-white font-bold underline decoration-[#079c3c]">Changzhou, China</span>.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-12 border-t border-white/10 pt-8">
              {['Quality Control', 'Customs Priority', 'Global Transit', 'Local Deployment'].map((step, i) => (
                <div key={i} className="space-y-2">
                  <span className="text-[8px] font-mono text-[#079c3c]">MOD_0{i+1}</span>
                  <span className="block text-[10px] md:text-sm font-bold uppercase tracking-widest">{step}</span>
                </div>
              ))}
            </div>
          </div>
        );
      case 'certificaciones':
        return (
          <div key="certificaciones" className="animate-reveal grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-16">
            <div className="p-8 md:p-12 bg-white border-t-4 md:border-t-8 border-[#079c3c] shadow-xl">
              <h4 className="text-2xl md:text-3xl font-impact uppercase text-black mb-4 italic">ISO 9001</h4>
              <p className="text-gray-500 leading-loose text-xs md:text-sm">
                Procesos blindados bajo normas internacionales de gestión de calidad.
              </p>
            </div>
            <div className="p-8 md:p-12 bg-[#1a1a1a] text-white border-t-4 md:border-t-8 border-white shadow-xl">
              <h4 className="text-2xl md:text-3xl font-impact uppercase mb-4 italic">Estándar ONAC</h4>
              <p className="text-gray-400 leading-loose text-xs md:text-sm">
                Validamos cada activo bajo requerimientos del Organismo Nacional de Acreditación.
              </p>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-20">
        
        {/* Navigation - Responsive Tabs */}
        <div className="lg:col-span-4 lg:sticky lg:top-32 space-y-8 md:space-y-16">
          <div className="space-y-4 md:space-y-6">
            <span className="text-[#079c3c] text-[8px] md:text-[10px] font-black uppercase tracking-[0.5em] block">Digital_Folder_25</span>
            <h2 className="text-6xl md:text-8xl font-impact italic text-black leading-none uppercase tracking-tighter">Portafolio.</h2>
            <div className="w-16 md:w-24 h-1 md:h-1.5 bg-black"></div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:block space-y-1">
            {pages.map((page) => (
              <button
                key={page.id}
                onClick={() => setActivePage(page.id as PageId)}
                className={`w-full flex items-center justify-between py-6 transition-all duration-500 border-b border-black/10 group ${
                  activePage === page.id ? 'pl-8 border-black text-black bg-gray-100' : 'hover:pl-4 text-gray-400'
                }`}
              >
                <div className="flex items-center space-x-6">
                  <span className={`text-xl font-impact transition-colors ${activePage === page.id ? 'text-[#079c3c]' : 'text-gray-300'}`}>{page.icon}</span>
                  <span className="text-[10px] font-black uppercase tracking-[0.2em]">{page.label}</span>
                </div>
              </button>
            ))}
          </div>

          {/* Mobile Navigation - Horizontal Scroll */}
          <div className="lg:hidden flex overflow-x-auto pb-4 space-x-4 scrollbar-hide no-scrollbar -mx-2 px-2">
             {pages.map((page) => (
              <button
                key={page.id}
                onClick={() => setActivePage(page.id as PageId)}
                className={`whitespace-nowrap px-6 py-4 border rounded-sm text-[10px] font-black uppercase tracking-widest transition-all shrink-0 ${
                  activePage === page.id ? 'bg-black text-white border-black' : 'bg-white text-gray-400 border-gray-100'
                }`}
              >
                {page.label}
              </button>
            ))}
          </div>

          <button className="flex items-center justify-center space-x-4 w-full py-5 md:py-6 bg-black text-white text-[10px] md:text-[11px] font-black uppercase tracking-widest hover:bg-[#079c3c] transition-all">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" /></svg>
            <span className="hidden sm:inline">Descargar Documentación</span>
            <span className="sm:hidden">Catálogo PDF</span>
          </button>
        </div>

        {/* Content Viewer */}
        <div className="lg:col-span-8 min-h-[400px] md:min-h-[700px] flex flex-col justify-center border-l-0 lg:border-l border-black/5 lg:pl-20 overflow-hidden">
           {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default Brochure;
