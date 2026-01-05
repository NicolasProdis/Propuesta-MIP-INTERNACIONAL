
import React from 'react';

const machineryData = [
  {
    brand: 'Caterpillar',
    model: 'CAT 320',
    type: 'Excavadora de Precisión',
    specs: {
      potencia: '148 HP',
      tecnología: 'Cat Grade 2D',
      profundidad: '6.700 mm',
      peso: '22.500 kg'
    },
    img: 'https://i.postimg.cc/3NB1rcrD/IMG_7353.jpg'
  },
  {
    brand: 'Zoomlion',
    model: 'ZTC500A562-1',
    type: 'Grúa Automotriz de Precisión',
    specs: {
      capacidad: '50 Toneladas',
      pluma: '44 Metros',
      motor: 'Weichai WP10',
      peso: '39.500 kg'
    },
    img: 'https://i.postimg.cc/yd20Ht2y/Whats-App-Image-2025-12-18-at-15-14-41-(1).jpg'
  },
  {
    brand: 'XCMG',
    model: 'XGTC100',
    type: 'Grúa telescópica sobre orugas de 100T',
    specs: {
      capacidad: '100 Toneladas',
      pluma: '47 Metros',
      motor: 'Cummins QSB6.7',
      peso: '104.000 kg'
    },
    img: 'https://i.postimg.cc/SxjqW0Md/Mesa_de_trabajo_9.png'
  }
];

const Machinery: React.FC = () => {
  return (
    <div className="container mx-auto px-6 lg:px-12 max-w-7xl py-24 md:py-32">
      <div className="flex flex-col items-center text-center mb-24">
        <h2 className="text-[#079c3c] text-[10px] font-black uppercase tracking-[1em] mb-6">Activos Estratégicos</h2>
        <h3 className="text-6xl md:text-8xl lg:text-[100px] font-impact italic text-white uppercase tracking-tighter mb-8 leading-none">Flota <br /> Premier.</h3>
        <div className="h-[2px] w-24 bg-[#079c3c] mb-12"></div>
        <p className="text-gray-500 text-sm max-w-2xl font-light tracking-[0.1em] leading-relaxed italic uppercase">
          "Garantizamos la operatividad continua de sus proyectos mediante el suministro de equipos certificados con los más altos estándares de ingeniería global."
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {machineryData.map((item, idx) => (
          <div key={idx} className="group relative bg-[#0a0a0a] border border-white/5 transition-all duration-700 hover:border-[#079c3c]/40 reveal-on-scroll">
            <div className="h-80 overflow-hidden relative">
              <img 
                src={item.img} 
                className="w-full h-full object-cover grayscale brightness-[0.4] group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-[2000ms]"
                alt={item.model}
              />
              <div className="absolute top-6 left-0">
                 <span className="px-6 py-2 bg-white text-black text-[11px] font-black uppercase tracking-[0.4em]">{item.brand}</span>
              </div>
            </div>
            
            <div className="p-10 lg:p-12">
              <span className="text-[10px] uppercase tracking-[0.6em] text-[#079c3c] font-black mb-4 block leading-relaxed">{item.type}</span>
              <h4 className="text-4xl font-impact mb-10 italic tracking-wider text-white uppercase">{item.model}</h4>
              
              <div className="space-y-4 mb-12">
                {Object.entries(item.specs).map(([key, value]) => (
                  <div key={key} className="flex justify-between border-b border-white/10 pb-3">
                    <span className="text-[9px] uppercase tracking-widest text-gray-500">{key}</span>
                    <span className="text-[10px] font-bold text-white/80">{value}</span>
                  </div>
                ))}
              </div>

              <button className="w-full py-5 border border-white/10 text-[10px] uppercase tracking-[0.5em] font-black text-white hover:bg-[#079c3c] hover:text-black hover:border-[#079c3c] transition-all">
                Ficha Técnica
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Machinery;
