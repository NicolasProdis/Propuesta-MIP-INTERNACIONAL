
import React from 'react';
import { Section } from '../App';

interface FooterProps {
  // Correcting prop name and type to match App.tsx
  scrollTo: (id: Section) => void;
}

const Footer: React.FC<FooterProps> = ({ scrollTo }) => {
  const logoUrl = "https://lh3.googleusercontent.com/d/1Dn5wtv1-YSndkksI5vxyPvFk4TL40koT";

  return (
    <footer className="bg-[#050505] pt-24 pb-12 border-t border-white/5">
      <div className="container mx-auto px-6 md:px-12 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 mb-24">
          
          <div className="md:col-span-5">
            <div className="flex items-center space-x-5 mb-8">
              <div className="w-16 h-16 bg-white rounded-full p-2 flex items-center justify-center shadow-inner overflow-hidden shrink-0">
                <img 
                  src={logoUrl} 
                  alt="MIP Internacional Trading SAS Logo" 
                  className="w-full h-full object-contain" 
                  loading="lazy"
                  decoding="async"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "https://i.ibb.co/3mbm84W/mip-logo.png";
                  }}
                />
              </div>
              <div className="flex flex-col leading-tight">
                <span className="text-2xl font-bold tracking-[0.2em] text-white">MIP</span>
                <span className="text-[10px] uppercase tracking-[0.45em] text-[#10b981] font-black">Internacional</span>
                <span className="text-[10px] uppercase tracking-[0.45em] text-gray-500 font-bold">Trading SAS</span>
              </div>
            </div>
            <p className="text-gray-500 text-sm max-w-sm leading-relaxed font-light">
              Elevamos los estándares operativos de <span className="text-white font-medium">MIP Internacional Trading SAS</span> a través de la excelencia técnica y el compromiso con el desarrollo de infraestructura global.
            </p>
            <div className="flex space-x-6 mt-10">
              {['LinkedIn', 'Instagram', 'WhatsApp'].map((social) => (
                <a key={social} href="#" className="text-[10px] uppercase tracking-[0.3em] text-gray-600 hover:text-[#10b981] transition-colors font-bold">{social}</a>
              ))}
            </div>
          </div>
          
          <div className="md:col-span-3">
            <h4 className="text-[11px] uppercase tracking-[0.5em] text-white mb-8 font-black">Explorar</h4>
            <ul className="space-y-4 text-[11px] uppercase tracking-[0.2em] text-gray-500 font-bold">
              <li><button onClick={() => scrollTo('inicio')} className="hover:text-[#10b981] transition-colors outline-none">Inicio</button></li>
              <li><button onClick={() => scrollTo('empresa')} className="hover:text-[#10b981] transition-colors outline-none">Nuestra Empresa</button></li>
              <li><button onClick={() => scrollTo('proyectos')} className="hover:text-[#10b981] transition-colors outline-none">Proyectos</button></li>
              <li><button onClick={() => scrollTo('maquinaria')} className="hover:text-[#10b981] transition-colors outline-none">Maquinaria</button></li>
              <li><button onClick={() => scrollTo('trayectoria')} className="hover:text-[#10b981] transition-colors outline-none">Trayectoria</button></li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="text-[11px] uppercase tracking-[0.5em] text-white mb-8 font-black">Contacto Corporativo</h4>
            <ul className="space-y-6 text-[11px] uppercase tracking-[0.2em] text-gray-500 font-medium">
              <li className="flex flex-col space-y-2">
                <span className="text-[#10b981] font-black">Bogotá, Colombia</span>
                <span className="italic">Edificio Urysa, Cra. 20b #77-5</span>
              </li>
              <li className="flex flex-col space-y-2">
                <span className="text-[#10b981] font-black">Changzhou, China</span>
                <span className="italic">Xinbei District, Central Industrial Area</span>
              </li>
              <li className="pt-4">
                <button 
                  onClick={() => scrollTo('contacto')}
                  className="w-full px-8 py-4 border border-[#10b981]/30 text-[#10b981] hover:bg-[#10b981] hover:text-[#0a0a0a] transition-all duration-500 font-black uppercase text-[10px] tracking-[0.3em]"
                >
                  Consultar Disponibilidad
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-10 pt-12 border-t border-white/5">
          <p className="text-[9px] uppercase tracking-[0.4em] text-gray-700 font-black text-center md:text-left">
            © {new Date().getFullYear()} MIP INTERNACIONAL TRADING S.A.S. | RIT #123-456-789
          </p>
          <div className="flex space-x-12 text-[9px] uppercase tracking-[0.4em] text-gray-600 font-bold">
            <a href="#" className="hover:text-white transition-colors">Términos</a>
            <a href="#" className="hover:text-white transition-colors">Privacidad</a>
            <a href="#" className="hover:text-white transition-colors">Sostenibilidad</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
