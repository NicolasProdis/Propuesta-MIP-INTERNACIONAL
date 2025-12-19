
import React from 'react';

const machineryData = [
  {
    brand: 'Caterpillar',
    model: 'CAT 323 NEXT GEN',
    type: 'Excavadora de Precisión',
    specs: {
      potencia: '172 HP',
      tecnología: 'Cat Grade 2D',
      profundidad: '6.700 mm',
      peso: '24.500 kg'
    },
    img: 'https://images.unsplash.com/photo-1533234433560-618778648011?q=80&w=2070&auto=format&fit=crop'
  },
  {
    brand: 'SANY',
    model: 'SY215C PRO',
    type: 'Potencia Hidráulica',
    specs: {
      potencia: '166 HP',
      motor: 'Isuzu 4HK1',
      alcance: '10.200 mm',
      peso: '22.800 kg'
    },
    img: 'https://images.unsplash.com/photo-1621905252507-b3522240758c?q=80&w=2070&auto=format&fit=crop'
  },
  {
    brand: 'XCMG',
    model: 'GR1805',
    type: 'Motoniveladora Smart',
    specs: {
      tracción: '6x6 AWD',
      transmisión: 'Power Shift',
      lámina: '3.900 mm',
      peso: '15.500 kg'
    },
    img: 'https://images.unsplash.com/photo-1541888946425-d81bb19480c5?q=80&w=2070&auto=format&fit=crop'
  }
];

const Machinery: React.FC = () => {
  return (
    <section className="py-32 bg-[#050505]">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-28 gap-8">
          <div className="reveal-on-scroll">
            <h2 className="text-[#10b981] text-xs font-black uppercase tracking-[0.7em] mb-8">Activos Estratégicos</h2>
            <h3 className="text-6xl md:text-9xl font-impact italic leading-none uppercase tracking-tighter text-white">Flota <br /> Premier.</h3>
          </div>
          <div className="md:text-right max-w-md reveal-on-scroll">
            <p className="text-gray-500 text-sm uppercase tracking-[0.3em] leading-loose font-medium italic">
              "Garantizamos la operatividad continua de sus proyectos mediante el suministro de equipos certificados con los más altos estándares de ingeniería global."
            </p>
            <div className="w-20 h-1 bg-[#10b981] ml-auto mt-8 hidden md:block"></div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {machineryData.map((item, idx) => (
            <div key={idx} className="group relative bg-[#0a0a0a] border border-white/5 transition-all duration-700 hover:border-[#10b981]/30 reveal-on-scroll" style={{ transitionDelay: `${idx * 150}ms` }}>
              <div className="h-80 overflow-hidden relative">
                <img 
                  src={item.img} 
                  className="w-full h-full object-cover grayscale brightness-[0.4] group-hover:grayscale-0 group-hover:brightness-100 group-hover:scale-105 transition-all duration-[2s]"
                  alt={item.model}
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute top-8 left-0 flex flex-col items-start">
                   <span className="px-6 py-2 bg-white text-black text-[11px] font-black uppercase tracking-[0.4em] shadow-2xl">{item.brand}</span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-60"></div>
              </div>
              
              <div className="p-12 relative">
                <div className="absolute top-0 right-12 -translate-y-1/2 w-16 h-16 bg-[#10b981] flex items-center justify-center rotate-45 group-hover:rotate-90 transition-all duration-700 shadow-xl">
                  <svg className="w-8 h-8 text-[#0a0a0a] -rotate-45 group-hover:-rotate-90 transition-all duration-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 4v16m8-8H4" strokeWidth="2.5"></path></svg>
                </div>

                <span className="text-[10px] uppercase tracking-[0.5em] text-[#10b981] font-black mb-3 block">{item.type}</span>
                <h4 className="text-4xl font-impact mb-10 italic tracking-wider text-white uppercase">{item.model}</h4>
                
                <div className="space-y-5 mb-12">
                  {Object.entries(item.specs).map(([key, value]) => (
                    <div key={key} className="flex justify-between items-center border-b border-white/5 pb-3">
                      <span className="text-[10px] uppercase tracking-[0.4em] text-gray-500 font-bold">{key}</span>
                      <span className="text-xs font-black text-white/90 tracking-widest">{value}</span>
                    </div>
                  ))}
                </div>

                <button className="w-full py-6 border border-white/10 text-[10px] uppercase tracking-[0.5em] font-black text-white hover:bg-[#10b981] hover:text-[#050505] hover:border-[#10b981] transition-all duration-500 group relative overflow-hidden">
                  <span className="relative z-10">Solicitar Ficha Técnica</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Dynamic Brand Marquee */}
        <div className="mt-40 pt-20 border-t border-white/5">
          <p className="text-center text-[10px] uppercase tracking-[0.8em] text-gray-600 mb-16 font-black">Partnerships & Distribution Excellence</p>
          <div className="flex flex-wrap justify-center items-center gap-16 md:gap-32 grayscale opacity-30 hover:opacity-100 transition-all duration-1000">
             {['CATERPILLAR', 'SANY', 'ZOOMLION', 'XCMG', 'SHACMAN'].map(brand => (
               <span key={brand} className="text-3xl md:text-5xl font-impact tracking-[0.2em] text-white hover:text-[#10b981] transition-colors cursor-default">{brand}</span>
             ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Machinery;
